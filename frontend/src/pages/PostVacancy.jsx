import { useInlineStyles, useDisabledStylesheets, useDocumentTitle } from "../hooks.js";
import loginCss from "../styles/PostVacancy.css?inline"; // CSS stays in src/styles; only injected while this page is open

const QUICK_LINKS = [
  { label: "ERP Application", href: "http://erp.uettaxila.edu.pk/" },
  { label: "Licensed Software", href: "https://aka.ms/devtoolsforteaching" },
  { label: "Help Desk", href: "http://helpdesk.uettaxila.edu.pk/" },
  { label: "Office 365 Email", href: "https://portal.microsoftonline.com/default.aspx" },
];

export default function PostVacancy() {
  useDocumentTitle("Login | University of Engineering and Technology, Taxila");
  useDisabledStylesheets(["/css/bootstrap3.4.min.css", "/css/bootstrap-theme.css", "/css/uetcommonstyle.css", "/css/alumni.css"]);
  useInlineStyles(loginCss);
  return (
    <div className="login-page">
      <header className="uetheader">
        <div className="logo-container">
          <a href="/" aria-label="UET Taxila homepage">
            <img className="logoimage" src="/images/Logos/uettaxila_logo.png" alt="UET Taxila logo" />
          </a>
        </div>
        <div className="headertitle">
          <h1>University of Engineering and Technology, Taxila</h1>
          <nav className="headerquicklinks" aria-label="University quick links">
            {QUICK_LINKS.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
            ))}
          </nav>
        </div>
      </header>

      <main className="login-section">
        <section className="login-card" aria-labelledby="login-heading">
          <h2 className="pageheading" id="login-heading">Login</h2>
          <p className="login-subtitle">University of Engineering and Technology, Taxila</p>
          <form action="/Account/Login?ReturnUrl=%2fRegistrarOffice%2fPostsVacant" method="post">
            <div className="form-group">
              <label htmlFor="Email">Email</label>
              <input className="form-control" id="Email" name="Email" type="email"
                placeholder="Enter your email" autoComplete="username" required />
            </div>
            <div className="form-group">
              <label htmlFor="Password">Password</label>
              <input className="form-control" id="Password" name="Password" type="password"
                placeholder="Enter your password" autoComplete="current-password" required />
            </div>
            <div className="form-group">
              <button type="submit" className="login-button">Login</button>
            </div>
          </form>
        </section>
      </main>

      <footer className="uetfooter">
        <div className="bottomfooter">
          <ul>
            <li>&copy; 2026 University of Engineering and Technology, Taxila.</li>
            <li><a href="https://web.uettaxila.edu.pk/ContactUs/">Contact Us</a></li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
