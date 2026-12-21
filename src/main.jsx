import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./app/App.jsx";
import { i18nReady } from "./i18n/index.js";
import "./styles/index.css";

i18nReady.then(() => {
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}).catch((error) => {
  console.error("Application initialization failed:", error);
});