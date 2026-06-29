import "./Hero.css";
import heroImage from "../../assets/Images/hero.jpeg"

function Hero({ search, setSearch}){
    return(
        <section className="hero">
            <div className="hero-content">
                <h1>Discover Chennai's Best Street Food Near You 🍜</h1>
                <p>Explore hidden food gems, local favorites, and authentic street food around your location.</p>

                <div className="search-box">
                    <input 
                        type="text"
                        placeholder="Search for Dosa, Parotta, Jigarthanda..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <button className="search-btn">
                        Search
                    </button>

                    <button className="location-btn">
                        📍 Current Location
                    </button>
                </div>

                <div className="popular-tags">
                    <span>Dosa</span>
                    <span>Parotta</span>
                    <span>Jigarthanda</span>
                    <span>Bajji</span>
                    <span>Idli</span>
                </div>
            </div>

            <div className="hero-image">
                <img src={heroImage} alt="Street Food" />
            </div>
        </section>
    )
}

export default Hero;
