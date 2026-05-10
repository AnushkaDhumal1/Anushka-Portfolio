import React from 'react';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => {

  //Smooth scroll function
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className='text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]'>
      <div className="container mx-auto text-center">
        <h2 className="text-xl font-semibold text-purple-500">
          Anushka Dhumal
        </h2>

        {/* Navigation Links */}
        <nav className="flex-flex-wrap justify-center space-x-4 sm:space-4-6 mt-4">
          {[
            { id: "about", name: "About" },
            { id: "skills", name: "Skills" },
            { id: "experience", name: "Experience" },
            { id: "work", name: "Projects" },
            { id: "education", name: "Education" }
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className='hover:text-purple-500 text-sm sm:text-base my-1'>
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social media icons */}
        <div className="flex flex-wrap justify-center space-x-4 mt-6">
          {[
            { icon: <FaFacebook />, link: "" },
            { icon: <FaTwitter />, link: "" },
            { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/anushka-dhumal-554699286/" },
            { icon: <FaInstagram />, link: "" },
            { icon: <FaYoutube />, link: "" },
          ].map((item, index) => (
            <a key={index}
              href={item.link}
              target='_blank'
              rel='noopener noreferrer'
              className='text-xl hover:text-purple-500 transition-transform transform hover:scale-110'>
              {item.icon}
            </a>
          ))}
        </div>

        {/* Copyright Text */}
        <p className="text-sm text-gray-400 mt-6">
          © 2026 Anushka Dhumal, All right reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer;