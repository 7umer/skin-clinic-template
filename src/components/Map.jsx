function Map() {
  return (
    <section className="map">

      <div className="map-container">

        {/* Left Info */}
        <div className="map-info">
          <span className="section-badge">Visit Us</span>
          <h2>Find Our Clinic Easily</h2>
          <p>
            Located in the heart of the city with easy access and modern
            facilities for all your skin care needs.
          </p>

          <div className="map-details">
            <p>📍 Mumbai, India</p>
            <p>📞 +91 9876543210</p>
            <p>🕒 Mon - Sat: 9 AM - 8 PM</p>
          </div>
        </div>

        {/* Map */}
        <div className="map-frame">
          <iframe
            src="https://maps.google.com/maps?q=Mumbai%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

      </div>

    </section>
  )
}

export default Map