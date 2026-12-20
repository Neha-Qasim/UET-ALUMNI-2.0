import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getData, getCached } from '../api.js';
import HeroCarousel from '../components/HeroCarousel.jsx';
import EventCard from '../components/EventCard.jsx';
import Skeleton from '../components/Skeleton.jsx';

function HomePage() {
  const [home, setHome] = useState(getCached('/home'));
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Alumni | University of Engineering and Technology, Taxila';
    getData('/home')
      .then((data) => setHome(data))
      .catch(() => setError('Could not load the home page.'));
  }, []);

  if (error) return <div className="container">{error}</div>;
  if (!home) {
    return (
      <div className="container">
        <Skeleton height={400} />
        <Skeleton height={28} width="40%" style={{ marginTop: 30 }} />
        <Skeleton height={16} />
        <Skeleton height={16} />
        <Skeleton height={16} width="70%" />
      </div>
    );
  }

  return (
    <>
      <div className="container_full slidertop slider-container">
        <HeroCarousel slides={home.slides} />
      </div>
      <div className="carousel-history-divider"></div>

      <section id="alumni-association-history" className="mainpagesection">
        <div className="container">
          <div className="col-lg-12 col-md-12 col-sm-12 nomargin">
            <h2 className="center sectionheading">{home.history.heading}</h2>
            <div className="associationhistoryinner">
              <div className="history-content">
                <div className="history-intro">
                  <p>{home.history.intro}</p>
                </div>
                <div className="history-paragraphs">
                  {home.history.paragraphs.map((text, index) => (
                    <p key={index}>{text}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="alumni-events" className="mainpagesection">
        <div className="container">
          <div className="col-lg-12 col-md-12 col-sm-12 nomargin">
            <h2 className="center sectionheading">{home.reunionsHeading}</h2>
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12 nomargin reunion-grid centered-reunion-row">
            {home.featuredEvents.map((event) => (
              <EventCard key={event.slug} event={event} />
            ))}
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12 nomargin">
            <h2 className="center sectionheading">
              <Link to="/events" className="btn btn-primary btn-lg">{home.viewAllText}</Link>
            </h2>
          </div>
        </div>
      </section>

      <section id="alumni-numbers" className="mainpagesection">
        <div className="container">
          <div className="col-lg-12 col-md-12 col-sm-12 nomargin nomargin">
            <div className="col-lg-12 col-md-12 col-sm-12">
              <h2 className="center sectionheading">{home.statistics.heading}</h2>
              <p>{home.statistics.intro}</p>
            </div>
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12 nomargin statistics-grid">
            {home.statistics.items.map((item) => (
              <div className="col-lg-3 col-md-3 col-sm-3" key={item.label}>
                <div className="alumninumbersinner">
                  <h4>{item.number}</h4>
                  <span>{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="alumni-donations" className="mainpagesection">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12 col-sm-12">
              <h2 className="center sectionheading">{home.donations.heading}</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12 col-md-12 col-sm-12">
              <div className="alumnidonationsinner">
                <p>{home.donations.intro}</p>
                {home.donations.details.map((line) => (
                  <h4 key={line}>{line}</h4>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container development-disclaimer">{home.disclaimer}</div>
    </>
  );
}

export default HomePage;