import React from 'react';

export function Footer() {
  return (
    <footer>
      <span>
        <img className="logo-d" src="assets/Asset_103.png" alt="أكاديمية خطوة" width="42" height="56" loading="lazy" />
        <img className="logo-l" src="assets/Asset_42.png" alt="أكاديمية خطوة" width="42" height="56" loading="lazy" />
      </span>
      <div className="footer-socials">
        <a href="https://www.facebook.com/eslamyf" target="_blank" rel="noreferrer" aria-label="Facebook"><i className="fa-brands fa-facebook-f"></i></a>
        <a href="https://www.linkedin.com/in/eslamyf" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
        <a href="https://wa.me/201028103634" target="_blank" rel="noreferrer" aria-label="WhatsApp"><i className="fa-brands fa-whatsapp"></i></a>
      </div>
      <div className="footer-credit">
        <span>Developed by Eslam Yasser &amp; Henwa Ahmed</span>
        <a href="tel:01028103734">01028103734</a>
      </div>
      <small>Your Way To Success © {new Date().getFullYear()}</small>
    </footer>
  );
}

export default Footer;
