"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import CatalogSection from "./catalog-section";

export default function CatalogSlot() {
  const [target, setTarget] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const footer = document.querySelector(".iv-footer");
    if (!footer?.parentElement) return;
    const host = document.createElement("div");
    host.id = "iv-catalog-slot";
    footer.parentElement.insertBefore(host, footer);
    setTarget(host);
    return () => host.remove();
  }, []);

  return target ? createPortal(<CatalogSection />, target) : null;
}
