import React, { useState, useRef, useEffect } from 'react';
import { 
  Mic, 
  MicOff, 
  Play, 
  Square, 
  RotateCcw, 
  Volume2,
  Languages,
  Loader2
} from 'lucide-react';

interface Language {
  code: string;
  name: string;
  speechCode?: string;
}

const languages: Language[] = [
  { code: 'en', name: 'English', speechCode: 'en-US' },
  { code: 'es', name: 'Spanish', speechCode: 'es-ES' },
  { code: 'fr', name: 'French', speechCode: 'fr-FR' },
  { code: 'de', name: 'German', speechCode: 'de-DE' },
  { code: 'it', name: 'Italian', speechCode: 'it-IT' },
  { code: 'pt', name: 'Portuguese', speechCode: 'pt-PT' },
  { code: 'ru', name: 'Russian', speechCode: 'ru-RU' },
  { code: 'zh', name: 'Chinese', speechCode: 'zh-CN' },
  { code: 'ja', name: 'Japanese', speechCode: 'ja-JP' },
  { code: 'ko', name: 'Korean', speechCode: 'ko-KR' },
  { code: 'ar', name: 'Arabic', speechCode: 'ar-SA' },
  { code: 'hi', name: 'Hindi', speechCode: 'hi-IN' },
];

