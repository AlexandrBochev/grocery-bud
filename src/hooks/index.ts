import { useState, type FormEvent } from "react";
import { toast } from "react-toastify";
import {
  ERROR_MESSAGES,
  INPUT_NAME,
  ITEMS_KEY,
  SUCCESS_MESSAGES,
} from "../constants";
import type { IdType, ItemType } from "../types";
import {
  changeItemStatusById,
  createItem,
  createMessage,
  getItemTitle,
  getLocalStorageItems,
  removeItemById,
  setLocalStorageItems,
} from "../utils";

export const useItems = () => {
  const [items, setItems] = useState<ItemType[]>(getLocalStorageItems(ITEMS_KEY));

  // Add a new item
  const addItem = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const title = formData.get(INPUT_NAME) as string;
    if (title) {
      const newItems = [...items, createItem(title)];
      setItems(newItems);
      setLocalStorageItems(ITEMS_KEY, newItems);
      toast.success(createMessage(title, SUCCESS_MESSAGES.itemAdded));
    } else {
      toast.error(ERROR_MESSAGES.emptyInput);
    }
    e.currentTarget.reset();
  };

  // Remove an item
  const removeItem = (id: IdType) => {
    const newItems = removeItemById(id, items);
    setItems(newItems);
    setLocalStorageItems(ITEMS_KEY, newItems);
    toast.warning(
      createMessage(getItemTitle(id, items), SUCCESS_MESSAGES.itemDeleted)
    );
  };

  // Change item status
  const changeItemStatus = (id: IdType) => {
    const newItems = changeItemStatusById(id, items);
    setItems(newItems);
    setLocalStorageItems(ITEMS_KEY, newItems);
    toast.info(
      createMessage(getItemTitle(id, items), SUCCESS_MESSAGES.itemUpdated)
    );
  };

  return { items, addItem, removeItem, changeItemStatus };
};
