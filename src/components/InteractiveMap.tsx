'use client';

import { useState } from 'react';

export default function InteractiveMap({ src, title, label, notice }: {
  src: string; title: string; label: string; notice: string;
}) {
  const [loaded, setLoaded] = useState(false);
  if (loaded) return (
    <iframe src={src} width="100%" height="450" style={{ border: 0 }} allowFullScreen
      referrerPolicy="no-referrer" title={title} onLoad={event => event.currentTarget.focus()} />
  );
  return (
    <div className="flex flex-col items-center justify-center gap-4 p-6 text-center"
      style={{ minHeight: 450, background: 'var(--card-bg)' }}>
      <p id="map-notice" className="max-w-md text-sm" style={{ color: 'var(--text-secondary)' }}>{notice}</p>
      <button type="button" aria-describedby="map-notice" onClick={() => setLoaded(true)}
        className="min-h-11 rounded-full px-6 py-3 text-sm font-medium text-white"
        style={{ background: 'var(--button-bg)' }}>{label}</button>
    </div>
  );
}
