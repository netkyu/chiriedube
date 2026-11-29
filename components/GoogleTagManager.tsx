import Script from "next/script";

/** Public container ID — overridable via NEXT_PUBLIC_GTM_ID on Vercel. */
const GTM_ID =
  process.env.NEXT_PUBLIC_GTM_ID?.trim() || "GTM-M5PV8TSL";

/**
 * Google Tag Manager — loads after Consent Mode defaults.
 * Tags inside GTM should respect Consent Mode (or wait for update).
 */
export default function GoogleTagManager() {
  if (!GTM_ID) return null;

  return (
    <>
      <Script id="gtm-loader" strategy="afterInteractive">
        {`
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
(function(w,d,s,l,i){
  var f=d.getElementsByTagName(s)[0], j=d.createElement(s), dl=l!='dataLayer'?'&l='+l:'';
  j.async=true; j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
  f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');
`}
      </Script>
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
          height={0}
          width={0}
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>
    </>
  );
}
