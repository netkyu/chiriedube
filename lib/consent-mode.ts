import type { CookieConsentValue } from "@/components/CookieConsent";

export type ConsentStates = {
  analytics_storage: "granted" | "denied";
  ad_storage: "granted" | "denied";
  ad_user_data: "granted" | "denied";
  ad_personalization: "granted" | "denied";
  functionality_storage: "granted" | "denied";
  personalization_storage: "granted" | "denied";
  security_storage: "granted" | "denied";
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function consentFromPrefs(prefs: {
  analytics: boolean;
  marketing: boolean;
}): ConsentStates {
  return {
    analytics_storage: prefs.analytics ? "granted" : "denied",
    ad_storage: prefs.marketing ? "granted" : "denied",
    ad_user_data: prefs.marketing ? "granted" : "denied",
    ad_personalization: prefs.marketing ? "granted" : "denied",
    functionality_storage: "granted",
    personalization_storage: prefs.analytics ? "granted" : "denied",
    security_storage: "granted",
  };
}

/** Push Consent Mode update after the user chooses (or on return visit). */
export function updateGoogleConsent(prefs: {
  analytics: boolean;
  marketing: boolean;
}) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };

  window.gtag("consent", "update", consentFromPrefs(prefs));
  window.dispatchEvent(
    new CustomEvent("chiriedube:consent-mode-updated", {
      detail: prefs,
    }),
  );
}

export function applyStoredConsent(value: CookieConsentValue | null) {
  if (!value) return;
  updateGoogleConsent({
    analytics: value.analytics,
    marketing: value.marketing,
  });
}
