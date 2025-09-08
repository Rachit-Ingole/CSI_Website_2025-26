import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    const toggleNavbar = () => {
        setIsExpanded(!isExpanded);
    };

    return (
        <div className="fixed top-0 left-0 w-full flex items-center justify-center pt-2 font-sans z-50 bg-transparent">
            <div
                className={`flex items-center bg-[#a54657] shadow-lg ${isExpanded ? "rounded-full p-1" : "rounded-full p-1"
                    }`}
            >
                {isExpanded && (
                    <nav className="flex flex-1 justify-end space-x-2 mr-4">
                        <Link
                            to="#home"
                            className="px-2 py-2 rounded-full text-sm text-white audiowide font-medium  hover:bg-[#853847]"
                        >
                            Home
                        </Link>
                        <Link
                            to="#about"
                            className="px-2 py-2 rounded-full text-sm text-white audiowide font-medium  hover:bg-[#853847]"
                        >
                            About
                        </Link>
                    </nav>
                )}
                
                <div className="flex justify-center items-center w-12">
                <button
                    onClick={toggleNavbar}
                    className="p-2 rounded-full bg-black shadow-md cursor-pointer"
                >
                    <img src={logo} alt="Logo" className="w-8 h-8 -translate-x-1" />
                </button>
                </div>

                {isExpanded && (
                    <nav className="flex flex-1 justify-start space-x-2 ml-4">
                        <Link
                            to="#team"
                            className="px-2 py-2 rounded-full text-sm text-white audiowide font-medium hover:bg-[#853847]"
                        >
                            Team
                        </Link>
                        <Link
                            to="#events"
                            className="px-2 py-2 rounded-full text-sm text-white audiowide font-medium hover:bg-[#853847]"
                        >
                            Event
                        </Link>
                    </nav>
                )}
            </div>
        </div>
    );
};

export default Navbar;
