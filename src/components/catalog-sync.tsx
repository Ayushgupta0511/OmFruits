"use client";
import { useEffect } from "react";
import { refreshCatalog } from "@/lib/catalog";

/** Keeps prices and stock in step with the Google Sheet while the site is open. */
export function CatalogSync() {
  useEffect(() => {
    refreshCatalog();
    const onVisible = () => {
      if (document.visibilityState === "visible") refreshCatalog();
    };
    document.addEventListener("visibilitychange", onVisible);
    const timer = window.setInterval(onVisible, 120_000);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.clearInterval(timer);
    };
  }, []);
  return null;
}
