export const LANGUAGES = [
  { code: "es", name: "Spanish", native: "Español", flag: "🇪🇸", voice: "es-ES" },
  { code: "fr", name: "French", native: "Français", flag: "🇫🇷", voice: "fr-FR" },
  { code: "de", name: "German", native: "Deutsch", flag: "🇩🇪", voice: "de-DE" },
  { code: "it", name: "Italian", native: "Italiano", flag: "🇮🇹", voice: "it-IT" },
  { code: "pt", name: "Portuguese", native: "Português", flag: "🇵🇹", voice: "pt-PT" },
  { code: "ja", name: "Japanese", native: "日本語", flag: "🇯🇵", voice: "ja-JP" },
  { code: "ko", name: "Korean", native: "한국어", flag: "🇰🇷", voice: "ko-KR" },
  { code: "zh", name: "Mandarin", native: "中文", flag: "🇨🇳", voice: "zh-CN" },
  { code: "hi", name: "Hindi", native: "हिन्दी", flag: "🇮🇳", voice: "hi-IN" },
  { code: "ar", name: "Arabic", native: "العربية", flag: "🇸🇦", voice: "ar-SA" },
  { code: "ru", name: "Russian", native: "Русский", flag: "🇷🇺", voice: "ru-RU" },
  { code: "en", name: "English", native: "English", flag: "🇬🇧", voice: "en-US" },
];

export const TOPICS = [
  { id: "basics", title: "Foundations", desc: "Articles, nouns, everyday words.", emoji: "🌱" },
  { id: "verbs-present", title: "Present Tense", desc: "Talk about what is happening now.", emoji: "⚡" },
  { id: "verbs-past", title: "Past Tense", desc: "Tell stories about yesterday.", emoji: "🕰️" },
  { id: "verbs-future", title: "Future Tense", desc: "Plan and predict what comes next.", emoji: "🚀" },
  { id: "pronouns", title: "Pronouns", desc: "I, you, we, they and more.", emoji: "👥" },
  { id: "questions", title: "Asking Questions", desc: "Build natural questions.", emoji: "❓" },
  { id: "adjectives", title: "Adjectives", desc: "Make descriptions match perfectly.", emoji: "🎨" },
  { id: "prepositions", title: "Prepositions", desc: "In, on, at — the tiny words.", emoji: "🧭" },
  { id: "conditionals", title: "Conditionals", desc: "If this, then that.", emoji: "🌗" },
  { id: "conversation", title: "Everyday Phrases", desc: "Sound natural in real conversations.", emoji: "💬" },
];

export function getLanguage(code) {
  return LANGUAGES.find((l) => l.code === code);
}

export function getTopic(id) {
  return TOPICS.find((t) => t.id === id);
}
