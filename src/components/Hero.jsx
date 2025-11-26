import React from 'react'
import { motion } from 'framer-motion'
import './Hero.css'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  }

  return (
    <section id="home" className="hero">
      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p className="hero-greeting" variants={itemVariants}>
          Hi, my name is
        </motion.p>
        
        <motion.h1 className="hero-title" variants={itemVariants}>
          Your Name.
        </motion.h1>
        
        <motion.h2 className="hero-subtitle" variants={itemVariants}>
          I build things for the web.
        </motion.h2>
        
        <motion.p className="hero-description" variants={itemVariants}>
          I'm a software engineer specializing in building (and occasionally designing) 
          exceptional digital experiences. Currently, I'm focused on building accessible, 
          human-centered products with modern technologies.
        </motion.p>
        
        <motion.div className="hero-buttons" variants={itemVariants}>
          <a href="#projects" className="btn btn-primary">
            View My Work
          </a>
          <a href="#contact" className="btn">
            Get In Touch
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
