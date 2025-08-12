export type ItemType = {
  id: string;
  title: string;
  completed: boolean;
};
export type IdType = ItemType["id"];
export type TitleType = ItemType["title"];
export type CompletedType = ItemType["completed"];
export type FnIdType = (id: IdType) => void;
