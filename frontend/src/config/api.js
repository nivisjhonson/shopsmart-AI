// API Configuration
const getApiUrl = () => {
  if (typeof window !== 'undefined') {
    // Browser environment
    const env = import.meta.env;
    return env.VITE_API_URL || 'http://localhost:5000';
  }
  // Server environment (if needed)
  return process.env.API_URL || 'http://localhost:5000';
};

export const API_BASE_URL = getApiUrl();

export default API_BASE_URL;
