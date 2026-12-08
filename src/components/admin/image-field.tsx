"use client";

import { useState } from "react";
import { ImagePlus, Images, Link2 } from "lucide-react";
import { img } from "@/data/images";

const PRESET_IMAGES = Object.entries(img).map(([key, asset]) => ({
  key,
  src: asset.src,
  alt: asset.alt,
}));

/** Resize an uploaded image in the browser to a compact WebP data URL. */
async function compressImage(file: File): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.readAsDataURL(file);
  });

  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("Invalid image"));
    el.src = dataUrl;
  });

  const maxSide = 1200;
  const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
  const w = Math.round(image.width * scale);
  const h = Math.round(image.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return dataUrl;
  ctx.drawImage(image, 0, 0, w, h);
  return canvas.toDataURL("image/webp", 0.82);
}

export function ImageField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
}) {
  const [showPicker, setShowPicker] = useState(false);
  const [showLink, setShowLink] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const compressed = await compressImage(file);
      onChange(compressed);
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  }

  return (
    <div className="space-y-2">
      <label className="text-cocoa block text-[13px] font-semibold">
        {label}
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="bg-oat ring-cocoa/10 size-20 shrink-0 overflow-hidden rounded-xl ring-1">
          {value ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={value}
              alt={label}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="text-cocoa-soft grid h-full w-full place-items-center text-[11px]">
              No photo
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <label className="bg-vanilla text-cocoa hover:bg-toffee inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold transition-colors">
            <ImagePlus className="size-4" />
            {busy ? "Uploading…" : "Upload Photo"}
            <input
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="sr-only"
            />
          </label>
          <button
            type="button"
            onClick={() => setShowPicker((v) => !v)}
            className="bg-vanilla text-cocoa hover:bg-toffee inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold transition-colors"
          >
            <Images className="size-4" />
            {showPicker ? "Close Gallery" : "Pick from Gallery"}
          </button>
          <button
            type="button"
            onClick={() => setShowLink((v) => !v)}
            className="text-cocoa-soft hover:text-cocoa inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-[12.5px] font-medium transition-colors"
          >
            <Link2 className="size-3.5" />
            {showLink ? "Hide Link" : "Paste Photo Link"}
          </button>
        </div>
      </div>

      {showLink && (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste photo link here"
          className="border-cocoa/15 text-cocoa focus:border-caramel w-full rounded-xl border bg-white px-3 py-1.5 text-[13px] outline-none"
        />
      )}

      {showPicker && (
        <div className="bg-vanilla/60 ring-cocoa/10 grid max-h-56 grid-cols-4 gap-2 overflow-y-auto rounded-2xl p-3 ring-1 sm:grid-cols-6">
          {PRESET_IMAGES.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                onChange(item.src);
                setShowPicker(false);
              }}
              className={`group relative aspect-square overflow-hidden rounded-xl ring-2 transition-all ${
                value === item.src
                  ? "ring-caramel scale-[0.97]"
                  : "hover:ring-butterscotch ring-transparent"
              }`}
              title={item.alt}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.alt}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
