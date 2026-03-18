function Hero() {
  return (
    <section id="home" className="hero">

      {/* ADDED: small top badge */}
      <div className="hero-badge">
         Advanced Skin & Hair Care Clinic
      </div>

      <h1>
        Reveal Your Natural Glow <br /> With Expert Skin Care
      </h1>

      <p>
        Personalized treatments by certified dermatologists using modern technology.
        Safe, effective, and trusted by thousands.
      </p>

      <div className="hero-buttons">
        <a href="#appointment">
          <button className="btn">Book Appointment</button>
        </a>

        {/* ADDED EXTRA: secondary button */}
        <a href="#services">
          <button className="btn-outline">View Services</button>
        </a>
      </div>

      {/* UPDATED: trust section */}
      <div className="hero-trust">
        <span>⭐</span> 4.9 Rating • 2000+ Happy Clients • Certified Dermatologists
      </div>

    </section>
  )
}

export default Hero