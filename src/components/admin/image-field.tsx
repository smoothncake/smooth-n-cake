"use client";

import { useState } from "react";
import { ImagePlus, Images, Link2, Pencil } from "lucide-react";
import { img } from "@/data/images";
import { CropModal, type CropAspect } from "@/components/admin/crop-modal";

const PRESET_IMAGES = Object.entries(img).map(([key, asset]) => ({
  key,
  src: asset.src,
  alt: asset.alt,
}));

export function ImageField({
  label,
  value,
  onChange,
  passcode,
  defaultAspect = "1:1",
}: {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  passcode?: string;
  defaultAspect?: CropAspect;
}) {
  const [showPicker, setShowPicker] = useState(false);
  const [showLink, setShowLink] = useState(false);
  const [cropSource, setCropSource] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setCropSource(String(reader.result));
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  async function handleCropApply(blob: Blob, previewDataUrl: string) {
    setCropSource(null);
    setBusy(true);
    try {
      if (passcode) {
        const res = await fetch("/api/admin/upload", {
          method: "POST",
          headers: {
            "Content-Type": "image/webp",
            "x-admin-passcode": passcode,
          },
          body: blob,
        });
        if (res.ok) {
          const data = (await res.json()) as { url?: string };
          if (data.url) {
            onChange(data.url);
            return;
          }
        }
      }
    } catch {
      // Fall back to compressed WebP data URL if R2 isn't bound or running locally
    } finally {
      setBusy(false);
    }
    onChange(previewDataUrl);
  }

  return (
    <div className="space-y-2">
      <label className="text-cocoa block text-[13px] font-semibold">
        {label}
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="bg-oat ring-cocoa/10 relative size-20 shrink-0 overflow-hidden rounded-xl ring-1">
          {value ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={value}
                alt={label}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setCropSource(value)}
                title="Crop photo"
                aria-label="Crop photo"
                className="bg-ink/80 text-cream hover:bg-caramel absolute right-1 bottom-1 grid size-6 place-items-center rounded-full shadow-sm transition-colors"
              >
                <Pencil className="size-3" />
              </button>
            </>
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
          {value && (
            <button
              type="button"
              onClick={() => setCropSource(value)}
              className="bg-vanilla text-cocoa hover:bg-toffee inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold transition-colors"
            >
              <Pencil className="size-3.5" />
              Crop
            </button>
          )}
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
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      <CropModal
        src={cropSource}
        defaultAspect={defaultAspect}
        onCancel={() => setCropSource(null)}
        onApply={handleCropApply}
      />
    </div>
  );
}
