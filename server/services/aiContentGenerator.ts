import { invokeLLM } from "../_core/llm";

/**
 * AI-powered content analysis and derivative generation service
 */

export interface ContentAnalysis {
  summary: string;
  keyPoints: string[];
  sentiment: "positive" | "neutral" | "negative";
  topics: string[];
  entities: string[];
}

export interface DerivativeContent {
  summary: string;
  keyInsights: string[];
  actionItems: string[];
  relatedTopics: string[];
}

/**
 * Analyze content using LLM
 */
export async function analyzeContent(inputContent: string): Promise<ContentAnalysis> {
  try {
    const response = await invokeLLM({
      messages: [
        {
          role: "system",
          content:
            "You are an expert content analyst. Analyze the provided content and extract key information.",
        },
        {
          role: "user",
          content: `Analyze this content and provide:
1. A concise summary (1-2 sentences)
2. Key points (3-5 bullet points)
3. Overall sentiment (positive/neutral/negative)
4. Main topics covered (3-5 topics)
5. Named entities (companies, products, people mentioned)

Content:
${inputContent}

Respond in JSON format with keys: summary, keyPoints, sentiment, topics, entities`,
        },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "content_analysis",
          strict: true,
          schema: {
            type: "object",
            properties: {
              summary: { type: "string" },
              keyPoints: {
                type: "array",
                items: { type: "string" },
              },
              sentiment: {
                type: "string",
                enum: ["positive", "neutral", "negative"],
              },
              topics: {
                type: "array",
                items: { type: "string" },
              },
              entities: {
                type: "array",
                items: { type: "string" },
              },
            },
            required: ["summary", "keyPoints", "sentiment", "topics", "entities"],
            additionalProperties: false,
          },
        },
      },
    });

    const content = response.choices[0]?.message.content;
    const contentStr = typeof content === 'string' ? content : "{}";
    return JSON.parse(contentStr);
  } catch (error) {
    console.error("[AI] Failed to analyze content:", error);
    throw error;
  }
}

/**
 * Generate derivative content from source material
 */
export async function generateDerivativeContent(
  sourceContent: string,
  contentType: "blog_post" | "news_article" | "update" | "insight"
): Promise<DerivativeContent> {
  try {
    const prompts: Record<string, string> = {
      blog_post: `Based on the following content, create an original blog post perspective that:
1. Provides a unique angle or interpretation
2. Adds practical insights for e-commerce professionals
3. Includes actionable recommendations
4. Identifies emerging trends or patterns`,
      news_article: `Transform this content into a news-style analysis that:
1. Highlights the most newsworthy elements
2. Provides industry context and implications
3. Identifies key stakeholders affected
4. Suggests future developments to watch`,
      update: `Create an update summary that:
1. Highlights what changed and why it matters
2. Explains the business impact
3. Provides implementation guidance
4. Identifies related areas of interest`,
      insight: `Generate strategic insights from this content that:
1. Identify underlying patterns or trends
2. Connect to broader industry movements
3. Suggest competitive implications
4. Recommend strategic actions`,
    };

    const response = await invokeLLM({
      messages: [
        {
          role: "system",
          content:
            "You are an expert e-commerce analyst. Generate original, insightful derivative content based on source material.",
        },
        {
          role: "user",
          content: `${prompts[contentType]}

Source Content:
${sourceContent}

Respond in JSON format with keys: summary, keyInsights, actionItems, relatedTopics`,
        },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "derivative_content",
          strict: true,
          schema: {
            type: "object",
            properties: {
              summary: { type: "string" },
              keyInsights: {
                type: "array",
                items: { type: "string" },
              },
              actionItems: {
                type: "array",
                items: { type: "string" },
              },
              relatedTopics: {
                type: "array",
                items: { type: "string" },
              },
            },
            required: ["summary", "keyInsights", "actionItems", "relatedTopics"],
            additionalProperties: false,
          },
        },
      },
    });

    const content = response.choices[0]?.message.content;
    const contentStr = typeof content === 'string' ? content : "{}";
    return JSON.parse(contentStr);
  } catch (error) {
    console.error("[AI] Failed to generate derivative content:", error);
    throw error;
  }
}

