import "./Categories.css"
import { categories } from "../../data/categories";

function Categories(){
    return(
        <section className="categories">
            <h2>Explore by Category</h2>

            <div className="category-container">
                {categories.map((category) => {
                    const Icon = category.icon;

                    return(
                        <div className="category-card" key={category.id}>
                            <div className="icon">
                                <Icon />
                            </div>
                            <p>{category.name}</p>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}
export default Categories;