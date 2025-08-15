import React, { useState, useEffect } from 'react';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('hi');
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('translationHistory') || '[]');
    setHistory(saved);
  }, []);

  const translateText = async () => {
    const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      inputText
    )}&langpair=${sourceLang}|${targetLang}`);
    const data = await response.json();
    const translated = data.responseData.translatedText;
    setTranslatedText(translated);

    const newHistory = [
      { inputText, translatedText: translated, date: new Date().toLocaleString() },
      ...history,
    ].slice(0, 10);
    localStorage.setItem('translationHistory', JSON.stringify(newHistory));
    setHistory(newHistory);
  };

  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
  };

  const speakText = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = targetLang;
    window.speechSynthesis.speak(utterance);
  };

  const startListening = () => {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = sourceLang;
    recognition.start();
    recognition.onresult = (event) => {
      setInputText(event.results[0][0].transcript);
    };
  };

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className="min-h-screen p-4 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="max-w-xl mx-auto space-y-4">
        <h1 className="text-2xl font-bold text-center">🌍 Language Translator</h1>

        <div className="flex gap-4 justify-between">
          <select value={sourceLang} onChange={(e) => setSourceLang(e.target.value)} className="p-2 rounded">
            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
          </select>

          <button onClick={swapLanguages} className="px-3 py-2 bg-blue-500 text-white rounded">⇄</button>

          <select value={targetLang} onChange={(e) => setTargetLang(e.target.value)} className="p-2 rounded">
            <option value="hi">Hindi</option>
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
          </select>
        </div>

        <textarea
          className="w-full p-2 rounded border border-gray-300 dark:bg-gray-800"
          rows={4}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Enter text to translate"
        />

        <div className="flex gap-4">
          <button
            onClick={translateText}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Translate
          </button>
          <button
            onClick={() => speakText(translatedText)}
            className="bg-purple-600 text-white px-4 py-2 rounded"
          >
            🔊 Speak
          </button>
          <button
            onClick={startListening}
            className="bg-yellow-600 text-white px-4 py-2 rounded"
          >
            🎤 Mic
          </button>
          <button onClick={toggleTheme} className="bg-gray-700 text-white px-4 py-2 rounded">
            🌓 Theme
          </button>
        </div>

        {translatedText && (
          <div className="p-3 bg-white dark:bg-gray-700 rounded shadow">
            <h2 className="font-semibold mb-2">Translated Text:</h2>
            <p>{translatedText}</p>
          </div>
        )}

        {history.length > 0 && (
          <div className="mt-6">
            <h2 className="text-xl font-bold">History (Last 10)</h2>
            <ul className="mt-2 space-y-2">
              {history.map((item, idx) => (
                <li key={idx} className="border border-gray-300 dark:border-gray-600 p-2 rounded">
                  <p className="text-sm"> <b>Input:</b> {item.inputText}</p>
                  <p className="text-sm"> <b>Translated:</b> {item.translatedText}</p>
                  <p className="text-xs text-gray-500"> {item.date}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
