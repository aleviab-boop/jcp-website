import { heroImages } from "@/lib/heroImages";

interface HeroImageProps {
  pageKey: string;
  children: React.ReactNode;
  className?: string;
  /** Overlay opacity 0–100, default 60 */
  overlayOpacity?: number;
}

/**
 * Wraps a hero section with the matching CDN hero image as a full-bleed background.
 * The image is right-aligned so text content on the left stays readable.
 */
export function HeroImage({ pageKey, children, className = "", overlayOpacity = 55 }: HeroImageProps) {
  const imageUrl = heroImages[pageKey];

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Background image - right side */}
      {imageUrl && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${imageUrl})` }}
            aria-hidden="true"
          />
          {/* Gradient overlay: strong on left (for text), fades to transparent on right */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to right, rgba(10,15,40,${overlayOpacity / 100}) 0%, rgba(10,15,40,${(overlayOpacity - 15) / 100}) 45%, rgba(10,15,40,0.15) 100%)`,
            }}
            aria-hidden="true"
          />
        </>
      )}
      {/* Content sits above the background */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * Standalone hero image for right-column use.
 * ratio prop controls the aspect ratio:
 *   "16:5"  → 1184×370px banner  (corner radius 32px)
 *   "5:4"   → 580×464px card     (corner radius 32px)
 *   "3:2"   → standard landscape (corner radius 24px)
 *   "1:1"   → square             (corner radius 24px)
 */
export function HeroImageRight({
  pageKey,
  alt = "",
  className = "",
  ratio = "5:4",
}: {
  pageKey: string;
  alt?: string;
  className?: string;
  /** Jio design system image ratio — controls aspect ratio and corner radius */
  ratio?: "16:5" | "5:4" | "3:2" | "1:1";
}) {
  const imageUrl = heroImages[pageKey];
  if (!imageUrl) return null;

  const ratioMap: Record<string, { aspect: string; radius: string }> = {
    "16:5": { aspect: "1184 / 370", radius: "32px" },
    "5:4":  { aspect: "5 / 4",     radius: "32px" },
    "3:2":  { aspect: "3 / 2",     radius: "24px" },
    "1:1":  { aspect: "1 / 1",     radius: "24px" },
  };

  const { aspect, radius } = ratioMap[ratio] ?? ratioMap["5:4"];

  return (
    <div
      style={{ aspectRatio: aspect, borderRadius: radius, overflow: "hidden" }}
      className={`w-full shadow-2xl ${className}`}
    >
      <img
        src={imageUrl}
        alt={alt}
        className="w-full h-full object-cover"
        loading="lazy"
      />
    </div>
  );
}

/**
 * Wide banner image — 16:5 ratio (1184×370px), 32px corner radius.
 * Use for full-width section banners.
 */
export function HeroBanner({ pageKey, alt = "", className = "" }: { pageKey: string; alt?: string; className?: string }) {
  const imageUrl = heroImages[pageKey];
  if (!imageUrl) return null;
  return (
    <div
      style={{ aspectRatio: "1184 / 370", borderRadius: "32px", overflow: "hidden" }}
      className={`w-full shadow-lg ${className}`}
    >
      <img src={imageUrl} alt={alt} className="w-full h-full object-cover" loading="lazy" />
    </div>
  );
}
