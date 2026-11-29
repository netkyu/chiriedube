import Script from "next/script";

/**
 * Google Consent Mode v2 defaults — must run before any Google tags.
 * Everything denied until the cookie banner updates consent.
 */
export default function ConsentModeDefaults() {
  return (
    <Script
      id="google-consent-defaults"
      strategy="beforeInteractive"
      dangerouslySetInnerHTML={{
        __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  functionality_storage: 'denied',
  personalization_storage: 'denied',
  security_storage: 'granted',
  wait_for_update: 500
});
gtag('set', 'ads_data_redaction', true);
gtag('set', 'url_passthrough', true);
try {
  var raw = localStorage.getItem('chiriedube_cookie_consent');
  if (raw) {
    var c = JSON.parse(raw);
    gtag('consent', 'update', {
      analytics_storage: c.analytics ? 'granted' : 'denied',
      ad_storage: c.marketing ? 'granted' : 'denied',
      ad_user_data: c.marketing ? 'granted' : 'denied',
      ad_personalization: c.marketing ? 'granted' : 'denied',
      functionality_storage: 'granted',
      personalization_storage: c.analytics ? 'granted' : 'denied',
      security_storage: 'granted'
    });
  }
} catch (e) {}
`,
      }}
    />
  );
}
