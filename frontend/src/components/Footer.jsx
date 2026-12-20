// Footer text, links and icons all come from the database (/api/settings).
function FooterLinks({ title, links }) {
  return (
    <div className="col-lg-3 col-md-3 col-sm-6 col-xs-12 footerlinkitems compact-footer-column">
      <h3>{title}</h3>
      <ul>
        {links.map((link) => (
          <li key={link.text}>
            {link.newTab ? (
              <a href={link.url} target="_blank" rel="noopener noreferrer">{link.text}</a>
            ) : (
              <a href={link.url}>{link.text}</a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Footer({ settings }) {
  if (!settings) return null;

  return (
    <div className="uetfooter">
      <div className="container">
        <div className="row">
          <div className="col-lg-3 col-md-3 col-sm-6 col-xs-12 footer-contact-column">
            <h3>{settings.contactTitle}</h3>
            <address>
              {settings.contactPerson}<br />
              Email: <a href={`mailto:${settings.email}`}>{settings.email}</a><br />
              Phone: {settings.phone}
            </address>
          </div>

          <FooterLinks title={settings.quickLinksTitle} links={settings.quickLinks} />
          <FooterLinks title={settings.externalLinksTitle} links={settings.externalLinks} />

          <div className="col-lg-3 col-md-3 col-sm-6 col-xs-12 footer-social-column">
            <h3>{settings.socialTitle}</h3>
            <ul className="socialiconsmain">
              {settings.socialLinks.map((social) => (
                <li key={social.name} style={{ backgroundColor: social.color }}>
                  <a href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                    <i className={social.iconClass}></i>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row center footer-copyright">{settings.copyrightText}</div>
      </div>
    </div>
  );
}

export default Footer;
