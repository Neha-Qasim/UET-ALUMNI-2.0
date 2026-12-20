import { useState, useEffect } from 'react';
import { getData, getCached } from '../api.js';
import EventCard from '../components/EventCard.jsx';
import { EventCardSkeleton } from '../components/Skeleton.jsx';

function EventsPage() {
  const [events, setEvents] = useState(getCached('/events') || []);
  const [loading, setLoading] = useState(!getCached('/events'));
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Events | University of Engineering and Technology, Taxila';
    getData('/events')
      .then((data) => setEvents(data))
      .catch(() => setError('Could not load events.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="pagesection">
      <div className="container">
        <div className="col-lg-12 col-md-12 col-sm-12 nomargin">
          <h2 className="center pagesectionheading">Events</h2>
        </div>
        <div className="col-lg-12 col-md-12 col-sm-12 nomargin event-listing">
          {loading && [1, 2, 3, 4, 5, 6].map((n) => <EventCardSkeleton key={n} />)}
          {error && <p>{error}</p>}
          {events.map((event, index) => (
            <EventCard
              key={event.slug}
              event={event}
              extraClass={index === events.length - 1 ? 'last-event' : ''}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default EventsPage;