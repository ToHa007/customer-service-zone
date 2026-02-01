import React from "react";
import { FaTwitter, FaLinkedinIn, FaFacebookF, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10 px-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-0 mb-8">
        <div className="flex-1 text-center md:text-left">
      <h1 className="text-bold text-xl mb-2">CS — Ticket System</h1>
      <p>We provide reliable <br /> customer support for<br /> quick ticket management<br /> and smooth issue resolution.</p>

        </div>
        <div className="flex-1 text-center md:text-left">
            <h1  className="text-bold text-xl mb-4">Company</h1>
            <ul>
<li><a href="#about">About Us </a></li>
<li><a href="#mission">Our Mission </a></li>
<li><a href="#contact">Contact Saled </a></li>


            </ul>
            </div>
        <div className="flex-1 text-center md:text-left"> 
          <h1  className="text-bold text-xl mb-4">Services</h1>
            <ul>
<li><a href="#services">Products & Services </a></li>
<li><a href="#sotries">Customer Stories </a></li>
<li><a href="#app">Download Apps</a></li>


            </ul>
            </div>



            
        <div className="flex-1 text-center md:text-left">
            <h2  className="text-bold text-xl mb-4"> Information</h2>
            <ul>
<li>
    <a href="#policy"> Privacy Policy </a>
</li>
<li>
    <a href="#conditions">Terms & Conditions  </a>
</li>
<li>
    <a href="#join">Join Us  </a>
</li>
 </ul>
             </div>




        <div className="flex-1 text-center md:text-left">
           <h2  className="text-bold text-xl mb-4">Social Links</h2> 

<ul className="space-y-2">
  <li className="flex items-center gap-2">
    <FaTwitter className="text-white" />
    <a href="#twitter" className="hover:underline text-white">CS — Ticket System</a>
  </li>
  <li className="flex items-center gap-2">
    <FaLinkedinIn className="text-white" />
    <a href="#linkdin" className="hover:underline text-white">CS — Ticket System</a>
  </li>
  <li className="flex items-center gap-2">
    <FaFacebookF className="text-white" />
    <a href="#facebook" className="hover:underline text-white">CS — Ticket System</a>
  </li>
  <li className="flex items-center gap-2">
    <FaEnvelope className="text-white" />
    <a href="mailto:support@cst.com" className="hover:underline text-white">support@cst.com</a>
  </li>
</ul>
          
 </div>



      </div>

      {/* Bottom Copyright */}
      <div className="text-center text-gray-400 text-sm border-t border-gray-700 pt-4">
        © 2025 CS — Ticket System. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
