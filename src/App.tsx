import { ToastContainer } from "react-toastify";
import { Form } from "./components/form";
import { Items } from "./components/items";
import { CONTENT } from "./constants";
import { useItems } from "./hooks";

export const App = () => {
  const { items, addItem, removeItem, changeItemStatus } = useItems();

  return (
    <main>
      <section className="section-center">
        <h4 className="title">{CONTENT.title}</h4>
        <Form onSubmit={addItem} />
        <Items
          items={items}
          removeItem={removeItem}
          changeItemStatus={changeItemStatus}
        />
      </section>
      <ToastContainer position="bottom-right" />
    </main>
  );
};
