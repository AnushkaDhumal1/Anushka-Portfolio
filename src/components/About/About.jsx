import React from 'react'
// import ReactTypingEffect from 'react-typing-effect'
import { Typewriter } from 'react-simple-typewriter';
import Tilt from 'react-parallax-tilt'
import profileImg from "../../assets/linkedIn_Profile.png";

const About = () => {
  return (
    <section id='about' className='py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32'>
      <div className="flex flex-col-reverse md:flex-row justify-between items-center">
        {/* left side */}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          {/* Greeting */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>
          {/* Name */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Anushka Dhuma
          </h2>
          {/* Skills heading with typing effect */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
            <span className='text-white'>
              I am
            </span>
            {/* <ReactTypingEffect text={['Full Stack Developer', "App Developer", 'UI Designer', "Coder",]}
            speed={100}
            eraseSpeed={50}
            typingDelay={500}
            eraseDelay={2000}
            cursorRenderer={(cursor) => (
              <span className='text-[#8245ec]'>{cursor}</span>
            )}></ReactTypingEffect> */}
            <Typewriter
              words={[' Full Stack Developer', ' React Developer', 'Java Developer', ' Coder']}
              loop={0}
              cursor
              cursorStyle={<span className="text-[#8245ec]">|</span>}
              typeSpeed={100}
              deleteSpeed={50}
              delaySpeed={2000}
              startDelay={500}
            />
          </h3>
          {/* About me paragraph */}
          <p className='text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed'>            
             Full Stack Developer skilled in HTML, CSS, JavaScript, React.js,
            Java, Spring Boot, and MySQL. Passionate about building responsive
            and user-friendly web applications. Experienced in developing live
            projects and eager to contribute innovative ideas and practical
            solutions to real-world challenges
          </p>

          {/* Resume button */}
          <a
            href="https://drive.google.com/file/d/1-tkFzCtwH74EkQshQ0GkeW-_datjNHNw/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105"
            style={{
              background: "linear-gradient(90deg, #8245ec, #a855f7)",
              boxShadow: "0 0 10px #8245ec, 0 0 20px #8245ec, 0 0 40px #8245ec",
            }}
          >
            DOWNLOAD CV
          </a>
        </div>
        {/* Right side */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
         <Tilt 
         className='w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-purple-700 rounded-full'
         tiltMaxAngleX={20}
         tiltMaxAngleY={20}
         perspective={1000}
         scale={1.05}
         transitionSpeed={1000}
         gyroscope={true}
         >
          <img src={profileImg} alt="Anushka Dhumal" 
          className='w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgpa(130,69,236,0.5)]'/> 
         </Tilt>
        </div>
      </div>
    </section>
  )
}

export default About