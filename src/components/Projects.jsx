import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './Projects.css'

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const featuredProjects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce platform built with React, Node.js, and MongoDB. Features include user authentication, shopping cart, payment integration with Stripe, and an admin dashboard for product management.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redux'],
      image: 'https://via.placeholder.com/600x400',
      github: 'https://github.com',
      live: 'https://example.com',
      featured: true
    },
    {
      title: 'AI-Powered Analytics Dashboard',
      description: 'Real-time analytics dashboard with AI-powered insights and predictions. Built with Next.js, TypeScript, and integrated with multiple data sources. Features include custom visualizations, automated reporting, and predictive analytics.',
      technologies: ['Next.js', 'TypeScript', 'Python', 'TensorFlow', 'D3.js'],
      image: 'https://via.placeholder.com/600x400',
      github: 'https://github.com',
      live: 'https://example.com',
      featured: true
    },
    {
      title: 'Social Media App',
      description: 'A modern social media application with real-time messaging, post sharing, and user profiles. Includes features like image uploads, comments, likes, and push notifications.',
      technologies: ['React Native', 'Firebase', 'Node.js', 'Socket.io'],
      image: 'https://via.placeholder.com/600x400',
      github: 'https://github.com',
      live: 'https://example.com',
      featured: true
    }
  ]

  const otherProjects = [
    {
      title: 'Weather App',
      description: 'A clean and simple weather application that provides current weather and forecasts using OpenWeatherMap API.',
      technologies: ['React', 'API Integration', 'CSS'],
      github: 'https://github.com',
      live: 'https://example.com'
    },
    {
      title: 'Task Manager',
      description: 'A productivity app for managing tasks and projects with drag-and-drop functionality.',
      technologies: ['Vue.js', 'Vuex', 'LocalStorage'],
      github: 'https://github.com',
      live: 'https://example.com'
    },
    {
      title: 'Portfolio Generator',
      description: 'A tool that generates portfolio websites based on user input and preferences.',
      technologies: ['React', 'Node.js', 'Templates'],
      github: 'https://github.com',
      live: 'https://example.com'
    },
    {
      title: 'Cryptocurrency Tracker',
      description: 'Real-time cryptocurrency price tracking with charts and portfolio management.',
      technologies: ['React', 'Chart.js', 'CoinGecko API'],
      github: 'https://github.com',
      live: 'https://example.com'
    },
    {
      title: 'Recipe Finder',
      description: 'Find and save recipes based on ingredients you have at home.',
      technologies: ['JavaScript', 'API', 'CSS Grid'],
      github: 'https://github.com',
      live: 'https://example.com'
    },
    {
      title: 'Code Snippet Manager',
      description: 'Organize and search through your code snippets with syntax highlighting.',
      technologies: ['Electron', 'React', 'IndexedDB'],
      github: 'https://github.com',
      live: 'https://example.com'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  return (
    <section id="projects" className="projects">
      <motion.div
        ref={ref}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <h2 className="section-heading">Some Things I've Built</h2>
        
        <div className="featured-projects">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              className={`featured-project ${index % 2 === 0 ? 'left' : 'right'}`}
              variants={itemVariants}
            >
              <div className="project-image">
                <a href={project.live} target="_blank" rel="noopener noreferrer">
                  <img src={project.image} alt={project.title} />
                  <div className="image-overlay"></div>
                </a>
              </div>
              
              <div className="project-content">
                <p className="project-overline">Featured Project</p>
                <h3 className="project-title">
                  <a href={project.live} target="_blank" rel="noopener noreferrer">
                    {project.title}
                  </a>
                </h3>
                <div className="project-description">
                  <p>{project.description}</p>
                </div>
                <ul className="project-tech-list">
                  {project.technologies.map(tech => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.840 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </a>
                  <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <h3 className="other-projects-heading">Other Noteworthy Projects</h3>
        
        <motion.div 
          className="other-projects"
          variants={containerVariants}
        >
          {otherProjects.map((project, index) => (
            <motion.div
              key={project.title}
              className="project-card"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              <div className="card-header">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                </svg>
                <div className="card-links">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.840 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </a>
                  <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                  </a>
                </div>
              </div>
              <h4 className="card-title">{project.title}</h4>
              <p className="card-description">{project.description}</p>
              <ul className="card-tech-list">
                {project.technologies.map(tech => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Projects
