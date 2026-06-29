import "./FoodCard.css";

function FoodCard({ food }) {
  return (
    <div className="food-card">
      <img src={food.image} alt={food.name} />

      <div className="food-info">
        <h3>{food.name}</h3>

        <p>{food.shop}</p>

        <div className="food-details">
          ⭐ {food.rating}
          <span>📍 {food.distance}</span>
        </div>

        <div className="food-footer">
          <h4>₹{food.price}</h4>

          <button>View Details</button>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;