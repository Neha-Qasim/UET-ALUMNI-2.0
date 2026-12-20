// Builds the "knowledge" of the chatbot from MongoDB: pages, events, FAQs, About, contact info.
const Event = require('../models/Event');
const FAQ = require('../models/FAQ');
const About = require('../models/About');
const HomePage = require('../models/HomePage');
const SiteSettings = require('../models/SiteSettings');

const STOP_WORDS = new Set(['the', 'and', 'for', 'are', 'what', 'how', 'can', 'does', 'was', 'were',
    'with', 'about', 'this', 'that', 'there', 'where', 'who', 'when', 'which', 'you', 'your', 'tell',
    'show', 'find', 'please', 'have', 'has', 'from', 'into', 'any', 'all', 'get', 'give', 'want', 'need']);

function words(text) {
    return (String(text).toLowerCase().match(/[a-z0-9]+/g) || []).filter((w) => w.length > 2 && !STOP_WORDS.has(w));
}

function stripHtml(html) {
    return String(html).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function formatDate(date) {
    if (!date) return '';
    const d = new Date(date);
    return `${String(d.getUTCDate()).padStart(2, '0')}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${d.getUTCFullYear()}`;
}

// Turn the blocks of an event page into plain text
function eventText(event) {
    const parts = [event.detailsHeading];
    for (const block of event.content) {
        if (block.label) parts.push(block.label);
        if (block.text) parts.push(block.text);
        for (const item of block.items || []) {
            parts.push([item.label, item.text, item.value].filter(Boolean).join(' '));
        }
    }
    return parts.join(' ');
}

// Fixed list of website pages (the last five belong to your teammates' modules)
const PAGES = [
    { title: 'Home', path: '/', text: 'home page alumni association history reunions numbers statistics donations bank account' },
    { title: 'About', path: '/about', text: 'about introduction role activities vision mission objectives association university' },
    { title: 'Events', path: '/events', text: 'events reunions meetings iftar delegation photos gallery list' },
    { title: 'FAQs', path: '/faqs', text: 'frequently asked questions faq help questions answers' },
    { title: 'Executive Committee', path: '/executive-committee', text: 'executive committee members president office bearers' },
    { title: 'Success Stories', path: '/success-stories', text: 'success stories alumni achievements' },
    { title: 'Generous Contributions', path: '/generous-contributions', text: 'generous contributions donate donation support funding' },
    { title: 'Contact us', path: '/contact-us', text: 'contact us email phone address reach office' },
    { title: 'Alumni Association Elections 2026', path: '/alumni-association-elections-2026', text: 'elections vote voting 2026 candidates' },
];

let cache = { time: 0, entries: [], text: '' };

async function loadKnowledge() {
    if (Date.now() - cache.time < 5 * 60 * 1000) return cache; // reuse for 5 minutes

    const [events, faqs, about, home, settings] = await Promise.all([
        Event.find().sort({ eventDate: -1 }),
        FAQ.find().sort({ displayOrder: 1 }),
        About.findOne(),
        HomePage.findOne(),
        SiteSettings.findOne(),
    ]);

    const entries = PAGES.map((p) => ({ kind: 'page', ...p }));

    for (const e of events) {
        entries.push({
            kind: 'event', title: e.title, path: `/events/${e.slug}`,
            text: `${formatDate(e.eventDate)} ${e.location || ''} ${eventText(e)}`,
        });
    }
    for (const f of faqs) {
        entries.push({ kind: 'faq', title: `${f.displayOrder}- ${f.question}`, path: '/faqs', text: stripHtml(f.answer), question: f.question });
    }
    if (about) {
        for (const s of about.sections) {
            entries.push({ kind: 'about', title: s.heading, path: '/about', text: [...s.paragraphs, ...s.items].join(' ') });
        }
    }
    if (home) {
        entries.push({ kind: 'home', title: home.history.heading, path: '/', text: [home.history.intro, ...home.history.paragraphs].join(' ') });
        entries.push({ kind: 'home', title: home.statistics.heading, path: '/', text: [home.statistics.intro, ...home.statistics.items.map((i) => `${i.number} ${i.label}`)].join(' ') });
        entries.push({ kind: 'home', title: home.donations.heading, path: '/', text: [home.donations.intro, ...home.donations.details].join(' ') });
    }
    if (settings) {
        entries.push({ kind: 'contact', title: 'Contact details', path: '/', text: `${settings.contactPerson} email ${settings.email} phone ${settings.phone}` });
    }

    for (const entry of entries) {
        entry.titleWords = new Set(words(entry.title));
        entry.textWords = new Set(words(entry.text));
    }

    // Text version of everything, given to the AI (trimmed to keep tokens low)
    const lines = ['PAGES OF THE WEBSITE (name - address):'];
    PAGES.forEach((p) => lines.push(`- ${p.title} - ${p.path}`));
    if (settings) lines.push('', `CONTACT: ${settings.contactPerson}, email ${settings.email}, phone ${settings.phone}`);
    lines.push('', 'FAQS:');
    faqs.forEach((f) => lines.push(`Q: ${f.question}\nA: ${stripHtml(f.answer)}`));
    if (about) {
        lines.push('', 'ABOUT:');
        about.sections.forEach((s) => lines.push(`${s.heading}: ${[...s.paragraphs, ...s.items].join(' ')}`));
    }
    if (home) {
        lines.push('', 'HOME PAGE:', `${home.history.intro} ${home.history.paragraphs.join(' ')}`);
        lines.push(`Numbers: ${home.statistics.items.map((i) => `${i.number} ${i.label}`).join(', ')}`);
        lines.push(`Donations: ${home.donations.intro} ${home.donations.details.join(' ')}`);
    }
    lines.push('', 'EVENTS:');
    events.forEach((e) => {
        lines.push(`${e.title} (date ${formatDate(e.eventDate)}${e.location ? ', ' + e.location : ''}) - page ${'/events/' + e.slug}: ${eventText(e).slice(0, 1000)}`);
    });

    cache = { time: Date.now(), entries, text: lines.join('\n').slice(0, 16000) };
    return cache;
}

// Finds the entries that match the words of the question best
async function searchSite(question) {
    const { entries } = await loadKnowledge();
    const queryWords = [...new Set(words(question))];

    return entries
        .map((entry) => {
            let score = 0;
            for (const w of queryWords) {
                if (entry.titleWords.has(w)) score += 3;
                if (entry.textWords.has(w)) score += 1;
            }
            return { entry, score };
        })
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 5);
}

async function getKnowledgeText() {
    return (await loadKnowledge()).text;
}

module.exports = { searchSite, getKnowledgeText };