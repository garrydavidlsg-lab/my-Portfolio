import React from 'react'
import { motion } from 'framer-motion'
import './SocialSidebar.css'

const EmailSidebar = () => {
  return (
    <motion.div
      className="email-sidebar"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 1 }}
    >
      <div className="email-link">
        <a href="mailto:your.email@example.com">your.email@example.com</a>
      </div>
      <div className="sidebar-line"></div>
    </motion.div>
  )
}

export default EmailSidebar
