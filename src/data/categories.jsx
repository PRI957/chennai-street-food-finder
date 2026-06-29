import {
  FaHamburger,
  FaIceCream,
  FaGlassMartiniAlt,
  FaLeaf,
} from "react-icons/fa";

import {
  GiFullPizza,
  GiHotMeal,
  GiChickenOven,
} from "react-icons/gi";

export const categories = [
  {
    id: 1,
    name: "South Indian",
    icon: GiHotMeal,
  },
  {
    id: 2,
    name: "Street Snacks",
    icon: FaHamburger,
  },
  {
    id: 3,
    name: "Drinks",
    icon: FaGlassMartiniAlt,
  },
  {
    id: 4,
    name: "Desserts",
    icon: FaIceCream,
  },
  {
    id: 5,
    name: "Non-Veg",
    icon: GiChickenOven,
  },
  {
    id: 6,
    name: "Veg",
    icon: FaLeaf,
  },
  {
    id: 7,
    name: "Fast Food",
    icon: GiFullPizza,
  },
];