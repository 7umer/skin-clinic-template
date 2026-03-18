import { FaStar } from "react-icons/fa";

function Testimonials() {

  const reviews = [
    {
      name: "Priya Sharma",
      text: "Amazing results! My skin feels brighter and healthier after the treatment. Highly recommended clinic.",
    },
    {
      name: "Rahul Verma",
      text: "Very professional doctors and modern equipment. The laser treatment was completely painless.",
    },
    {
      name: "Sneha Reddy",
      text: "Clean clinic, friendly staff and great results. I saw visible improvement in my acne.",
    }
  ]

  return (
    <section className="testimonials fade-up">

      <span className="section-badge">Testimonials</span>
      <h2>What Our Patients Say</h2>

      <div className="reviews-grid">
        {reviews.map((rev, index) => (
          <div className="review-card" key={index}>

            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="star" />
              ))}
            </div>

            <p>"{rev.text}"</p>

            <h4>{rev.name}</h4>

          </div>
        ))}
      </div>

    </section>
  )
}

export default Testimonials