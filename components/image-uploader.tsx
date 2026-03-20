"use client";

import { useCallback, useRef, useState } from "react";
import { validateImageFile, fileToBase64 } from "@/lib/image-utils";

interface ImageUploaderProps {
  onImageSelect: (base64: string) => void;
  imagePreview: string | null;
}

export function ImageUploader({
  onImageSelect,
  imagePreview,
}: ImageUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    async (file: File) => {
      setError(null);
      const validationError = validateImageFile(file);
      if (validationError) {
        setError(validationError);
        return;
      }
      const base64 = await fileToBase64(file);
      onImageSelect(base64);
    },
    [onImageSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragActive(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-zinc-300">
        Upload Image
      </label>
      <div
        className={`relative rounded-xl border-2 border-dashed transition-colors cursor-pointer ${
          dragActive
            ? "border-indigo-400 bg-indigo-500/10"
            : "border-zinc-700 bg-zinc-900/50 hover:border-zinc-500"
        } ${imagePreview ? "p-2" : "p-8"}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={handleChange}
          className="hidden"
        />
        {imagePreview ? (
          <div className="relative group">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-full rounded-lg object-contain max-h-64"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
              <span className="text-sm text-white font-medium">
                Click to replace
              </span>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <svg
              className="mx-auto h-10 w-10 text-zinc-500 mb-3"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
              />
            </svg>
            <p className="text-sm text-zinc-400">
              Drag and drop or{" "}
              <span className="text-indigo-400 font-medium">browse</span>
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              PNG, JPG, or WebP up to 10MB
            </p>
          </div>
        )}
      </div>
      {error && (
        <p className="text-sm text-red-400 mt-1">{error}</p>
      )}
    </div>
  );
}
