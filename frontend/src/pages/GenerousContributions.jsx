import { useDocumentTitle } from "../hooks.js";
import { useState } from "react";
import { CONTRIBUTORS } from "../data/site.js";
import "../styles/GenerousContributions.css";

// One avatar handles both "has photo", "photo failed" and "no photo" cases
function Avatar({ name, photo }) {
  const [failed, setFailed] = useState(false);
  if (!photo || failed) {
    return (
      <div className="gc-image-placeholder gc-default-profile" role="img" aria-label={`Default profile icon for ${name}`}>
        <i className="fa fa-user" aria-hidden="true" />
      </div>
    );
  }
  return <img src={photo} alt={name} loading="lazy" onError={() => setFailed(true)} />;
}

function ContributorCard({ c }) {
  return (
    <article className="gc-card">
      <div className="gc-card-image"><Avatar name={c.name} photo={c.photo} /></div>
      <div className="gc-card-content">
        <h2>{c.name}</h2>
        <p className="gc-batch">{c.batch}</p>
        {c.designation && <p className="gc-designation">{c.designation}</p>}
        <div className="gc-card-divider" />
        <p className="gc-contribution">{c.text}</p>
      </div>
    </article>
  );
}

export default function GenerousContributions() {
  useDocumentTitle("Generous Contributions | UET Taxila Alumni Association");
  return (
    <main className="generous-contributions-page">
      <section className="gc-section">
        <div className="container">
          <div className="gc-heading">
            <h1>Generous Contributions</h1>
            <p>Recognising our alumni for their generous contributions and support for the UET Taxila community.</p>
            <div className="gc-heading-underline" />
          </div>
          {/* flex-wrap + justify-content:center centres the last card, so one row is enough */}
          <div className="gc-row">
            {CONTRIBUTORS.map((c) => <ContributorCard key={c.name} c={c} />)}
          </div>
        </div>
      </section>
    </main>
  );
}
