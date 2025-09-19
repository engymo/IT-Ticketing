import React from 'react'
import { Link } from 'react-router-dom';
import { FaFacebookSquare } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";

function Contact() {
    return (
        <>
            <div className='h-screen flex flex-col items-center justify-center'>
                <h1 className='text-4xl font-bold text-gray-800 '>Contact Us</h1>
                <p className='text-gray-500 py-6'>If you have any questions, feel free to reach out to us!</p>
                
                    <div className="">
                        <p className="text-sm text-gray-800 flex items-center gap-2">
                            <Link to="https://www.facebook.com/AngieAli2312/"><FaFacebookSquare size={20} className='text-blue-800' /></Link> Facebook |
                            <Link to="https://github.com/engymo"><FaGithub size={20} className='text-black' /></Link>  Github |
                            <Link to="https://www.linkedin.com/in/angie-mohammad-32597824b/recent-activity/all/"><FaLinkedin size={20} className='text-blue-900' /></Link>  LinkedIn  |
                            <Link to="https://wa.me/201098259164"><IoLogoWhatsapp size={20} className='text-green-700' /></Link> Whats app
                        </p>
                    </div>
            </div>
        </>
    )
}

export default Contact
