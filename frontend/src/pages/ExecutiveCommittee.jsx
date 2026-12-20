import { useDocumentTitle } from "../hooks.js";
import { COMMITTEE } from "../data/site.js";
import "../styles/ExecutiveCommittee.css";

const CONTACT_TYPES = {
  email: { icon: "fa-envelope", title: "Email", href: (v) => `mailto:${v}` },
  linkedin: { icon: "fa-linkedin-square", title: "LinkedIn", href: (v) => v },
  facebook: { icon: "fa-facebook-square", title: "Facebook", href: (v) => v },
};

function MemberCard({ member }) {
  return (
    <article className="ec-card">
      <img className="ec-photo" src={member.photo} alt={member.name} />
      <div className="ec-card-content">
        <h2 className="ec-name">{member.name}</h2>
        <p className="ec-batch">{member.batch}</p>
        <p className="ec-designation">{member.role}</p>
        <div className="ec-contact">
          {Object.entries(member.links).map(([type, value]) => {
            const c = CONTACT_TYPES[type];
            const external = type !== "email";
            return (
              <a key={type} href={c.href(value)} title={c.title}
                aria-label={`${c.title}: ${member.name}`}
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
                <i className={`fa ${c.icon}`} aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </div>
    </article>
  );
}

export default function ExecutiveCommittee() {
  useDocumentTitle("Executive Committee | UET Taxila Alumni Association");
  return (
    <main className="ec-section">
      <div className="container">
        <div className="ec-heading">
          <h1>Executive Committee of Alumni Association</h1>
          <div className="ec-underline" />
        </div>
        <div className="ec-grid">
          {COMMITTEE.map((m) => <MemberCard key={m.name} member={m} />)}
        </div>
      </div>
    </main>
  );
}
