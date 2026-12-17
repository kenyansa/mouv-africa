import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { getAccessToken } from '@/features/auth';
import { setAccessTokenProvider } from '@/lib/core-api';
import { App } from './app/App';
import './styles/global.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element was not found');

setAccessTokenProvider(getAccessToken);

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
