"""
One-time helper script (NOT part of the running website).
Reads the ORIGINAL HTML pages and writes backend/data/seedData.json,
so the real content (not dummy text) goes into MongoDB.
Run:  python3 tools/extract_content.py <path to web.uettaxila.edu.pk folder>
"""
import sys, os, re, json, glob
from bs4 import BeautifulSoup

SITE = sys.argv[1]
OUT = os.path.join(os.path.dirname(__file__), '..', 'backend', 'data', 'seedData.json')

def read(path):
    return BeautifulSoup(open(os.path.join(SITE, path), encoding='utf8', errors='replace').read(), 'html.parser')

def clean(text):
    return ' '.join(text.split())          # collapse whitespace/newlines

def decode_cf_email(hexstr):                # Cloudflare hides emails; this reverses it
    key = int(hexstr[:2], 16)
    return ''.join(chr(int(hexstr[i:i+2], 16) ^ key) for i in range(2, len(hexstr), 2))

def fix_cf_emails(soup):
    for a in soup.select('.__cf_email__'):
        a.replace_with(decode_cf_email(a['data-cfemail']))

# ---------------------------------------------------------------- EVENTS
def to_iso(ddmmyyyy):
    d, m, y = ddmmyyyy.split('-')
    return f'{y}-{m}-{d}'

listing = read('Alumni/Events.html')
cards = {}
for a in listing.select('.event-listing a'):
    slug = os.path.basename(a['href']).replace('.html', '')
    img = a.select_one('img')['src'].replace('../', '/')
    cards[slug] = {
        'title': clean(a.select_one('.eventheadingdiv').get_text()),
        'eventDate': to_iso(clean(a.select_one('.eventdatediv').get_text())),
        'coverImage': img,
    }

# Locations that the original pages state explicitly (nothing invented)
LOCATIONS = {
    '3rd-Alumni-Reunion': 'Avari, Lahore',
    '5th-Alumni-Reunion': 'Royal Palm Golf & Country Club, Lahore',
    '6th-Alumni-Reunion': 'UET Taxila main campus',
    'Alumni-Association-UET-Taxila-Hosts-Iftar-Dinner-for-Hostel-Students': 'MP Hall and Fatima Hall, UET Taxila',
}

events = []
for slug, card in cards.items():
    soup = read(f'EventDetails/{slug}.html')
    desc = soup.select_one('.event-description')
    blocks, heading, heading_class = [], '', ''
    for el in desc.children:
        if not getattr(el, 'name', None):
            continue
        cls = ' '.join(el.get('class', []))
        if el.name == 'h3':
            heading, heading_class = clean(el.get_text()), cls
        elif el.name == 'h4':
            blocks.append({'type': 'subheading', 'className': cls, 'text': clean(el.get_text())})
        elif el.name == 'p':
            blocks.append({'type': 'paragraph', 'text': clean(el.get_text())})
        elif el.name == 'ul':
            items = []
            for li in el.find_all('li'):
                strong = li.find('strong')
                label = clean(strong.get_text()) if strong else ''
                text = clean(li.get_text())
                if label and text.startswith(label):
                    text = text[len(label):].strip()
                items.append({'label': label, 'text': text})
            blocks.append({'type': 'list', 'items': items})
        elif 'event-summary' in cls:
            items = [{'label': clean(i.strong.get_text()), 'value': clean(i.span.get_text())}
                     for i in el.select('.summary-item')]
            blocks.append({'type': 'summary', 'items': items})
        elif 'meeting-highlight' in cls:
            label = clean(el.strong.get_text())
            text = clean(el.get_text())[len(label):].strip()
            blocks.append({'type': 'highlight', 'label': label, 'text': text})
        elif 'event-label' in cls:
            blocks.append({'type': 'label', 'text': clean(el.get_text())})
        else:
            print('!! unhandled element', slug, el.name, cls)

    gh = soup.select_one('.gallery-heading')
    gs = soup.select_one('.gallery-subheading, .gallery-subtitle')
    gallery = []
    for a in soup.select('ul.eventdetailsulimages li a'):
        full = a['href'].replace('../', '/')
        thumb = a.img['src'].split('?')[0].replace('../', '/')
        # the ZIP only contains some full-size images; keep the path only if the file exists
        full_exists = os.path.exists(os.path.join(SITE, full.lstrip('/')))
        gallery.append({'thumbnail': thumb, 'fullImage': full if full_exists else '',
                        'alt': a.img.get('alt', '')})
    events.append({
        'title': card['title'], 'slug': slug, 'eventDate': card['eventDate'],
        'location': LOCATIONS.get(slug, ''), 'category': 'Alumni',
        'coverImage': card['coverImage'],
        'detailsHeading': heading, 'detailsHeadingClass': heading_class,
        'content': blocks,
        'galleryHeading': clean(gh.get_text()) if gh else '',
        'galleryHeadingTag': gh.name if gh else 'h3',
        'gallerySubheading': clean(gs.get_text()) if gs else '',
        'galleryItemClass': ' '.join(c for c in soup.select_one('ul.eventdetailsulimages li').get('class', []) if c != 'clearClass'),
        'galleryImages': gallery,
    })