function App() {
  const [sourceLanguage, setSourceLanguage] = useState<Language>(languages[0]);
  const [targetLanguage, setTargetLanguage] = useState<Language>(languages[1]);
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  const [recordedText, setRecordedText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState('');

  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    // Check if browser supports required APIs
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setError('Speech recognition is not supported in this browser. Please use Chrome, Edge, or Safari.');
    }
  }, []);

  const startRecording = async () => {
    try {
      setError('');
      setRecordedText('');
      setTranslatedText('');
      
      // Start audio recording
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/wav' });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();

      // Start speech recognition
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;

      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = sourceLanguage.speechCode || sourceLanguage.code;

      recognition.onresult = (event) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
        if (finalTranscript) {
          setRecordedText(finalTranscript);
        }
      };

      recognition.onerror = (event) => {
        setError(`Speech recognition error: ${event.error}`);
        setIsRecording(false);
      };

      recognition.start();
      setIsRecording(true);
    } catch (err) {
      setError('Error accessing microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const playRecording = () => {
    if (audioRef.current && audioUrl) {
      audioRef.current.src = audioUrl;
      audioRef.current.play();
      setIsPlaying(true);
      
      audioRef.current.onended = () => setIsPlaying(false);
    }
  };

  const stopPlaying = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  };

  // Mock translation function - in a real app, you'd use Google Translate API or similar
  const translateText = async (text: string, from: string, to: string): Promise<string> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock translations for demo purposes
    const mockTranslations: Record<string, Record<string, string>> = {
      'en': {
        'es': 'Hello, this is a demo translation to Spanish.',
        'fr': 'Bonjour, ceci est une traduction de démonstration en français.',
        'de': 'Hallo, das ist eine Demo-Übersetzung ins Deutsche.',
      },
      'es': {
        'en': 'Hello, this is a demo translation to English.',
        'fr': 'Bonjour, ceci est une traduction de démonstration en français.',
      }
    };

    return mockTranslations[from]?.[to] || `Translated: "${text}" from ${from} to ${to}`;
  };

  const convertToTargetLanguage = async () => {
    if (!recordedText.trim()) {
      setError('No speech recorded. Please record something first.');
      return;
    }

    setIsConverting(true);
    setError('');

    try {
      // Translate the text
      const translated = await translateText(recordedText, sourceLanguage.code, targetLanguage.code);
      setTranslatedText(translated);

      // Convert to speech
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(translated);
        utterance.lang = targetLanguage.speechCode || targetLanguage.code;
        utterance.rate = 0.9;
        utterance.pitch = 1;
        
        speechSynthesis.speak(utterance);
      }
    } catch (err) {
      setError('Translation failed. Please try again.');
    } finally {
      setIsConverting(false);
    }
  };

  const swapLanguages = () => {
    const temp = sourceLanguage;
    setSourceLanguage(targetLanguage);
    setTargetLanguage(temp);
    setRecordedText('');
    setTranslatedText('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Languages className="w-10 h-10 text-blue-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Voice Translator
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Speak in one language, hear it in another
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Language Selection */}
          <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
            <div className="grid md:grid-cols-3 gap-4 items-center">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  From
                </label>
                <select
                  value={sourceLanguage.code}
                  onChange={(e) => setSourceLanguage(languages.find(l => l.code === e.target.value)!)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                >
                  {languages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-center">
                <button
                  onClick={swapLanguages}
                  className="p-3 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors duration-200 hover:scale-105 transform"
                >
                  <RotateCcw className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  To
                </label>
                <select
                  value={targetLanguage.code}
                  onChange={(e) => setTargetLanguage(languages.find(l => l.code === e.target.value)!)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                >
                  {languages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Recording Controls */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
            <div className="text-center">
              <div className="flex justify-center gap-4 mb-6">
                <button
                  onClick={isRecording ? stopRecording : startRecording}
                  className={`p-4 rounded-full transition-all duration-200 hover:scale-105 transform ${
                    isRecording 
                      ? 'bg-red-500 hover:bg-red-600 shadow-red-200' 
                      : 'bg-blue-500 hover:bg-blue-600 shadow-blue-200'
                  } text-white shadow-lg`}
                >
                  {isRecording ? (
                    <MicOff className="w-8 h-8" />
                  ) : (
                    <Mic className="w-8 h-8" />
                  )}
                </button>

                <button
                  onClick={isPlaying ? stopPlaying : playRecording}
                  disabled={!audioUrl}
                  className="p-4 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-full transition-all duration-200 hover:scale-105 transform shadow-lg shadow-green-200"
                >
                  {isPlaying ? (
                    <Square className="w-8 h-8" />
                  ) : (
                    <Play className="w-8 h-8" />
                  )}
                </button>

                <button
                  onClick={convertToTargetLanguage}
                  disabled={!recordedText.trim() || isConverting}
                  className="p-4 bg-purple-500 hover:bg-purple-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-full transition-all duration-200 hover:scale-105 transform shadow-lg shadow-purple-200"
                >
                  {isConverting ? (
                    <Loader2 className="w-8 h-8 animate-spin" />
                  ) : (
                    <Volume2 className="w-8 h-8" />
                  )}
                </button>
              </div>

              {isRecording && (
                <div className="flex items-center justify-center gap-2 mb-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-red-500 font-medium">Recording...</span>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                    <Mic className="w-5 h-5" />
                    Original ({sourceLanguage.name})
                  </h3>
                  <div className="p-4 bg-gray-50 rounded-lg min-h-[100px] text-left">
                    {recordedText || (
                      <span className="text-gray-400 italic">
                        Your recorded speech will appear here...
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                    <Volume2 className="w-5 h-5" />
                    Translation ({targetLanguage.name})
                  </h3>
                  <div className="p-4 bg-gray-50 rounded-lg min-h-[100px] text-left">
                    {translatedText || (
                      <span className="text-gray-400 italic">
                        Translation will appear here after conversion...
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg mb-6">
              <div className="flex">
                <div className="ml-3">
                  <p className="text-red-700">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Instructions */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6">
            <h3 className="font-semibold text-gray-800 mb-3">How to use:</h3>
            <ol className="text-gray-600 space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">1</span>
                Select your source and target languages
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">2</span>
                Click the microphone button to start recording
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">3</span>
                Speak clearly in your selected language
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">4</span>
                Click the microphone again to stop recording
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">5</span>
                Click the speaker button to translate and hear the result
              </li>
            </ol>
          </div>
        </div>

        <audio ref={audioRef} style={{ display: 'none' }} />
      </div>
    </div>
  );
}

export default App;