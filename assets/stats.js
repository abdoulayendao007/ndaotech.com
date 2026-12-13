"use strict";
// Statistiques de visite anonymes et sans cookies (GoatCounter), seulement sur ndaotech.com.
(() => {
  if (location.hostname !== "ndaotech.com" && location.hostname !== "www.ndaotech.com") return;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://ndaotech.goatcounter.com/count");
  document.head.appendChild(s);
})();
