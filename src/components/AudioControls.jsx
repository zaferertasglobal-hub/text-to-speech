import React from 'react';

const LANGUAGES = [
  { code: 'en-US', name: 'English (US)' },
  { code: 'en-GB', name: 'English (UK)' },
  { code: 'es-ES', name: 'Spanish' },
  { code: 'fr-FR', name: 'French' },
  { code: 'de-DE', name: 'German' },
  { code: 'tr-TR', name: 'Turkish' },
  { code: 'it-IT', name: 'Italian' },
  { code: 'zh-CN', name: 'Chinese (Simplified)' },
  { code: 'ru-RU', name: 'Russian' }
];

export default function AudioControls({ userId, lang, setLang, isActive, onStart, onStop, label }) {
  return (
    <div className="user-controls">
      <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: 500 }}>
        {label}
      </div>
      <button 
        className={`mic-btn ${isActive ? 'active' : ''}`}
        onMouseDown={onStart}
        onMouseUp={onStop}
        onMouseLeave={onStop} // Stop recording if mouse leaves button
        onTouchStart={onStart}
        onTouchEnd={onStop}
        title="Hold to speak"
      >
        🎤
      </button>
      <select 
        className="lang-selector"
        value={lang}
        onChange={(e) => setLang(e.target.value)}
      >
        {LANGUAGES.map(l => (
          <option key={l.code} value={l.code}>{l.name}</option>
        ))}
      </select>
    </div>
  );
}
