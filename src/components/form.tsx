import type { FormHTMLAttributes } from "react";
import { CONTENT, INPUT_NAME } from "../constants";

type FormProps = FormHTMLAttributes<HTMLFormElement>;

export const Form = ({ ...props }: FormProps) => {
  return (
    <form {...props} className="form-control">
      <input
        type="text"
        name={INPUT_NAME}
        className="form-input"
        placeholder={CONTENT.addItem}
      />
      <button type="submit" className="btn">
        {CONTENT.addItem}
      </button>
    </form>
  );
};
