import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import EventsPage from './pages/EventsPage.jsx';
import EventDetailsPage from './pages/EventDetailsPage.jsx';
import FAQsPage from './pages/FAQsPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

// Each <Route> says: "when the address bar shows this path, show this page".
// All pages are drawn inside <Layout> (header + footer).
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/events" element={<EventsPage />} />
        {/* ONE component for every event: ":slug" changes (e.g. /events/7th-Alumni-Reunion) */}
        <Route path="/events/:slug" element={<EventDetailsPage />} />
        <Route path="/faqs" element={<FAQsPage />} />
        {/* Pages of the other team members will be added here */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
