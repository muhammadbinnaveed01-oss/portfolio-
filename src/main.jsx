import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { IconContext } from 'react-icons'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <IconContext.Provider
        value={{ attr: { "aria-hidden": "true", focusable: "false" } }}
      >
        <App />
      </IconContext.Provider>
    </BrowserRouter>
  </StrictMode>,
)
