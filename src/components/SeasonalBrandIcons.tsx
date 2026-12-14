import { useEffect } from "react";
import { isChristmasBrand } from "@/lib/seasonalBrand";

export default function SeasonalBrandIcons() {
  useEffect(() => {
    const prefix = isChristmasBrand() ? "/christmas-" : "/";
    document.querySelectorAll<HTMLLinkElement>('link[rel="icon"], link[rel="apple-touch-icon"]').forEach(link => {
      const name = link.getAttribute("href")?.split("/").pop()?.replace(/^christmas-/, "");
      if (name) link.href = prefix + name;
    });
  }, []);
  return null;
}
