import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './About.css'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const fadeInVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  const technologies = [
    'JavaScript (ES6+)',
    'React',
    'Node.js',
    'TypeScript',
    'Three.js',
    'Next.js',
    'Python',
    'MongoDB'
  ]

  return (
    <section id="about" className="about">
      <motion.div
        ref={ref}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={fadeInVariants}
      >
        <h2 className="section-heading">About Me</h2>
        
        <div className="about-content">
          <div className="about-text">
            <p>
              Hello! I'm a passionate software developer who enjoys creating things that 
              live on the internet. My interest in web development started back in 2015 
              when I decided to try building my first website — turns out hacking together 
              a custom theme taught me a lot about HTML & CSS!
            </p>
            
            <p>
              Fast-forward to today, and I've had the privilege of working at various 
              companies and startups, building products that serve thousands of users. 
              My main focus these days is building accessible, inclusive products and 
              digital experiences using modern technologies.
            </p>
            
            <p>
              I also recently launched a project that has gained significant traction 
              in the developer community, which has been an incredible learning experience.
            </p>
            
            <p>Here are a few technologies I've been working with recently:</p>
            
            <ul className="tech-list">
              {technologies.map((tech, index) => (
                <motion.li
                  key={tech}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <span className="tech-icon">▹</span> {tech}
                </motion.li>
              ))}
            </ul>
          </div>
          
          <div className="about-image">
            <div className="image-wrapper">
              <img 
                src="https://via.placeholder.com/400x400" 
                alt="Profile" 
              />
              <div className="image-overlay"></div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default About
