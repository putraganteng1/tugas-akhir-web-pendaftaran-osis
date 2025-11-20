import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// 1. Cari elemen HTML dengan id 'root' di file public/index.html
const rootElement = document.getElementById('root');

// 2. Buat "akar" untuk aplikasi React di elemen tersebut
const root = ReactDOM.createRoot(rootElement);

// 3. Render (tampilkan) komponen <App /> Anda ke dalam "akar" itu
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);