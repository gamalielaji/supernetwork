import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import { GraphProvider } from "./context/GraphContext";
import { SimEventBusProvider } from "./context/SimEventBus";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <GraphProvider>
        <SimEventBusProvider>
          <App />
        </SimEventBusProvider>
      </GraphProvider>
    </HashRouter>
  </StrictMode>
);
