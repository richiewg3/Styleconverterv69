import { z } from "zod";

export const promptResponseSchema = z.object({
  mode: z.enum([
    "3d_to_2d",
    "2d_to_pixel",
    "pixel_to_3d",
    "pixel_to_2d",
    "3d_to_pixel",
  ]),
  detectedSourceType: z.string(),
  analysis: z.object({
    subjectType: z.string(),
    pose: z.string(),
    composition: z.string(),
    styleSignals: z.array(z.string()),
    keyFeatures: z.array(z.string()),
    dominantColors: z.array(z.string()),
    confidence: z.number(),
  }),
  promptFamily: z.enum(["standard", "pixel_labs"]),
  prompt: z.string(),
  negativePrompt: z.string().optional(),
  notes: z.array(z.string()).optional(),
});

export type PromptResponseSchema = z.infer<typeof promptResponseSchema>;
