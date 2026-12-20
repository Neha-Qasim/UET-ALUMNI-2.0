import { useDocumentTitle } from "../hooks.js";
import "../styles/ContactUs.css";
import { ALUMNI_EMAIL, ALUMNI_PHONE, ALUMNI_PHONE_HREF } from "../data/site.js";

const Detail = ({ icon, label, children }) => (
  <p className="contact-detail">
    <i className={`fa ${icon}`} aria-hidden="true" /> <strong>{label}:</strong> {children}
  </p>
);

export default function ContactUs() {
  useDocumentTitle("Contact Us | UET Taxila Alumni Association");
  return (
    <main className="contact-page">
      <div className="container">
        <div className="row">
          <div className="col-xs-12">
            <h2 className="center pagesectionheading">Contact Us</h2>
            <p className="contact-intro">
              Have a question or need assistance from the UET Taxila Alumni Association? Contact the
              Alumni Office or connect with our Alumni Representative from Industry using the details below.
            </p>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 col-sm-6 col-xs-12">
            <section className="contact-card" aria-labelledby="alumni-office-heading">
              <h3 id="alumni-office-heading"><i className="fa fa-university" aria-hidden="true" /> Alumni Office</h3>
              <span className="contact-role">Deputy Director (Alumni)</span>
              <Detail icon="fa-envelope" label="Email"><a href={`mailto:${ALUMNI_EMAIL}`}>{ALUMNI_EMAIL}</a></Detail>
              <Detail icon="fa-phone" label="Phone"><a href={ALUMNI_PHONE_HREF}>{ALUMNI_PHONE}</a></Detail>
            </section>
          </div>

          <div className="col-md-6 col-sm-6 col-xs-12">
            <section className="contact-card" aria-labelledby="industry-representative-heading">
              <h3 id="industry-representative-heading"><i className="fa fa-user-tie" aria-hidden="true" /> Alumni Representative</h3>
              <span className="contact-role">Alumni Representative from Industry</span>
              <Detail icon="fa-user" label="Name">Engr. Ishtiaq Ahmed Malik</Detail>
              <Detail icon="fa-graduation-cap" label="Batch / Department">1996 - Civil Engineering</Detail>
              <Detail icon="fa-envelope" label="Email"><a href="mailto:ishtiaq.fast@gmail.com">ishtiaq.fast@gmail.com</a></Detail>
              <Detail icon="fa-linkedin" label="LinkedIn">
                <a href="https://www.linkedin.com/in/ishtiaq-ahmed-malik-1a35a044/" target="_blank" rel="noopener noreferrer">View LinkedIn Profile</a>
              </Detail>
            </section>
          </div>
        </div>

        <div className="row">
          <div className="col-xs-12">
            <div className="contact-note">
              <strong><i className="fa fa-info-circle" aria-hidden="true" /> Need assistance?</strong>
              <p>
                For general alumni-related questions, contact the Alumni Office. For industry-related
                alumni matters, you may also reach out to the Alumni Representative from Industry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
