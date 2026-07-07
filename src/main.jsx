import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx' // 1단계에서 만든 App.jsx를 정상적으로 불러옵니다.

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
