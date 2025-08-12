import type { HTMLAttributes } from "react";
import type { FnIdType, ItemType } from "../types";
import { Item } from "./item";

type ItemsProps = HTMLAttributes<HTMLUListElement> & {
  items: ItemType[];
  removeItem: FnIdType;
  changeItemStatus: FnIdType;
};

export const Items = ({
  items,
  removeItem,
  changeItemStatus,
  ...props
}: ItemsProps) => {
  return (
    <ul className="items" {...props}>
      {items.map((item) => (
        <Item
          key={item.id}
          {...item}
          removeItem={removeItem}
          changeItemStatus={changeItemStatus}
        />
      ))}
    </ul>
  );
};
