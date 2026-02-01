import React from "react";

const Navbar = () => {
  return (
    <nav className="flex  flex-col md:flex-row items-center justify-between p-4 bg-white shadow-md ">
      
    
      <div className="text-2xl md:text-4xl font-bold mb-4 md:mb-0">
        CS — Ticket System
      </div>

     
      <ul className="flex flex-col md:flex-row gap-4 md:gap-7 text-gray-600 font-semibold text-lg md:text-xl mb-4 md:mb-0">
        <li><a href="#home" className="hover:text-green-700">Home</a></li>
        <li><a href="#faq" className="hover:text-green-700">FAQ</a></li>
        <li><a href="#changelog" className="hover:text-green-700">Changelog</a></li>
        <li><a href="#blog" className="hover:text-green-700">Blog</a></li>
        <li><a href="#download" className="hover:text-green-700">Download</a></li>
        <li><a href="#contact" className="hover:text-green-700">Contact</a></li>
      </ul>

     
      <button className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white text-lg md:text-2xl font-semibold px-4 py-2 rounded hover:from-[#3421A8] hover:to-[#7961FF] transition-colors duration-300">
        + New Ticket
      </button>

    </nav>
  );
};

export default Navbar;
