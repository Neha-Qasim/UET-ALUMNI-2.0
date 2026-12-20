import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import EventsPage from './pages/EventsPage.jsx';
import EventDetailsPage from './pages/EventDetailsPage.jsx';
import FAQsPage from './pages/FAQsPage.jsx';
import ExecutiveCommittee from './pages/ExecutiveCommittee.jsx';
import SuccessStories from './pages/SuccessStories.jsx';
import GenerousContributions from './pages/GenerousContributions.jsx';
import ContactUs from './pages/ContactUs.jsx';
import Alumni_Association_Elections_2026 from './pages/Alumni_Association_Elections_2026.jsx';
import Examinations from './pages/Examinations.jsx';
import PostVacancy from './pages/PostVacancy.jsx';

// Each <Route> says: "when the address bar shows this path, show this page".
// All pages are drawn inside <Layout> (header + footer).
function App() {
  return (
    <Routes>
      <Route path="/examinations" element={<Examinations />} />
<Route path="/post-vacancy" element={<PostVacancy />} />
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/events" element={<EventsPage />} />
        {/* ONE component for every event: ":slug" changes (e.g. /events/7th-Alumni-Reunion) */}
        <Route path="/events/:slug" element={<EventDetailsPage />} />
        <Route path="/faqs" element={<FAQsPage />} />
        {/* Pages of the other team members will be added here */}
        <Route path="/executive-committee" element={<ExecutiveCommittee />} />
<Route path="/success-stories" element={<SuccessStories />} />
<Route path="/generous-contributions" element={<GenerousContributions />} />
<Route path="/contact-us" element={<ContactUs />} />
<Route path="/alumni-association-elections-2026" element={<Alumni_Association_Elections_2026/>} />
      </Route>
    </Routes>
  );
}

export default App;
