'use client';

import { browserPreferences, savePreferences, preferenceKey } from '@/lib/preferences';
import { useState, useEffect, useId, useRef } from 'react';

function CookieToggle({
  label,
  description,
  enabled,
  onToggle,
  locked,
  badge,
}: {
  label: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
  locked?: boolean;
  badge?: string;
}) {
  const id = useId();
  return (
    <div
      className="flex items-start justify-between gap-4 p-5 sm:p-6 rounded-xl"
      style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
    >
      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <h2 id={id} className="font-display text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
            {label}
          </h2>
          {badge && (
            <span
              className="text-xs px-2 py-0.5 rounded-full"
              style={{ background: 'var(--tag-bg)', color: 'var(--tag-text)' }}
            >
              {badge}
            </span>
          )}
        </div>
        <p id={id + '-description'} className="text-sm" style={{ color: 'var(--text-muted)' }}>{description}</p>
      </div>
      <button
        onClick={locked ? undefined : onToggle}
        className={`cookie-toggle flex-shrink-0 ${enabled ? 'active' : ''} ${locked ? 'opacity-60 cursor-not-allowed' : ''}`}
        role="switch"
        aria-checked={enabled}
        aria-labelledby={id}
        aria-describedby={id + '-description'}
        disabled={locked}
      />
    </div>
  );
}

export default function CookieSettingsClient({ labels, children }: {
  children: React.ReactNode;
  labels: typeof import('@/messages/en.json')['cookieSettings'];
}) {
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [status, setStatus] = useState<'idle' | 'saved' | 'error'>('idle');
  const sync = useRef<BroadcastChannel | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    function restore() {
      try {
        const prefs = browserPreferences();
        setAnalytics(prefs.analytics);
        setMarketing(prefs.marketing);
        setStatus('idle');
      } catch { setStatus('error'); }
    }
    restore();
    window.addEventListener('pageshow', restore);
    const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(preferenceKey) : null;
    sync.current = channel;
    if (channel) channel.onmessage = restore;
    return () => {
      clearTimeout(timer.current);
      window.removeEventListener('pageshow', restore);
      channel?.close();
    };
  }, []);

  function handleSave() {
    clearTimeout(timer.current);
    try {
      if (!savePreferences(analytics, marketing)) {
        setStatus('error');
        return;
      }
      sync.current?.postMessage('saved');
      setStatus('saved');
      timer.current = setTimeout(() => setStatus('idle'), 2000);
    } catch {
      setStatus('error');
    }
  }

  return (
    <main className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        {children}

        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
          {labels.title}
        </h1>
        <p className="text-sm mb-10" style={{ color: 'var(--text-muted)' }}>{labels.description}</p>
        <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

        <div className="space-y-4 mb-8">
          <CookieToggle
            label={labels.essential.title}
            description={labels.essential.description}
            enabled={true}
            onToggle={() => {}}
            locked={true}
            badge={labels.essential.badge}
          />
          <CookieToggle
            label={labels.analytics.title}
            description={labels.analytics.description}
            enabled={analytics}
            onToggle={() => { setStatus('idle'); setAnalytics(!analytics); }}
          />
          <CookieToggle
            label={labels.marketing.title}
            description={labels.marketing.description}
            enabled={marketing}
            onToggle={() => { setStatus('idle'); setMarketing(!marketing); }}
          />
        </div>

        <button
          onClick={handleSave}
          className="min-h-11 px-6 py-2.5 rounded-full text-sm font-medium text-white transition-colors"
          style={{ background: 'var(--button-bg)' }}
        >
          {status === 'saved' ? labels.saved : labels.save}
        </button>
        <span className="sr-only" role="status" aria-atomic="true">
          {status === 'saved' ? labels.saved : ''}
        </span>
        {status === 'error' && (
          <p role="alert" className="mt-3 text-sm" style={{ color: 'var(--text-primary)' }}>
            {labels.saveError}
          </p>
        )}
      </div>
    </main>
  );
}
