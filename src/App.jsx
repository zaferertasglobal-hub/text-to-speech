import React, { useState } from 'react';
import './App.css';
import ChatInterface from './components/ChatInterface';
import AudioControls from './components/AudioControls';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import { translateText } from './services/translator';
import { playTextToSpeech } from './hooks/useTextToSpeech';

function App() {
  const [messages, setMessages] = useState([]);
  const [lang1, setLang1] = useState('es-ES');
  const [lang2, setLang2] = useState('en-US');
  const [activeUser, setActiveUser] = useState(null); // 1 or 2

  const handleSpeechResult = async (transcript, userId) => {
    if (!transcript) return;

    const sourceLang = userId === 1 ? lang1 : lang2;
    const targetLang = userId === 1 ? lang2 : lang1;
    
    const newMessage = {
      id: Date.now() + Math.random(),
      sender: userId,
      originalText: transcript,
      translatedText: null,
      isTranslating: true
    };

    setMessages(prev => [...prev, newMessage]);

    try {
      const translated = await translateText(transcript, sourceLang, targetLang);
      
      setMessages(prev => prev.map(msg => 
        msg.id === newMessage.id 
          ? { ...msg, translatedText: translated, isTranslating: false }
          : msg
      ));

      // Auto-play the translated text in the target language
      playTextToSpeech(translated, targetLang);

    } catch (error) {
      console.error("Translation error", error);
      setMessages(prev => prev.map(msg => 
        msg.id === newMessage.id 
          ? { ...msg, translatedText: "Error translating text.", isTranslating: false }
          : msg
      ));
    }
  };

  const { startRecording: start1, stopRecording: stop1 } = useSpeechRecognition({
    onResult: (text) => handleSpeechResult(text, 1),
    onStop: () => setActiveUser(null)
  });

  const { startRecording: start2, stopRecording: stop2 } = useSpeechRecognition({
    onResult: (text) => handleSpeechResult(text, 2),
    onStop: () => setActiveUser(null)
  });

  const handleRecordStart = (userId) => {
    setActiveUser(userId);
    if (userId === 1) {
      start1(lang1);
    } else {
      start2(lang2);
    }
  };

  const handleRecordStop = (userId) => {
    if (userId === 1) {
      stop1();
    } else {
      stop2();
    }
    setActiveUser(null);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>GlobalTalk HR</h1>
        <p style={{ color: 'var(--text-muted)' }}>Real-time Speech Translation</p>
      </header>

      <div className="main-content">
        <ChatInterface 
          messages={messages} 
          onPlayAudio={(text, sender) => {
             const targetLang = sender === 1 ? lang2 : lang1;
             playTextToSpeech(text, targetLang);
          }} 
        />
        
        <div className="controls-area">
          <AudioControls 
            userId={1} 
            lang={lang1} 
            setLang={setLang1} 
            isActive={activeUser === 1}
            onStart={() => handleRecordStart(1)}
            onStop={() => handleRecordStop(1)}
            label="Applicant (User 1)"
          />
          <AudioControls 
            userId={2} 
            lang={lang2} 
            setLang={setLang2} 
            isActive={activeUser === 2}
            onStart={() => handleRecordStart(2)}
            onStop={() => handleRecordStop(2)}
            label="HR (User 2)"
          />
        </div>
      </div>
    </div>
  );
}

export default App;
