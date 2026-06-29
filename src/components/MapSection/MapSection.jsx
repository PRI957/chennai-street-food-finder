import "./MapSection.css"
import mapImage from "../../assets/Images/map.png";

function MapSection() {
    return(
        <section className="map-section">
            <div className="map-container">
                <div className="map-left">
                    <h2>Food Around You</h2>
                    <img src={mapImage} alt="Map" />
                </div>
                <div className="map-right">
                    <h3>📍 Nearby Food Spots</h3>
                    <p>Discover delicious food around your location.</p>

                    <div className="location-card">
                        <h4>🍛 Rameshwaram Cafe</h4>
                        <p>⭐ 4.8</p>
                        <p>📍 0.8 km away</p>
                    </div>
                    <div className="location-card">
                        <h4>🥤 Famous Jigarthanda</h4>
                        <p>⭐ 4.9</p>
                        <p>📍 1.2 km away</p>
                        {/* <button className="route-btn">Get Route</button> */}
                    </div>
                    <div className="location-card">
                        <h4>🍟 Marina Bajji Stall</h4>
                        <p>⭐ 4.7</p>
                        <p>📍 1.8 km away</p>
                    </div>
                </div> 
            </div>
        </section>
    )
}

export default MapSection;