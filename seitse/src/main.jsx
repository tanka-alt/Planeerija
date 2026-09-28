// main.jsx – äpi käivitus: router, andmete Provider ja tõlked
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import EelarveContextProvider from "./context/EelarveContextProvider";
import "./i18n";
import "./styles/muutujad.css";
import "./styles/yldine.css";
import "./styles/komponendid.css";
import "./styles/lehed.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <EelarveContextProvider>
        <App />
      </EelarveContextProvider>
    </BrowserRouter>
  </StrictMode>,
)
