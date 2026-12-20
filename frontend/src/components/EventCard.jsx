import { Link } from 'react-router-dom';
import { formatDate } from '../utils.js';

// One event box (picture + title + date). Used on the Home page and the Events page.
// "extraClass" lets the Events page add the original "last-event" class to its last card.
function EventCard({ event, extraClass = '' }) {
  return (
    <div className={`col-lg-4 col-md-4 col-sm-3 ${extraClass}`.trim()}>
      <Link to={`/events/${event.slug}`}>
        <div className="alumnieventsinner">
          <div className="imagediv">
            <img src={event.coverImage} alt={event.title} />
          </div>
          <div className="eventheadingdiv">
            <h3>{event.title}</h3>
          </div>
          <div className="eventdatediv">{formatDate(event.eventDate)}</div>
        </div>
      </Link>
    </div>
  );
}

export default EventCard;
