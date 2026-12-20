import { useState, useEffect } from 'react';
import { getData, getCached } from '../api.js';
import { TextSkeleton } from '../components/Skeleton.jsx';

function AboutPage() {
  const [about, setAbout] = useState(getCached('/about'));
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'About | University of Engineering and Technology, Taxila';
    getData('/about')
      .then((data) => setAbout(data))
      .catch(() => setError('Could not load the About page.'));
  }, []);

  if (error) return <div className="container">{error}</div>;
  if (!about) return <TextSkeleton lines={8} />;

  return (
    <section className="pagesection about-page">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <h2 className="pagesectionheading">{about.pageTitle}</h2>
            <div className="about-divider"></div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-12 about-content">
            {about.sections.map((section) => (
              <div key={section.heading}>
                <h3 className={section.className || undefined}>{section.heading}</h3>
                {section.paragraphs.map((text, index) => (
                  <p key={index}>{text}</p>
                ))}
                {section.items.length > 0 && (
                  <ul className="about-objectives">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutPage;