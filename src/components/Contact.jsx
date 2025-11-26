import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './Contact.css'

const Contact = () => {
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

  return (
    <section id="contact" className="contact">
      <motion.div
        ref={ref}
        className="contact-content"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={fadeInVariants}
      >
        <p className="contact-overline">What's Next?</p>
        <h2 className="contact-title">Get In Touch</h2>
        <p className="contact-description">
          I'm currently looking for new opportunities and my inbox is always open. 
          Whether you have a question or just want to say hi, I'll try my best to get 
          back to you!
        </p>
        <a href="mailto:your.email@example.com" className="btn btn-primary contact-button">
          Say Hello
        </a>
      </motion.div>
    </section>
  )
}

export default Contact
