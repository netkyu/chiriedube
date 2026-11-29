/** Loads Consent Mode defaults from a static file so Next does not defer it. */
export default function ConsentModeDefaults() {
  return (
    // eslint-disable-next-line @next/next/no-sync-scripts
    <script src="/consent-defaults.js" />
  );
}
