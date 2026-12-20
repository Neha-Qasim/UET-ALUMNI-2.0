import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getData, getCached } from '../api.js';
import EventGallery from '../components/EventGallery.jsx';
import Skeleton from '../components/Skeleton.jsx';

// Draws ONE block of the event text with the same HTML tag/class as the original page.
function EventBlock({ block }) {
  if (block.type === 'subheading') {
    return <h4 className={block.className || undefined}>{block.text}</h4>;
  }
  if (block.type === 'paragraph') {
    return <p>{block.text}</p>;
  }
  if (block.type === 'list') {
    return (
      <ul>
        {block.items.map((item) => (
          <li key={item.label + item.text}>
            {item.label && <strong>{item.label}</strong>} {item.text}
          </li>
        ))}
      </ul>
    );
  }
  if (block.type === 'summary') {
    return (
      <div className="event-summary">
        {block.items.map((item) => (
          <div className="summary-item" key={item.label}>
            <strong>{item.label}</strong>
            <span>{item.value}</span>
          </div>
        ))}
      </div>
    );
  }
  if (block.type === 'highlight') {
    return (
      <div className="meeting-highlight">
        <strong>{block.label}</strong> {block.text}
      </div>
    );
  }
  if (block.type === 'label') {
    return <span className="event-label">{block.text}</span>;
  }
  return null;
}

// ONE page component for every event. The slug comes from the address: /events/:slug
function EventDetailsPage() {
  const { slug } = useParams();
  const [event, setEvent] = useState(getCached('/events/' + slug));
  const [status, setStatus] = useState(getCached('/events/' + slug) ? 'ready' : 'loading');

  useEffect(() => {
    const remembered = getCached('/events/' + slug);
    if (remembered) {
      setEvent(remembered);
      setStatus('ready');
    } else {
      setStatus('loading');
    }

    getData('/events/' + slug)
      .then((data) => {
        setEvent(data);
        setStatus('ready');
        document.title = `${data.title} | University of Engineering and Technology, Taxila`;
      })
      .catch((error) => setStatus(error.message.includes('404') ? 'notfound' : 'error'));
  }, [slug]);

  if (status === 'loading') {
    return (
      <div className="container" style={{ paddingTop: 30 }}>
        <Skeleton height={32} width="60%" style={{ marginBottom: 24 }} />
        <Skeleton height={16} />
        <Skeleton height={16} />
        <Skeleton height={16} width="70%" style={{ marginBottom: 30 }} />
        <div style={{ display: 'flex', gap: 12 }}>
          {[1, 2, 3, 4].map((n) => (
            <Skeleton key={n} height={160} style={{ flex: 1 }} />
          ))}
        </div>
      </div>
    );
  }
  if (status === 'notfound') {
    return (
      <div className="container center">
        <h2>Event not found</h2>
        <Link to="/events" className="btn btn-primary">Back to Events</Link>
      </div>
    );
  }
  if (status === 'error') return <div className="container">Could not load this event.</div>;

  return (
    <div className={`event-page-${event.slug}`}>
      <div className="content_fullwidth">
        <div className="container">
          <div className="event-description" id="Description">
            <h3 className={event.detailsHeadingClass} id="EventTitle">{event.detailsHeading}</h3>
            {event.content.map((block, index) => (
              <EventBlock block={block} key={index} />
            ))}
          </div>

          <EventGallery event={event} />

          <div className="clearfix divider_dashed2"></div>
        </div>
      </div>
    </div>
  );
}

export default EventDetailsPage;