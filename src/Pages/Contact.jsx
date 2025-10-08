import React from "react";

import { FaWhatsapp, FaPhone, FaEnvelope } from 'react-icons/fa';

function Contact() {
  return (
    <section className="p-10 text-center bg-gray-900 text-white">
      
      <h2 className="text-3xl font-bold mb-4 text-blue-400">Contact Me</h2>
      <p className="text-gray-400 mb-8">
        I'm open for full-time roles and freelance projects. Let's build something amazing!
      </p>

      
      <div className="flex flex-col md:flex-row justify-center gap-8">

       
        <a 
          href="https://wa.me/7858021778" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="flex items-center justify-center p-4 bg-gray-800 hover:bg-gray-700 rounded-lg transition duration-300"
        >
          <FaWhatsapp className="text-green-500 text-2xl mr-3" />
          <div>
            <p className="font-semibold text-lg">WhatsApp</p>
            <p className="text-sm text-gray-400">+91 78580 21778</p>
          </div>
        </a>

        <a 
          href="tel:+917858021778" 
          className="flex items-center justify-center p-4 bg-gray-800 hover:bg-gray-700 rounded-lg transition duration-300"
        >
          <FaPhone className="text-blue-500 text-2xl mr-3" />
          <div>
            <p className="font-semibold text-lg">Phone</p>
            <p className="text-sm text-gray-400">+91 78580 21778</p>
          </div>
        </a>

      
        <a 
          href="mailto:as5769147@gmail.com" 
          
          className="flex items-center justify-center p-4 bg-gray-800 hover:bg-gray-700 rounded-lg transition duration-300"
        >
          <FaEnvelope className="text-red-500 text-2xl mr-3" />
          <div>
            <p className="font-semibold text-lg">Email</p>
            <p className="text-sm text-gray-400">as5769147@gmail.com</p>
          </div>
        </a>
        
      </div>

    </section>
  );
}

export default Contact;