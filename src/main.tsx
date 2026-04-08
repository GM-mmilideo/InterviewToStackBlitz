import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./index.css";
import config from "@arcgis/core/config.js";

config.portalUrl = "https://geomarvel.maps.arcgis.com/sharing";
config.apiKey = import.meta.env.VITE_APP_API_KEY

console.log(config, import.meta.env.VITE_APP_API_KEY)

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
