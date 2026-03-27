import { useScrollspy } from "@/hooks/useScrollspy";
import { useRef, useEffect, useState } from "react";

interface Chapter {
  id: string;
  label: string;
}

interface ChapterNavProps {
  chapters: Chapter[];
}

export function ChapterNav({ chapters }: ChapterNavProps) {
  const sectionIds = chapters.map((c) => c.id);
  const { activeId, scrollTo } = useScrollspy(sectionIds, 140);
  const navRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show nav after scrolling past hero (roughly 600px)
      setIsVisible(window.scrollY > 500);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-scroll the nav to keep active tab visible
  useEffect(() => {
    if (!navRef.current || !activeId) return;
    const activeEl = navRef.current.querySelector(`[data-chapter="${activeId}"]`);
    if (activeEl) {
      activeEl.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }, [activeId]);

  return (
    <div
      className="editions-chapter-nav"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(-12px)",
        transition: "opacity 250ms cubic-bezier(0.22, 1, 0.36, 1), transform 250ms cubic-bezier(0.22, 1, 0.36, 1)",
        pointerEvents: isVisible ? "auto" : "none",
      }}
    >
      <div className="container">
        <nav
          ref={navRef}
          className="flex overflow-x-auto scrollbar-thin gap-1 py-1 -mx-1"
          aria-label="Chapter navigation"
        >
          {chapters.map((chapter) => (
            <button
              key={chapter.id}
              data-chapter={chapter.id}
              onClick={() => scrollTo(chapter.id)}
              className={`editions-chapter-nav-item flex-shrink-0 ${
                activeId === chapter.id ? "active" : ""
              }`}
              aria-current={activeId === chapter.id ? "true" : undefined}
            >
              {chapter.label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
