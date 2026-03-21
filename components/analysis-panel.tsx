"use client";

import type { ImageAnalysis } from "@/types/prompt";

interface AnalysisPanelProps {
  analysis: ImageAnalysis;
  detectedSourceType: string;
}

export function AnalysisPanel({
  analysis,
  detectedSourceType,
}: AnalysisPanelProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-200">Image Analysis</h3>
        <span className="text-xs text-zinc-500">
          Confidence: {Math.round(analysis.confidence * 100)}%
        </span>
      </div>

      <div className="grid gap-3 text-sm">
        <div className="rounded-lg bg-zinc-900/60 border border-zinc-800 p-3 space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-zinc-500 text-xs font-medium uppercase tracking-wider">
              Detected Type
            </span>
          </div>
          <p className="text-zinc-200 font-medium">
            {detectedSourceType.replace(/_/g, " ")}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-zinc-900/60 border border-zinc-800 p-3">
            <span className="text-zinc-500 text-xs font-medium uppercase tracking-wider">
              Subject
            </span>
            <p className="text-zinc-300 text-sm mt-1">{analysis.subjectType}</p>
          </div>
          <div className="rounded-lg bg-zinc-900/60 border border-zinc-800 p-3">
            <span className="text-zinc-500 text-xs font-medium uppercase tracking-wider">
              Pose
            </span>
            <p className="text-zinc-300 text-sm mt-1">{analysis.pose}</p>
          </div>
        </div>

        <div className="rounded-lg bg-zinc-900/60 border border-zinc-800 p-3">
          <span className="text-zinc-500 text-xs font-medium uppercase tracking-wider">
            Composition
          </span>
          <p className="text-zinc-300 text-sm mt-1">{analysis.composition}</p>
        </div>

        <div className="rounded-lg bg-zinc-900/60 border border-zinc-800 p-3">
          <span className="text-zinc-500 text-xs font-medium uppercase tracking-wider">
            Style Signals
          </span>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {analysis.styleSignals.map((signal, i) => (
              <span
                key={i}
                className="px-2 py-0.5 text-xs rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
              >
                {signal}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-lg bg-zinc-900/60 border border-zinc-800 p-3">
          <span className="text-zinc-500 text-xs font-medium uppercase tracking-wider">
            Key Features
          </span>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {analysis.keyFeatures.map((feature, i) => (
              <span
                key={i}
                className="px-2 py-0.5 text-xs rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-lg bg-zinc-900/60 border border-zinc-800 p-3">
          <span className="text-zinc-500 text-xs font-medium uppercase tracking-wider">
            Dominant Colors
          </span>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {analysis.dominantColors.map((color, i) => (
              <span
                key={i}
                className="px-2 py-0.5 text-xs rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700"
              >
                {color}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
