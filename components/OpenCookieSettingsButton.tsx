"use client";

import { openCookieSettings } from "@/lib/cookie-settings";

type Props = {
  className?: string;
  children?: React.ReactNode;
};

export default function OpenCookieSettingsButton({
  className,
  children = "Setări cookies",
}: Props) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        openCookieSettings();
      }}
      className={className}
    >
      {children}
    </button>
  );
}
