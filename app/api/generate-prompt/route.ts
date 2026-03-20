import { NextResponse } from "next/server";
import { generatePrompt } from "@/lib/ai";
import { getModeConfig } from "@/lib/modes";
import type { ConversionMode } from "@/types/prompt";

const VALID_MODES: ConversionMode[] = [
  "3d_to_2d",
  "2d_to_pixel",
  "pixel_to_3d",
  "pixel_to_2d",
  "3d_to_pixel",
];

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.imageBase64) {
      return NextResponse.json(
        { error: "Image missing" },
        { status: 400 }
      );
    }

    if (!body.mode || !VALID_MODES.includes(body.mode)) {
      return NextResponse.json(
        { error: "Mode missing or invalid" },
        { status: 400 }
      );
    }

    if (
      !body.imageBase64.startsWith("data:image/png") &&
      !body.imageBase64.startsWith("data:image/jpeg") &&
      !body.imageBase64.startsWith("data:image/jpg") &&
      !body.imageBase64.startsWith("data:image/webp")
    ) {
      return NextResponse.json(
        { error: "Unsupported image format. Use PNG, JPG, or WebP." },
        { status: 400 }
      );
    }

    const modeConfig = getModeConfig(body.mode);
    if (!modeConfig) {
      return NextResponse.json(
        { error: "Invalid mode configuration" },
        { status: 400 }
      );
    }

    const result = await generatePrompt(
      body.imageBase64,
      body.mode,
      body.settings
    );

    return NextResponse.json(result);
  } catch (err: unknown) {
    console.error("Prompt generation failed:", err);

    const message =
      err instanceof Error ? err.message : "Prompt generation failed";

    if (message.includes("JSON")) {
      return NextResponse.json(
        { error: "Could not analyze image. The model returned invalid data." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
