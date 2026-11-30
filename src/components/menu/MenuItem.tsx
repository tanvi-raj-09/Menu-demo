import { Check } from "lucide-react";
import type { MenuItem as MenuItemType } from "../../types/menu";
import { useOrder } from "../../context/OrderContext";

interface Props {
  item: MenuItemType;
}

export default function MenuItem({ item }: Props) {
  const { order, addItem } = useOrder();

  const isAdded = order.some(
    (entry) => entry.item.id === item.id
  );

  return (
    <button
      type="button"
      className={`menu-item menu-item-button ${isAdded ? "is-added" : ""}`}
      onClick={() => addItem(item)}
      aria-label={`${isAdded ? "Already added" : "Add"} ${item.name} to your order list`}
    >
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

        <span className="menu-item-action">
          {isAdded ? (
            <>
              <Check size={13} />
              Added to your list
            </>
          ) : (
            "＋ Add to your list"
          )}
        </span>
      </div>
    </button>
  );
}