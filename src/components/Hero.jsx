import React from 'react'
import './Hero.css'
import Navbar from './Navbar'
import { motion } from 'framer-motion'
import Section1 from './Section1'

const Hero = () => {
  return (
    <div className="hero">
      <Navbar /> 
      <div className="orange-glow"></div>
      <div className="hero-text">
        <motion.h1
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
         Hi, I’m Akshay Chandel A MERN Stack + AI Developer
        </motion.h1>

        <motion.p
         initial={{x:-100, opacity:0}}
         animate={{x:0,opacity:1}}
         transition={{duration:0.8, delay:0.2, ease:'easeOut'}}
        >
          MERN Stack Developer with 30+ projects, including live industry-grade apps for C-DAC India, and 500+ GitHub commits
        </motion.p>

        <motion.div
          className="hero-btns"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
        >
          <div className="view-plans">
            <p><a href="https://www.linkedin.com/in/akshay-chandel-682a71266/">
              <span>My LinkedIN</span>
              <span>My LinkedIN</span>
              </a>
            </p>
          </div>
          <div className="learn-more">
            <p>
              <a href="https://github.com/akshaychandel1">
              <span>My GitHub</span>
              <span>My GitHub</span>
              </a>
            </p>
          </div>
        </motion.div>
      </div>
      <Section1 />
    </div>
  )
}

export default Hero
