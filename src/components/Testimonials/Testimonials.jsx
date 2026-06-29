import "./Testimonials.css";

const reviews = [
  {
    id: 1,
    name: "Ananya Iyer",
    role: "Food Blogger",
    review:
      "I discovered some amazing hidden food stalls through this app. The recommendations were spot on!",
  },
  {
    id: 2,
    name: "Rahul Kumar",
    role: "Software Engineer",
    review:
      "The nearby food suggestions are very accurate. I use it almost every weekend.",
  },
  {
    id: 3,
    name: "Priya S",
    role: "Traveler",
    review:
      "Perfect for exploring Chennai's street food culture. Loved the UI and experience.",
  },
];

function Testimonials() {
  return (
    <section className="testimonials">
      <h2>What Food Lovers Say</h2>
      <p>Real reviews from our happy users.</p>

      <div className="testimonial-grid">
        {reviews.map((review) => (
          <div className="testimonial-card" key={review.id}>
            <div className="avatar">
              {review.name.charAt(0)}
            </div>

            <h3>{review.name}</h3>
            <span>{review.role}</span>

            <p>"{review.review}"</p>

            <div className="stars">
              ⭐⭐⭐⭐⭐
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;