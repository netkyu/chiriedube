"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const CookieConsent = dynamic(() => import("@/components/CookieConsent"), {
  ssr: false,
});

/** Load the banner after first paint so it does not compete with LCP. */
export default function LazyCookieConsent() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const enable = () => setReady(true);

    // If the visitor already chose (or asked to reopen settings), mount now.
    try {
      if (
        localStorage.getItem("chiriedube_cookie_consent") ||
        sessionStorage.getItem("chiriedube_cookie_settings_pending") === "1"
      ) {
        enable();
        return;
      }
    } catch {
      /* ignore */
    }

    const onOpen = () => enable();
    window.addEventListener("chiriedube:open-cookie-settings", onOpen);

    const ric = window.requestIdleCallback?.bind(window);
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    if (ric) {
      idleId = ric(enable, { timeout: 2500 });
    } else {
      timeoutId = setTimeout(enable, 1500);
    }

    return () => {
      window.removeEventListener("chiriedube:open-cookie-settings", onOpen);
      if (idleId !== undefined) window.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, []);

  if (!ready) return null;
  return <CookieConsent />;
}
