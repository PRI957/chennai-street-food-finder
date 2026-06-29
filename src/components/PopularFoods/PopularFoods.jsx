import "./PopularFoods.css";
import { foods } from "../../data/foods";
import FoodCard from "../FoodCard/FoodCard";

function PopularFoods({ search }) {

  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="popular-foods">
      <h2>Popular Near You</h2>

      <div className="food-grid">

        {filteredFoods.length > 0 ? (

          filteredFoods.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))

        ) : (

          <h3>No food found 😔</h3>

        )}

      </div>
    </section>
  );
}

export default PopularFoods;