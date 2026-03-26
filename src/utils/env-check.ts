// Environment variable check
console.log('Checking environment variables...');
console.log('API Key:', (import.meta as any).env.VITE_AI_API_KEY ? 'Set' : 'Not Set');
console.log('API URL:', (import.meta as any).env.VITE_API_URL || 'Not Set');

export const checkEnv = () => {
  return {
    apiKey: (import.meta as any).env.VITE_AI_API_KEY,
    apiUrl: (import.meta as any).env.VITE_API_URL
  };
};