import { ModeConfig } from "@/types/prompt";

export const MODES: ModeConfig[] = [
  {
    id: "3d_to_2d",
    label: "3D → 2D",
    description:
      "Convert 3D renders, CGI, or stylized 3D art into clean 2D illustration prompts.",
    promptFamily: "standard",
    isAdvanced: false,
    defaultSettings: {
      targetStyle: "clean illustration",
      strictness: "high",
      background: "plain neutral",
    },
  },
  {
    id: "2d_to_pixel",
    label: "2D → Pixel Art",
    description:
      "Convert 2D illustrations, anime, or flat art into pixel art sprite prompts.",
    promptFamily: "pixel_labs",
    isAdvanced: false,
    defaultSettings: {
      spriteSize: "32x32",
      palette: "4-color",
      targetView: "front",
    },
  },
  {
    id: "pixel_to_3d",
    label: "Pixel Art → 3D",
    description:
      "Convert pixel sprites or retro game art into stylized 3D render prompts.",
    promptFamily: "standard",
    isAdvanced: false,
    defaultSettings: {
      stylizationLevel: "stylized",
      realismLock: false,
      cameraFraming: "3/4 view",
      background: "studio",
    },
  },
  {
    id: "pixel_to_2d",
    label: "Pixel Art → 2D",
    description:
      "Convert pixel sprites into clean 2D concept art. Useful as an intermediate bridge.",
    promptFamily: "standard",
    isAdvanced: true,
    defaultSettings: {
      targetStyle: "clean concept art",
      strictness: "high",
    },
  },
  {
    id: "3d_to_pixel",
    label: "3D → Pixel Art",
    description:
      "Convert 3D renders directly to pixel art. Faster but less stable than 3D → 2D → Pixel.",
    promptFamily: "pixel_labs",
    isAdvanced: true,
    defaultSettings: {
      spriteSize: "32x32",
      palette: "4-color",
      targetView: "front",
    },
  },
];

export function getModeConfig(modeId: string): ModeConfig | undefined {
  return MODES.find((m) => m.id === modeId);
}
