import type { MenuItem as MenuItemType } from "../../types/menu";

interface Props {
  item: MenuItemType;
}

export default function MenuItem({ item }: Props) {
  return (
    <article className="menu-item">
      <div className="menu-item-image">
        {item.image && (
          <img src={item.image} alt={item.name} />
        )}
      </div>

      <div className="menu-item-content">
        <div className="menu-item-heading">
          <h3>{item.name}</h3>
          <span className="menu-item-price">
            ₹{item.price}
          </span>
        </div>

        <p>{item.description}</p>
      </div>
    </article>
  );
}