import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleNavbar = () => setIsExpanded((prev) => !prev);

  const navVariants = {
    hidden: { opacity: 0, y: -15 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.35, ease: "easeOut" },
    }),
    exit: { opacity: 0, y: -15, transition: { duration: 0.2 } },
  };

  return (
    <div className="fixed top-0 left-0 w-full flex items-center justify-center mt-2 font-sans z-50 bg-transparent overflow-hidden">
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 250, damping: 22 }}
        className={`flex items-center bg-[#a54657] overflow-hidden ${isExpanded ? "rounded-2xl px-2 " : "rounded-full p-1"
          }`}
      >
        {/* Left Nav */}
        <AnimatePresence>
          {isExpanded && (
            <motion.nav
              className="flex overflow-hidden space-x-3 mr-4 p-2"
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {["Home", "Events"].map((item, i) => (
                <motion.div
                  key={item}
                  custom={i}
                  variants={navVariants}
                  whileHover={{ scale: 1.1 }}
                  className="overflow-hidden"
                >
                  <Link
                    to={`#${item.toLowerCase()}`}
                    className="px-4 py-2 rounded-full text-white font-medium 
                               bg-[#853847] hover:bg-[#75303d] 
                               border-2 border-red-300 hover:border-red-400 
                               transition-colors duration-300 block text-lg"
                  >
                    {item}
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>

        {/* Logo Button */}
        <motion.button
          onClick={toggleNavbar}
          whileTap={{ scale: 0.9 }}
          whileHover={{ rotate: 15, scale: 1.05 }}
          className="p-2 rounded-full bg-black 
                     border-2 border-red-300 hover:border-red-400 
                     shadow-md hover:shadow-red-400/50 
                     transition-all duration-300"
        >
          <motion.img
            src={logo}
            alt="Logo"
            className="w-8 h-8 -translate-x-1"
            animate={{ rotate: isExpanded ? 360 : 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        </motion.button>

        {/* Right Nav */}
        <AnimatePresence>
          {isExpanded && (
            <motion.nav
              className="flex overflow-hidden space-x-3 ml-4 p-2"
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {["Team", "About"].map((item, i) => (
                <motion.div
                  key={item}
                  custom={i}
                  variants={navVariants}
                  whileHover={{ scale: 1.1 }}
                  className="overflow-hidden"
                >
                  <Link
                    to={`#${item.toLowerCase()}`}
                    className="px-4 py-2 rounded-full text-white font-medium 
                               bg-[#853847] hover:bg-[#75303d] 
                               border-2 border-red-300 hover:border-red-400 
                               transition-colors duration-300 block text-lg"
                  >
                    {item}
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default Navbar;
