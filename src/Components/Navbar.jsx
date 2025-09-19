import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import { IoClose } from 'react-icons/io5';
import avatar from '../assets/avatar.png';

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    const role = localStorage.getItem("role");

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("role");
        navigate("/login");
    };

    return (
        <>
            <nav className="bg-gray-800 p-4 fixed left-0 right-0 top-0 z-20">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <h1 className="text-white text-2xl font-bold">IT Ticketing System</h1>

                    {/* Hamburger Icon */}
                    <div className="flex lg:hidden cursor-pointer">
                        <button onClick={toggleMenu} className="text-white">
                            {isOpen ? <HiX size={30} /> : <HiMenu size={30} />}
                        </button>
                    </div>

                    {/* القايمة العادية (للكبير) */}
                    <ul className="hidden lg:flex space-x-5 items-center">
                        <li className="text-gray-300 hover:text-white"><Link to="/">Home</Link></li>
                        <li className="text-gray-300 hover:text-white"><Link to="/about">About</Link></li>
                        <li className="text-gray-300 hover:text-white"><Link to="/contact">Contact</Link></li>

                        {isLoggedIn ? (
                            <>
                                {role === "admin" ? (
                                    <li className="flex items-center space-x-3">
                                        <button
                                            onClick={handleLogout}
                                            className="px-3 py-1 rounded-full bg-gray-700 text-gray-300 hover:text-white duration-200 transition-all"
                                        >
                                            Logout
                                        </button>
                                        <img
                                            src={avatar}
                                            alt="Admin Avatar"
                                            className="w-8 h-8 rounded-full border border-white bg-white"
                                        />
                                    </li>
                                ) : (
                                    <>
                                        <li className="text-gray-300 hover:text-white"><Link to="/login">Login</Link></li>
                                        <li className="text-gray-300 hover:text-white"><Link to="/register">Register</Link></li>
                                    </>
                                )}
                            </>
                        ) : (
                            <>
                                <li className="text-gray-300 hover:text-white"><Link to="/login">Login</Link></li>
                                <li className="text-gray-300 hover:text-white"><Link to="/register">Register</Link></li>
                            </>
                        )}

                    </ul>
                </div>
            </nav>

            {/* زرار الغلق */}
            <button
                onClick={toggleMenu}
                className="absolute top-4 right-4 z-50 text-white hover:text-gray-400 lg:hidden"
            >
                {isOpen ? <IoClose size={30} /> : <HiMenu size={30} />}
            </button>

            {/* القائمة الجانبية المتحركة */}
            <div
                className={`fixed top-0 right-0 h-full w-1/2 bg-gray-800 p-6 z-20 
          transform ${isOpen ? "translate-x-0" : "translate-x-full"}
          transition-transform duration-300 ease-in-out lg:hidden`}
            >
                <ul className="flex flex-col text-center my-15 space-y-10">
                    <li className="text-gray-300 hover:text-white"><Link to="/">Home</Link></li>
                    <li className="text-gray-300 hover:text-white"><Link to="/about">About</Link></li>
                    <li className="text-gray-300 hover:text-white"><Link to="/contact">Contact</Link></li>

                    {isLoggedIn ? (
                        <>
                            {role === "admin" ? (
                                <li className="flex items-center space-x-3">
                                    <button
                                        onClick={handleLogout}
                                        className="px-3 py-1 rounded-full bg-gray-700 text-gray-300 hover:text-white duration-200 transition-all"
                                    >
                                        Logout
                                    </button>
                                    <img
                                        src={avatar}
                                        alt="Admin Avatar"
                                        className="w-8 h-8 rounded-full border border-white bg-white"
                                    />
                                </li>
                            ) : (
                                <>
                                    <li className="text-gray-300 hover:text-white"><Link to="/login">Login</Link></li>
                                    <li className="text-gray-300 hover:text-white"><Link to="/register">Register</Link></li>
                                </>
                            )}
                        </>
                    ) : (
                        <>
                            <li className="text-gray-300 hover:text-white"><Link to="/login">Login</Link></li>
                            <li className="text-gray-300 hover:text-white"><Link to="/register">Register</Link></li>
                        </>
                    )}

                </ul>
            </div>
        </>
    );
}

export default Navbar;
