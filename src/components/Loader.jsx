
import React from 'react';
import styled from 'styled-components';
import '../styles/Loader.css';
import logo from '../assets/logo.png';

const Loader = () => {
  return (
    <StyledWrapper>
      <div className="loader-container">
        <div className="logo-section">
          <img src={logo} alt="CSI Logo" className="logo" />
          <h1 className="csi-text">CSI VIT Pune</h1>
        </div>
        <div className="loader">
          <div className="loader-square" />
          <div className="loader-square" />
          <div className="loader-square" />
          <div className="loader-square" />
          <div className="loader-square" />
          <div className="loader-square" />
          <div className="loader-square" />
        </div>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;

  .loader-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 30px;
  }

  .logo-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 15px;
    z-index: 10;
  }

  .logo {
    width: 80px;
    height: 80px;
    object-fit: contain;
  }

  .csi-text {
    color: #ffffff;
    font-family: 'Arial', sans-serif;
    font-size: 28px;
    font-weight: 700;
    letter-spacing: 2px;
    text-align: center;
    margin: 0;
  }

  .loader {
   position: relative;
   width: 96px;
   height: 96px;
   transform: rotate(45deg);
   opacity: 0.8;
  }

  .loader-square {
   position: absolute;
   top: 0;
   left: 0;
   width: 28px;
   height: 28px;
   margin: 2px;
   border-radius: 4px;
   background: linear-gradient(45deg, #8B0000, #A52A2A);
   background-size: cover;
   background-position: center;
   background-attachment: fixed;
   animation: square-animation 10s ease-in-out infinite both;
   box-shadow: 0 0 10px rgba(139, 0, 0, 0.4);
  }

  .loader-square:nth-of-type(0) {
   animation-delay: 0s;
  }

  .loader-square:nth-of-type(1) {
   animation-delay: -1.4285714286s;
  }

  .loader-square:nth-of-type(2) {
   animation-delay: -2.8571428571s;
  }

  .loader-square:nth-of-type(3) {
   animation-delay: -4.2857142857s;
  }

  .loader-square:nth-of-type(4) {
   animation-delay: -5.7142857143s;
  }

  .loader-square:nth-of-type(5) {
   animation-delay: -7.1428571429s;
  }

  .loader-square:nth-of-type(6) {
   animation-delay: -8.5714285714s;
  }

  .loader-square:nth-of-type(7) {
   animation-delay: -10s;
  }


`;

export default Loader;
