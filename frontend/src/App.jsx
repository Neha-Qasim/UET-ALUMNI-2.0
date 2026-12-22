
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

function App() {
  return (
    <Routes>

      {/* Pages with shared Header and Footer */}
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/:slug" element={<EventDetailsPage />} />
        <Route path="/faqs" element={<FAQsPage />} />
        <Route path="/executive-committee" element={<ExecutiveCommittee />} />
        <Route path="/success-stories" element={<SuccessStories />} />
        <Route path="/generous-contributions" element={<GenerousContributions />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/alumni-association-elections-2026" element={<Alumni_Association_Elections_2026 />} />
      </Route>

      {/* Independent pages with their own Header and Footer */}
      <Route path="/examinations" element={<Examinations />} />
      <Route path="/post-vacancy" element={<PostVacancy />} />

    </Routes>
  );
}

export default App;
