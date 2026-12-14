import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Base from './components/Base.jsx'
import Register from './components/register.jsx'
import './style.css'

createRoot(document.getElementById('app')).render(
  <StrictMode>
    <Base>
      <Register />
    </Base>
  </StrictMode>,
)
