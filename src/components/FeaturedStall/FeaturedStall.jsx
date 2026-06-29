import "./FeaturedStall.css";
import stallImage from "../../assets/Images/featured-stall.jpeg";

function FeaturedStall() {
  return (
    <section className="featured-stall">
      <div className="featured-container">

        <div className="featured-image">
          <img src={stallImage} alt="Featured Stall" />
        </div>

        <div className="featured-content">

          <span className="badge">⭐ Editor's Choice</span>

          <h2>The Legendary Sowcarpet Murukku Sandwich</h2>

          <p>
            Serving authentic street food lovers for over 30 years.
            Crispy, flavorful, and one of Chennai's must-visit food spots.
          </p>

          <div className="stall-info">

            <div>
              <h4>⭐ Rating</h4>
              <p>4.9</p>
            </div>

            <div>
              <h4>⏰ Wait Time</h4>
              <p>10-15 mins</p>
            </div>

            <div>
              <h4>🕒 Hours</h4>
              <p>4 PM - 10 PM</p>
            </div>

          </div>

          <div className="stall-buttons">
            <button className="visit-btn">Visit Now</button>
            <button className="share-btn">Share</button>
          </div>

        </div>

      </div>
    </section>
  );
}

export default FeaturedStall;