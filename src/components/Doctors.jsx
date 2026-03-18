function Doctors() {

  const doctors = [
    {
      name: "Dr. Ananya Mehta",
      degree: "MD Dermatology",
      exp: "12+ Years Experience",
      img: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      name: "Dr. Rahul Verma",
      degree: "MBBS, DDVL",
      exp: "10+ Years Experience",
      img: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      name: "Dr. Sneha Kapoor",
      degree: "MD Aesthetic Medicine",
      exp: "8+ Years Experience",
      img: "https://randomuser.me/api/portraits/women/68.jpg"
    }
  ]

  return (
    <section id="doctors" className="doctors fade-up">

      <span className="section-badge">Our Experts</span>
      <h2>Meet Our Skin Specialists</h2>

      <div className="doctors-grid">
        {doctors.map((doc, index) => (
          <div className="doctor-card" key={index}>

            <div className="doctor-img">
              <img src={doc.img} alt={doc.name} />
            </div>

            <h3>{doc.name}</h3>
            <p className="degree">{doc.degree}</p>
            <p className="exp">{doc.exp}</p>

            <button className="btn-outline">Book Appointment</button>

          </div>
        ))}
      </div>

    </section>
  )
}

export default Doctors