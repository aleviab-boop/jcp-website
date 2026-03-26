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
 * Standalone hero image for right-column use (no background, just an <img>).
 */
export function HeroImageRight({ pageKey, alt = "", className = "" }: { pageKey: string; alt?: string; className?: string }) {
  const imageUrl = heroImages[pageKey];
  if (!imageUrl) return null;
  return (
    <img
      src={imageUrl}
      alt={alt}
      className={`w-full h-full object-cover rounded-2xl shadow-2xl ${className}`}
      loading="lazy"
    />
  );
}
