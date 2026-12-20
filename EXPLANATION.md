# Explanation of the conversion

## 1. The original project
The ZIP is a copy of `web.uettaxila.edu.pk`:

* `Alumni/` – the Alumni pages (index, About, Events, FAQs … teammates have the rest)
* `EventDetails/` – 7 event pages (each ~130 KB because they contain the whole university mega-menu)
* `Events/<year>/Alumni/<event>/` – cover picture, `thumbnails/`, (`images/` only for the Iftar event)
* `css/` (bootstrap 3.4, bootstrap-theme, uetcommonstyle, **alumni.css**), `cssuetauto/` (main university CSS), `js/` (jQuery, Bootstrap JS)
* `images/` – logo, slider pictures, etc.

Home/About/Events/FAQs use `bootstrap3.4 + bootstrap-theme + uetcommonstyle + alumni.css`.
The event detail pages use a *different* stylesheet set (`cssuetauto/*`) plus one `<style>` block per page.

## 2. What was converted
| Original | MERN |
|---|---|
| `index.html` | `HomePage.jsx` ← `GET /api/home` |
| `About.html` | `AboutPage.jsx` ← `GET /api/about` |
| `Events.html` | `EventsPage.jsx` + `EventCard.jsx` ← `GET /api/events` |
| 7 × `EventDetails/*.html` | **one** `EventDetailsPage.jsx` + `EventGallery.jsx` ← `GET /api/events/:slug` |
| `FAQs.html` | `FAQsPage.jsx` + `FAQItem.jsx` ← `GET /api/faqs` |
| footer (copied in every page) | `Footer.jsx` ← `GET /api/settings` |
| header (copied in every page) | `Header.jsx` (shared, needed for navigation) |

The CSS files and images were **not changed**. They live in `frontend/public/` and are linked in
`frontend/index.html` exactly like the original `<head>`.

## 3. How the pieces talk to each other
```
Browser (React, port 5173) --fetch('/api/events')--> Express (port 5000) --Mongoose--> MongoDB
```
React never touches MongoDB. Vite's `proxy` (in `vite.config.js`) forwards `/api/...` to Express.

### React concepts used
* **Component** – a function that returns HTML-like code (JSX), e.g. `EventCard`.
* **Props** – inputs of a component: `<EventCard event={event} />`.
* **useState** – memory of a component (`const [faqs, setFaqs] = useState([])`). Changing it redraws the component.
* **useEffect** – runs code after the component appears (we use it to call the API). `[]` = only once; `[slug]` = again when the slug changes.
* **React Router** – `Route` links an address to a page; `Link` changes page without reloading; `useParams()` reads `:slug`; `Outlet` is where `Layout` places the current page.
* `.map()` – draws one element for each item of an array (cards, FAQs, gallery pictures).

### Express concepts used
* `server.js` creates the app, turns on `cors` and `express.json()`, and registers the routes.
* A **route** (`routes/eventRoutes.js`) says "GET /api/events/:slug → `getEventBySlug`".
* A **controller** (`controllers/eventController.js`) does the work: `Event.findOne({ slug })`, then `res.json(event)`.

### MongoDB / Mongoose concepts used
* MongoDB stores **documents** (like JSON objects) in **collections** (`events`, `faqs` …).
* A Mongoose **schema/model** (`models/Event.js`) defines the fields and gives us `find`, `findOne`, `create`, `findOneAndUpdate`, `findOneAndDelete`.
* `seed.js` reads `data/seedData.json` and saves it with `insertMany` / `create`.

### How one event page works (`/events/7th-Alumni-Reunion`)
1. The router matches `/events/:slug`, so `EventDetailsPage` is shown.
2. `useParams()` returns `slug = "7th-Alumni-Reunion"`.
3. `useEffect` calls `GET /api/events/7th-Alumni-Reunion`.
4. Express runs `Event.findOne({ slug: "7th-Alumni-Reunion" })` and returns the document.
5. React stores it with `setEvent(data)` and draws the heading, the text blocks and `<EventGallery>`.

The event text is stored as a list of **blocks** (`subheading`, `paragraph`, `list`, `summary`, `highlight`, `label`).
`EventBlock` turns each block back into the same HTML tag the original page used.

