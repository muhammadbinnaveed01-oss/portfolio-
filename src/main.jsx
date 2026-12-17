import { StrictMode } from "react";
import { hydrateRoot, createRoot } from "react-dom/client";
import { IconContext } from "react-icons";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";

// A tab opened before a deploy can still request the previous route chunks.
window.addEventListener("vite:preloadError", (event) => {
  if (!navigator.onLine || !/fetch|import|load/i.test(event.payload?.message || "")) return;
  if ([...document.querySelectorAll("input:not([type=range]):not([type=hidden]),textarea")].some(field => field.value)) return;
  try {
    const key = "portfolio:last-chunk-reload";
    if (Date.now() - Number(sessionStorage.getItem(key)) < 60000) return;
    sessionStorage.setItem(key, String(Date.now()));
  } catch {
    // Without storage there is no reliable loop guard.
    return;
  }
  event.preventDefault();
  window.location.reload();
});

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
