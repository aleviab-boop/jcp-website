/**
 * Change detection and content comparison service
 * Identifies differences between scraped content and existing content
 */

export interface ContentDiff {
  type: "new_content" | "updated_content" | "removed_content" | "structural_change";
  oldContent?: string;
  newContent?: string;
  changePercentage: number;
  summary: string;
}

export interface ChangeDetectionConfig {
  textChangeThreshold: number; // 0-100, percentage of text that changed
  structuralChangeThreshold: number; // 0-100, percentage of structure that changed
  minContentLength: number; // Minimum characters to consider as valid content
  ignoreWhitespace: boolean;
  ignoreCase: boolean;
}

const DEFAULT_CONFIG: ChangeDetectionConfig = {
  textChangeThreshold: 15, // 15% change triggers update
  structuralChangeThreshold: 10, // 10% structural change triggers update
  minContentLength: 100,
  ignoreWhitespace: true,
  ignoreCase: false,
};

/**
 * Calculate similarity between two strings using Levenshtein distance
 */
function calculateSimilarity(str1: string, str2: string): number {
  const longer = str1.length > str2.length ? str1 : str2;
  const shorter = str1.length > str2.length ? str2 : str1;

  if (longer.length === 0) return 100;

  const editDistance = getEditDistance(longer, shorter);
  return ((longer.length - editDistance) / longer.length) * 100;
}

/**
 * Calculate edit distance (Levenshtein distance)
 */
function getEditDistance(s1: string, s2: string): number {
  const costs: number[] = [];

  for (let i = 0; i <= s1.length; i++) {
    let lastValue = i;
    for (let j = 0; j <= s2.length; j++) {
      if (i === 0) {
        costs[j] = j;
      } else if (j > 0) {
        let newValue = costs[j - 1];
        if (s1.charAt(i - 1) !== s2.charAt(j - 1)) {
          newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
        }
        costs[j - 1] = lastValue;
        lastValue = newValue;
      }
    }
    if (i > 0) costs[s2.length] = lastValue;
  }

  return costs[s2.length];
}

/**
 * Normalize text for comparison
 */
function normalizeText(text: string, config: ChangeDetectionConfig): string {
  let normalized = text;

  if (config.ignoreWhitespace) {
    normalized = normalized.replace(/\s+/g, " ").trim();
  }

  if (config.ignoreCase) {
    normalized = normalized.toLowerCase();
  }

  return normalized;
}

/**
 * Extract key sections from HTML content
 */
function extractStructure(html: string): string[] {
  const sections: string[] = [];

  // Extract heading hierarchy
  const headingRegex = /<h[1-6][^>]*>([^<]+)<\/h[1-6]>/gi;
  let match;
  while ((match = headingRegex.exec(html)) !== null) {
    sections.push(`heading:${match[1]}`);
  }

  // Extract paragraph count
  const paragraphs = (html.match(/<p[^>]*>/gi) || []).length;
  sections.push(`paragraphs:${paragraphs}`);

  // Extract image count
  const images = (html.match(/<img[^>]*>/gi) || []).length;
  sections.push(`images:${images}`);

  // Extract link count
  const links = (html.match(/<a[^>]*>/gi) || []).length;
  sections.push(`links:${links}`);

  return sections;
}

/**
 * Detect changes between old and new content
 */
export function detectChanges(
  oldContent: string | null,
  newContent: string,
  config: ChangeDetectionConfig = DEFAULT_CONFIG
): ContentDiff | null {
  // Removed content (check before length validation)
  if (newContent.length === 0 && oldContent && oldContent.length > 0) {
    return {
      type: "removed_content",
      oldContent,
      changePercentage: 100,
      summary: "Content removed",
    };
  }

  // Validate content length
  if (newContent.length < config.minContentLength) {
    return null;
  }

  // New content
  if (!oldContent) {
    return {
      type: "new_content",
      newContent,
      changePercentage: 100,
      summary: "New content detected",
    };
  }

  // Text comparison
  const normalizedOld = normalizeText(oldContent, config);
  const normalizedNew = normalizeText(newContent, config);
  const textSimilarity = calculateSimilarity(normalizedOld, normalizedNew);
  const textChangePercentage = 100 - textSimilarity;

  // Structural comparison
  const oldStructure = extractStructure(oldContent);
  const newStructure = extractStructure(newContent);
  const structureSimilarity = calculateSimilarity(
    oldStructure.join("|"),
    newStructure.join("|")
  );
  const structuralChangePercentage = 100 - structureSimilarity;

  // Determine change type and threshold
  if (
    structuralChangePercentage > config.structuralChangeThreshold
  ) {
    return {
      type: "structural_change",
      oldContent,
      newContent,
      changePercentage: structuralChangePercentage,
      summary: `Structural changes detected (${structuralChangePercentage.toFixed(1)}% change)`,
    };
  }

  if (textChangePercentage > config.textChangeThreshold) {
    return {
      type: "updated_content",
      oldContent,
      newContent,
      changePercentage: textChangePercentage,
      summary: `Content updated (${textChangePercentage.toFixed(1)}% change)`,
    };
  }

  // No significant change
  return null;
}

/**
 * Batch detect changes for multiple content items
 */
export function detectBatchChanges(
  items: Array<{
    id: string;
    oldContent: string | null;
    newContent: string;
  }>,
  config: ChangeDetectionConfig = DEFAULT_CONFIG
): Array<{
  id: string;
  change: ContentDiff | null;
}> {
  return items.map((item) => ({
    id: item.id,
    change: detectChanges(item.oldContent, item.newContent, config),
  }));
}

/**
 * Generate a summary of changes
 */
export function summarizeChanges(diffs: ContentDiff[]): {
  totalChanges: number;
  newContent: number;
  updatedContent: number;
  removedContent: number;
  structuralChanges: number;
  averageChangePercentage: number;
} {
  const summary = {
    totalChanges: diffs.length,
    newContent: diffs.filter((d) => d.type === "new_content").length,
    updatedContent: diffs.filter((d) => d.type === "updated_content").length,
    removedContent: diffs.filter((d) => d.type === "removed_content").length,
    structuralChanges: diffs.filter((d) => d.type === "structural_change")
      .length,
    averageChangePercentage:
      diffs.length > 0
        ? diffs.reduce((sum, d) => sum + d.changePercentage, 0) / diffs.length
        : 0,
  };

  return summary;
}

/**
 * Extract key differences for display
 */
export function extractKeyDifferences(
  oldContent: string,
  newContent: string,
  maxLength: number = 200
): {
  removed: string[];
  added: string[];
} {
  const oldSentences = oldContent
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 10);
  const newSentences = newContent
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 10);

  const removed = oldSentences.filter(
    (s) =>
      !newSentences.some(
        (ns) => calculateSimilarity(s, ns) > 80
      )
  );
  const added = newSentences.filter(
    (s) =>
      !oldSentences.some(
        (os) => calculateSimilarity(s, os) > 80
      )
  );

  return {
    removed: removed.slice(0, 3).map((s) => s.substring(0, maxLength)),
    added: added.slice(0, 3).map((s) => s.substring(0, maxLength)),
  };
}
