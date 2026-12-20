<<<<<<< HEAD
# UET Taxila Alumni Association – MERN version

Modules converted: **Home, About, Events, Event Details, FAQs, Footer** (plus the small shared Header they need).

## How to run

You need Node.js (18+) and MongoDB (local MongoDB Community Server, or a free MongoDB Atlas cluster).

**1. Backend** (terminal 1)
```
cd backend
npm install
copy .env.example .env      (Mac/Linux: cp .env.example .env)   <- change MONGO_URI if needed
npm run seed                # puts the real website content into MongoDB (run once)
npm start                   # API on http://localhost:5000
```

**2. Frontend** (terminal 2)
```
cd frontend
npm install
npm run dev                 # website on http://localhost:5173
```

Open http://localhost:5173. Start the backend first.

## Folders
```
backend/
  server.js            starts Express, connects MongoDB, registers routes
  config/db.js         MongoDB connection
  models/              Mongoose models: HomePage, About, Event, FAQ, SiteSettings
  controllers/         the logic of each route
  routes/              URL -> controller
  data/seedData.json   real content extracted from the original HTML pages
  seed.js              loads seedData.json into MongoDB
frontend/
  public/              original css/, images/, Events/ ... (unchanged files)
  src/components/      Layout, Header, Footer, EventCard, EventGallery, FAQItem, HeroCarousel
  src/pages/           HomePage, AboutPage, EventsPage, EventDetailsPage, FAQsPage, NotFoundPage
  src/styles/          small CSS files for the event pages
tools/                 one-time Python helpers used to extract content/CSS (not needed to run the site)
```

## API
| Method | URL | Purpose |
|---|---|---|
| GET / PUT | /api/home | home content (+ featured events) |
| GET / PUT | /api/about | about content |
| GET / POST | /api/events | list / create events |
| GET / PUT / DELETE | /api/events/:slug | one event |
| GET / POST | /api/faqs | list / create FAQs |
| PUT / DELETE | /api/faqs/:id | change / delete a FAQ |
| GET / PUT | /api/settings | header + footer content |

The write routes (POST/PUT/DELETE) have no login, because you asked for no complicated authentication.
=======
# UET-ALUMNI-2.0 Version 2
>>>>>>> 15750154fdc0089cb0d1f7704be9097ec48a872a
