"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Megaphone,
  MessageSquareQuote,
  Phone,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
} from "lucide-react";
import { defaultSiteContent } from "@/lib/cms/defaults";
import { LOCAL_CMS_KEY } from "@/lib/cms/store";
import type { CmsSiteContent } from "@/lib/cms/types";
import { BrandBadge } from "@/components/shared/brand-badge";
import { ImageField } from "@/components/admin/image-field";
import { cn } from "@/lib/utils";

const PASSCODE_SESSION_KEY = "snc-admin-passcode-v1";
const DEFAULT_LOCAL_PASSCODE = "smooth2026";

type TabId =
  | "story"
  | "cakes"
  | "custom"
  | "gallery"
  | "popup"
  | "testimonials"
  | "promise"
  | "contact"
  | "settings";

const TABS: { id: TabId; label: string }[] = [
  { id: "cakes", label: "Signature Cakes & Prices" },
  { id: "gallery", label: "Cake Gallery" },
  { id: "popup", label: "Pop-up Ad" },
  { id: "testimonials", label: "Testimonials" },
  { id: "story", label: "Our Story" },
  { id: "custom", label: "Customised Cakes" },
  { id: "promise", label: "Why Us & Promise" },
  { id: "contact", label: "Contact & Footer" },
  { id: "settings", label: "Assistant & Password" },
];

