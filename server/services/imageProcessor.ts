import { generateImage } from "../_core/imageGeneration";
import { storagePut } from "../storage";
import { generateImageDescription } from "./aiContentGenerator";

/**
 * Image processing and generation service
 */

export interface ProcessedImage {
  url: string;
  key: string;
  altText: string;
  width?: number;
  height?: number;
  sourceUrl?: string;
  generated: boolean;
}

export interface ImageGenerationRequest {
  context: string;
  title: string;
  style?: "professional" | "modern" | "minimal" | "vibrant";
  aspectRatio?: "16:9" | "4:3" | "1:1" | "3:2";
}

/**
 * Generate an image for content that cannot be licensed
 */
export async function generateContentImage(
  request: ImageGenerationRequest
): Promise<ProcessedImage> {
  try {
    const styleDescriptions: Record<string, string> = {
      professional:
        "professional, corporate, clean, modern design with subtle gradients",
      modern: "contemporary, sleek, minimalist with bold colors",
      minimal: "simple, clean, flat design with limited color palette",
      vibrant: "colorful, energetic, dynamic with rich colors and patterns",
    };

    const aspectDescriptions: Record<string, string> = {
      "16:9": "widescreen landscape format",
      "4:3": "standard landscape format",
      "1:1": "square format",
      "3:2": "horizontal landscape format",
    };

    const style = request.style || "professional";
    const aspectRatio = request.aspectRatio || "16:9";

    const prompt = `Create a ${styleDescriptions[style]} image for e-commerce content. 
Title: ${request.title}
Context: ${request.context}
Format: ${aspectDescriptions[aspectRatio]}
Make it relevant to e-commerce, SaaS, or business context.`;

    const { url: imageUrl } = await generateImage({
      prompt,
    });

    // Generate alt text
    const altText = await generateImageDescription(
      `${request.title}: ${request.context}`
    );

    // Upload to S3
    if (!imageUrl) {
      throw new Error("Image URL is undefined");
    }
    const response = await fetch(imageUrl);
    const buffer = await response.arrayBuffer();

    const fileKey = `generated-images/${Date.now()}-${Math.random().toString(36).substring(7)}.png`;
    const { url, key } = await storagePut(
      fileKey,
      Buffer.from(buffer),
      "image/png"
    );

    return {
      url,
      key,
      altText,
      sourceUrl: imageUrl,
      generated: true,
    };
  } catch (error) {
    console.error("[ImageProcessor] Failed to generate image:", error);
    throw error;
  }
}

/**
 * Download and process an image from a URL
 */
export async function downloadAndProcessImage(
  imageUrl: string,
  context: string
): Promise<ProcessedImage | null> {
  try {
    if (!imageUrl) {
      return null;
    }

    const response = await fetch(imageUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });

    // Note: timeout would need to be handled with AbortController if needed

    if (!response.ok) {
      console.warn(`[ImageProcessor] Failed to download image from ${imageUrl}`);
      return null;
    }

    const contentType = response.headers.get("content-type") || "image/jpeg";
    const buffer = await response.arrayBuffer();

    // Validate image size (max 5MB)
    if (buffer.byteLength > 5 * 1024 * 1024) {
      console.warn(
        `[ImageProcessor] Image too large: ${buffer.byteLength} bytes`
      );
      return null;
    }

    // Generate alt text
    const altText = await generateImageDescription(context);

    // Upload to S3
    const fileKey = `downloaded-images/${Date.now()}-${Math.random().toString(36).substring(7)}.${getExtensionFromMimeType(contentType)}`;
    const { url, key } = await storagePut(
      fileKey,
      Buffer.from(buffer),
      contentType
    );

    return {
      url,
      key,
      altText,
      sourceUrl: imageUrl,
      generated: false,
    };
  } catch (error) {
    console.error(
      `[ImageProcessor] Failed to download image from ${imageUrl}:`,
      error
    );
    return null;
  }
}

/**
 * Process images in content - download or generate replacements
 */
export async function processContentImages(
  content: string,
  context: string,
  generateMissing: boolean = true
): Promise<{ content: string; images: ProcessedImage[] }> {
  const images: ProcessedImage[] = [];
  let processedContent = content;

  // Extract image URLs from HTML
  const imgRegex = /<img[^>]+src=["']([^"']+)["'][^>]*>/gi;
  const imageUrls: Array<{ url: string; tag: string }> = [];
  let match: RegExpExecArray | null;

  while ((match = imgRegex.exec(content)) !== null) {
    imageUrls.push({
      url: match[1] || "",
      tag: match[0] || "",
    });
  }

  // Process each image
  for (const { url, tag } of imageUrls) {
    try {
      let processedImage: ProcessedImage | null = null;

      // Try to download the image
      if (isValidImageUrl(url)) {
        processedImage = await downloadAndProcessImage(url, context);
      }

      // If download failed and generation is enabled, generate a replacement
      if (!processedImage && generateMissing) {
        processedImage = await generateContentImage({
          context,
          title: "Generated Image",
          style: "professional",
          aspectRatio: "16:9",
        });
      }

      if (processedImage) {
        images.push(processedImage);

        // Replace image URL in content
        const newTag = tag
          .replace(/src=["']([^"']+)["']/, `src="${processedImage.url}"`)
          .replace(/alt=["']([^"']*)["']/, `alt="${processedImage.altText}"`)
          .replace(/alt=["']([^"']*)["']/, `alt="${processedImage.altText}"`);

        // Add alt text if not present
        if (!newTag.includes('alt="')) {
          const altTag = newTag.replace(
            "/>",
            ` alt="${processedImage.altText}"/>`
          );
          processedContent = processedContent.replace(tag, altTag);
        } else {
          processedContent = processedContent.replace(tag, newTag);
        }
      }
    } catch (error) {
      console.error(`[ImageProcessor] Error processing image ${url}:`, error);
    }
  }

  return { content: processedContent, images };
}

/**
 * Validate if a URL is a valid image URL
 */
function isValidImageUrl(url: string): boolean {
  try {
    const urlObj = new URL(url, "https://example.com");
    const pathname = urlObj.pathname.toLowerCase();
    return /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(pathname);
  } catch {
    return false;
  }
}

/**
 * Get file extension from MIME type
 */
function getExtensionFromMimeType(mimeType: string): string {
  const mimeMap: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/gif": "gif",
    "image/webp": "webp",
    "image/svg+xml": "svg",
  };
  return mimeMap[mimeType] || "jpg";
}

/**
 * Generate a placeholder image for missing content
 */
export async function generatePlaceholderImage(
  width: number = 1200,
  height: number = 630
): Promise<ProcessedImage> {
  return generateContentImage({
    context: "Placeholder image for e-commerce content",
    title: "Content Placeholder",
    style: "minimal",
    aspectRatio: "16:9",
  });
}
