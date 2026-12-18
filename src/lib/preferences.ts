// The old localStorage toggles did not control a tracker. Do not turn them
// into permission to start one. Only an explicit save writes this cookie.
export const preferenceKey = 'letnaPrefs';
export function readPreferences(value?: string) {
  const valid = /^v1-[01][01]$/.test(value ?? '');
  return { analytics: valid && value?.[3] === '1', marketing: valid && value?.[4] === '1' };
}

export function browserPreferences() {
  const value = document.cookie.split('; ').find(entry => entry.startsWith(preferenceKey + '='));
  return readPreferences(value?.slice(preferenceKey.length + 1));
}

export function savePreferences(analytics: boolean, marketing: boolean) {
  const value = 'v1-' + Number(analytics) + Number(marketing);
  document.cookie = preferenceKey + '=' + value + '; Path=/; Max-Age=15552000; SameSite=Lax' +
    (location.protocol === 'https:' ? '; Secure' : '');
  const stored = browserPreferences();
  if (stored.analytics !== analytics || stored.marketing !== marketing ||
      !document.cookie.split('; ').includes(preferenceKey + '=' + value)) return false;
  try { localStorage.removeItem('cookiePrefs'); } catch { /* Legacy data is never read. */ }
  return true;
}
