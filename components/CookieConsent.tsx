"use client";

import { useEffect, useState } from "react";
import { Cookie, Settings2, X } from "lucide-react";
import { updateGoogleConsent } from "@/lib/consent-mode";
import {
  consumeCookieSettingsPending,
  subscribeCookieSettingsOpen,
} from "@/lib/cookie-settings";

const STORAGE_KEY = "chiriedube_cookie_consent";

export type CookieConsentValue = {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
};

/** @deprecated use `@/lib/cookie-settings` */
export { openCookieSettings } from "@/lib/cookie-settings";

function readConsent(): CookieConsentValue | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CookieConsentValue;
  } catch {
    return null;
  }
}

function writeConsent(value: Omit<CookieConsentValue, "essential" | "updatedAt">) {
  const payload: CookieConsentValue = {
    essential: true,
    analytics: value.analytics,
    marketing: value.marketing,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  updateGoogleConsent({
    analytics: payload.analytics,
    marketing: payload.marketing,
  });
  window.dispatchEvent(new CustomEvent("chiriedube:cookie-consent", { detail: payload }));
  return payload;
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [panel, setPanel] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const existing = readConsent();
    if (!existing) {
      updateGoogleConsent({ analytics: false, marketing: false });
      setVisible(true);
    } else {
      setAnalytics(existing.analytics);
      setMarketing(existing.marketing);
      updateGoogleConsent({
        analytics: existing.analytics,
        marketing: existing.marketing,
      });
    }

    function openPanel() {
      const current = readConsent();
      if (current) {
        setAnalytics(current.analytics);
        setMarketing(current.marketing);
      }
      setPanel(true);
      setVisible(true);
      consumeCookieSettingsPending();
    }

    if (consumeCookieSettingsPending()) {
      openPanel();
    }

    return subscribeCookieSettingsOpen(openPanel);
  }, []);

  function acceptAll() {
    writeConsent({ analytics: true, marketing: true });
    setVisible(false);
    setPanel(false);
  }

  function essentialOnly() {
    writeConsent({ analytics: false, marketing: false });
    setVisible(false);
    setPanel(false);
  }

  function savePreferences() {
    writeConsent({ analytics, marketing });
    setVisible(false);
    setPanel(false);
  }

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[60] px-0 sm:px-4 sm:pr-28"
      style={{
        paddingBottom: "max(0px, env(safe-area-inset-bottom, 0px))",
      }}
      role="dialog"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-desc"
    >
      <div className="mx-auto max-h-[calc(100dvh-5rem)] max-w-3xl overflow-y-auto rounded-t-2xl border border-b-0 border-slate-200 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.18)] sm:rounded-2xl sm:border-b">
        <div className="px-4 pb-5 pt-4 sm:px-5 sm:pb-6 sm:pt-5">
          <div className="flex items-start gap-2.5 sm:gap-3">
            <span className="mt-0.5 hidden size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand sm:inline-flex">
              <Cookie className="size-5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <h2
                  id="cookie-title"
                  className="inline-flex items-center gap-1.5 text-[12px] font-extrabold text-ink sm:text-[1.05rem]"
                >
                  <Cookie className="size-4 text-brand sm:hidden" aria-hidden />
                  Cookies
                </h2>
                {panel ? (
                  <button
                    type="button"
                    aria-label="Închide setările"
                    onClick={() => setPanel(false)}
                    className="-mr-1 -mt-1 inline-flex size-8 items-center justify-center rounded-lg text-muted transition hover:bg-surface hover:text-ink"
                  >
                    <X className="size-4" />
                  </button>
                ) : null}
              </div>
              <p
                id="cookie-desc"
                className="mt-1 text-[10px] font-medium leading-snug text-muted sm:mt-1.5 sm:text-[12px]"
              >
                Folosim cookies esențiale. Cu acordul tău și analitice / marketing.{" "}
                <a
                  href="/politica-cookies"
                  className="font-extrabold text-brand underline-offset-2 hover:underline"
                >
                  Detalii
                </a>
                .
              </p>
            </div>
          </div>

          {panel ? (
            <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
              <label className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked
                  disabled
                  className="mt-1 accent-brand"
                />
                <span>
                  <span className="block text-[12px] font-extrabold text-ink">
                    Esențiale
                  </span>
                  <span className="text-[10px] font-medium text-muted">
                    Necesare pentru site și memorarea consimțământului.
                  </span>
                </span>
              </label>
              <label className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="mt-1 accent-brand"
                />
                <span>
                  <span className="block text-[12px] font-extrabold text-ink">
                    Analitice
                  </span>
                  <span className="text-[10px] font-medium text-muted">
                    Ne ajută să înțelegem cum e folosit site-ul.
                  </span>
                </span>
              </label>
              <label className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="mt-1 accent-brand"
                />
                <span>
                  <span className="block text-[12px] font-extrabold text-ink">
                    Marketing
                  </span>
                  <span className="text-[10px] font-medium text-muted">
                    Măsurarea campaniilor (doar dacă sunt active).
                  </span>
                </span>
              </label>
            </div>
          ) : null}

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={acceptAll}
              className="inline-flex min-h-[36px] items-center justify-center rounded-xl bg-brand px-4 py-2 text-[11px] font-extrabold text-white transition hover:bg-brand-dark sm:text-[12px]"
            >
              Acceptă
            </button>
            <button
              type="button"
              onClick={essentialOnly}
              className="inline-flex min-h-[36px] items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-[11px] font-extrabold text-ink transition hover:bg-surface sm:text-[12px]"
            >
              Esențiale
            </button>
            {panel ? (
              <button
                type="button"
                onClick={savePreferences}
                className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-xl bg-ink px-4 py-2 text-[11px] font-extrabold text-white transition hover:bg-slate-800 sm:text-[12px]"
              >
                Salvează
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setPanel(true)}
                aria-label="Personalizează cookies"
                className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-[11px] font-extrabold text-ink transition hover:bg-surface sm:text-[12px]"
              >
                <Settings2 className="size-4" aria-hidden />
                Personalizează
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
