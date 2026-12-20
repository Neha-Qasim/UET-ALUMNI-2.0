import { useDocumentTitle } from "../hooks.js";
import { useEffect, useState } from "react";
import { STORIES } from "../data/site.js";
import "../styles/SuccessStories.css";

function StoryCard({ story, onOpen }) {
  return (
    <div className="col-lg-4 col-md-6 col-sm-6 col-xs-12 story-column">
      <article className="story-card">
        <div className="story-image-wrap">
          <img className="story-image" src={story.image} alt={story.name} loading="lazy" />
        </div>
        <div className="story-card-body">
          <h2 className="story-name">{story.name}</h2>
          <p className="story-description">...</p>
          <button type="button" className="story-read-more" onClick={() => onOpen(story)}>
            Read More <i className="fa fa-arrow-right" aria-hidden="true" />
          </button>
        </div>
      </article>
    </div>
  );
}

// Replaces jQuery + bootstrap.js modal: open/close is plain React state
function StoryModal({ story, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("modal-open");
    };
  }, [onClose]);

  return (
    <>
      <div className="modal fade in story-detail-modal show-modal" role="dialog"
        aria-modal="true" aria-labelledby="storyDetailTitle" onClick={onClose}>
        <div className="modal-dialog modal-lg" role="document" onClick={(e) => e.stopPropagation()}>
          <div className="modal-content">
            <div className="modal-header">
              <button type="button" className="close" aria-label="Close" onClick={onClose}>
                <span aria-hidden="true">&times;</span>
              </button>
              <h2 className="modal-title" id="storyDetailTitle">{story.name}</h2>
            </div>
            <div className="modal-body">
              <div className="detail-image-wrap">
                <img className="detail-image" src={story.image} alt={story.name} />
              </div>
              <p className="detail-description">{story.details}</p>
            </div>
            <div className="modal-footer">
              <button type="button" className="close-detail-button" onClick={onClose}>Close</button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade in" />
    </>
  );
}

export default function SuccessStories() {
  useDocumentTitle("Success Stories | University of Engineering and Technology, Taxila");
  const [active, setActive] = useState(null);

  return (
    <main className="success-stories-page">
      <div className="container">
        <h1 className="stories-heading">Success Stories</h1>
        <p className="stories-intro">
          Meet UET Taxila alumni who have pursued professional and academic careers in different
          fields. Their stories reflect the diverse paths followed by members of the university's
          alumni community.
        </p>
        <div className="row">
          {STORIES.map((s) => <StoryCard key={s.id} story={s} onOpen={setActive} />)}
        </div>
      </div>
      {active && <StoryModal story={active} onClose={() => setActive(null)} />}
    </main>
  );
}
