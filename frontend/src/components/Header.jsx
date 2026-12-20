import { useState } from 'react';
import { Link } from 'react-router-dom';

// Same HTML structure and CSS classes as the original header.
// "menuOpen" replaces Bootstrap's jQuery code for the phone menu button.
function Header({ settings }) {
  const [menuOpen, setMenuOpen] = useState(false);

  if (!settings) return <div className="uetheader"></div>; // data not loaded yet

  return (
    <div className="uetheader">
      <div className="col-md-1 col-sm-1 col-xs-12 center header-logo-column">
        <Link className="navbar-brand" to="/">
          <img className="logoimage" src={settings.logo} width="120" alt="Alumni Association logo" />
        </Link>
      </div>
      <div className="col-md-11 col-sm-11 col-xs-12 headertitle">
        <h2>{settings.associationName}</h2>
        <h2>{settings.universityName}</h2>
      </div>
      <div className="clearfix">&nbsp;</div>
      <div className="col-md-12 col-sm-12 col-xs-12 menudiv">
        <nav className="navbar navbar-default">
          <div className="container-fluid">
            <div className="navbar-header">
              <button type="button" className="navbar-toggle" onClick={() => setMenuOpen(!menuOpen)}>
                <span className="icon-bar"></span>
                <span className="icon-bar"></span>
                <span className="icon-bar"></span>
              </button>
            </div>
            <div className={menuOpen ? 'collapse navbar-collapse in' : 'collapse navbar-collapse'} id="myNavbar">
              <ul className="nav navbar-nav">
                {settings.navLinks.map((link) => (
                  <li className="dropdown" key={link.path}>
                    <Link to={link.path} onClick={() => setMenuOpen(false)}>{link.text} </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}

export default Header;
