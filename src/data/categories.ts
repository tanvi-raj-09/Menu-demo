import { Coffee, CupSoda, Leaf, Sandwich, Soup, CakeSlice } from "lucide-react";

export const categories = [
  {
    id: 1,
    slug: "hot-beverages",
    name: "Hot Beverages",
    image: "/images/categories/Hot Beverage.jpg",
    Icon: Coffee,
  },
  {
    id: 2,
    slug: "cold-beverages",
    name: "Cold Beverages",
    image: "/images/categories/Cold Beverage.jpg",
    Icon: CupSoda,
  },
  {
    id: 3,
    slug: "non-coffee",
    name: "Non-Coffee",
    image: "/images/categories/matcha.jpg",
    Icon: Leaf,
  },
  {
    id: 4,
    slug: "sandwiches-burgers",
    name: "Sandwiches\n& Burgers",
    image: "/images/categories/Sandwich & Burger.jpg",
    Icon: Sandwich,
  },
  {
    id: 5,
    slug: "pasta-mains",
    name: "Pasta & Mains",
    image: "/images/categories/Pasta.png",
    Icon: Soup,
  },
  {
    id: 6,
    slug: "desserts-pastry",
    name: "Desserts\n& Pastry",
    image: "/images/categories/Dessert.jpg",
    Icon: CakeSlice,
  },
];
