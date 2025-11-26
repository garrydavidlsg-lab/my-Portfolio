import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './Experience.css'

const Experience = () => {
  const experiences = [
    {
      company: 'Company One',
      title: 'Senior Software Engineer',
      period: 'Jan 2022 - Present',
      responsibilities: [
        'Write modern, performant, maintainable code for a diverse array of client and internal projects',
        'Work with a variety of different languages, platforms, frameworks, and content management systems',
        'Communicate with multi-disciplinary teams of engineers, designers, producers, and clients on a daily basis',
        'Collaborate with senior developers to improve product features and user experience'
      ],
      projects: [
        {
          name: 'E-Commerce Platform Redesign',
          description: 'Led the frontend redesign of a major e-commerce platform serving 100K+ daily users',
          technologies: ['React', 'TypeScript', 'Redux', 'Styled Components']
        },
        {
          name: 'Real-Time Analytics Dashboard',
          description: 'Built a real-time analytics dashboard with WebSocket integration for live data updates',
          technologies: ['Next.js', 'D3.js', 'WebSocket', 'MongoDB']
        }
      ]
    },
    {
      company: 'Company Two',
      title: 'Software Engineer',
      period: 'May 2020 - Dec 2021',
      responsibilities: [
        'Developed and maintained code for in-house and client websites primarily using HTML, CSS, Sass, JavaScript, and React',
        'Manually tested sites in various browsers and mobile devices to ensure cross-browser compatibility and responsiveness',
        'Worked closely with designers to implement pixel-perfect UI designs',
        'Built reusable components and front-end libraries for future use'
      ],
      projects: [
        {
          name: 'Content Management System',
          description: 'Developed a custom CMS for managing blog posts, media, and user content',
          technologies: ['React', 'Node.js', 'Express', 'PostgreSQL']
        },
        {
          name: 'Mobile App Integration',
          description: 'Created API endpoints and integrated mobile app with backend services',
          technologies: ['REST API', 'Node.js', 'JWT', 'AWS']
        }
      ]
    },
    {
      company: 'Company Three',
      title: 'Junior Developer',
      period: 'Jan 2019 - Apr 2020',
      responsibilities: [
        'Assisted in the development of web applications using modern JavaScript frameworks',
        'Participated in code reviews and contributed to team discussions about architecture and best practices',
        'Learned and applied new technologies quickly to meet project requirements',
        'Collaborated with cross-functional teams to deliver high-quality products'
      ],
      projects: [
        {
          name: 'Company Website Redesign',
          description: 'Contributed to the redesign and modernization of company website',
          technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap']
        },
        {
          name: 'Internal Tools Development',
          description: 'Built internal tools to automate workflow and improve team productivity',
          technologies: ['Vue.js', 'Node.js', 'MySQL']
        }
      ]
    }
  ]

  const ExperienceCard = ({ exp, index }) => {
    const [ref, inView] = useInView({
      triggerOnce: true,
      threshold: 0.2
    })

    return (
      <motion.div
        ref={ref}
        className="experience-card"
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.6, delay: index * 0.2 }}
      >
        {/* <div className="timeline-dot"></div> */}
        <div className="experience-card-content">
          <div className="experience-header">
            <h3 className="experience-title">{exp.title}</h3>
            <span className="company-name">{exp.company}</span>
            <p className="period">{exp.period}</p>
          </div>

          <ul className="responsibilities">
            {exp.responsibilities.map((item, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.4, delay: (index * 0.2) + (idx * 0.1) }}
              >
                <span className="bullet">▹</span>
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>

          {exp.projects && exp.projects.length > 0 && (
            <div className="experience-projects">
              <h4 className="projects-heading">Key Projects</h4>
              <div className="projects-grid">
                {exp.projects.map((project, pIdx) => (
                  <div
                    key={pIdx}
                    className="project-item"
                  >
                    <h5 className="project-name">{project.name}</h5>
                    <p className="project-description">{project.description}</p>
                    <div className="project-technologies">
                      {project.technologies.map((tech, tIdx) => (
                        <span key={tIdx} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    )
  }

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section id="experience" className="experience">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-heading">Where I've Worked</h2>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <ExperienceCard key={exp.company} exp={exp} index={index} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Experience
