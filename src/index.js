import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import GlobalState from "./context/index";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render( 
    <React.StrictMode> 
      <GlobalState>
        <App />
      </GlobalState>
    </React.StrictMode>
);

// strictMode - find common bugs in your components early during development.
