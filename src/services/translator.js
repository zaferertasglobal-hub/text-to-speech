// A simple dictionary for mock translation to show the UI working without an API key
const MOCK_DICTIONARY = {
  // English to Spanish
  "hello": "hola",
  "how are you": "¿cómo estás?",
  "good morning": "buenos días",
  "goodnight": "buenas noches",
  "thank you": "gracias",
  "goodbye": "adiós",
  "yes": "sí",
  "no": "no",
  "my name is": "mi nombre es",
  "i am from": "soy de",
  // Spanish to English
  "hola": "hello",
  "cómo estás": "how are you",
  "buenos días": "good morning",
  "buenas noches": "goodnight",
  "gracias": "thank you",
  "adiós": "goodbye",
  "sí": "yes",
  "mi nombre es": "my name is",
  "soy de": "i am from"
};

export async function translateText(text, sourceLang, targetLang) {
  return new Promise((resolve) => {
    // Simulate network delay
    setTimeout(() => {
      // In a real app, you would call Google Translate API, DeepL, etc. here.
      // Example:
      // const response = await fetch(`https://api.translation-service.com/translate?key=YOUR_KEY`, {
      //   method: 'POST',
      //   body: JSON.stringify({ q: text, source: sourceLang, target: targetLang })
      // });
      // const data = await response.json();
      // resolve(data.translatedText);
      
      // MOCK LOGIC for demo purposes:
      const lower = text.toLowerCase().replace(/[\.,\?!¿¡]/g, '').trim();
      let result = MOCK_DICTIONARY[lower];
      
      if (!result) {
        // Fallback: Just return text with a [Translated] prefix if it's not in the dictionary
        result = `[${targetLang.split('-')[0].toUpperCase()}] ${text}`;
      }
      resolve(result);
    }, 1000);
  });
}
