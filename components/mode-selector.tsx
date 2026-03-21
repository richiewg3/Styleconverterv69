"use client";

import { useState } from "react";
import { MODES } from "@/lib/modes";
import type { ConversionMode } from "@/types/prompt";

interface ModeSelectorProps {
  selectedMode: ConversionMode | null;
  onSelectMode: (mode: ConversionMode) => void;
}

export function ModeSelector({
  selectedMode,
  onSelectMode,
}: ModeSelectorProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const primaryModes = MODES.filter((m) => !m.isAdvanced);
  const advancedModes = MODES.filter((m) => m.isAdvanced);

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-zinc-300">
        Conversion Mode
      </label>
      <div className="grid gap-2">
        {primaryModes.map((mode) => (
          <button
            key={mode.id}
            onClick={() => onSelectMode(mode.id)}
            className={`text-left rounded-lg px-4 py-3 border transition-all ${
              selectedMode === mode.id
                ? "border-indigo-500 bg-indigo-500/15 ring-1 ring-indigo-500/30"
                : "border-zinc-700/60 bg-zinc-900/40 hover:border-zinc-600 hover:bg-zinc-800/60"
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`text-sm font-semibold ${
                  selectedMode === mode.id
                    ? "text-indigo-300"
                    : "text-zinc-200"
                }`}
              >
                {mode.label}
              </span>
              <span
                className={`text-[10px] uppercase tracking-wider font-medium px-2 py-0.5 rounded-full ${
                  mode.promptFamily === "pixel_labs"
                    ? "bg-emerald-500/15 text-emerald-400"
                    : "bg-blue-500/15 text-blue-400"
                }`}
              >
                {mode.promptFamily === "pixel_labs"
                  ? "Pixel Labs"
                  : "Standard"}
              </span>
            </div>
            <p className="text-xs text-zinc-500 mt-1">{mode.description}</p>
          </button>
        ))}
      </div>

      {advancedModes.length > 0 && (
        <div>
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors flex items-center gap-1"
          >
            <svg
              className={`w-3 h-3 transition-transform ${
                showAdvanced ? "rotate-90" : ""
              }`}
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
            Advanced modes
          </button>
          {showAdvanced && (
            <div className="grid gap-2 mt-2">
              {advancedModes.map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => onSelectMode(mode.id)}
                  className={`text-left rounded-lg px-4 py-3 border transition-all ${
                    selectedMode === mode.id
                      ? "border-indigo-500 bg-indigo-500/15 ring-1 ring-indigo-500/30"
                      : "border-zinc-700/60 bg-zinc-900/40 hover:border-zinc-600 hover:bg-zinc-800/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-sm font-semibold ${
                        selectedMode === mode.id
                          ? "text-indigo-300"
                          : "text-zinc-200"
                      }`}
                    >
                      {mode.label}
                    </span>
                    <span
                      className={`text-[10px] uppercase tracking-wider font-medium px-2 py-0.5 rounded-full ${
                        mode.promptFamily === "pixel_labs"
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-blue-500/15 text-blue-400"
                      }`}
                    >
                      {mode.promptFamily === "pixel_labs"
                        ? "Pixel Labs"
                        : "Standard"}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 mt-1">
                    {mode.description}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