# ---------------------------------------------------------------- FAQS
faq_soup = read('Alumni/FAQs.html')
fix_cf_emails(faq_soup)
faqs = []
for panel in faq_soup.select('#accordion .panel'):
    q = clean(panel.select_one('.panel-title a').get_text())
    m = re.match(r'(\d+)\s*-\s*(.*)', q)
    body = panel.select_one('.panel-body')
    inner = ''.join(str(c) for c in body.contents)
    inner = re.sub(r'\s+', ' ', inner).strip()
    faqs.append({'displayOrder': int(m.group(1)), 'question': m.group(2), 'answer': inner})

# ---------------------------------------------------------------- ABOUT
about_soup = read('Alumni/About.html')
content = about_soup.select_one('.about-content')
about = {'pageTitle': clean(about_soup.select_one('.about-page .pagesectionheading').get_text()), 'sections': []}
for el in content.children:
    if not getattr(el, 'name', None):
        continue
    if el.name == 'h3':
        about['sections'].append({'heading': clean(el.get_text()),
                                  'className': ' '.join(el.get('class', [])), 'paragraphs': [], 'items': []})
    elif el.name == 'p':
        about['sections'][-1]['paragraphs'].append(clean(el.get_text()))
    elif el.name == 'ul':
        about['sections'][-1]['items'] = [clean(li.get_text()) for li in el.find_all('li')]

# ---------------------------------------------------------------- HOME
home_soup = read('Alumni/index.html')
slides = []
for item in home_soup.select('#myCarousel .item'):
    a = item.select_one('.overlaytextdiv a')
    slides.append({
        'image': item.img['src'].replace('../', '/'),
        'alt': item.img.get('alt', ''),
        'title': clean(item.select_one('h2').get_text()),
        'link': a['href'] if a else '',
        'linkTitle': a.get('title', '') if a else '',
    })
hist = home_soup.select_one('.history-content')
history = {
    'heading': clean(home_soup.select_one('#alumni-association-history h2').get_text()),
    'intro': clean(hist.select_one('.history-intro p').get_text()),
    'paragraphs': [clean(p.get_text()) for p in hist.select('.history-paragraphs p')],
}
featured = [os.path.basename(a['href']).replace('.html', '') for a in home_soup.select('#alumni-events a[href*="EventDetails"]')]
stats_section = home_soup.select_one('#alumni-numbers')
statistics = {
    'heading': clean(stats_section.select_one('h2').get_text()),
    'intro': clean(stats_section.select_one('p').get_text()),
    'items': [{'number': clean(b.h4.get_text()), 'label': clean(b.span.get_text())}
              for b in stats_section.select('.alumninumbersinner')],
}
don = home_soup.select_one('#alumni-donations')
donations = {
    'heading': clean(don.select_one('h2').get_text()),
    'intro': clean(don.select_one('p').get_text()),
    'details': [clean(h.get_text()) for h in don.select('h4')],
}
home = {
    'slides': slides, 'history': history,
    'reunionsHeading': clean(home_soup.select_one('#alumni-events h2').get_text()),
    'featuredEventSlugs': featured,
    'viewAllText': clean(home_soup.select_one('#alumni-events .btn').get_text()),
    'statistics': statistics, 'donations': donations,
    'disclaimer': clean(home_soup.select_one('.development-disclaimer').get_text()),
}

