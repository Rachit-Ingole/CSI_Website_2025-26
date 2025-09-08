import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navbar from '../src/components/Navbar.jsx'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AboutUs from './components/AboutUs.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <BrowserRouter>
      <Navbar />
      <AboutUs/>

    </BrowserRouter>
  </StrictMode>,
)
