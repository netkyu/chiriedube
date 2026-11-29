/**
 * Native head script (not next/script queue) so Consent Mode defaults run
 * immediately and tools like InfoTrust can detect them.
 */
export default function ConsentModeDefaults() {
  const code = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = window.gtag || gtag;
gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  functionality_storage: 'denied',
  personalization_storage: 'denied',
  security_storage: 'granted',
  wait_for_update: 1500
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
`.trim();

  return (
    <script
      id="google-consent-defaults"
      dangerouslySetInnerHTML={{ __html: code }}
    />
  );
}
