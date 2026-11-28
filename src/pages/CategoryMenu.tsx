import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import CategoryNavigation from "../components/menu/CategoryNavigation";
import { menu } from "../data/menu";
import MenuList from "../components/menu/MenuList";

export default function CategoryMenu() {
  const { category } = useParams < { category: string } > ();

  const currentCategory = menu.find(
    (item) => item.slug === category
  );

  if (!currentCategory) {
    return (
      <main className="page-shell">
        <h1>Category not found</h1>
        <Link to="/">Back to categories</Link>
      </main>
    );
  }

  return (
    <main className="page-shell menu-page">
      <header className="brand-header menu-navbar">
        <Link to="/" className="nav-back-link" aria-label="Back to categories">
          <ArrowLeft size={21} />
        </Link>

        <h1>MORROW</h1>
        <p>COFFEE · KITCHEN · SLOW LIVING</p>
      </header>

      <div className="header-divider" />

      <section className="menu-category-section">
        <div className="menu-category-heading">
          <span className="menu-category-number">
            {currentCategory.id}.
          </span>
          <h2>{currentCategory.name}</h2>
        </div>

        <CategoryNavigation />

        <MenuList items={currentCategory.items} />
      </section>
    </main>
  );
}