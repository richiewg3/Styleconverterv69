"use client";

import { useState, useCallback } from "react";
import { ImageUploader } from "@/components/image-uploader";
import { ModeSelector } from "@/components/mode-selector";
import { SettingsPanel } from "@/components/settings-panel";
import { AnalysisPanel } from "@/components/analysis-panel";
import { PromptOutput } from "@/components/prompt-output";
import type {
  ConversionMode,
  PromptSettings,
  PromptResponse,
} from "@/types/prompt";
import { getModeConfig } from "@/lib/modes";

export default function Home() {
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [selectedMode, setSelectedMode] = useState<ConversionMode | null>(null);
  const [settings, setSettings] = useState<PromptSettings>({
    strictness: "high",
  });
  const [result, setResult] = useState<PromptResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleModeSelect = useCallback(
    (mode: ConversionMode) => {
      setSelectedMode(mode);
      const config = getModeConfig(mode);
      if (config) {
        setSettings((prev) => ({ ...config.defaultSettings, ...prev, strictness: prev.strictness }));
      }
    },
    []
  );

  const handleGenerate = useCallback(async () => {
    if (!imageBase64 || !selectedMode) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/generate-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: selectedMode,
          imageBase64,
          settings,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Prompt generation failed");
        return;
      }

      setResult(data as PromptResponse);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [imageBase64, selectedMode, settings]);

  const canGenerate = imageBase64 && selectedMode && !loading;

  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
              <svg
                className="w-4 h-4 text-indigo-400"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z"
                />
              </svg>
            </div>
            <h1 className="text-sm font-semibold text-zinc-100 tracking-tight">
              Prompt Compiler
            </h1>
          </div>
          <p className="text-xs text-zinc-500 hidden sm:block">
            Image conversion prompt generator
          </p>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
          {/* Left Panel */}
          <div className="space-y-6">
            <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/30 p-5 space-y-6">
              <ImageUploader
                onImageSelect={setImageBase64}
                imagePreview={imageBase64}
              />

              <ModeSelector
                selectedMode={selectedMode}
                onSelectMode={handleModeSelect}
              />

              <SettingsPanel
                mode={selectedMode}
                settings={settings}
                onSettingsChange={setSettings}
              />

              <button
                onClick={handleGenerate}
                disabled={!canGenerate}
                className={`w-full rounded-xl py-3 px-4 text-sm font-semibold transition-all ${
                  canGenerate
                    ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 cursor-pointer"
                    : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                }`}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="animate-spin h-4 w-4"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Analyzing image...
                  </span>
                ) : (
                  "Generate Prompt"
                )}
              </button>
            </div>
          </div>

          {/* Right Panel */}
          <div className="space-y-6">
            {error && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4">
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}

            {!result && !loading && !error && (
              <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/30 p-8 flex flex-col items-center justify-center text-center min-h-[400px]">
                <div className="w-12 h-12 rounded-full bg-zinc-800/60 flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-zinc-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                    />
                  </svg>
                </div>
                <h3 className="text-sm font-medium text-zinc-400 mb-1">
                  No prompt generated yet
                </h3>
                <p className="text-xs text-zinc-600 max-w-xs">
                  Upload an image, select a conversion mode, and click Generate
                  Prompt to get started.
                </p>
              </div>
            )}

            {loading && (
              <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/30 p-8 flex flex-col items-center justify-center text-center min-h-[400px]">
                <svg
                  className="animate-spin h-8 w-8 text-indigo-400 mb-4"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                <h3 className="text-sm font-medium text-zinc-300 mb-1">
                  Analyzing your image...
                </h3>
                <p className="text-xs text-zinc-500">
                  The AI is inspecting the image and compiling the prompt.
                </p>
              </div>
            )}

            {result && (
              <div className="space-y-6">
                <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/30 p-5">
                  <AnalysisPanel
                    analysis={result.analysis}
                    detectedSourceType={result.detectedSourceType}
                  />
                </div>

                <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/30 p-5">
                  <PromptOutput
                    promptFamily={result.promptFamily}
                    prompt={result.prompt}
                    negativePrompt={result.negativePrompt}
                    notes={result.notes}
                  />
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={loading}
                  className="w-full rounded-xl py-2.5 px-4 text-sm font-medium transition-all border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white cursor-pointer"
                >
                  Regenerate Prompt
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
