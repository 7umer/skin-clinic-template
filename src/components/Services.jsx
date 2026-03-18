function Services() {

  const services = [
    {
      title: "Laser Skin Treatment",
      desc: "Advanced laser technology for flawless, smooth and radiant skin."
    },
    {
      title: "Acne & Scar Treatment",
      desc: "Effective solutions to reduce acne, scars and pigmentation."
    },
    {
      title: "Anti-Aging Solutions",
      desc: "Reduce wrinkles, fine lines and restore youthful glowing skin."
    },
    {
      title: "Skin Brightening",
      desc: "Enhance your natural glow with safe and effective treatments."
    },
    {
      title: "Chemical Peels",
      desc: "Deep exfoliation to improve texture, tone and skin clarity."
    },
    {
      title: "Hair Reduction Laser",
      desc: "Long-lasting laser hair reduction for smooth skin."
    }
  ]

  return (
    <section id="services" className="services fade-up">

      <span className="section-badge">Our Treatments</span>
      <h2>Advanced Skin & Aesthetic Services</h2>

      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="#d7da01e4">
                <path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5L12 2z"/>
                <path d="M19 13l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z"/>
                <path d="M5 13l.8 2.2L8 16l-2.2.8L5 19l-.8-2.2L2 16l2.2-.8L5 13z"/>
              </svg>
            </div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>

    </section>
  )
}

export default Services