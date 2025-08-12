import ReactDOM from "react-dom/client";
import { App } from "./App";
import "./index.css";
import 'react-toastify/dist/ReactToastify.css';

const rootElement = document.getElementById("root");
if (rootElement) ReactDOM.createRoot(rootElement).render(<App />);