/**
 * Generate a comprehensive content blend combining exact and derivative content
 */
export async function blendContent(
  sourceContent: string,
  sourceTitle: string,
  contentType: "blog_post" | "news_article" | "update" | "insight"
): Promise<string> {
  try {
    const derivative = await generateDerivativeContent(sourceContent, contentType);

    const blendedContent = `
# ${sourceTitle}

## Overview
${derivative.summary}

## Key Insights
${derivative.keyInsights.map((insight) => `- ${insight}`).join("\n")}

## Action Items
${derivative.actionItems.map((item) => `- ${item}`).join("\n")}

## Related Topics
${derivative.relatedTopics.map((topic) => `- ${topic}`).join("\n")}

## Source Material
${sourceContent}
`;

    return blendedContent;
  } catch (error) {
    console.error("[AI] Failed to blend content:", error);
    throw error;
  }
}

/**
 * Generate image description for alt text
 */
export async function generateImageDescription(
  imageContext: string
): Promise<string> {
  try {
    const response = await invokeLLM({
      messages: [
        {
          role: "system",
          content:
            "You are an expert at writing concise, descriptive alt text for images.",
        },
        {
          role: "user",
          content: `Generate a concise alt text (max 125 characters) for an image in this context:
${imageContext}

Respond with just the alt text, no additional explanation.`,
        },
      ],
    });

    const content = response.choices[0]?.message.content;
    const contentStr = typeof content === 'string' ? content : "Image related to e-commerce";
    return contentStr.substring(0, 125);
  } catch (error) {
    console.error("[AI] Failed to generate image description:", error);
    return "E-commerce related image";
  }
}

/**
 * Generate title variations for content
 */
export async function generateTitleVariations(
  originalTitle: string,
  count: number = 3
): Promise<string[]> {
  try {
    const response = await invokeLLM({
      messages: [
        {
          role: "system",
          content:
            "You are an expert copywriter. Generate compelling, SEO-friendly title variations.",
        },
        {
          role: "user",
          content: `Generate ${count} alternative titles for this content that are:
1. SEO-friendly
2. Compelling and click-worthy
3. Accurate to the original meaning
4. Varied in style and approach

Original Title: ${originalTitle}

Respond as a JSON array of strings with exactly ${count} titles.`,
        },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "title_variations",
          strict: true,
          schema: {
            type: "array",
            items: { type: "string" },
            minItems: count,
            maxItems: count,
          },
        },
      },
    });

    const content = response.choices[0]?.message.content;
    const contentStr = typeof content === 'string' ? content : "[]";
    return JSON.parse(contentStr);
  } catch (error) {
    console.error("[AI] Failed to generate title variations:", error);
    return [originalTitle];
  }
}

/**
 * Score content quality
 */
export async function scoreContentQuality(inputContent: string): Promise<{
  score: number;
  feedback: string[];
  suggestions: string[];
}> {
  try {
    const response = await invokeLLM({
      messages: [
        {
          role: "system",
          content:
            "You are an expert content quality reviewer. Score content on relevance, accuracy, and usefulness.",
        },
        {
          role: "user",
          content: `Rate this content on a scale of 1-100 for quality, considering:
1. Relevance to e-commerce professionals
2. Accuracy and credibility
3. Usefulness and actionability
4. Clarity and organization
5. Originality

Content:
${inputContent}

Respond in JSON format with keys: score (1-100), feedback (array of observations), suggestions (array of improvements)`,
        },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "content_quality",
          strict: true,
          schema: {
            type: "object",
            properties: {
              score: {
                type: "integer",
                minimum: 1,
                maximum: 100,
              },
              feedback: {
                type: "array",
                items: { type: "string" },
              },
              suggestions: {
                type: "array",
                items: { type: "string" },
              },
            },
            required: ["score", "feedback", "suggestions"],
            additionalProperties: false,
          },
        },
      },
    });

    const content = response.choices[0]?.message.content;
    const contentStr = typeof content === 'string' ? content : '{"score": 50, "feedback": [], "suggestions": []}';
    return JSON.parse(contentStr);
  } catch (error) {
    console.error("[AI] Failed to score content quality:", error);
    throw error;
  }
}
