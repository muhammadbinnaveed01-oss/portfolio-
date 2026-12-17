import { StrictMode } from "react";
import { hydrateRoot, createRoot } from "react-dom/client";
import { IconContext } from "react-icons";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";

const app = (
  <StrictMode>
    <BrowserRouter>
      <IconContext.Provider
        value={{ attr: { "aria-hidden": "true", focusable: "false" } }}
      >
        <App />
      </IconContext.Provider>
    </BrowserRouter>
  </StrictMode>
);

const root = document.getElementById("root");
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
