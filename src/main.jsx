import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navbar from '../src/components/Navbar.jsx'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AboutUs from '../src/components/AboutUs.jsx'
import Event from '../src/components/event.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <BrowserRouter>
      <Navbar />
      <AboutUs />
      <Event />
    </BrowserRouter>
  </StrictMode>,
)
