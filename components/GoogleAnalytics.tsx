import Script from "next/script";

/** Public Measurement ID — overridable via NEXT_PUBLIC_GA_MEASUREMENT_ID. */
const GA_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "G-13QPSN0BCX";

/**
 * Loads GA4 only when NEXT_PUBLIC_GA_MEASUREMENT_ID is set.
 * Consent Mode defaults already deny storage until the banner updates.
 */
export default function GoogleAnalytics() {
  if (!GA_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-config" strategy="afterInteractive">
        {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = window.gtag || gtag;
gtag('js', new Date());
gtag('config', '${GA_ID}', { anonymize_ip: true });
`}
      </Script>
    </>
  );
}
