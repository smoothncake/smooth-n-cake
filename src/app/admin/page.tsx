"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Eye,
  EyeOff,
  Film,
  KeyRound,
  Lock,
  LogOut,
  Megaphone,
  MessageSquareQuote,
  Pencil,
  Phone,
  Plus,
  RotateCcw,
  Save,
  Search,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { defaultSiteContent } from "@/lib/cms/defaults";
import { LOCAL_CMS_KEY, mergeContent } from "@/lib/cms/store";
import type { CmsSiteContent } from "@/lib/cms/types";
import { BrandBadge } from "@/components/shared/brand-badge";
import { ImageField } from "@/components/admin/image-field";
import { cn } from "@/lib/utils";

const PASSCODE_SESSION_KEY = "snc-admin-passcode-v1";
const PASSCODE_LOCAL_KEY = "snc-admin-passcode-saved-v1";
const DEFAULT_LOCAL_PASSCODE = "smooth2026";

type TabId =
  | "hero"
  | "cakes"
  | "features"
  | "custom"
  | "gallery"
  | "video"
  | "story"
  | "promise"
  | "testimonials"
  | "order"
  | "popup"
  | "contact"
  | "settings";

/** Exact section order of the main Smooth n' Cake website. */
const TABS: { id: TabId; label: string }[] = [
  { id: "hero", label: "1. Hero Banner" },
  { id: "cakes", label: "2. Signature Cakes & Prices" },
  { id: "features", label: "3. Why Choose Us?" },
  { id: "custom", label: "4. Customised Cakes" },
  { id: "gallery", label: "5. Cake Gallery" },
  { id: "video", label: "6. Featured Video" },
  { id: "story", label: "7. Our Story" },
  { id: "promise", label: "8. Our Promise" },
  { id: "testimonials", label: "9. Customer Reviews" },
  { id: "order", label: "10. Order Your Cake" },
  { id: "popup", label: "11. Pop-up Offer" },
  { id: "contact", label: "12. Contact & Footer" },
  { id: "settings", label: "13. Assistant & Password" },
];

