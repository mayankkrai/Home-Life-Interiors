import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import SiteRouter from "./SiteRouter";
import "./index.css";
import "./studio.css";

const rootElement = document.getElementById("root");
const app = (
  <React.StrictMode>
    <SiteRouter path={window.location.pathname} />
  </React.StrictMode>
);

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}

// Track direct WhatsApp links. ConsultationForm already reports its own conversion.
document.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.button !== 0) return;

  const link = event.target?.closest?.("a[href]");
  if (!link || link.origin !== "https://wa.me" || link.pathname !== "/918796359302") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: "AW-18148588604/fdtDCMX8kdAdELz49c1D",
    });
  }
});
