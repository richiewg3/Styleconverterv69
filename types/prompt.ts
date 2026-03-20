export type ConversionMode =
  | "3d_to_2d"
  | "2d_to_pixel"
  | "pixel_to_3d"
  | "pixel_to_2d"
  | "3d_to_pixel";

export type PromptFamily = "standard" | "pixel_labs";

export interface ImageAnalysis {
  subjectType: string;
  pose: string;
  composition: string;
  styleSignals: string[];
  keyFeatures: string[];
  dominantColors: string[];
  confidence: number;
}

export interface PromptResponse {
  mode: ConversionMode;
  detectedSourceType: string;
  analysis: ImageAnalysis;
  promptFamily: PromptFamily;
  prompt: string;
  negativePrompt?: string;
  notes?: string[];
}

export interface GeneratePromptRequest {
  mode: ConversionMode;
  imageBase64: string;
  settings?: PromptSettings;
}

export interface PromptSettings {
  targetView?: string;
  spriteSize?: string;
  palette?: string;
  strictness?: "low" | "medium" | "high";
  background?: string;
  targetStyle?: string;
  lineArtStrength?: string;
  celShadingLevel?: string;
  stylizationLevel?: string;
  realismLock?: boolean;
  cameraFraming?: string;
  spriteType?: string;
}

export interface ModeConfig {
  id: ConversionMode;
  label: string;
  description: string;
  promptFamily: PromptFamily;
  isAdvanced: boolean;
  defaultSettings: Partial<PromptSettings>;
}
