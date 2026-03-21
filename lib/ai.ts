import { generateText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import { SYSTEM_PROMPT } from "./system-prompt";
import { promptResponseSchema } from "./prompt-schema";
import { getMediaType, stripBase64Prefix } from "./image-utils";
import type {
  ConversionMode,
  PromptResponse,
  PromptSettings,
} from "@/types/prompt";
import { getModeConfig } from "./modes";

const gateway = createOpenAI({
  apiKey: process.env.AI_GATEWAY_API_KEY,
});

function buildUserPrompt(
  mode: ConversionMode,
  settings?: PromptSettings
): string {
  const modeConfig = getModeConfig(mode);
  const mergedSettings = { ...modeConfig?.defaultSettings, ...settings };

  let prompt = `Mode: ${mode}\n`;
  prompt += `Target prompt family: ${modeConfig?.promptFamily ?? "standard"}\n`;

  if (mergedSettings.targetView) {
    prompt += `Target view: ${mergedSettings.targetView}\n`;
  }
  if (mergedSettings.spriteSize) {
    prompt += `Sprite size: ${mergedSettings.spriteSize}\n`;
  }
  if (mergedSettings.palette) {
    prompt += `Palette: ${mergedSettings.palette}\n`;
  }
  if (mergedSettings.strictness) {
    prompt += `Strictness: ${mergedSettings.strictness}\n`;
  }
  if (mergedSettings.background) {
    prompt += `Background: ${mergedSettings.background}\n`;
  }
  if (mergedSettings.targetStyle) {
    prompt += `Target style: ${mergedSettings.targetStyle}\n`;
  }
  if (mergedSettings.lineArtStrength) {
    prompt += `Line-art strength: ${mergedSettings.lineArtStrength}\n`;
  }
  if (mergedSettings.celShadingLevel) {
    prompt += `Cel-shading level: ${mergedSettings.celShadingLevel}\n`;
  }
  if (mergedSettings.stylizationLevel) {
    prompt += `Stylization level: ${mergedSettings.stylizationLevel}\n`;
  }
  if (mergedSettings.realismLock !== undefined) {
    prompt += `Realism lock: ${mergedSettings.realismLock}\n`;
  }
  if (mergedSettings.cameraFraming) {
    prompt += `Camera framing: ${mergedSettings.cameraFraming}\n`;
  }
  if (mergedSettings.spriteType) {
    prompt += `Sprite type: ${mergedSettings.spriteType}\n`;
  }

  prompt += `\nAnalyze the uploaded image and generate the appropriate prompt. Return valid JSON matching the required schema.`;

  return prompt;
}

export async function generatePrompt(
  imageBase64: string,
  mode: ConversionMode,
  settings?: PromptSettings
): Promise<PromptResponse> {
  const mediaType = getMediaType(imageBase64);
  const base64Data = stripBase64Prefix(imageBase64);
  const userPrompt = buildUserPrompt(mode, settings);

  const { text } = await generateText({
    model: gateway("gpt-4o"),
    messages: [
      {
        role: "system",
        content: SYSTEM_PROMPT,
      },
      {
        role: "user",
        content: [
          {
            type: "image",
            image: base64Data,
            mediaType: mediaType,
          },
          {
            type: "text",
            text: userPrompt,
          },
        ],
      },
    ],
    maxOutputTokens: 2000,
    temperature: 0.4,
  });

  const cleaned = text
    .replace(/```json\s*/g, "")
    .replace(/```\s*/g, "")
    .trim();

  const parsed = JSON.parse(cleaned);
  const validated = promptResponseSchema.parse(parsed);

  return validated as PromptResponse;
}
