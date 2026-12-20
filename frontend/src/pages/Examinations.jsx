import { useState, useEffect } from "react";
import Footer from "../components/Footer.jsx";
import { useStylesheets, useInlineStyles, useDisabledStylesheets, useDocumentTitle } from "../hooks.js";
import examCss from "../styles/Examinations.css?inline"; // CSS stays in src/styles; only injected while this page is open
import { getData, getCached } from "../api.js";

// Same stylesheets, same order as the original Examinations.html
const EXAM_CSS = [
  "https://fonts.googleapis.com/css?family=Raleway:400,600,700&display=swap", // font used by this page (not in index.html)
  "/cssuetauto/reset.css", "/cssuetauto/style.css", "/cssuetauto/uetautomated.css",
  "/cssuetauto/font-awesome/css/font-awesome.min.css", "/cssuetauto/responsive-leyouts.css",
  "/cssuetauto/mainmenu/stickytwo.css", "/cssuetauto/mainmenu/bootstrap.min.css",
  "/cssuetauto/mainmenu/demo.css", "/cssuetauto/mainmenu/menu.css",
  "/cssuetauto/slidepanel/slidepanel.css", "/cssuetauto/carousel/flexslider.css",
  "/cssuetauto/carousel/skin.css", "/cssuetauto/lightbox/jquery.fancybox.css",
];

// index.html loads these for the alumni pages; this page has its own design, so they are switched off here
const GLOBAL_CSS_OFF = ["/css/bootstrap3.4.min.css", "/css/bootstrap-theme.css", "/css/uetcommonstyle.css", "/css/alumni.css"];

const BASE = "https://web.uettaxila.edu.pk/";
const QUICK_ROWS = [
  [["AMSYS", "http://amsys.uettaxila.edu.pk/"], ["ERP", "http://erp.uettaxila.edu.pk/"],
   ["Software", "https://aka.ms/devtoolsforteaching"], ["Help", "http://helpdesk.uettaxila.edu.pk/"]],
  [["Mail", "https://outlook.office.com/mail/"], ["IT Services", BASE + "ITservices"],
   ["Alumni", "/"], ["Library iPortal", "https://library-koha.uettaxila.edu.pk:9016/"]],
];
const MENU = [
  ["Home", BASE], ["About", BASE + "Examinations.aspx#"], ["Admissions", BASE + "#"],
  ["Academics", BASE + "Examinations.aspx#"], ["Research", BASE + "Examinations.aspx#"],
  ["Students", BASE + "Examinations.aspx#"], ["Advertisements", BASE + "Examinations.aspx#"],
  ["Projects", BASE + "Examinations.aspx#"], ["Main Sites", BASE + "Examinations.aspx#"],
  ["Examinations", "/examinations", true], ["Contact", BASE + "Examinations.aspx#"],
  ["RTI", BASE + "RTI"], ["Downloads", BASE + "Home/Downloads"],
];
const OBJECTIVES = [
  "To implement reliable and credible examination system",
  "To establish error free examination system",
  "To maintain high level quality standards",
  "To make the announcements of results automated and Create user friendly environment",
];
const VALUES = [["Impartiality", "Integrity", "Accuracy"], ["Transparency", "Credibility", "Secrecy"]];

const isExternal = (u) => u.startsWith("http");
const ext = (u) => (isExternal(u) ? { target: "_blank", rel: "noopener noreferrer" } : {});

const Card = ({ title, children }) => (
  <section className="exam-card"><h3>{title}</h3><hr />{children}</section>
);

export default function Examinations() {
  useDocumentTitle("Examinations | University of Engineering and Technology, Taxila");
  useDisabledStylesheets(GLOBAL_CSS_OFF);
  useStylesheets(EXAM_CSS);
  useInlineStyles(examCss);
  const [settings, setSettings] = useState(getCached("/settings"));
  useEffect(() => {
    getData("/settings").then(setSettings).catch((e) => console.error("Could not load settings:", e));
  }, []);
  const [open, setOpen] = useState(false);
  return (
    <div className="exam-page">
      <header className="uetheader">
        <div className="container">
          <div className="row header-main-row">
            <div className="col-sm-2 col-xs-12 header-logo-column">
              <a className="navbar-brand" href={BASE}>
                <img src="/images/Logos/uettaxila_logo.png" alt="University of Engineering and Technology, Taxila" />
              </a>
            </div>
            <div className="col-sm-10 col-xs-12 header-right-column">
              <div className="headertitle"><h2>University of Engineering and Technology, Taxila</h2></div>
              <div className="header-quick-links">
                {QUICK_ROWS.map((row, i) => (
                  <div className="header-links-row" key={i}>
                    {row.map(([label, url]) => <a key={label} href={url} {...ext(url)}>{label}</a>)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="menudiv">
        <div className="container">
          <nav className="navbar navbar-default" role="navigation">
            <div className="navbar-header">
              <button type="button" className="navbar-toggle" aria-label="Open navigation menu"
                aria-expanded={open} onClick={() => setOpen((o) => !o)}>
                <span className="icon-bar" /><span className="icon-bar" /><span className="icon-bar" />
              </button>
            </div>
            <div className={`collapse navbar-collapse${open ? " in" : ""}`}>
              <ul className="nav navbar-nav">
                {MENU.map(([label, url, active]) => (
                  <li key={label} className={active ? "active" : undefined}>
                    <a href={url} aria-current={active ? "page" : undefined}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </div>

      <main className="content_fullwidth">
        <div className="exam-page-container">
          <div className="page_title2"><h3>Examinations</h3></div>
          <div className="exam-layout">
            <div className="exam-main-cards">
              <Card title="Vision"><p>To provide excellence in academic credentials and examination related services.</p></Card>
              <Card title="Mission">
                <p>To meet the requirements of HEC and PEC up to the level of satisfaction with accuracy, transparency and confidentiality within desired time.</p>
              </Card>
              <Card title="Objectives">
                <ul className="exam-objectives">{OBJECTIVES.map((o) => <li key={o}>{o}</li>)}</ul>
              </Card>
            </div>
            <aside className="exam-sidebar">
              <section className="exam-values">
                <h3>Our Values:</h3><hr />
                <div className="exam-values-grid">
                  {VALUES.map((col, i) => <ul key={i}>{col.map((v) => <li key={v}>{v}</li>)}</ul>)}
                </div>
              </section>
              <section className="exam-notice">
                <h3>Notice:</h3><hr />
                <a href="/PageContents/Examinations/examination_degree_notice.jpg" target="_blank" rel="noopener noreferrer">
                  Notice to Receive Degrees
                </a>
              </section>
            </aside>
          </div>
        </div>
      </main>

      <Footer settings={settings} />
    </div>
  );
}