# ---------------------------------------------------------------- SETTINGS (header + footer)
# old .html file name  ->  new React route
ROUTES = {
    'index.html': '/', 'Events.html': '/events', 'About.html': '/about', 'FAQs.html': '/faqs',
    'ExecutiveCommittee.html': '/executive-committee', 'SuccessStories.html': '/success-stories',
    'GenerousContributions.html': '/generous-contributions', 'Contactus.html': '/contact-us',
    'Alumni-Association-Elections-2026.html': '/alumni-association-elections-2026',
}
foot = home_soup.select_one('.uetfooter')
fix_cf_emails(foot)
addr = foot.select_one('address')
email = decode_cf_email(addr.select_one('.__cf_email__')['data-cfemail']) if addr.select_one('.__cf_email__') else ''
home_raw = open(os.path.join(SITE, 'Alumni/index.html'), encoding='utf8', errors='replace').read()
email = decode_cf_email(re.search(r'data-cfemail="([0-9a-f]+)"', home_raw).group(1))
cols = foot.select('.footerlinkitems')
def links(col):
    return [{'text': clean(a.get_text()), 'url': a['href'].replace('../', '/'), 'newTab': a.get('target') == '_blank'} for a in col.select('a')]
social_names = {'fa-facebook': 'Facebook', 'fa-linkedin': 'LinkedIn', 'fa-instagram': 'Instagram', 'fa-twitter': 'X'}
social = []
for li in foot.select('.socialiconsmain li'):
    icon = li.select_one('i')['class']
    icon_cls = [c for c in icon if c in social_names][0]
    social.append({'name': social_names[icon_cls], 'url': li.a['href'], 'iconClass': 'fa ' + icon_cls,
                   'color': re.search(r'background-color:\s*([^;]+)', li['style']).group(1)})
header = home_soup.select_one('.uetheader')
settings = {
    'associationName': clean(header.select('.headertitle h2')[0].get_text()),
    'universityName': clean(header.select('.headertitle h2')[1].get_text()),
    'logo': header.select_one('.logoimage')['src'].replace('../', '/'),
    'contactTitle': clean(foot.select_one('.footer-contact-column h3').get_text()),
    'contactPerson': 'Deputy Director (Alumni)',
    'email': email,
    'phone': re.search(r'Phone:\s*([+\d\- ]+)', addr.get_text()).group(1).strip(),
    'quickLinksTitle': clean(cols[0].h3.get_text()), 'quickLinks': links(cols[0]),
    'externalLinksTitle': clean(cols[1].h3.get_text()), 'externalLinks': links(cols[1]),
    'socialTitle': clean(foot.select_one('.footer-social-column h3').get_text()),
    'socialLinks': social,
    'copyrightText': clean(foot.select_one('.footer-copyright').get_text()),
    'navLinks': [{'text': clean(a.get_text()), 'path': ROUTES[a['href']]} for a in header.select('.navbar-nav a')],
}

os.makedirs(os.path.dirname(OUT), exist_ok=True)
json.dump({'home': home, 'about': about, 'events': events, 'faqs': faqs, 'settings': settings},
          open(OUT, 'w', encoding='utf8'), indent=2, ensure_ascii=False)
print('events', len(events), 'faqs', len(faqs), 'about sections', len(about['sections']), 'slides', len(slides))
print('email:', email, '| featured:', featured)
