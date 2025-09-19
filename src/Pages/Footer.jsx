import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookSquare } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaLaptopCode } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";


function Footer() {
    return (
        <>
            <footer className="bg-gray-800 py-4">

                <div className="flex flex-col lg:flex-row justify-around items-center">
                    <div className="">
                        <p className="text-xs text-gray-200 mb-2">&copy; {new Date().getFullYear()} IT Tickets. All rights reserved.</p>
                        <p className="text-xs text-gray-500">Privacy Policy | Terms of Service</p>
                    </div>


                    <div className="">
                        <h5 className="text-sm text-gray-300 text-center mb-2">Follow Us</h5>

                        <p className="text-sm text-gray-400 flex items-center gap-2">
                            <Link to="https://www.facebook.com/AngieAli2312/"><FaFacebookSquare size={20} className='text-blue-800 ho' /></Link> Facebook |
                            <Link to="https://github.com/engymo"><FaGithub size={20} className='text-black' /></Link>  Github |
                            <Link to="https://www.linkedin.com/in/angie-mohammad-32597824b/recent-activity/all/"><FaLinkedin size={20} className='text-blue-900' /></Link>  LinkedIn  |
                            <Link to="https://wa.me/201098259164"><IoLogoWhatsapp size={20} className='text-green-700' /></Link> Whats app
                        </p>
                    </div>
                    <div className=" ">
                        <h3 className="text-sm text-gray-400">
                            <FaLaptopCode className="inline-block " size={20} /> {" "}By Eng / Angie Mohammad Ali
                        </h3>
                    </div>
                </div>

            </footer>
        </>
    )
}

export default Footer
