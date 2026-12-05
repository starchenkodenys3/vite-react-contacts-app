import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.tsx';
import { store } from './app/store.ts'
import { Provider } from 'react-redux';
import './styles/variables.css';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={ store} >
          <BrowserRouter>
            <App />
          </BrowserRouter>
    </Provider>
  </StrictMode>,
)
