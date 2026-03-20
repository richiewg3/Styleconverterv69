"use client";

import type { ConversionMode, PromptSettings } from "@/types/prompt";

interface SettingsPanelProps {
  mode: ConversionMode | null;
  settings: PromptSettings;
  onSettingsChange: (settings: PromptSettings) => void;
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-zinc-400 mb-1">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function SettingsPanel({
  mode,
  settings,
  onSettingsChange,
}: SettingsPanelProps) {
  if (!mode) return null;

  const update = (key: keyof PromptSettings, value: string | boolean) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-zinc-300">
        Settings
      </label>
      <div className="grid gap-3">
        {(mode === "2d_to_pixel" || mode === "3d_to_pixel") && (
          <>
            <SelectField
              label="Sprite Size"
              value={settings.spriteSize || "32x32"}
              options={[
                { value: "16x16", label: "16x16" },
                { value: "16x32", label: "16x32" },
                { value: "32x32", label: "32x32" },
              ]}
              onChange={(v) => update("spriteSize", v)}
            />
            <SelectField
              label="Palette"
              value={settings.palette || "4-color"}
              options={[
                { value: "4-color", label: "4 Colors" },
                { value: "8-color", label: "8 Colors" },
                { value: "16-color", label: "16 Colors" },
              ]}
              onChange={(v) => update("palette", v)}
            />
            <SelectField
              label="View"
              value={settings.targetView || "front"}
              options={[
                { value: "front", label: "Front" },
                { value: "side view", label: "Side View" },
                { value: "low top-down view", label: "Top-Down (Low)" },
                { value: "high top-down view", label: "Top-Down (High)" },
                { value: "3/4 view", label: "3/4 View" },
              ]}
              onChange={(v) => update("targetView", v)}
            />
            <SelectField
              label="Sprite Type"
              value={settings.spriteType || "character"}
              options={[
                { value: "character", label: "Character" },
                { value: "item", label: "Item" },
                { value: "tile", label: "Tile" },
                { value: "environment", label: "Environment" },
              ]}
              onChange={(v) => update("spriteType", v)}
            />
          </>
        )}

        {mode === "3d_to_2d" && (
          <>
            <SelectField
              label="Target Style"
              value={settings.targetStyle || "clean illustration"}
              options={[
                { value: "clean illustration", label: "Clean Illustration" },
                { value: "anime style", label: "Anime Style" },
                { value: "cel-shaded", label: "Cel-Shaded" },
                { value: "line art", label: "Line Art" },
                { value: "flat vector", label: "Flat Vector" },
              ]}
              onChange={(v) => update("targetStyle", v)}
            />
            <SelectField
              label="Line-Art Strength"
              value={settings.lineArtStrength || "medium"}
              options={[
                { value: "none", label: "None" },
                { value: "light", label: "Light" },
                { value: "medium", label: "Medium" },
                { value: "strong", label: "Strong" },
              ]}
              onChange={(v) => update("lineArtStrength", v)}
            />
            <SelectField
              label="Cel-Shading"
              value={settings.celShadingLevel || "medium"}
              options={[
                { value: "none", label: "None" },
                { value: "subtle", label: "Subtle" },
                { value: "medium", label: "Medium" },
                { value: "heavy", label: "Heavy" },
              ]}
              onChange={(v) => update("celShadingLevel", v)}
            />
            <SelectField
              label="Background"
              value={settings.background || "plain neutral"}
              options={[
                { value: "plain neutral", label: "Plain Neutral" },
                { value: "transparent", label: "Transparent" },
                { value: "simple gradient", label: "Simple Gradient" },
                { value: "scene-matched", label: "Scene-Matched" },
              ]}
              onChange={(v) => update("background", v)}
            />
          </>
        )}

        {mode === "pixel_to_3d" && (
          <>
            <SelectField
              label="Stylization Level"
              value={settings.stylizationLevel || "stylized"}
              options={[
                { value: "stylized", label: "Stylized" },
                { value: "semi-realistic", label: "Semi-Realistic" },
                { value: "toy-like", label: "Toy-Like" },
                { value: "clay render", label: "Clay Render" },
              ]}
              onChange={(v) => update("stylizationLevel", v)}
            />
            <SelectField
              label="Camera Framing"
              value={settings.cameraFraming || "3/4 view"}
              options={[
                { value: "front", label: "Front" },
                { value: "3/4 view", label: "3/4 View" },
                { value: "side", label: "Side" },
                { value: "isometric", label: "Isometric" },
              ]}
              onChange={(v) => update("cameraFraming", v)}
            />
            <SelectField
              label="Background"
              value={settings.background || "studio"}
              options={[
                { value: "studio", label: "Studio" },
                { value: "plain neutral", label: "Plain Neutral" },
                { value: "transparent", label: "Transparent" },
                { value: "environment", label: "Environment" },
              ]}
              onChange={(v) => update("background", v)}
            />
          </>
        )}

        {mode === "pixel_to_2d" && (
          <>
            <SelectField
              label="Target Style"
              value={settings.targetStyle || "clean concept art"}
              options={[
                { value: "clean concept art", label: "Clean Concept Art" },
                { value: "anime style", label: "Anime Style" },
                { value: "illustration", label: "Illustration" },
                { value: "flat vector", label: "Flat Vector" },
              ]}
              onChange={(v) => update("targetStyle", v)}
            />
          </>
        )}

        <SelectField
          label="Strictness"
          value={settings.strictness || "high"}
          options={[
            { value: "low", label: "Low - More creative freedom" },
            { value: "medium", label: "Medium - Balanced" },
            { value: "high", label: "High - Maximum fidelity" },
          ]}
          onChange={(v) => update("strictness", v)}
        />
      </div>
    </div>
  );
}
