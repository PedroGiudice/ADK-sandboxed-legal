import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Error boundary para capturar erros de renderizacao
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 20, color: 'white', background: '#1a1a1a', fontFamily: 'monospace' }}>
          <h1 style={{ color: '#f87171' }}>Erro na aplicacao</h1>
          <pre style={{ whiteSpace: 'pre-wrap', color: '#fbbf24' }}>
            {this.state.error?.message}
          </pre>
          <pre style={{ whiteSpace: 'pre-wrap', color: '#a3a3a3', fontSize: 12 }}>
            {this.state.error?.stack}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

// Capturar erros globais nao tratados
window.onerror = (message, source, lineno, colno, error) => {
  document.body.innerHTML = `
    <div style="padding: 20px; color: white; background: #1a1a1a; font-family: monospace;">
      <h1 style="color: #f87171;">Erro Global</h1>
      <pre style="white-space: pre-wrap; color: #fbbf24;">${message}</pre>
      <pre style="white-space: pre-wrap; color: #a3a3a3; font-size: 12px;">
        Source: ${source}
        Line: ${lineno}, Col: ${colno}
        ${error?.stack || ''}
      </pre>
    </div>
  `;
  return true;
};

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);