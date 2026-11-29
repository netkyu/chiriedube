"use client";

import { openCookieSettings } from "@/components/CookieConsent";

type Props = {
  className?: string;
  children?: React.ReactNode;
};

export default function OpenCookieSettingsButton({
  className,
  children = "Setări cookies",
}: Props) {
  return (
    <button type="button" onClick={() => openCookieSettings()} className={className}>
      {children}
    </button>
  );
}
