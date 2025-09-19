import React from 'react'
import { Link } from 'react-router-dom';
import avatar from '../assets/avatar.png';
import { HiDotsHorizontal } from "react-icons/hi";



function Admin() {
  return (
    <>
      <div className='flex items-center justify-center w-full lg:w-1/4 p-4 border border-gray-200
       rounded-lg shadow-lg hover:shadow-md duration-400 transition-all mb-4 mt-20'>
        <Link to="/Admindetails">
          <div className='flex flex-col items-center justify-center text-center'>
            <div>
              <img src={avatar} alt="Admin Avatar" className="w-20 h-20 rounded-full object-cover" />
            </div>
            <div className='text-blue-950 text-xs mt-2 '>
              <p className="">Manage Tickets and permissions</p>
              <span >
                More Details {" "}
                <HiDotsHorizontal size={30} className="inline-block text-blue-900" />
              </span>
            </div>
          </div>
        </Link>

      </div>
    </>
  )
}

export default Admin
