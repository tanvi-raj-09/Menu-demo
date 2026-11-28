import { NavLink } from "react-router-dom";
import { menu } from "../../data/menu";

export default function CategoryNavigation() {
  return (
    <nav className="category-navigation" aria-label="Menu categories">
      {menu.map((category) => (
        <NavLink
          key={category.id}
          to={`/menu/${category.slug}`}
          className={({ isActive }) =>
            `category-nav-link ${isActive ? "active" : ""}`
          }
        >
          {category.name}
        </NavLink>
      ))}
    </nav>
  );
}