"use client";

import { useCallback, useRef, useState } from "react";
import { Check, RotateCcw, X, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";

export type CropAspect = "1:1" | "4:3" | "4:5" | "16:9" | "free";

const ASPECT_OPTIONS: { id: CropAspect; label: string; ratio: number | null }[] =
  [
    { id: "1:1", label: "Square 1:1", ratio: 1 },
    { id: "4:3", label: "4:3", ratio: 4 / 3 },
    { id: "4:5", label: "4:5", ratio: 4 / 5 },
    { id: "16:9", label: "16:9", ratio: 16 / 9 },
    { id: "free", label: "Original", ratio: null },
  ];

interface CropModalProps {
  src: string | null;
  defaultAspect?: CropAspect;
  onCancel: () => void;
  onApply: (blob: Blob, previewDataUrl: string) => void | Promise<void>;
}

export function CropModal({
  src,
  defaultAspect = "1:1",
  onCancel,
  onApply,
}: CropModalProps) {
  if (!src) return null;
  return (
    <CropModalInner
      key={src}
      src={src}
      defaultAspect={defaultAspect}
      onCancel={onCancel}
      onApply={onApply}
    />
  );
}

function CropModalInner({
  src,
  defaultAspect,
  onCancel,
  onApply,
}: {
  src: string;
  defaultAspect: CropAspect;
  onCancel: () => void;
  onApply: (blob: Blob, previewDataUrl: string) => void | Promise<void>;
}) {
  const [aspect, setAspect] = useState<CropAspect>(defaultAspect);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [natural, setNatural] = useState({ w: 0, h: 0 });
  const [saving, setSaving] = useState(false);

  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({ active: false, startX: 0, startY: 0, origX: 0, origY: 0 });

  const frameRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const activeRatio =
    ASPECT_OPTIONS.find((a) => a.id === aspect)?.ratio ??
    (natural.w && natural.h ? natural.w / natural.h : 1);

  const clampOffset = useCallback(
    (nextX: number, nextY: number, currentZoom: number) => {
      const frame = frameRef.current;
      if (!frame || !natural.w || !natural.h) return { x: nextX, y: nextY };
      const fw = frame.clientWidth;
      const fh = frame.clientHeight;
      const imgAspect = natural.w / natural.h;
      const frameAspect = fw / fh;

      let baseW: number;
      let baseH: number;
      if (imgAspect > frameAspect) {
        baseH = fh;
        baseW = fh * imgAspect;
      } else {
        baseW = fw;
        baseH = fw / imgAspect;
      }

      const scaledW = baseW * currentZoom;
      const scaledH = baseH * currentZoom;
      const maxX = Math.max(0, (scaledW - fw) / 2);
      const maxY = Math.max(0, (scaledH - fh) / 2);

      return {
        x: Math.max(-maxX, Math.min(maxX, nextX)),
        y: Math.max(-maxY, Math.min(maxY, nextY)),
      };
    },
    [natural],
  );

  async function handleConfirm() {
    const imgEl = imgRef.current;
    const frame = frameRef.current;
    if (!imgEl || !frame || !natural.w || !natural.h) return;

    setSaving(true);
    try {
      const fw = frame.clientWidth || 300;
      const fh = frame.clientHeight || 300;
      const imgAspect = natural.w / natural.h;
      const frameAspect = fw / fh;

      let baseW: number;
      let baseH: number;
      if (imgAspect > frameAspect) {
        baseH = fh;
        baseW = fh * imgAspect;
      } else {
        baseW = fw;
        baseH = fw / imgAspect;
      }

      const scaledW = baseW * zoom;
      const scaledH = baseH * zoom;

      const imgLeft = fw / 2 - scaledW / 2 + offset.x;
      const imgTop = fh / 2 - scaledH / 2 + offset.y;

      const sx = Math.max(0, (-imgLeft / scaledW) * natural.w);
      const sy = Math.max(0, (-imgTop / scaledH) * natural.h);
      const sw = Math.min(natural.w - sx, (fw / scaledW) * natural.w);
      const sh = Math.min(natural.h - sy, (fh / scaledH) * natural.h);

      const maxOut = 1200;
      const outScale = Math.min(1, maxOut / Math.max(sw, sh));
      const outW = Math.max(1, Math.round(sw * outScale));
      const outH = Math.max(1, Math.round(sh * outScale));

      const canvas = document.createElement("canvas");
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.drawImage(imgEl, sx, sy, sw, sh, 0, 0, outW, outH);

      const previewDataUrl = canvas.toDataURL("image/webp", 0.84);
      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("Could not encode WebP"))),
          "image/webp",
          0.84,
        );
      });

      await onApply(blob, previewDataUrl);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Crop and adjust photo"
      className="bg-ink/75 fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xs"
    >
      <div className="bg-sugar ring-cocoa/15 flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-[26px] shadow-[0_32px_90px_-24px_rgba(13,9,7,0.85)] ring-1">
        {/* Header */}
        <div className="border-cocoa/10 flex items-center justify-between border-b bg-white px-5 py-3.5">
          <div>
            <h3 className="font-display text-cocoa text-[1.25rem] font-semibold">
              Crop &amp; Adjust Photo
            </h3>
            <p className="text-cocoa-soft text-[12px]">
              Drag the photo to position it inside the frame
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Cancel crop"
            className="text-cocoa-soft hover:bg-vanilla hover:text-cocoa rounded-full p-2 transition-colors"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Aspect Ratio Pills */}
        <div className="border-cocoa/10 flex flex-wrap gap-1.5 border-b bg-white/70 px-5 py-2.5">
          {ASPECT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setAspect(opt.id);
                setOffset({ x: 0, y: 0 });
              }}
              className={cn(
                "min-h-8 rounded-full px-3 text-[12px] font-semibold transition-colors",
                aspect === opt.id
                  ? "bg-cocoa text-cream"
                  : "bg-vanilla text-cocoa hover:bg-toffee",
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Interactive Crop Stage */}
        <div className="bg-ink/90 flex flex-1 items-center justify-center overflow-hidden p-4">
          <div
            ref={frameRef}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              dragRef.current = {
                active: true,
                startX: e.clientX,
                startY: e.clientY,
                origX: offset.x,
                origY: offset.y,
              };
            }}
            onPointerMove={(e) => {
              if (!dragRef.current.active) return;
              const dx = e.clientX - dragRef.current.startX;
              const dy = e.clientY - dragRef.current.startY;
              setOffset(
                clampOffset(
                  dragRef.current.origX + dx,
                  dragRef.current.origY + dy,
                  zoom,
                ),
              );
            }}
            onPointerUp={() => {
              dragRef.current.active = false;
            }}
            onPointerCancel={() => {
              dragRef.current.active = false;
            }}
            style={{
              aspectRatio: String(activeRatio),
            }}
            className="ring-butterscotch relative max-h-[44vh] w-full max-w-[340px] cursor-grab touch-none overflow-hidden rounded-2xl bg-black/40 ring-2 active:cursor-grabbing"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={imgRef}
              src={src}
              alt="Crop preview"
              crossOrigin="anonymous"
              draggable={false}
              onLoad={(e) => {
                const el = e.currentTarget;
                setNatural({ w: el.naturalWidth, h: el.naturalHeight });
              }}
              style={{
                transform: `translate(-50%, -50%) translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
              }}
              className={cn(
                "pointer-events-none absolute top-1/2 left-1/2 max-w-none select-none",
                natural.w && natural.h && natural.w / natural.h > activeRatio
                  ? "h-full w-auto"
                  : "h-auto w-full",
              )}
            />

            {/* Rule-of-thirds grid overlay */}
            <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="border border-white/20" />
              ))}
            </div>
          </div>
        </div>

        {/* Zoom + Actions */}
        <div className="border-cocoa/10 space-y-3 border-t bg-white px-5 py-4">
          <div className="flex items-center gap-3">
            <ZoomIn className="text-cocoa-soft size-4 shrink-0" />
            <input
              type="range"
              min={1}
              max={3}
              step={0.05}
              value={zoom}
              onChange={(e) => {
                const nextZoom = Number(e.target.value);
                setZoom(nextZoom);
                setOffset((prev) => clampOffset(prev.x, prev.y, nextZoom));
              }}
              aria-label="Zoom"
              className="accent-caramel flex-1"
            />
            <span className="text-cocoa-soft w-10 text-right text-[12px] font-semibold">
              {zoom.toFixed(1)}x
            </span>
            <button
              type="button"
              onClick={() => {
                setZoom(1);
                setOffset({ x: 0, y: 0 });
              }}
              className="text-cocoa-soft hover:text-cocoa inline-flex items-center gap-1 rounded-full px-2 py-1 text-[12px] font-medium"
            >
              <RotateCcw className="size-3.5" />
              Reset
            </button>
          </div>

          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onCancel}
              className="bg-vanilla text-cocoa hover:bg-toffee min-h-10 rounded-full px-4 text-[13.5px] font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={saving || !natural.w}
              onClick={() => void handleConfirm()}
              className="bg-butterscotch text-ink hover:bg-butterscotch-soft inline-flex min-h-10 items-center gap-1.5 rounded-full px-5 text-[13.5px] font-bold transition-colors disabled:opacity-50"
            >
              <Check className="size-4" />
              {saving ? "Optimizing…" : "Apply & Use Photo"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
