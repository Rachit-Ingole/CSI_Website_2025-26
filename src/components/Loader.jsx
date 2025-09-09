
import React, { useEffect } from 'react';
import styled from 'styled-components';
import '../styles/Loader.css';
import colors from '../constants/colors';

const Loader = () => {
  useEffect(() => {
    // Prevent scrolling during loading
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    document.body.classList.add('hide-scrollbar');
    
    return () => {
      // Restore scrolling when component unmounts
      document.body.style.overflow = 'unset';
      document.documentElement.style.overflow = 'unset';
      document.body.classList.remove('hide-scrollbar');
    };
  }, []);

  return (
    <StyledWrapper>
      <div className="loader-container">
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
  overflow: hidden;
  
  /* Additional scrollbar prevention */
  &::-webkit-scrollbar {
    display: none;
  }
  -ms-overflow-style: none;
  scrollbar-width: none;

  .loader-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 30px;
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
   background: ${colors.primary};
   animation: square-animation 4s ease-in-out infinite both;
   box-shadow: 0 0 10px ${colors.primary}66;
  }

  .loader-square:nth-child(1) {
   animation-delay: 0s;
  }

  .loader-square:nth-child(2) {
   animation-delay: -0.285s;
  }

  .loader-square:nth-child(3) {
   animation-delay: -0.571s;
  }

  .loader-square:nth-child(4) {
   animation-delay: -0.857s;
  }

  .loader-square:nth-child(5) {
   animation-delay: -1.142s;
  }

  .loader-square:nth-child(6) {
   animation-delay: -1.428s;
  }

  .loader-square:nth-child(7) {
   animation-delay: -1.714s;
  }


`;

export default Loader;
