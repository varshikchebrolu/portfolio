import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import posthog from 'posthog-js';

const posthogToken = process.env.REACT_APP_POSTHOG_PROJECT_TOKEN;
const posthogHost = process.env.REACT_APP_POSTHOG_HOST;

if (posthogToken && posthogHost) {
  posthog.init(posthogToken, {
    api_host: posthogHost,
    capture_exceptions: true, // uncaught errors and unhandled promise rejections
    logs: {
      serviceName: 'portfolio-web',
      environment: process.env.NODE_ENV,
    },
  });
} else if (process.env.NODE_ENV === 'development') {
  const missing = !posthogToken
    ? 'REACT_APP_POSTHOG_PROJECT_TOKEN'
    : 'REACT_APP_POSTHOG_HOST';
  throw new Error(
    `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
