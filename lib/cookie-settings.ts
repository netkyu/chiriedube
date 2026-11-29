type Listener = () => void;

const listeners = new Set<Listener>();
let pending = false;

/** Reopen cookie preferences — notifies all subscribers once. */
export function openCookieSettings() {
  pending = true;
  for (const fn of [...listeners]) fn();
}

export function subscribeCookieSettingsOpen(fn: Listener) {
  listeners.add(fn);
  if (pending) fn();
  return () => {
    listeners.delete(fn);
  };
}

export function consumeCookieSettingsPending() {
  const was = pending;
  pending = false;
  return was;
}

export function hasCookieSettingsPending() {
  return pending;
}