export default function AdminPage() {
  const [passcode, setPasscode] = useState("");
  const [showPasscode, setShowPasscode] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState<TabId>("cakes");
  const [content, setContent] = useState<CmsSiteContent>(defaultSiteContent);
  const [saving, setSaving] = useState(false);
  const [errorBanner, setErrorBanner] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Compact list / tap-to-edit state (keeps mobile ultra-fast)
  const [cakeSearch, setCakeSearch] = useState("");
  const [editingCakeSlug, setEditingCakeSlug] = useState<string | null>(null);
  const [editingGalleryId, setEditingGalleryId] = useState<string | null>(null);
  const [editingCustomIdx, setEditingCustomIdx] = useState<number | null>(null);
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [videoUploadState, setVideoUploadState] = useState<{
    idx: number;
    progress: number;
    status: "uploading" | "publishing";
  } | null>(null);
  const [videoPublishedIdx, setVideoPublishedIdx] = useState<number | null>(
    null,
  );

  // Server-only assistant keys (never exposed on the public site)
  const [groqApiKey, setGroqApiKey] = useState("");
  const [openrouterApiKey, setOpenrouterApiKey] = useState("");
  const [newPasscode, setNewPasscode] = useState("");
  const [showNewPass, setShowNewPass] = useState(false);
  const [showGroq, setShowGroq] = useState(false);
  const [showOr, setShowOr] = useState(false);
  const [keyStatus, setKeyStatus] = useState<{
    hasGroq: boolean;
    hasOpenrouter: boolean;
    hasR2: boolean;
  }>({ hasGroq: false, hasOpenrouter: false, hasR2: false });

  useEffect(() => {
    void (async () => {
      const savedPass =
        sessionStorage.getItem(PASSCODE_SESSION_KEY) ??
        localStorage.getItem(PASSCODE_LOCAL_KEY);
      if (savedPass) {
        setPasscode(savedPass);
        await verifyLogin(savedPass, true);
      }

      try {
        const res = await fetch(`/api/content?t=${Date.now()}`, {
          cache: "no-store",
        });
        if (res.ok) {
          const data = (await res.json()) as {
            content?: Partial<CmsSiteContent> | null;
          };
          if (data.content) {
            setContent(mergeContent(data.content));
            return;
          }
        }
      } catch {
        // Fallback to browser storage
      }
      try {
        const raw = localStorage.getItem(LOCAL_CMS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<CmsSiteContent>;
          setContent(mergeContent(parsed));
        }
      } catch {
        // Ignore
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function persistPasscode(code: string) {
    sessionStorage.setItem(PASSCODE_SESSION_KEY, code);
    if (rememberMe) {
      localStorage.setItem(PASSCODE_LOCAL_KEY, code);
    } else {
      localStorage.removeItem(PASSCODE_LOCAL_KEY);
    }
  }

  async function verifyLogin(code: string, silent = false) {
    setAuthError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode: code }),
      });
      if (res.ok) {
        persistPasscode(code);
        setAuthed(true);
        void loadKeyStatus(code);
        return;
      }
      if (res.status === 401) {
        if (!silent) setAuthError("Incorrect password. Please try again.");
        return;
      }
    } catch {
      // Local preview fallback
    }

    if (code === DEFAULT_LOCAL_PASSCODE) {
      persistPasscode(code);
      setAuthed(true);
    } else if (!silent) {
      setAuthError("Incorrect password. Please try again.");
    }
  }

  function handleSignOut() {
    sessionStorage.removeItem(PASSCODE_SESSION_KEY);
    localStorage.removeItem(PASSCODE_LOCAL_KEY);
    setAuthed(false);
    setPasscode("");
  }

  async function loadKeyStatus(code: string) {
    try {
      const res = await fetch("/api/admin/settings", {
        headers: { "x-admin-passcode": code },
      });
      if (res.ok) {
        const data = (await res.json()) as {
          hasGroq?: boolean;
          hasOpenrouter?: boolean;
          hasR2?: boolean;
        };
        setKeyStatus({
          hasGroq: Boolean(data.hasGroq),
          hasOpenrouter: Boolean(data.hasOpenrouter),
          hasR2: Boolean(data.hasR2),
        });
      }
    } catch {
      // Ignore locally
    }
  }

  async function handleVideoUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    idx: number,
  ) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setErrorBanner("");
    setVideoPublishedIdx(null);

    const maxBytes = 24 * 1024 * 1024;
    if (file.size > maxBytes) {
      setErrorBanner(
        `This video is ${(file.size / 1024 / 1024).toFixed(1)} MB. Please choose a short clip under 24 MB so it uploads quickly and plays smoothly on mobile.`,
      );
      return;
    }

    setVideoUploadState({ idx, progress: 5, status: "uploading" });
    try {
      const uploadedUrl = await new Promise<string>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("POST", "/api/admin/upload");
        xhr.setRequestHeader("Content-Type", file.type || "video/mp4");
        xhr.setRequestHeader("x-admin-passcode", passcode);
        xhr.setRequestHeader("x-filename", file.name || `video-${idx + 1}.mp4`);

        xhr.upload.onprogress = (evt) => {
          if (evt.lengthComputable) {
            const pct = Math.min(99, Math.round((evt.loaded / evt.total) * 100));
            setVideoUploadState({ idx, progress: pct, status: "uploading" });
          }
        };

        xhr.onload = () => {
          try {
            const parsed = JSON.parse(xhr.responseText || "{}") as {
              url?: string;
              error?: string;
            };
            if (xhr.status >= 200 && xhr.status < 300 && parsed.url) {
              resolve(parsed.url);
            } else {
              reject(new Error(parsed.error || "Upload failed"));
            }
          } catch {
            reject(new Error("Upload failed"));
          }
        };

        xhr.onerror = () => reject(new Error("Network error while uploading"));
        xhr.send(file);
      });

      const list = [
        ...(content.videoShowcase.items ??
          defaultSiteContent.videoShowcase.items ??
          []),
      ];
      if (list[idx]) {
        list[idx] = { ...list[idx], videoSrc: uploadedUrl };
      }
      const nextContent: CmsSiteContent = {
        ...content,
        videoShowcase: {
          ...content.videoShowcase,
          videoSrc: idx === 0 ? uploadedUrl : content.videoShowcase.videoSrc,
          items: list,
        },
      };
      setContent(nextContent);

      try {
        localStorage.setItem(LOCAL_CMS_KEY, JSON.stringify(nextContent));
      } catch {
        // Ignore storage limits
      }

      // Instant auto-publish so the uploaded video is live immediately
      setVideoUploadState({ idx, progress: 100, status: "publishing" });
      const pubRes = await fetch("/api/admin/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode, content: nextContent }),
      });
      if (pubRes.ok) {
        setVideoPublishedIdx(idx);
      } else {
        setErrorBanner(
          "Video uploaded, but auto-publish failed. Please tap Save & Publish.",
        );
      }
    } catch (err) {
      setErrorBanner(
        err instanceof Error && err.message
          ? err.message
          : "Could not upload video right now. Please try again in a moment.",
      );
    } finally {
      setVideoUploadState(null);
    }
  }

  async function handleSaveAndPublish() {
    setSaving(true);
    setErrorBanner("");

    try {
      localStorage.setItem(LOCAL_CMS_KEY, JSON.stringify(content));
      Object.keys(sessionStorage)
        .filter((k) => k.startsWith("snc-promo-dismissed-"))
        .forEach((k) => sessionStorage.removeItem(k));
    } catch {
      // Ignore storage limits
    }

    try {
      const res = await fetch("/api/admin/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          passcode,
          content,
          groqApiKey: groqApiKey.trim() || undefined,
          openrouterApiKey: openrouterApiKey.trim() || undefined,
          newPasscode: newPasscode.trim() || undefined,
        }),
      });
      if (res.ok) {
        const activePass = newPasscode.trim() || passcode;
        if (newPasscode.trim()) {
          setPasscode(activePass);
          persistPasscode(activePass);
          setNewPasscode("");
        }
        setGroqApiKey("");
        setOpenrouterApiKey("");
        void loadKeyStatus(activePass);
        setShowSuccessModal(true);
      } else if (res.status === 401) {
        setErrorBanner(
          "Your admin password did not match. Please sign out and sign in again.",
        );
      } else if (res.status === 503) {
        setErrorBanner(
          "Saved on this device only. Online publishing storage is not connected to this deployment yet.",
        );
      } else {
        setErrorBanner("Could not publish online right now. Please try again.");
      }
    } catch {
      setShowSuccessModal(true);
    } finally {
      setSaving(false);
    }
  }

  function handleReset() {
    setContent(defaultSiteContent);
    setErrorBanner("");
  }

  /* ──────────────────────────────────────────────────────────────────────────
   * LOGIN PANEL (Mobile-first, Eye toggle, Browser Save Password support)
   * ────────────────────────────────────────────────────────────────────────── */
  if (!authed) {
    return (
      <div className="bg-sugar text-cocoa flex min-h-screen flex-col items-center justify-center p-5">
        <div className="ring-cocoa/10 w-full max-w-md overflow-hidden rounded-[30px] bg-white shadow-[0_32px_80px_-36px_rgba(42,26,16,0.42)] ring-1">
          <div className="bg-ink text-cream px-7 py-6">
            <div className="flex items-center gap-3.5">
              <BrandBadge size={50} />
              <div>
                <p className="text-butterscotch text-[11px] font-bold tracking-[0.18em] uppercase">
                  Owner Portal
                </p>
                <h1 className="font-display text-cream text-[1.75rem] leading-tight font-semibold">
                  Smooth n&rsquo; Cake
                </h1>
              </div>
            </div>
            <p className="text-latte mt-3 text-[13.5px] leading-relaxed">
              Sign in to update your cakes, prices, photos, video showcase, and
              reviews.
            </p>
          </div>

          <form
            method="post"
            autoComplete="on"
            onSubmit={(e) => {
              e.preventDefault();
              void verifyLogin(passcode);
            }}
            className="space-y-5 p-7"
          >
            {/* Hidden username lets iOS/Android/Chrome Password Manager save the password */}
            <input
              type="text"
              name="username"
              autoComplete="username"
              defaultValue="smoothncake-owner"
              readOnly
              tabIndex={-1}
              aria-hidden="true"
              className="sr-only"
            />

            <div>
              <label
                htmlFor="admin-pass"
                className="text-cocoa mb-1.5 block text-[13.5px] font-semibold"
              >
                Admin Password
              </label>
              <div className="relative">
                <Lock className="text-cocoa-soft absolute top-1/2 left-3.5 size-4 -translate-y-1/2" />
                <input
                  id="admin-pass"
                  name="password"
                  type={showPasscode ? "text" : "password"}
                  autoComplete="current-password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter your password"
                  className="border-cocoa/20 text-cocoa focus:border-caramel w-full rounded-xl border bg-white py-3 pr-12 pl-10 text-[15px] outline-none"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPasscode((v) => !v)}
                  aria-label={
                    showPasscode ? "Hide password" : "Show password"
                  }
                  className="text-cocoa-soft hover:text-cocoa absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1.5 transition-colors"
                >
                  {showPasscode ? (
                    <EyeOff className="size-4.5" />
                  ) : (
                    <Eye className="size-4.5" />
                  )}
                </button>
              </div>
              {authError && (
                <p className="text-cherry mt-2 text-[13px] font-medium">
                  {authError}
                </p>
              )}
            </div>

            <label className="text-cocoa flex cursor-pointer items-center gap-2.5 text-[13.5px] font-medium select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-caramel size-4 rounded"
              />
              Keep me signed in on this phone / PC
            </label>

            <button
              type="submit"
              className="bg-butterscotch text-ink hover:bg-butterscotch-soft min-h-12 w-full rounded-full text-[15.5px] font-bold shadow-sm transition-colors"
            >
              Sign In to Website Manager
            </button>

            <div className="text-center">
              <Link
                href="/"
                className="text-cocoa-soft hover:text-caramel text-[13px] font-semibold transition-colors"
              >
                ← Back to Main Website
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const filteredCakes = content.cakes.filter((cake) => {
    const q = cakeSearch.trim().toLowerCase();
    if (!q) return true;
    const compactQ = q.replace(/\s+/g, "");
    const haystack = `${cake.name} ${cake.category} ${cake.description} ${cake.price ?? ""}`.toLowerCase();
    return (
      haystack.includes(q) || haystack.replace(/\s+/g, "").includes(compactQ)
    );
  });

  return (
    <div className="bg-sugar text-cocoa min-h-screen pb-24 lg:pb-12">
      {/* Top Bar */}
      <header className="bg-ink text-cream border-cream/10 sticky top-0 z-40 border-b">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <BrandBadge size={38} />
            <div className="min-w-0">
              <p className="font-display text-cream truncate text-[1.2rem] leading-tight font-semibold sm:text-[1.35rem]">
                Website Manager
              </p>
              <p className="text-latte hidden truncate text-[12px] sm:block">
                Sections match your main website from top to bottom
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="border-cream/20 text-cream hover:bg-cream hover:text-ink inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-[13px] font-semibold transition-colors sm:min-h-10 sm:px-4"
            >
              <span className="hidden sm:inline">Visit Main Site</span>
              <span className="sm:hidden">Site</span>
              <ExternalLink className="size-3.5" />
            </Link>
            <button
              type="button"
              disabled={saving}
              onClick={handleSaveAndPublish}
              className="bg-butterscotch text-ink hover:bg-butterscotch-soft hidden min-h-10 items-center gap-2 rounded-full px-5 text-[14px] font-bold transition-colors disabled:opacity-60 sm:inline-flex"
            >
              <Save className="size-4" />
              {saving ? "Publishing…" : "Save & Publish"}
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              title="Sign out"
              aria-label="Sign out"
              className="border-cream/20 text-latte hover:text-cream grid size-9 place-items-center rounded-full border transition-colors sm:size-10"
            >
              <LogOut className="size-4" />
            </button>
          </div>
        </div>
      </header>

      {errorBanner && (
        <div className="mx-auto mt-4 max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="bg-cherry/10 text-cherry border-cherry/30 rounded-2xl border px-4 py-3 text-[13.5px] font-semibold">
            {errorBanner}
          </div>
        </div>
      )}

      <div className="mx-auto grid max-w-[1360px] gap-5 px-4 py-5 sm:px-6 lg:grid-cols-[260px_1fr] lg:gap-7 lg:px-8 lg:py-8">
        {/* Section Flow Navigation (Matches Main Website Order) */}
        <nav
          aria-label="Website sections"
          className="-mx-4 flex flex-row gap-1.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 lg:flex-col lg:pb-0"
        >
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn(
                "min-h-10 shrink-0 rounded-xl px-3.5 text-left text-[13.5px] font-semibold transition-colors lg:min-h-11 lg:px-4 lg:text-[14px]",
                tab === t.id
                  ? "bg-cocoa text-cream shadow-xs"
                  : "text-cocoa hover:bg-vanilla ring-cocoa/10 bg-white ring-1 lg:ring-0",
              )}
            >
              {t.label}
            </button>
          ))}

          <button
            type="button"
            onClick={handleReset}
            className="text-cocoa-soft hover:text-cherry mt-2 hidden items-center gap-2 rounded-xl px-4 py-2.5 text-left text-[13px] font-medium transition-colors lg:inline-flex"
          >
            <RotateCcw className="size-3.5" />
            Restore Default Text
          </button>
        </nav>

        {/* Main Editor Card */}
        <main className="ring-cocoa/10 min-w-0 rounded-[24px] bg-white p-4 shadow-[0_20px_50px_-34px_rgba(42,26,16,0.3)] ring-1 sm:p-7">
          {/* 1. HERO BANNER */}
          {tab === "hero" && (
            <div className="space-y-5">
              <SectionHeader
                title="Hero Banner"
                subtitle="The very first screen visitors see when they open your website."
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <InputField
                  label="First Headline Line"
                  value={content.hero.line1}
                  onChange={(v) =>
                    setContent({
                      ...content,
                      hero: { ...content.hero, line1: v },
                    })
                  }
                />
                <InputField
                  label="Second Headline Line"
                  value={content.hero.line2}
                  onChange={(v) =>
                    setContent({
                      ...content,
                      hero: { ...content.hero, line2: v },
                    })
                  }
                />
              </div>
              <TextAreaField
                label="Short Welcome Text"
                value={content.hero.subtitle}
                onChange={(v) =>
                  setContent({
                    ...content,
                    hero: { ...content.hero, subtitle: v },
                  })
                }
              />
              <InputField
                label="Main Button Text"
                value={content.hero.ctaLabel}
                onChange={(v) =>
                  setContent({
                    ...content,
                    hero: { ...content.hero, ctaLabel: v },
                  })
                }
              />
              <ImageField
                label="Hero Background Cake Photo"
                value={content.hero.imageSrc}
                passcode={passcode}
                defaultAspect="16:9"
                onChange={(v) =>
                  setContent({
                    ...content,
                    hero: { ...content.hero, imageSrc: v },
                  })
                }
              />
            </div>
          )}

          {/* 2. SIGNATURE CAKES & PRICES (Compact tap-to-edit + blank new card) */}
          {tab === "cakes" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <SectionHeader
                  title={`Signature Cakes & Prices (${content.cakes.length})`}
                  subtitle="Tap any cake to edit its photo, name, or price."
                />
                <button
                  type="button"
                  onClick={() => {
                    const newSlug = `cake-${Date.now()}`;
                    setContent({
                      ...content,
                      cakes: [
                        {
                          slug: newSlug,
                          name: "",
                          category: "Flavours",
                          description: "",
                          price: "",
                          imageSrc: "",
                          imageAlt: "",
                          featured: false,
                        },
                        ...content.cakes,
                      ],
                    });
                    setCakeSearch("");
                    setEditingCakeSlug(newSlug);
                  }}
                  className="bg-caramel hover:bg-caramel-deep inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-[13.5px] font-bold text-white transition-colors"
                >
                  <Plus className="size-4" />
                  Add New Cake
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <InputField
                  label="Section Heading"
                  value={content.flavoursHeading}
                  onChange={(v) =>
                    setContent({ ...content, flavoursHeading: v })
                  }
                />
                <div>
                  <label className="text-cocoa mb-1 block text-[13px] font-semibold">
                    Quick Search
                  </label>
                  <div className="relative">
                    <Search className="text-cocoa-soft absolute top-1/2 left-3 size-4 -translate-y-1/2" />
                    <input
                      type="text"
                      value={cakeSearch}
                      onChange={(e) => setCakeSearch(e.target.value)}
                      placeholder="Search flavour or category…"
                      className="border-cocoa/15 text-cocoa focus:border-caramel w-full rounded-xl border bg-white py-2 pr-3 pl-9 text-[14px] outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                {filteredCakes.length === 0 && (
                  <div className="bg-vanilla/60 text-cocoa-soft rounded-2xl p-6 text-center text-[14px]">
                    No cakes match &ldquo;{cakeSearch}&rdquo;.{" "}
                    <button
                      type="button"
                      onClick={() => setCakeSearch("")}
                      className="text-caramel font-bold underline"
                    >
                      Clear search
                    </button>
                  </div>
                )}
                {filteredCakes.map((cake) => {
                  const realIdx = content.cakes.findIndex(
                    (c) => c.slug === cake.slug,
                  );
                  const isOpen = editingCakeSlug === cake.slug;
                  return (
                    <div
                      key={cake.slug}
                      className={cn(
                        "ring-cocoa/10 rounded-2xl ring-1 transition-colors",
                        isOpen ? "bg-sugar/80 p-4" : "bg-white",
                      )}
                    >
                      {/* Compact Row */}
                      <div className="flex items-center gap-3 p-2.5">
                        <button
                          type="button"
                          onClick={() =>
                            setEditingCakeSlug(isOpen ? null : cake.slug)
                          }
                          className="flex min-w-0 flex-1 items-center gap-3 text-left"
                        >
                          <div className="bg-oat ring-cocoa/10 size-12 shrink-0 overflow-hidden rounded-xl ring-1">
                            {cake.imageSrc ? (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img
                                src={cake.imageSrc}
                                alt={cake.name || "Cake"}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="text-cocoa-soft grid h-full w-full place-items-center text-[10px]">
                                Photo
                              </div>
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-cocoa truncate text-[14.5px] font-semibold">
                              {cake.name || "Untitled Cake (Tap to edit)"}
                            </p>
                            <p className="text-cocoa-soft truncate text-[12px]">
                              {cake.category}
                              {cake.price ? ` · ${cake.price}` : ""}
                              {cake.featured ? " · Signature" : ""}
                            </p>
                          </div>
                          <span className="bg-vanilla text-cocoa inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-[12px] font-semibold">
                            <Pencil className="size-3" />
                            {isOpen ? "Done" : "Edit"}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setContent({
                              ...content,
                              cakes: content.cakes.filter(
                                (c) => c.slug !== cake.slug,
                              ),
                            });
                            if (isOpen) setEditingCakeSlug(null);
                          }}
                          aria-label={`Remove ${cake.name}`}
                          className="text-cherry hover:bg-cherry/10 shrink-0 rounded-lg p-2"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>

                      {/* Expanded Edit Form (only 1 rendered at a time!) */}
                      {isOpen && realIdx !== -1 && (
                        <div className="border-cocoa/10 mt-3 space-y-3 border-t pt-4">
                          <div className="grid gap-3 sm:grid-cols-3">
                            <InputField
                              label="Cake Name"
                              value={cake.name}
                              placeholder="e.g. Classic Butterscotch"
                              onChange={(v) => {
                                const next = [...content.cakes];
                                next[realIdx] = {
                                  ...cake,
                                  name: v,
                                  imageAlt: v || "Cake from Smooth n' Cake",
                                };
                                setContent({ ...content, cakes: next });
                              }}
                            />
                            <InputField
                              label="Price (optional, e.g. ₹650 / kg)"
                              value={cake.price ?? ""}
                              placeholder="Leave blank to hide price"
                              onChange={(v) => {
                                const next = [...content.cakes];
                                next[realIdx] = { ...cake, price: v };
                                setContent({ ...content, cakes: next });
                              }}
                            />
                            <div>
                              <label className="text-cocoa mb-1 block text-[13px] font-semibold">
                                Category
                              </label>
                              <select
                                value={cake.category}
                                onChange={(e) => {
                                  const next = [...content.cakes];
                                  next[realIdx] = {
                                    ...cake,
                                    category: e.target.value,
                                  };
                                  setContent({ ...content, cakes: next });
                                }}
                                className="border-cocoa/15 text-cocoa w-full rounded-xl border bg-white px-3 py-2 text-[14px]"
                              >
                                <option value="Flavours">Flavours</option>
                                <option value="Chocolate Flavours">
                                  Chocolate Flavours
                                </option>
                                <option value="Special Cakes">
                                  Special Cakes
                                </option>
                                <option value="Special Chocolate">
                                  Special Chocolate
                                </option>
                              </select>
                            </div>
                          </div>

                          <InputField
                            label="Short Description"
                            value={cake.description}
                            placeholder="Fresh cream, flavour notes, etc."
                            onChange={(v) => {
                              const next = [...content.cakes];
                              next[realIdx] = { ...cake, description: v };
                              setContent({ ...content, cakes: next });
                            }}
                          />

                          <label className="text-cocoa inline-flex cursor-pointer items-center gap-2 text-[13px] font-semibold">
                            <input
                              type="checkbox"
                              checked={cake.featured}
                              onChange={(e) => {
                                const next = [...content.cakes];
                                next[realIdx] = {
                                  ...cake,
                                  featured: e.target.checked,
                                };
                                setContent({ ...content, cakes: next });
                              }}
                              className="accent-caramel size-4"
                            />
                            Show in Signature Highlights
                          </label>

                          <ImageField
                            label="Cake Photo"
                            value={cake.imageSrc}
                            passcode={passcode}
                            defaultAspect="1:1"
                            onChange={(v) => {
                              const next = [...content.cakes];
                              next[realIdx] = { ...cake, imageSrc: v };
                              setContent({ ...content, cakes: next });
                            }}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. WHY CHOOSE US */}
          {tab === "features" && (
            <div className="space-y-5">
              <SectionHeader
                title="Why Choose Us?"
                subtitle="The highlight cards shown right below your flavours."
              />
              <InputField
                label="Section Title"
                value={content.features.title}
                onChange={(v) =>
                  setContent({
                    ...content,
                    features: { ...content.features, title: v },
                  })
                }
              />
              <div className="grid gap-4 sm:grid-cols-2">
                {content.features.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-sugar/70 ring-cocoa/10 space-y-2.5 rounded-2xl p-4 ring-1"
                  >
                    <InputField
                      label={`Card ${idx + 1} Title`}
                      value={item.title}
                      onChange={(v) => {
                        const next = [...content.features.items];
                        next[idx] = { ...item, title: v };
                        setContent({
                          ...content,
                          features: { ...content.features, items: next },
                        });
                      }}
                    />
                    <TextAreaField
                      label={`Card ${idx + 1} Description`}
                      value={item.body}
                      onChange={(v) => {
                        const next = [...content.features.items];
                        next[idx] = { ...item, body: v };
                        setContent({
                          ...content,
                          features: { ...content.features, items: next },
                        });
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. CUSTOMISED CAKES */}
          {tab === "custom" && (
            <div className="space-y-5">
              <SectionHeader
                title="Customised Cakes"
                subtitle="Tap any celebration style below to update its photo or text."
              />
              <InputField
                label="Section Title"
                value={content.customCakes.title}
                onChange={(v) =>
                  setContent({
                    ...content,
                    customCakes: { ...content.customCakes, title: v },
                  })
                }
              />
              <TextAreaField
                label="Section Intro"
                value={content.customCakes.intro}
                onChange={(v) =>
                  setContent({
                    ...content,
                    customCakes: { ...content.customCakes, intro: v },
                  })
                }
              />
              <div className="space-y-2.5">
                {content.customCakes.items.map((item, idx) => {
                  const isOpen = editingCustomIdx === idx;
                  return (
                    <div
                      key={idx}
                      className={cn(
                        "ring-cocoa/10 rounded-2xl ring-1 transition-colors",
                        isOpen ? "bg-sugar/80 p-4" : "bg-white",
                      )}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setEditingCustomIdx(isOpen ? null : idx)
                        }
                        className="flex w-full items-center gap-3 p-2.5 text-left"
                      >
                        <div className="bg-oat ring-cocoa/10 size-12 shrink-0 overflow-hidden rounded-xl ring-1">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.imageSrc}
                            alt={item.name}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-cocoa truncate text-[14.5px] font-semibold">
                            {item.name}
                          </p>
                          <p className="text-cocoa-soft truncate text-[12px]">
                            {item.occasion}
                          </p>
                        </div>
                        <ChevronRight
                          className={cn(
                            "text-cocoa-soft size-4 transition-transform",
                            isOpen && "rotate-90",
                          )}
                        />
                      </button>

                      {isOpen && (
                        <div className="border-cocoa/10 mt-3 space-y-3 border-t pt-4">
                          <div className="grid gap-3 sm:grid-cols-2">
                            <InputField
                              label="Card Title"
                              value={item.name}
                              onChange={(v) => {
                                const next = [...content.customCakes.items];
                                next[idx] = { ...item, name: v };
                                setContent({
                                  ...content,
                                  customCakes: {
                                    ...content.customCakes,
                                    items: next,
                                  },
                                });
                              }}
                            />
                            <InputField
                              label="Occasion"
                              value={item.occasion}
                              onChange={(v) => {
                                const next = [...content.customCakes.items];
                                next[idx] = { ...item, occasion: v };
                                setContent({
                                  ...content,
                                  customCakes: {
                                    ...content.customCakes,
                                    items: next,
                                  },
                                });
                              }}
                            />
                          </div>
                          <InputField
                            label="Short Description"
                            value={item.blurb}
                            onChange={(v) => {
                              const next = [...content.customCakes.items];
                              next[idx] = { ...item, blurb: v };
                              setContent({
                                ...content,
                                customCakes: {
                                  ...content.customCakes,
                                  items: next,
                                },
                              });
                            }}
                          />
                          <ImageField
                            label="Photo"
                            value={item.imageSrc}
                            passcode={passcode}
                            defaultAspect="4:3"
                            onChange={(v) => {
                              const next = [...content.customCakes.items];
                              next[idx] = { ...item, imageSrc: v };
                              setContent({
                                ...content,
                                customCakes: {
                                  ...content.customCakes,
                                  items: next,
                                },
                              });
                            }}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 5. CAKE GALLERY (Compact grid + blank new photo) */}
          {tab === "gallery" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <SectionHeader
                  title={`Our Cake Gallery (${content.gallery.items.length})`}
                  subtitle="Tap any photo to edit its title, caption, or crop."
                />
                <button
                  type="button"
                  onClick={() => {
                    const newId = `g-${Date.now()}`;
                    setContent({
                      ...content,
                      gallery: {
                        ...content.gallery,
                        items: [
                          {
                            id: newId,
                            title: "",
                            category: "Custom",
                            caption: "",
                            imageSrc: "",
                            imageAlt: "",
                          },
                          ...content.gallery.items,
                        ],
                      },
                    });
                    setEditingGalleryId(newId);
                  }}
                  className="bg-caramel hover:bg-caramel-deep inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-[13.5px] font-bold text-white transition-colors"
                >
                  <Plus className="size-4" />
                  Add Photo
                </button>
              </div>

              <InputField
                label="Gallery Title"
                value={content.gallery.title}
                onChange={(v) =>
                  setContent({
                    ...content,
                    gallery: { ...content.gallery, title: v },
                  })
                }
              />

              <div className="space-y-2.5">
                {content.gallery.items.map((item) => {
                  const realIdx = content.gallery.items.findIndex(
                    (g) => g.id === item.id,
                  );
                  const isOpen = editingGalleryId === item.id;
                  return (
                    <div
                      key={item.id}
                      className={cn(
                        "ring-cocoa/10 rounded-2xl ring-1 transition-colors",
                        isOpen ? "bg-sugar/80 p-4" : "bg-white",
                      )}
                    >
                      <div className="flex items-center gap-3 p-2.5">
                        <button
                          type="button"
                          onClick={() =>
                            setEditingGalleryId(isOpen ? null : item.id)
                          }
                          className="flex min-w-0 flex-1 items-center gap-3 text-left"
                        >
                          <div className="bg-oat ring-cocoa/10 size-12 shrink-0 overflow-hidden rounded-xl ring-1">
                            {item.imageSrc ? (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img
                                src={item.imageSrc}
                                alt={item.title || "Gallery photo"}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="text-cocoa-soft grid h-full w-full place-items-center text-[10px]">
                                Photo
                              </div>
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-cocoa truncate text-[14.5px] font-semibold">
                              {item.title || "New Photo (Tap to edit)"}
                            </p>
                            <p className="text-cocoa-soft truncate text-[12px]">
                              {item.caption || "Tap to add caption & photo"}
                            </p>
                          </div>
                          <span className="bg-vanilla text-cocoa inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-[12px] font-semibold">
                            <Pencil className="size-3" />
                            {isOpen ? "Done" : "Edit"}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setContent({
                              ...content,
                              gallery: {
                                ...content.gallery,
                                items: content.gallery.items.filter(
                                  (g) => g.id !== item.id,
                                ),
                              },
                            });
                            if (isOpen) setEditingGalleryId(null);
                          }}
                          aria-label={`Remove ${item.title}`}
                          className="text-cherry hover:bg-cherry/10 shrink-0 rounded-lg p-2"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>

                      {isOpen && realIdx !== -1 && (
                        <div className="border-cocoa/10 mt-3 space-y-3 border-t pt-4">
                          <div className="grid gap-3 sm:grid-cols-2">
                            <InputField
                              label="Title"
                              value={item.title}
                              placeholder="e.g. Two-Tier Chocolate Cake"
                              onChange={(v) => {
                                const next = [...content.gallery.items];
                                next[realIdx] = {
                                  ...item,
                                  title: v,
                                  imageAlt:
                                    v || "Custom cake from Smooth n' Cake",
                                };
                                setContent({
                                  ...content,
                                  gallery: { ...content.gallery, items: next },
                                });
                              }}
                            />
                            <InputField
                              label="Caption"
                              value={item.caption}
                              placeholder="Short description"
                              onChange={(v) => {
                                const next = [...content.gallery.items];
                                next[realIdx] = { ...item, caption: v };
                                setContent({
                                  ...content,
                                  gallery: { ...content.gallery, items: next },
                                });
                              }}
                            />
                          </div>
                          <ImageField
                            label="Gallery Photo"
                            value={item.imageSrc}
                            passcode={passcode}
                            defaultAspect="4:5"
                            onChange={(v) => {
                              const next = [...content.gallery.items];
                              next[realIdx] = { ...item, imageSrc: v };
                              setContent({
                                ...content,
                                gallery: { ...content.gallery, items: next },
                              });
                            }}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 6. FEATURED VIDEO SHOWCASE */}
          {tab === "video" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <Film className="text-caramel size-6" />
                  <SectionHeader
                    title="Featured Videos (3-Video Showcase)"
                    subtitle="Shown right below your Cake Gallery with direct WhatsApp Order buttons."
                  />
                </div>
                <label className="bg-vanilla inline-flex cursor-pointer items-center gap-2.5 rounded-full px-4 py-2 text-[14px] font-bold">
                  <input
                    type="checkbox"
                    checked={content.videoShowcase.enabled}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        videoShowcase: {
                          ...content.videoShowcase,
                          enabled: e.target.checked,
                        },
                      })
                    }
                    className="accent-caramel size-4"
                  />
                  {content.videoShowcase.enabled
                    ? "Section is ON"
                    : "Section is OFF"}
                </label>
              </div>

              <div className="space-y-4">
                {(
                  content.videoShowcase.items ??
                  defaultSiteContent.videoShowcase.items ??
                  []
                ).map((vid, vIdx) => (
                  <div
                    key={vid.id || vIdx}
                    className="bg-sugar/70 ring-cocoa/10 space-y-4 rounded-2xl p-4 ring-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-caramel text-[13px] font-bold">
                        Video #{vIdx + 1} · {vid.title || "Untitled Cake"}
                      </span>
                      {videoPublishedIdx === vIdx && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#1f9d55]/15 px-2.5 py-0.5 text-[11.5px] font-bold text-[#1f9d55]">
                          <CheckCircle2 className="size-3.5" />
                          Uploaded &amp; Published Live
                        </span>
                      )}
                    </div>

                    <div className="grid gap-4 md:grid-cols-[140px_1fr]">
                      <div className="bg-ink mx-auto aspect-[9/14] w-32 overflow-hidden rounded-2xl">
                        {vid.videoSrc ? (
                          <video
                            src={vid.videoSrc}
                            controls
                            muted
                            playsInline
                            preload="metadata"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="text-latte grid h-full w-full place-items-center p-2 text-center text-[11px]">
                            No video
                          </div>
                        )}
                      </div>

                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <label className="bg-vanilla text-cocoa hover:bg-toffee inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-[13px] font-semibold transition-colors">
                            <Upload className="size-4" />
                            {videoUploadState?.idx === vIdx
                              ? videoUploadState.status === "publishing"
                                ? "Publishing Live…"
                                : `Uploading ${videoUploadState.progress}%…`
                              : "Upload & Publish Video"}
                            <input
                              type="file"
                              accept="video/mp4,video/webm,video/quicktime"
                              disabled={videoUploadState !== null}
                              onChange={(e) => void handleVideoUpload(e, vIdx)}
                              className="sr-only"
                            />
                          </label>
                          <span className="text-cocoa-soft text-[11.5px]">
                            Max 24 MB · Auto-publishes when done
                          </span>
                        </div>
                        {videoUploadState?.idx === vIdx && (
                          <div className="bg-vanilla h-2 w-full overflow-hidden rounded-full">
                            <div
                              className="bg-caramel h-full transition-all duration-200"
                              style={{ width: `${videoUploadState.progress}%` }}
                            />
                          </div>
                        )}

                        <div className="grid gap-3 sm:grid-cols-2">
                          <InputField
                            label="Cake Name"
                            value={vid.title}
                            placeholder="e.g. Signature Celebration Cake"
                            onChange={(v) => {
                              const next = [
                                ...(content.videoShowcase.items ??
                                  defaultSiteContent.videoShowcase.items ??
                                  []),
                              ];
                              next[vIdx] = { ...vid, title: v };
                              setContent({
                                ...content,
                                videoShowcase: {
                                  ...content.videoShowcase,
                                  items: next,
                                },
                              });
                            }}
                          />
                          <InputField
                            label="Pricing (e.g. Starting from ₹850 / kg)"
                            value={vid.price}
                            placeholder="e.g. ₹850 / kg"
                            onChange={(v) => {
                              const next = [
                                ...(content.videoShowcase.items ??
                                  defaultSiteContent.videoShowcase.items ??
                                  []),
                              ];
                              next[vIdx] = { ...vid, price: v };
                              setContent({
                                ...content,
                                videoShowcase: {
                                  ...content.videoShowcase,
                                  items: next,
                                },
                              });
                            }}
                          />
                        </div>

                        <TextAreaField
                          label="Description"
                          value={vid.description}
                          onChange={(v) => {
                            const next = [
                              ...(content.videoShowcase.items ??
                                defaultSiteContent.videoShowcase.items ??
                                []),
                            ];
                            next[vIdx] = { ...vid, description: v };
                            setContent({
                              ...content,
                              videoShowcase: {
                                ...content.videoShowcase,
                                items: next,
                              },
                            });
                          }}
                        />

                        <InputField
                          label="Order Button Label"
                          value={vid.ctaLabel}
                          onChange={(v) => {
                            const next = [
                              ...(content.videoShowcase.items ??
                                defaultSiteContent.videoShowcase.items ??
                                []),
                            ];
                            next[vIdx] = { ...vid, ctaLabel: v };
                            setContent({
                              ...content,
                              videoShowcase: {
                                ...content.videoShowcase,
                                items: next,
                              },
                            });
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. OUR STORY */}
          {tab === "story" && (
            <div className="space-y-4">
              <SectionHeader
                title="Our Story"
                subtitle="Tell customers about your bakery in Kattur, Trichy."
              />
              <InputField
                label="Story Heading"
                value={content.story.title}
                onChange={(v) =>
                  setContent({
                    ...content,
                    story: { ...content.story, title: v },
                  })
                }
              />
              <TextAreaField
                label="Story Description"
                value={content.story.body}
                onChange={(v) =>
                  setContent({
                    ...content,
                    story: { ...content.story, body: v },
                  })
                }
              />
              <ImageField
                label="Story Photo"
                value={content.story.imageSrc}
                passcode={passcode}
                defaultAspect="4:3"
                onChange={(v) =>
                  setContent({
                    ...content,
                    story: { ...content.story, imageSrc: v },
                  })
                }
              />
            </div>
          )}

          {/* 8. OUR PROMISE */}
          {tab === "promise" && (
            <div className="space-y-5">
              <SectionHeader
                title="Our Promise"
                subtitle="The quality promises displayed below your story."
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <InputField
                  label="Promise Title"
                  value={content.promise.title}
                  onChange={(v) =>
                    setContent({
                      ...content,
                      promise: { ...content.promise, title: v },
                    })
                  }
                />
                <InputField
                  label="Promise Subtitle"
                  value={content.promise.intro}
                  onChange={(v) =>
                    setContent({
                      ...content,
                      promise: { ...content.promise, intro: v },
                    })
                  }
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {content.promise.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-sugar/70 ring-cocoa/10 space-y-2.5 rounded-2xl p-4 ring-1"
                  >
                    <InputField
                      label={`Promise ${idx + 1} Title`}
                      value={item.title}
                      onChange={(v) => {
                        const next = [...content.promise.items];
                        next[idx] = { ...item, title: v };
                        setContent({
                          ...content,
                          promise: { ...content.promise, items: next },
                        });
                      }}
                    />
                    <TextAreaField
                      label={`Promise ${idx + 1} Description`}
                      value={item.body}
                      onChange={(v) => {
                        const next = [...content.promise.items];
                        next[idx] = { ...item, body: v };
                        setContent({
                          ...content,
                          promise: { ...content.promise, items: next },
                        });
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 9. TESTIMONIALS (Blank new review card) */}
          {tab === "testimonials" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <MessageSquareQuote className="text-caramel size-6" />
                  <SectionHeader
                    title={`Customer Reviews (${content.testimonials.length})`}
                    subtitle="Tap Add Review to add a new customer review."
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const newId = `t-${Date.now()}`;
                    setContent({
                      ...content,
                      testimonials: [
                        {
                          id: newId,
                          author: "",
                          occasion: "",
                          quote: "",
                          rating: 5,
                        },
                        ...content.testimonials,
                      ],
                    });
                    setEditingReviewId(newId);
                  }}
                  className="bg-caramel hover:bg-caramel-deep inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-[13.5px] font-bold text-white transition-colors"
                >
                  <Plus className="size-4" />
                  Add Review
                </button>
              </div>

              {content.testimonials.length === 0 ? (
                <div className="bg-vanilla/50 text-cocoa-soft rounded-2xl p-8 text-center text-[14.5px]">
                  No reviews added yet — this section stays hidden until you add
                  your first review.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {content.testimonials.map((t, idx) => {
                    const isOpen =
                      editingReviewId === t.id ||
                      (!t.author && !t.quote && idx === 0);
                    return (
                      <div
                        key={t.id}
                        className={cn(
                          "ring-cocoa/10 rounded-2xl ring-1 transition-colors",
                          isOpen ? "bg-sugar/80 p-4" : "bg-white",
                        )}
                      >
                        <div className="flex items-center gap-3 p-2.5">
                          <button
                            type="button"
                            onClick={() =>
                              setEditingReviewId(isOpen ? null : t.id)
                            }
                            className="min-w-0 flex-1 text-left"
                          >
                            <p className="text-cocoa truncate text-[14.5px] font-semibold">
                              {t.author || "New Review (Tap to edit)"}
                            </p>
                            <p className="text-cocoa-soft truncate text-[12px]">
                              {t.occasion ? `${t.occasion} · ` : ""}
                              {"★".repeat(t.rating)}
                            </p>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setContent({
                                ...content,
                                testimonials: content.testimonials.filter(
                                  (r) => r.id !== t.id,
                                ),
                              })
                            }
                            className="text-cherry hover:bg-cherry/10 rounded-lg p-2"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>

                        {isOpen && (
                          <div className="border-cocoa/10 mt-3 space-y-3 border-t pt-4">
                            <div className="grid gap-3 sm:grid-cols-3">
                              <InputField
                                label="Customer Name"
                                value={t.author}
                                placeholder="e.g. Priya S."
                                onChange={(v) => {
                                  const next = [...content.testimonials];
                                  next[idx] = { ...t, author: v };
                                  setContent({ ...content, testimonials: next });
                                }}
                              />
                              <InputField
                                label="Occasion"
                                value={t.occasion}
                                placeholder="e.g. Birthday Cake"
                                onChange={(v) => {
                                  const next = [...content.testimonials];
                                  next[idx] = { ...t, occasion: v };
                                  setContent({ ...content, testimonials: next });
                                }}
                              />
                              <div>
                                <label className="text-cocoa mb-1 block text-[13px] font-semibold">
                                  Rating
                                </label>
                                <select
                                  value={t.rating}
                                  onChange={(e) => {
                                    const next = [...content.testimonials];
                                    next[idx] = {
                                      ...t,
                                      rating: Number(e.target.value),
                                    };
                                    setContent({
                                      ...content,
                                      testimonials: next,
                                    });
                                  }}
                                  className="border-cocoa/15 text-cocoa w-full rounded-xl border bg-white px-3 py-2 text-[14px]"
                                >
                                  {[5, 4, 3, 2, 1].map((r) => (
                                    <option key={r} value={r}>
                                      {r} Stars
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>
                            <TextAreaField
                              label="Customer Review"
                              value={t.quote}
                              placeholder="What did the customer say?"
                              onChange={(v) => {
                                const next = [...content.testimonials];
                                next[idx] = { ...t, quote: v };
                                setContent({ ...content, testimonials: next });
                              }}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* 10. ORDER YOUR CAKE */}
          {tab === "order" && (
            <div className="space-y-4">
              <SectionHeader
                title="Order Your Cake Section"
                subtitle="The dark call-to-action section at the bottom of your website."
              />
              <InputField
                label="Section Heading"
                value={content.orderGuide.title}
                onChange={(v) =>
                  setContent({
                    ...content,
                    orderGuide: { ...content.orderGuide, title: v },
                  })
                }
              />
              <TextAreaField
                label="Short Intro"
                value={content.orderGuide.intro}
                onChange={(v) =>
                  setContent({
                    ...content,
                    orderGuide: { ...content.orderGuide, intro: v },
                  })
                }
              />
              <InputField
                label="Button Text"
                value={content.orderGuide.ctaLabel}
                onChange={(v) =>
                  setContent({
                    ...content,
                    orderGuide: { ...content.orderGuide, ctaLabel: v },
                  })
                }
              />
            </div>
          )}

          {/* 11. POP-UP OFFER */}
          {tab === "popup" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <Megaphone className="text-caramel size-6" />
                  <SectionHeader
                    title="Pop-up Offer"
                    subtitle="Show a special offer pop-up when visitors open your website."
                  />
                </div>
                <label className="bg-vanilla inline-flex cursor-pointer items-center gap-2.5 rounded-full px-4 py-2 text-[14px] font-bold">
                  <input
                    type="checkbox"
                    checked={content.popup.enabled}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        popup: { ...content.popup, enabled: e.target.checked },
                      })
                    }
                    className="accent-caramel size-4"
                  />
                  {content.popup.enabled ? "Pop-up is ON" : "Pop-up is OFF"}
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <InputField
                  label="Small Tag (e.g. Special Offer)"
                  value={content.popup.badge}
                  onChange={(v) =>
                    setContent({
                      ...content,
                      popup: { ...content.popup, badge: v },
                    })
                  }
                />
                <InputField
                  label="Button Text"
                  value={content.popup.ctaText}
                  onChange={(v) =>
                    setContent({
                      ...content,
                      popup: { ...content.popup, ctaText: v },
                    })
                  }
                />
              </div>
              <InputField
                label="Pop-up Headline"
                value={content.popup.title}
                onChange={(v) =>
                  setContent({
                    ...content,
                    popup: { ...content.popup, title: v },
                  })
                }
              />
              <TextAreaField
                label="Pop-up Message"
                value={content.popup.body}
                onChange={(v) =>
                  setContent({
                    ...content,
                    popup: { ...content.popup, body: v },
                  })
                }
              />
              <div>
                <label className="text-cocoa mb-1 block text-[13px] font-semibold">
                  When visitor clicks the button:
                </label>
                <select
                  value={content.popup.ctaAction}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      popup: {
                        ...content.popup,
                        ctaAction: e.target.value as
                          | "chat"
                          | "whatsapp"
                          | "flavours",
                      },
                    })
                  }
                  className="border-cocoa/15 text-cocoa w-full rounded-xl border bg-white px-3 py-2 text-[14px]"
                >
                  <option value="chat">Open Cake Assistant Chat</option>
                  <option value="whatsapp">Open WhatsApp Directly</option>
                  <option value="flavours">Go to Signature Cakes</option>
                </select>
              </div>
              <ImageField
                label="Pop-up Banner Photo"
                value={content.popup.imageSrc}
                passcode={passcode}
                defaultAspect="16:9"
                onChange={(v) =>
                  setContent({
                    ...content,
                    popup: { ...content.popup, imageSrc: v },
                  })
                }
              />
            </div>
          )}

          {/* 12. CONTACT & FOOTER */}
          {tab === "contact" && (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <Phone className="text-caramel size-6" />
                <SectionHeader
                  title="Shop Contact & Footer"
                  subtitle="Your bakery address, WhatsApp order number, and social links."
                />
              </div>
              <TextAreaField
                label="Bakery Address"
                value={content.contact.address}
                onChange={(v) =>
                  setContent({
                    ...content,
                    contact: { ...content.contact, address: v },
                  })
                }
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <InputField
                  label="WhatsApp Number (with country code, e.g. 918098334222)"
                  value={content.contact.whatsappNumber}
                  onChange={(v) =>
                    setContent({
                      ...content,
                      contact: { ...content.contact, whatsappNumber: v },
                    })
                  }
                />
                <InputField
                  label="Display Phone Number (optional)"
                  value={content.contact.phone}
                  onChange={(v) =>
                    setContent({
                      ...content,
                      contact: { ...content.contact, phone: v },
                    })
                  }
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <InputField
                  label="Email Address"
                  value={content.contact.email}
                  onChange={(v) =>
                    setContent({
                      ...content,
                      contact: { ...content.contact, email: v },
                    })
                  }
                />
                <InputField
                  label="Instagram Profile Link"
                  value={content.contact.instagram}
                  onChange={(v) =>
                    setContent({
                      ...content,
                      contact: { ...content.contact, instagram: v },
                    })
                  }
                />
              </div>
              <InputField
                label="Footer Tagline"
                value={content.contact.tagline}
                onChange={(v) =>
                  setContent({
                    ...content,
                    contact: { ...content.contact, tagline: v },
                  })
                }
              />
            </div>
          )}

          {/* 13. ASSISTANT & PASSWORD */}
          {tab === "settings" && (
            <div className="space-y-6">
              <div className="flex items-center gap-2.5">
                <KeyRound className="text-caramel size-6" />
                <SectionHeader
                  title="Cake Assistant & Password"
                  subtitle="Manage your AI assistant keys, media storage, and admin password."
                />
              </div>

              <div className="bg-vanilla/60 ring-cocoa/10 flex flex-wrap gap-3 rounded-2xl p-4 ring-1">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold">
                  <Sparkles className="text-caramel size-4" />
                  Groq:{" "}
                  <span
                    className={
                      keyStatus.hasGroq ? "text-[#1f9d55]" : "text-cocoa-soft"
                    }
                  >
                    {keyStatus.hasGroq ? "Active" : "Not added"}
                  </span>
                </span>
                <span className="text-cocoa/30">|</span>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold">
                  <Sparkles className="text-caramel size-4" />
                  OpenRouter:{" "}
                  <span
                    className={
                      keyStatus.hasOpenrouter
                        ? "text-[#1f9d55]"
                        : "text-cocoa-soft"
                    }
                  >
                    {keyStatus.hasOpenrouter ? "Active" : "Not added"}
                  </span>
                </span>
                <span className="text-cocoa/30">|</span>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold">
                  <Film className="text-caramel size-4" />
                  Cloud Media Storage:{" "}
                  <span
                    className={
                      keyStatus.hasR2 ? "text-[#1f9d55]" : "text-cocoa-soft"
                    }
                  >
                    {keyStatus.hasR2 ? "Connected" : "Fast Browser Mode"}
                  </span>
                </span>
              </div>

              <div className="space-y-4">
                <SecretInputField
                  label="Groq Key (leave blank to keep current)"
                  value={groqApiKey}
                  visible={showGroq}
                  onToggle={() => setShowGroq((v) => !v)}
                  onChange={setGroqApiKey}
                  placeholder="Paste your Groq key here"
                />
                <SecretInputField
                  label="OpenRouter Key (leave blank to keep current)"
                  value={openrouterApiKey}
                  visible={showOr}
                  onToggle={() => setShowOr((v) => !v)}
                  onChange={setOpenrouterApiKey}
                  placeholder="Paste your OpenRouter key here"
                />
                <SecretInputField
                  label="Change Admin Password (leave blank to keep current)"
                  value={newPasscode}
                  visible={showNewPass}
                  onToggle={() => setShowNewPass((v) => !v)}
                  onChange={setNewPasscode}
                  placeholder="Enter a new password"
                />
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Sticky Mobile Save & Publish Bar */}
      <div className="bg-ink/95 border-cream/10 fixed right-0 bottom-0 left-0 z-30 border-t px-4 py-3 backdrop-blur-sm sm:hidden">
        <button
          type="button"
          disabled={saving}
          onClick={handleSaveAndPublish}
          className="bg-butterscotch text-ink hover:bg-butterscotch-soft flex min-h-11 w-full items-center justify-center gap-2 rounded-full text-[15px] font-bold shadow-md transition-colors disabled:opacity-60"
        >
          <Save className="size-4" />
          {saving ? "Publishing…" : "Save & Publish Changes"}
        </button>
      </div>

      {/* Publish Success Confirmation Pop-up */}
      {showSuccessModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Changes published"
          className="bg-ink/60 fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xs"
        >
          <div className="bg-sugar ring-cocoa/10 w-full max-w-sm rounded-[28px] p-7 text-center shadow-[0_30px_80px_-25px_rgba(13,9,7,0.8)] ring-1">
            <div className="mx-auto grid size-14 place-items-center rounded-full bg-[#1f9d55]/15 text-[#1f9d55]">
              <CheckCircle2 className="size-8" />
            </div>
            <h2 className="font-display text-cocoa mt-4 text-[1.65rem] leading-tight font-semibold">
              Changes made successfully!
            </h2>
            <p className="text-cocoa-soft mt-2 text-[14.5px] leading-relaxed">
              Your updates are now live on the Smooth n&rsquo; Cake website.
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <Link
                href="/"
                target="_blank"
                onClick={() => setShowSuccessModal(false)}
                className="bg-butterscotch text-ink hover:bg-butterscotch-soft inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-[14.5px] font-bold transition-colors"
              >
                Visit Main Site
                <ExternalLink className="size-4" />
              </Link>
              <button
                type="button"
                onClick={() => setShowSuccessModal(false)}
                className="text-cocoa-soft hover:text-cocoa min-h-10 text-[13.5px] font-semibold transition-colors"
              >
                Keep Editing
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div>
      <h2 className="font-display text-cocoa text-[1.5rem] leading-tight font-semibold sm:text-[1.65rem]">
        {title}
      </h2>
      <p className="text-cocoa-soft mt-0.5 text-[13.5px]">{subtitle}</p>
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-cocoa mb-1 block text-[13px] font-semibold">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="border-cocoa/15 text-cocoa focus:border-caramel w-full rounded-xl border bg-white px-3.5 py-2 text-[14px] outline-none"
      />
    </div>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-cocoa mb-1 block text-[13px] font-semibold">
        {label}
      </label>
      <textarea
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="border-cocoa/15 text-cocoa focus:border-caramel w-full rounded-xl border bg-white px-3.5 py-2 text-[14px] outline-none"
      />
    </div>
  );
}

function SecretInputField({
  label,
  value,
  visible,
  onToggle,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  visible: boolean;
  onToggle: () => void;
  onChange: (val: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-cocoa mb-1 block text-[13px] font-semibold">
        {label}
      </label>
      <div className="relative">
        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="border-cocoa/15 text-cocoa focus:border-caramel w-full rounded-xl border bg-white py-2.5 pr-11 pl-3.5 text-[14px] outline-none"
        />
        <button
          type="button"
          onClick={onToggle}
          aria-label={visible ? "Hide value" : "Show value"}
          className="text-cocoa-soft hover:text-cocoa absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1"
        >
          {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
    </div>
  );
}
