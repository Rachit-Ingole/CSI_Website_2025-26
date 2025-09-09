import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

// Remove splash screen after React loads
const splash = document.getElementById("splash-screen");
if (splash) splash.remove();

// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import Navbar from '../src/components/Navbar.jsx'
// import App from './App.jsx'
// import { BrowserRouter } from 'react-router-dom'
// import AboutUs from '../src/components/AboutUs.jsx'
// import Event from '../src/components/event.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     {/* <App /> */}
//     <BrowserRouter>
//       <Navbar />
//       <AboutUs />
//       <Event />
//     </BrowserRouter>
//   </StrictMode>,
// )
