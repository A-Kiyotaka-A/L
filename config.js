// إعدادات المشروع المحدّثة لنموذج Gemini Helium
const ENCODED_API_KEY = "QVEuQWI4Uk42Sm1jM1Q5cTlRWnUxR0M3cmR1b2tXY0R6bHoxVkdZZ1pKMGNVcjFLQktuQXc=";

const config = {
  GEMINI_API_KEY: atob(ENCODED_API_KEY),
  API_BASE_URL: "https://googleapis.com",
  MODEL_NAME: "gemini-helium",
  MAX_TOKENS: 8192,
  TEMPERATURE: 0.7,
};

export default config;
