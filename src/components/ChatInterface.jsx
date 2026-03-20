import React, { useEffect, useRef } from 'react';

export default function ChatInterface({ messages, onPlayAudio }) {
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="chat-area">
      {messages.length === 0 && (
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '20%' }}>
          Hold the microphone button to start speaking.
        </div>
      )}
      {messages.map((msg) => (
        <div key={msg.id} className={`message user${msg.sender}`}>
          <div className="bubble">
            {msg.originalText}
          </div>
          {msg.translatedText && (
            <div className="translation-bubble">
              {msg.isTranslating ? (
                <>
                  <div className="spinner"></div> Translating...
                </>
              ) : (
                <>
                  <span style={{flex: 1}}>{msg.translatedText}</span>
                  <button 
                    className="play-btn" 
                    onClick={() => onPlayAudio(msg.translatedText, msg.sender)}
                    title="Play translated audio"
                  >
                    ▶️
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      ))}
      <div ref={chatEndRef} />
    </div>
  );
}
