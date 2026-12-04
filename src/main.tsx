import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App.tsx';
import { store } from './app/store.ts'
import { Provider } from 'react-redux';
import './styles/variables.css';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // не перезапрашивать данные при каждом переключении вкладок браузера
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={ store} >
      <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <App />
          </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
)
