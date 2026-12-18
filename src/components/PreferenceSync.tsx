'use client';

import { useEffect } from 'react';
import { browserPreferences, preferenceKey } from '@/lib/preferences';

export default function PreferenceSync() {
  useEffect(() => {
    if (location.pathname.endsWith('/cookie-settings')) return;
    function allowed() {
      try { return browserPreferences().analytics; } catch { return false; }
    }
    const initial = allowed();
    function check() {
      // A document's CSP cannot be tightened retroactively for a script
      // already running. Replace the document on withdrawal in another tab.
      if (initial && !allowed()) location.reload();
    }
    const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(preferenceKey) : null;
    if (channel) channel.onmessage = check;
    window.addEventListener('pageshow', check);
    window.addEventListener('focus', check);
    return () => {
      channel?.close();
      window.removeEventListener('pageshow', check);
      window.removeEventListener('focus', check);
    };
  }, []);
  return null;
}
