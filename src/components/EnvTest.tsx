import React from 'react';

const EnvTest: React.FC = () => {
  const apiKey = (import.meta as any).env.VITE_AI_API_KEY;
  const apiUrl = (import.meta as any).env.VITE_API_URL;
  
  console.log('Env Test - API Key:', apiKey ? 'Set' : 'Not Set');
  console.log('Env Test - API URL:', apiUrl);
  
  return (
    <div className="hidden">
      <p>API Key: {apiKey ? 'Set' : 'Not Set'}</p>
      <p>API URL: {apiUrl}</p>
    </div>
  );
};

export default EnvTest;