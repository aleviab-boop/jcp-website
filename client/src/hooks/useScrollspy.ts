import { useState, useEffect, useCallback } from "react";

export function useScrollspy(sectionIds: string[], offset = 120) {
  const [activeId, setActiveId] = useState<string>("");

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY + offset;
    let current = "";

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (scrollY >= top && scrollY < bottom) {
          current = id;
        }
      }
    }

    // If we're at the bottom of the page, highlight the last section
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
      current = sectionIds[sectionIds.length - 1] || "";
    }

    setActiveId(current);
  }, [sectionIds, offset]);

  useEffect(() => {
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.offsetTop - offset + 1;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }, [offset]);

  return { activeId, scrollTo };
}