export default function AdminPage() {
  const [passcode, setPasscode] = useState("");
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState<TabId>("cakes");
  const [content, setContent] = useState<CmsSiteContent>(defaultSiteContent);
  const [saving, setSaving] = useState(false);
  const [errorBanner, setErrorBanner] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Server-only assistant keys (never exposed on the public site)
  const [groqApiKey, setGroqApiKey] = useState("");
  const [openrouterApiKey, setOpenrouterApiKey] = useState("");
  const [newPasscode, setNewPasscode] = useState("");
  const [showGroq, setShowGroq] = useState(false);
  const [showOr, setShowOr] = useState(false);
  const [keyStatus, setKeyStatus] = useState<{
    hasGroq: boolean;
    hasOpenrouter: boolean;
  }>({ hasGroq: false, hasOpenrouter: false });

  useEffect(() => {
    void (async () => {
      const savedPass = sessionStorage.getItem(PASSCODE_SESSION_KEY);
      if (savedPass) {
        setPasscode(savedPass);
        await verifyLogin(savedPass, true);
      }

      try {
        const res = await fetch("/api/content", { cache: "no-store" });
        if (res.ok) {
          const data = (await res.json()) as {
            content?: Partial<CmsSiteContent> | null;
          };
          if (data.content) {
            setContent((prev) => ({ ...prev, ...data.content }));
            return;
          }
        }
      } catch {
        // Fallback to browser storage
      }
      try {
        const raw = localStorage.getItem(LOCAL_CMS_KEY);
        if (raw) {
          setContent((prev) => ({
            ...prev,
            ...(JSON.parse(raw) as Partial<CmsSiteContent>),
          }));
        }
      } catch {
        // Ignore
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function verifyLogin(code: string, silent = false) {
    setAuthError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode: code }),
      });
      if (res.ok) {
        sessionStorage.setItem(PASSCODE_SESSION_KEY, code);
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
      sessionStorage.setItem(PASSCODE_SESSION_KEY, code);
      setAuthed(true);
    } else if (!silent) {
      setAuthError("Incorrect password. Please try again.");
    }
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
        };
        setKeyStatus({
          hasGroq: Boolean(data.hasGroq),
          hasOpenrouter: Boolean(data.hasOpenrouter),
        });
      }
    } catch {
      // Ignore locally
    }
  }

  async function handleSaveAndPublish() {
    setSaving(true);
    setErrorBanner("");

    try {
      localStorage.setItem(LOCAL_CMS_KEY, JSON.stringify(content));
      // Clear any dismissed pop-up flag so an updated pop-up shows right away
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
          sessionStorage.setItem(PASSCODE_SESSION_KEY, activePass);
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
      // Local dev mode without Worker
      setShowSuccessModal(true);
    } finally {
      setSaving(false);
    }
  }

  function handleReset() {
    setContent(defaultSiteContent);
    setErrorBanner("");
  }

  if (!authed) {
    return (
      <div className="bg-sugar text-cocoa flex min-h-screen items-center justify-center p-5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void verifyLogin(passcode);
          }}
          className="ring-cocoa/10 w-full max-w-md rounded-[28px] bg-white p-8 shadow-[0_30px_70px_-40px_rgba(42,26,16,0.4)] ring-1"
        >
          <div className="flex items-center gap-3">
            <BrandBadge size={48} />
            <div>
              <h1 className="font-display text-cocoa text-[1.75rem] leading-tight font-semibold">
                Smooth n&rsquo; Cake Admin
              </h1>
              <p className="text-cocoa-soft text-[13.5px]">
                Sign in to update your website
              </p>
            </div>
          </div>

          <div className="mt-6">
            <label
              htmlFor="admin-pass"
              className="text-cocoa mb-1.5 block text-[13px] font-semibold"
            >
              Admin Password
            </label>
            <div className="relative">
              <Lock className="text-cocoa-soft absolute top-1/2 left-3.5 size-4 -translate-y-1/2" />
              <input
                id="admin-pass"
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter your admin password"
                className="border-cocoa/15 focus:border-caramel w-full rounded-xl border bg-white py-2.5 pr-4 pl-10 text-[15px] outline-none"
                required
              />
            </div>
            {authError && (
              <p className="text-cherry mt-2 text-[13px] font-medium">
                {authError}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="bg-cocoa text-cream hover:bg-caramel-deep mt-6 min-h-11 w-full rounded-full text-[15px] font-bold transition-colors"
          >
            Sign In
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="bg-sugar text-cocoa min-h-screen">
      {/* Top Bar */}
      <header className="bg-ink text-cream border-cream/10 sticky top-0 z-40 border-b">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-5 py-3.5 md:px-8">
          <div className="flex items-center gap-3">
            <BrandBadge size={40} />
            <div>
              <p className="font-display text-cream text-[1.3rem] leading-tight font-semibold">
                Website Manager
              </p>
              <p className="text-latte text-[12px]">
                Update cakes, prices, photos, pop-up ad &amp; reviews
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              target="_blank"
              className="border-cream/20 text-cream hover:bg-cream hover:text-ink inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 text-[13.5px] font-semibold transition-colors"
            >
              Visit Main Site
              <ExternalLink className="size-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleReset}
              className="border-cream/20 text-latte hover:text-cream inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-medium transition-colors"
            >
              <RotateCcw className="size-3.5" />
              Restore Defaults
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={handleSaveAndPublish}
              className="bg-butterscotch text-ink hover:bg-butterscotch-soft inline-flex min-h-10 items-center gap-2 rounded-full px-5 text-[14px] font-bold transition-colors disabled:opacity-60"
            >
              <Save className="size-4" />
              {saving ? "Publishing…" : "Save & Publish"}
            </button>
          </div>
        </div>
      </header>

      {errorBanner && (
        <div className="mx-auto mt-4 max-w-[1360px] px-5 md:px-8">
          <div className="bg-cherry/10 text-cherry border-cherry/30 rounded-2xl border px-4 py-3 text-[14px] font-semibold">
            {errorBanner}
          </div>
        </div>
      )}

      <div className="mx-auto grid max-w-[1360px] gap-6 px-5 py-8 md:px-8 lg:grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <nav
          aria-label="Admin sections"
          className="flex flex-row gap-1.5 overflow-x-auto pb-2 lg:flex-col lg:pb-0"
        >
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn(
                "min-h-11 shrink-0 rounded-xl px-4 text-left text-[14px] font-semibold transition-colors",
                tab === t.id
                  ? "bg-cocoa text-cream"
                  : "text-cocoa hover:bg-vanilla bg-white",
              )}
            >
              {t.label}
            </button>
          ))}
        </nav>

        {/* Main Editor Panel */}
        <main className="ring-cocoa/10 rounded-[24px] bg-white p-6 shadow-[0_20px_50px_-34px_rgba(42,26,16,0.3)] ring-1 sm:p-8">
          {/* 1. SIGNATURE CAKES & PRICES */}
          {tab === "cakes" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-cocoa text-[1.6rem] font-semibold">
                    Signature Cakes &amp; Prices ({content.cakes.length})
                  </h2>
                  <p className="text-cocoa-soft text-[13.5px]">
                    Add a price whenever you&rsquo;re ready (leave blank to keep
                    price hidden on the website).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setContent({
                      ...content,
                      cakes: [
                        {
                          slug: `cake-${Date.now()}`,
                          name: "New Cake Flavour",
                          category: "Flavours",
                          description: "Fresh cream and custom toppings.",
                          price: "",
                          imageSrc: defaultSiteContent.cakes[0].imageSrc,
                          imageAlt: "New cake flavour",
                          featured: false,
                        },
                        ...content.cakes,
                      ],
                    })
                  }
                  className="bg-caramel inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-[13.5px] font-bold text-white"
                >
                  <Plus className="size-4" />
                  Add New Cake
                </button>
              </div>

              <InputField
                label="Section Heading"
                value={content.flavoursHeading}
                onChange={(v) =>
                  setContent({ ...content, flavoursHeading: v })
                }
              />

              <div className="space-y-4">
                {content.cakes.map((cake, idx) => (
                  <div
                    key={cake.slug}
                    className="bg-sugar/70 ring-cocoa/10 space-y-4 rounded-2xl p-4 ring-1"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-caramel text-[13px] font-bold">
                        #{idx + 1} · {cake.name}
                      </span>
                      <div className="flex items-center gap-3">
                        <label className="flex items-center gap-1.5 text-[13px] font-medium">
                          <input
                            type="checkbox"
                            checked={cake.featured}
                            onChange={(e) => {
                              const next = [...content.cakes];
                              next[idx] = {
                                ...cake,
                                featured: e.target.checked,
                              };
                              setContent({ ...content, cakes: next });
                            }}
                          />
                          Mark as Signature
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            setContent({
                              ...content,
                              cakes: content.cakes.filter((_, i) => i !== idx),
                            })
                          }
                          className="text-cherry hover:bg-cherry/10 rounded-lg p-1.5"
                          aria-label={`Remove ${cake.name}`}
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                      <InputField
                        label="Cake Name"
                        value={cake.name}
                        onChange={(v) => {
                          const next = [...content.cakes];
                          next[idx] = { ...cake, name: v };
                          setContent({ ...content, cakes: next });
                        }}
                      />
                      <InputField
                        label="Price (optional, e.g. ₹650 / kg)"
                        value={cake.price ?? ""}
                        placeholder="Leave blank to hide price"
                        onChange={(v) => {
                          const next = [...content.cakes];
                          next[idx] = { ...cake, price: v };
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
                            next[idx] = { ...cake, category: e.target.value };
                            setContent({ ...content, cakes: next });
                          }}
                          className="border-cocoa/15 w-full rounded-xl border bg-white px-3 py-2 text-[14px]"
                        >
                          <option value="Flavours">Flavours</option>
                          <option value="Chocolate Flavours">
                            Chocolate Flavours
                          </option>
                          <option value="Special Cakes">Special Cakes</option>
                          <option value="Special Chocolate">
                            Special Chocolate
                          </option>
                        </select>
                      </div>
                    </div>

                    <InputField
                      label="Short Description"
                      value={cake.description}
                      onChange={(v) => {
                        const next = [...content.cakes];
                        next[idx] = { ...cake, description: v };
                        setContent({ ...content, cakes: next });
                      }}
                    />

                    <ImageField
                      label="Cake Photo"
                      value={cake.imageSrc}
                      onChange={(v) => {
                        const next = [...content.cakes];
                        next[idx] = { ...cake, imageSrc: v };
                        setContent({ ...content, cakes: next });
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. GALLERY */}
          {tab === "gallery" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-cocoa text-[1.6rem] font-semibold">
                    Our Cake Gallery ({content.gallery.items.length})
                  </h2>
                  <p className="text-cocoa-soft text-[13.5px]">
                    Add or update photos shown in your cake gallery.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setContent({
                      ...content,
                      gallery: {
                        ...content.gallery,
                        items: [
                          {
                            id: `g-${Date.now()}`,
                            title: "New Gallery Cake",
                            category: "Custom",
                            caption: "Freshly baked and hand-decorated.",
                            imageSrc:
                              defaultSiteContent.gallery.items[0].imageSrc,
                            imageAlt: "Custom cake from Smooth n' Cake",
                          },
                          ...content.gallery.items,
                        ],
                      },
                    })
                  }
                  className="bg-caramel inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-[13.5px] font-bold text-white"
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

              <div className="space-y-4">
                {content.gallery.items.map((item, idx) => (
                  <div
                    key={item.id}
                    className="bg-sugar/70 ring-cocoa/10 space-y-3 rounded-2xl p-4 ring-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-caramel text-[13px] font-bold">
                        Photo #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setContent({
                            ...content,
                            gallery: {
                              ...content.gallery,
                              items: content.gallery.items.filter(
                                (_, i) => i !== idx,
                              ),
                            },
                          })
                        }
                        className="text-cherry hover:bg-cherry/10 rounded-lg p-1.5"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <InputField
                        label="Title"
                        value={item.title}
                        onChange={(v) => {
                          const next = [...content.gallery.items];
                          next[idx] = { ...item, title: v };
                          setContent({
                            ...content,
                            gallery: { ...content.gallery, items: next },
                          });
                        }}
                      />
                      <InputField
                        label="Caption"
                        value={item.caption}
                        onChange={(v) => {
                          const next = [...content.gallery.items];
                          next[idx] = { ...item, caption: v };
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
                      onChange={(v) => {
                        const next = [...content.gallery.items];
                        next[idx] = { ...item, imageSrc: v };
                        setContent({
                          ...content,
                          gallery: { ...content.gallery, items: next },
                        });
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. POP-UP ADVERTISEMENT */}
          {tab === "popup" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <Megaphone className="text-caramel size-6" />
                  <div>
                    <h2 className="font-display text-cocoa text-[1.6rem] font-semibold">
                      Pop-up Advertisement
                    </h2>
                    <p className="text-cocoa-soft text-[13.5px]">
                      Turn this on to show a special offer pop-up when visitors
                      open your website.
                    </p>
                  </div>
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
                    className="size-4 accent-[#a65a12]"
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
                  className="border-cocoa/15 w-full rounded-xl border bg-white px-3 py-2 text-[14px]"
                >
                  <option value="chat">Open Cake Assistant Chat</option>
                  <option value="whatsapp">Open WhatsApp Directly</option>
                  <option value="flavours">Go to Signature Cakes</option>
                </select>
              </div>
              <ImageField
                label="Pop-up Banner Photo"
                value={content.popup.imageSrc}
                onChange={(v) =>
                  setContent({
                    ...content,
                    popup: { ...content.popup, imageSrc: v },
                  })
                }
              />
            </div>
          )}

          {/* 4. TESTIMONIALS */}
          {tab === "testimonials" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <MessageSquareQuote className="text-caramel size-6" />
                  <div>
                    <h2 className="font-display text-cocoa text-[1.6rem] font-semibold">
                      Customer Reviews ({content.testimonials.length})
                    </h2>
                    <p className="text-cocoa-soft text-[13.5px]">
                      Hidden on the website while empty. Once you add a review,
                      it shows right above &ldquo;Order your cake&rdquo;.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setContent({
                      ...content,
                      testimonials: [
                        ...content.testimonials,
                        {
                          id: `t-${Date.now()}`,
                          author: "Happy Customer",
                          occasion: "Birthday Cake",
                          quote:
                            "The butterscotch ice cake was super fresh and everyone loved the design!",
                          rating: 5,
                        },
                      ],
                    })
                  }
                  className="bg-caramel inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-[13.5px] font-bold text-white"
                >
                  <Plus className="size-4" />
                  Add Review
                </button>
              </div>

              {content.testimonials.length === 0 ? (
                <div className="bg-vanilla/50 text-cocoa-soft rounded-2xl p-8 text-center text-[14.5px]">
                  No reviews added yet — this section is currently hidden on
                  your website. Click &ldquo;Add Review&rdquo; above to display
                  customer feedback!
                </div>
              ) : (
                <div className="space-y-4">
                  {content.testimonials.map((t, idx) => (
                    <div
                      key={t.id}
                      className="bg-sugar/70 ring-cocoa/10 space-y-3 rounded-2xl p-4 ring-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-caramel text-[13px] font-bold">
                          Review #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setContent({
                              ...content,
                              testimonials: content.testimonials.filter(
                                (_, i) => i !== idx,
                              ),
                            })
                          }
                          className="text-cherry hover:bg-cherry/10 rounded-lg p-1.5"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-3">
                        <InputField
                          label="Customer Name"
                          value={t.author}
                          onChange={(v) => {
                            const next = [...content.testimonials];
                            next[idx] = { ...t, author: v };
                            setContent({ ...content, testimonials: next });
                          }}
                        />
                        <InputField
                          label="Occasion"
                          value={t.occasion}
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
                              setContent({ ...content, testimonials: next });
                            }}
                            className="border-cocoa/15 w-full rounded-xl border bg-white px-3 py-2 text-[14px]"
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
                        onChange={(v) => {
                          const next = [...content.testimonials];
                          next[idx] = { ...t, quote: v };
                          setContent({ ...content, testimonials: next });
                        }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 5. OUR STORY */}
          {tab === "story" && (
            <div className="space-y-4">
              <h2 className="font-display text-cocoa text-[1.6rem] font-semibold">
                Our Story Section
              </h2>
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
                onChange={(v) =>
                  setContent({
                    ...content,
                    story: { ...content.story, imageSrc: v },
                  })
                }
              />
            </div>
          )}

          {/* 6. CUSTOMISED CAKES */}
          {tab === "custom" && (
            <div className="space-y-6">
              <h2 className="font-display text-cocoa text-[1.6rem] font-semibold">
                Customised Cakes
              </h2>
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
              <div className="space-y-4">
                {content.customCakes.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-sugar/70 ring-cocoa/10 space-y-3 rounded-2xl p-4 ring-1"
                  >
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
                ))}
              </div>
            </div>
          )}

          {/* 7. WHY US & PROMISE */}
          {tab === "promise" && (
            <div className="space-y-8">
              <section className="space-y-4">
                <h2 className="font-display text-cocoa text-[1.6rem] font-semibold">
                  Why Choose Us?
                </h2>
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
              </section>

              <hr className="border-cocoa/10" />

              <section className="space-y-4">
                <h2 className="font-display text-cocoa text-[1.6rem] font-semibold">
                  Our Promise
                </h2>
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
              </section>
            </div>
          )}

          {/* 8. CONTACT & FOOTER */}
          {tab === "contact" && (
            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <Phone className="text-caramel size-6" />
                <h2 className="font-display text-cocoa text-[1.6rem] font-semibold">
                  Shop Contact &amp; Footer
                </h2>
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

          {/* 9. ASSISTANT & PASSWORD */}
          {tab === "settings" && (
            <div className="space-y-6">
              <div className="flex items-center gap-2.5">
                <KeyRound className="text-caramel size-6" />
                <div>
                  <h2 className="font-display text-cocoa text-[1.6rem] font-semibold">
                    Cake Assistant &amp; Password
                  </h2>
                  <p className="text-cocoa-soft text-[13.5px]">
                    Update your AI assistant keys or change your admin login
                    password anytime.
                  </p>
                </div>
              </div>

              <div className="bg-vanilla/60 ring-cocoa/10 flex flex-wrap gap-3 rounded-2xl p-4 ring-1">
                <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold">
                  <Sparkles className="text-caramel size-4" />
                  Groq Assistant:{" "}
                  <span
                    className={
                      keyStatus.hasGroq ? "text-[#1f9d55]" : "text-cocoa-soft"
                    }
                  >
                    {keyStatus.hasGroq ? "Active" : "Not added yet"}
                  </span>
                </span>
                <span className="text-cocoa/30">|</span>
                <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold">
                  <Sparkles className="text-caramel size-4" />
                  OpenRouter Assistant:{" "}
                  <span
                    className={
                      keyStatus.hasOpenrouter
                        ? "text-[#1f9d55]"
                        : "text-cocoa-soft"
                    }
                  >
                    {keyStatus.hasOpenrouter ? "Active" : "Not added yet"}
                  </span>
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-cocoa mb-1 block text-[13px] font-semibold">
                    Groq Key (leave blank to keep current)
                  </label>
                  <div className="relative">
                    <input
                      type={showGroq ? "text" : "password"}
                      value={groqApiKey}
                      onChange={(e) => setGroqApiKey(e.target.value)}
                      placeholder="Paste your Groq key here"
                      className="border-cocoa/15 focus:border-caramel w-full rounded-xl border bg-white py-2.5 pr-11 pl-3.5 text-[14px] outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowGroq((v) => !v)}
                      aria-label={showGroq ? "Hide key" : "Show key"}
                      className="text-cocoa-soft absolute top-1/2 right-3 -translate-y-1/2"
                    >
                      {showGroq ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-cocoa mb-1 block text-[13px] font-semibold">
                    OpenRouter Key (leave blank to keep current)
                  </label>
                  <div className="relative">
                    <input
                      type={showOr ? "text" : "password"}
                      value={openrouterApiKey}
                      onChange={(e) => setOpenrouterApiKey(e.target.value)}
                      placeholder="Paste your OpenRouter key here"
                      className="border-cocoa/15 focus:border-caramel w-full rounded-xl border bg-white py-2.5 pr-11 pl-3.5 text-[14px] outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowOr((v) => !v)}
                      aria-label={showOr ? "Hide key" : "Show key"}
                      className="text-cocoa-soft absolute top-1/2 right-3 -translate-y-1/2"
                    >
                      {showOr ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </div>
                </div>

                <InputField
                  label="Change Admin Password (leave blank to keep current)"
                  value={newPasscode}
                  onChange={setNewPasscode}
                  placeholder="Enter a new password"
                />
              </div>
            </div>
          )}
        </main>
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
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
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
        className="border-cocoa/15 text-cocoa focus:border-caramel w-full rounded-xl border bg-white px-3.5 py-2 text-[14px] outline-none"
      />
    </div>
  );
}
