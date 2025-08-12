import { FaTrash } from "react-icons/fa";
import type { FnIdType, ItemType } from "../types";
import { labelStyle } from "../utils";

type ItemProps = ItemType & {
  removeItem: FnIdType;
  changeItemStatus: FnIdType;
};

export const Item = ({ id, title, completed, removeItem, changeItemStatus }: ItemProps) => {
  return (
    <li className="single-item">
      <input
        type="checkbox"
        id={id}
        checked={completed}
        onChange={() => changeItemStatus(id)}
      />
      <label htmlFor={id} style={labelStyle(completed)}>{title}</label>
      <button className="remove-btn" onClick={() => removeItem(id)}>
        <FaTrash />
      </button>
    </li>
  );
};
