export async function translateText(text, sourceLang, targetLang) {
  try {
    // API genellikle 2 harfli dil kodlarını (en, es, tr) kullanır.
    // 'en-US' -> 'en', 'tr-TR' -> 'tr' çeviriyoruz:
    const sourceCode = sourceLang.split('-')[0];
    const targetCode = targetLang.split('-')[0];
    
    // Ücretsiz, API Key istemeyen MyMemory Çeviri Servisi (Günlük 500 kelime ücretsiz)
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceCode}|${targetCode}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data && data.responseData && data.responseData.translatedText) {
      // API bazen hata döndürürse asıl kelimeyi veriyor, onu kontrol de edebiliriz ama genellikle çalışıyor.
      return data.responseData.translatedText;
    }
    
    throw new Error("Invalid response from translation API");
  } catch (error) {
    console.error("Translation API Error:", error);
    // Hata olursa veya limit dolarsa orijinal metnin başına etiket ekleyip yolla:
    return `[Çeviri Hatası] ${text}`;
  }
}
