import { useState } from "react";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Categories from "./components/Categories/Categories";
import PopularFoods from "./components/PopularFoods/PopularFoods";
import MapSection from "./components/MapSection/MapSection";
import FeaturedStall from "./components/FeaturedStall/FeaturedStall";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";
import "./App.css";

function App() {

  const [search, setSearch] = useState("");

  return (
    <div>

      <Navbar />

      <Hero
        search={search}
        setSearch={setSearch}
      />

      <Categories />

      <PopularFoods
        search={search}
      />

      <MapSection />

      <FeaturedStall />

      <Testimonials />

      <Footer />

    </div>
  );
}

export default App;