import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import ScrollToTop from './ScrollToTop.jsx';
import ChatBot from './ChatBot.jsx';
import { getData, getCached } from '../api.js';

function Layout() {
  const [settings, setSettings] = useState(getCached('/settings'));
  const location = useLocation();

  useEffect(() => {
    getData('/settings')
      .then((data) => setSettings(data))
      .catch((error) => console.error('Could not load settings:', error));
  }, []);

  return (
    <>
      <ScrollToTop />
      <div className="wrapperdiv">
        <Header settings={settings} />
        <div className="clearfix"></div>
        <div className="nomargin nopadding">
          {/* "key" makes the fade animation play again on every new page */}
          <div className="page-fade" key={location.pathname}>
            <Outlet />
          </div>
        </div>
      </div>
      <Footer settings={settings} />
      <ChatBot />
    </>
  );
}

export default Layout;