function Footer() {
  return (
    <footer id="footer" className="footer">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-col">
          <h3>DermaCare Clinic</h3>
          <p>
            Advanced skin & aesthetic treatments with modern technology and expert care.
          </p>
        </div>

        {/* Services */}
        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li>Laser Treatment</li>
            <li>Acne & Scar</li>
            <li>Anti-Aging</li>
            <li>Skin Brightening</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4>Contact</h4>
          <p>📍 Mumbai, India</p>
          <p>📞 +91 9876543210</p>
          <p>🕒 Mon-Sat: 9 AM - 8 PM</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© 2026 DermaCare Clinic. All Rights Reserved.</p>
      </div>

    </footer>
  )
}

export default Footer