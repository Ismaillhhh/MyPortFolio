import React from "react";
import { FaInstagram, FaXTwitter, FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="w-full py-4 bg-black-100/55 text-white flex justify-center gap-6">
      <a
        href="https://www.instagram.com/iismail_91?igsh=MTI5cmRiZjNvM3hlbA=="
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaInstagram size={24} />
      </a>
      <a href="https://x.com/Iismail8982?t=3RAD0xBMwiFIDKbhTIWS8w&s=09" target="_blank" rel="noopener noreferrer">
        <FaXTwitter size={24} />
      </a>
       <a
         href="https://www.linkedin.com/in/ismail-khan-66719a28b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
         target="_blank"
         rel="noopener noreferrer"
       >
         <FaLinkedin size={24} />
       </a>
       <a
         href="https://github.com/Ismaillhhh"
         target="_blank"
         rel="noopener noreferrer"
       >
         <FaGithub size={24} />
       </a>
       <a
         href="mailto:khanismail0689@gmail.com"
         target="_blank"
         rel="noopener noreferrer"
       >
         <FaEnvelope size={24} />
       </a>
    </footer>
  );
};

export default Footer;