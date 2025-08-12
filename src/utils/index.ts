import { nanoid } from "nanoid";
import type { CompletedType, IdType, ItemType, TitleType } from "../types";

export const createMessage = (item: TitleType, content: string) => {
  return `"${item}" ${content}`;
};

export const createItem = (title: TitleType): ItemType => {
  return { id: nanoid(), title, completed: false };
};

export const labelStyle = (isChecked: CompletedType) => {
  return { textDecoration: isChecked ? "line-through" : "none" };
};

export const getLocalStorageItems = (ITEMS_KEY: string) => {
  const items = localStorage.getItem(ITEMS_KEY);
  return items ? JSON.parse(items) : [];
};

export const setLocalStorageItems = (ITEMS_KEY: string, items: ItemType[]) => {
  localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
};

export const getItemTitle = (id: IdType, items: ItemType[]) => {
  const item = items.find((item) => item.id === id);
  return item ? item.title : "";
};

export const removeItemById = (id: IdType, items: ItemType[]) => {
  return items.filter((item) => item.id !== id);
};

export const changeItemStatusById = (id: IdType, items: ItemType[]) => {
  return items.map((item) =>
    item.id === id ? { ...item, completed: !item.completed } : item
  );
};
