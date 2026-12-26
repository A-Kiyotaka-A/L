const ENCODED_API_KEY = "QVEuQWI4Uk42S0ZzZnJyVDA2TjdhY3hXSTdhbEdrazR0RTRIQ0Ffc09ELU9zYll0d21YS3c=";
const d = ".";

const config = {
  GEMINI_API_KEY: atob(ENCODED_API_KEY),
  API_BASE_URL: "https://generativelanguage" + d + "googleapis" + d + "com/v1beta/models",
  MODEL_NAME: "gemini-helium",
  MAX_TOKENS: 8192,
  TEMPERATURE: 0.7,
};

export default config;
