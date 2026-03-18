function Appointment() {
  return (
    <section id="appointment" className="appointment fade-up">

      <div className="appointment-container">

        <div className="appointment-text">
          <span className="section-badge">Book Now</span>
          <h2>Schedule Your Skin Consultation</h2>
          <p>
            Get expert advice from certified dermatologists using advanced
            technology for safe and effective treatments.
          </p>
        </div>

        <form className="appointment-form">

          <div className="form-group">
            <input type="text" placeholder="Your Name" required />
          </div>

          <div className="form-group">
            <input type="tel" placeholder="Phone Number" required />
          </div>

          <div className="form-group">
            <select required>
              <option value="">Select Treatment</option>
              <option>Laser Skin Treatment</option>
              <option>Acne & Scar Treatment</option>
              <option>Anti-Aging Solutions</option>
              <option>Skin Brightening</option>
            </select>
          </div>

          <div className="form-group">
            <textarea placeholder="Your Message" rows="4"></textarea>
          </div>

          <button className="btn">Book Appointment</button>

        </form>

      </div>

    </section>
  )
}

export default Appointment