import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    const toggleNavbar = () => {
        setIsExpanded(!isExpanded);
    };

    return (
        <div className="fixed top-0 left-0 w-full flex items-center justify-center p-4 font-sans z-50 bg-transparent">
            <div
                className={`flex items-center bg-[#a54657] shadow-lg ${isExpanded ? "rounded-2xl px-4 py-2" : "rounded-full p-2"
                    }`}
            >
                {isExpanded && (
                    <nav className="flex space-x-3 mr-4">
                        <Link
                            to="#home"
                            className="px-4 py-2 rounded-full text-white font-medium bg-[#853847] hover:bg-[#75303d]"
                        >
                            Home
                        </Link>
                        <Link
                            to="#events"
                            className="px-4 py-2 rounded-full text-white font-medium bg-[#853847] hover:bg-[#75303d]"
                        >
                            Events
                        </Link>
                    </nav>
                )}

                <button
                    onClick={toggleNavbar}
                    className="p-2 rounded-full bg-white/20 hover:bg-white/30 shadow-md"
                >
                    <img src={logo} alt="Logo" className="w-8 h-8" />
                </button>

                {isExpanded && (
                    <nav className="flex space-x-3 ml-4">
                        <Link
                            to="#team"
                            className="px-4 py-2 rounded-full text-white font-medium bg-[#853847] hover:bg-[#75303d]"
                        >
                            Team
                        </Link>
                        <Link
                            to="#about"
                            className="px-4 py-2 rounded-full text-white font-medium bg-[#853847] hover:bg-[#75303d]"
                        >
                            About
                        </Link>
                    </nav>
                )}
            </div>
        </div>
    );
};

export default Navbar;