## 4. Where the data came from (nothing invented)
`tools/extract_content.py` read your HTML files and wrote `backend/data/seedData.json`:
7 events (title, date from the Events list, full text, gallery pictures), 7 FAQs, About text, Home text,
header/footer text, links, social icons. Cloudflare had hidden the e-mail addresses (`[email protected]`);
they were decoded to `alumni@uettaxila.edu.pk` and the FAQ address.

Fields from your suggested schemas that the original site does **not** have were left out instead of filled with dummy data:
`shortDescription`, `event status`, FAQ `category`, Home `announcements`, social/"important links" beyond those in the footer.
`location` is filled only where the original text states it (3rd, 5th, 6th reunion, Iftar dinner).
`category` = "Alumni" (taken from the folder name `Events/<year>/Alumni/`).

## 5. Things that replaced jQuery/Bootstrap JavaScript
The original used jQuery + Bootstrap JS for three things. Using them inside React is confusing (two systems changing the page), so each was rewritten with `useState`, keeping the same HTML and CSS classes:
* mobile menu button → `Header.jsx` (`menuOpen`)
* image slider → `HeroCarousel.jsx` (`current`, `setInterval`)
* FAQ accordion → `FAQsPage.jsx` (`openId`, one open at a time like `data-parent`)
* gallery pop-up (fancybox) → small lightbox in `EventGallery.jsx`

## 6. New dependency you should know about
**Vite** (dev tool). React code (`.jsx`) cannot run directly in a browser; Vite compiles it and runs the dev server. Create React App is no longer maintained, so Vite is the normal replacement. It is only a tool, you do not write Vite-specific code (just `vite.config.js`, 10 lines).
`cors` and `dotenv` in the backend are tiny standard packages (allow the frontend to call the API / read `.env`).

## 7. Decisions and differences you must know (please read)
1. **Header on event detail pages.** The original event pages use the big *university* header (mega-menu) and the university footer styling, which are not part of the Alumni design. All pages now use the Alumni header/footer, so the event pages differ there. The **content, text styles, gallery and layout** of the event pages were matched to the originals. If your teacher expects the mega-menu header, tell me and I will port it.
2. **Missing full-size pictures.** The gallery links point to `images/01.jpg` etc., but the ZIP only has these for the Iftar event (the others only have `thumbnails/`). `fullImage` is therefore empty for the other 6 events and the pop-up shows the thumbnail. If you have the full pictures, copy them into `public/Events/.../images/` and re-run the extractor.
3. **Other modules.** Menu links to Executive Committee, Success Stories, etc. go to `/executive-committee`, … which show "Page not found" until your teammates add routes in `App.jsx`. Footer links (Convocations, Examinations, Posts Vacant) open the original static pages, which were copied into `public/`.
4. **Slider links** that pointed to the main university website still point there.
5. **No login on write routes** (POST/PUT/DELETE) – fine for a course project, not for a public site.
6. **FAQ answers** are stored as small HTML strings (they contain lists/links) and shown with `dangerouslySetInnerHTML`; safe here because only the admin writes them.

## 8. What was tested
Tested in a headless Chromium browser with the backend and frontend running:

* Backend starts, connects, seed works; all 5 GET endpoints return data; unknown slug returns 404.
* Home: 9 slides, next button works, 3 reunion cards, 4 statistics, footer text.
* About: 5 sections, 4 objectives. Events: 7 cards, dates 16-03-2025 … 26-04-2014, all images load.
* FAQs: 7 items, answer opens, opening another closes the first, lists inside answers show.
* All 7 event pages open by slug, correct title, correct number of gallery pictures, all gallery images load; pop-up viewer works; clicking a card opens the right event; unknown slug shows "Event not found".
* Visual check against the original pages: Home and FAQs are pixel-identical apart from ~0.1–0.2 % of pixels. For the 7 event pages the text blocks, gallery width and heights now match the original measurements.
* No JavaScript errors in the browser. (Google Fonts / Font Awesome come from the internet; they could not load in my offline test environment, so fonts were not visually checked.)

**Important:** my test machine had no MongoDB and I could not install it, so I tested against **FerretDB** (a program that speaks the MongoDB protocol). The code uses standard Mongoose calls only, but I have not run it on real MongoDB; please run `npm run seed` and `npm start` on yours and tell me if anything fails.
