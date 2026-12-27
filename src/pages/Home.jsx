
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Code2,
  Palette,
  Smartphone,
  Sparkles,
  CarFront,
  Laptop,
  CheckCircle2,
  X,
  ZoomIn,
} from 'lucide-react'

import autoTradeHubImage from '../assets/images/autotradehub-home.png'
import pcControllerImage from '../assets/images/pc-controller-dashboard.png'

import '../styles/Home.css'

const services = [
  {
    icon: Code2,
    number: '01',
    title: 'Web Development',
    text: 'We build responsive business websites, school platforms, and custom web applications designed to work smoothly across phones, tablets, and computers.',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85',
  },
  {
    icon: Palette,
    number: '02',
    title: 'UI / UX Design',
    text: 'We create clean, attractive, and user-friendly interfaces that make websites and digital products easier and more enjoyable to use.',
    image:
      'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1000&q=85',
  },
  {
    icon: Smartphone,
    number: '03',
    title: 'Digital Products',
    text: 'We develop practical digital tools and web applications that help businesses organize their work, serve customers, and solve everyday problems.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85',
  },
]

const projects = [
  {
    number: '01',
    title: 'AutoTradeHub',
    category: 'CAR RENTAL & GARAGE MANAGEMENT',
    description:
      'A smart vehicle rental and garage management platform designed to simplify vehicle listings, booking operations, and garage activities.',
    bio:
      'AutoTradeHub is a smart vehicle rental and garage management platform built to make vehicle discovery and rental operations easier to manage. It brings the customer-facing experience and essential management tools together in one organized digital space.',
    overview:
      'The platform gives users a clear place to explore available vehicles while providing a structured environment for managing vehicle listings, bookings, and garage activities.',
    challenge:
      'Vehicle rental operations can become difficult to coordinate when vehicle information, customer enquiries, and booking activities are handled separately.',
    solution:
      'AutoTradeHub brings these activities into one platform, presenting vehicle information through a searchable interface and organizing important rental and garage workflows.',
    screenshots: [
      {
        src: autoTradeHubImage,
        alt: 'AutoTradeHub vehicle rental homepage showing its navigation, car search, and featured vehicle hero section.',
        caption: 'AutoTradeHub — vehicle discovery and rental homepage',
      },
    ],
    howItWorks:
      'The platform organizes vehicle information, supports rental booking operations, and helps manage garage activities through a centralized interface.',
    features: [
      'Vehicle listing and management',
      'Rental booking management',
      'Garage activity management',
      'Centralized platform interface',
    ],
    technologies: ['React', 'Vite', 'Supabase', 'JavaScript'],
    icon: CarFront,
    style: 'autotradehub',
  },
  {
    number: '02',
    title: 'PC Controller',
    category: 'AI-POWERED DESKTOP ASSISTANT',
    description:
      'An AI-powered Windows desktop assistant designed to interact with and control a PC through voice commands.',
    bio:
      'PC Controller is a Windows desktop assistant concept focused on making everyday computer interactions simpler. Its desktop control centre brings system information and frequently used applications into one interface, with the wider project designed around voice-based assistance and supported PC commands.',
    overview:
      'The application presents a central dashboard where users can view system status and access common applications from a single desktop interface.',
    challenge:
      'Routine computer tasks often require users to move between different Windows tools and applications, making simple actions feel less direct.',
    solution:
      'PC Controller provides a unified control centre for key system information and application shortcuts, with voice interaction forming part of the assistant experience.',
    screenshots: [
      {
        src: pcControllerImage,
        alt: 'PC Controller desktop dashboard showing connection status, CPU and RAM usage, battery status, and application shortcuts.',
        caption: 'PC Controller — desktop control centre and system dashboard',
      },
    ],
    howItWorks:
      'The application uses a desktop interface and voice interaction to receive commands and help perform supported computer tasks, such as opening applications.',
    features: [
      'Voice-based computer interaction',
      'AI-powered command assistance',
      'Windows desktop application',
      'Launching supported PC applications',
    ],
    technologies: [
      'JavaScript',
      'Electron',
      'Node.js',
      'AI',
      'Voice Recognition',
    ],
    icon: Laptop,
    style: 'pc-controller',
  },
]

export default function Home() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeService, setActiveService] = useState(null)
  const [selectedImage, setSelectedImage] = useState(null)

  // Close the image viewer with Escape and prevent background scrolling.
  useEffect(() => {
    if (!selectedImage) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedImage(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedImage])

  const openProject = (project) => {
    setSelectedProject(project)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const closeProject = () => {
    setSelectedImage(null)
    setSelectedProject(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // PROJECT DETAILS SCREEN
  if (selectedProject) {
    const Icon = selectedProject.icon

    return (
      <div className="project-detail-page">
        <div className="container">
          <button
            type="button"
            className="project-back-button"
            onClick={closeProject}
          >
            <ArrowLeft size={18} />
            Back to Projects
          </button>

          <motion.div
            className={`project-detail-hero project-detail-${selectedProject.style}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="project-detail-label">
              <span>ARVEX / {selectedProject.number}</span>
              <span>SELECTED PROJECT</span>
            </div>

            <div className="project-detail-main">
              <div className="project-detail-icon">
                <Icon size={54} strokeWidth={1.3} />
              </div>

              <span>{selectedProject.category}</span>

              <h1>{selectedProject.title}</h1>

              <p>{selectedProject.description}</p>
            </div>

            <div className="project-detail-hero-footer">
              <span>PROJECT PROFILE</span>
              <span>DESIGN · DEVELOPMENT · FUNCTIONALITY</span>
            </div>
          </motion.div>

          {/* PROJECT SCREENSHOTS */}
          <motion.section
            className="project-screenshots"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            aria-label={`${selectedProject.title} screenshots`}
          >
            <div className="project-screenshots-heading">
              <div>
                <span className="section-eyebrow">PROJECT PREVIEW</span>
                <h2>See it in action.</h2>
              </div>

              <span className="project-screenshots-count">
                {String(selectedProject.screenshots.length).padStart(2, '0')}{' '}
                SCREENSHOT
                {selectedProject.screenshots.length === 1 ? '' : 'S'}
              </span>
            </div>

            <div className="project-screenshot-grid">
              {selectedProject.screenshots.map((screenshot) => (
                <figure className="project-screenshot" key={screenshot.src}>
                  <button
                    type="button"
                    className="project-screenshot-image-wrap"
                    onClick={() => setSelectedImage(screenshot)}
                    aria-label={`View full-size image: ${screenshot.caption}`}
                  >
                    <img
                      src={screenshot.src}
                      alt={screenshot.alt}
                      loading="lazy"
                    />

                    <span className="project-screenshot-zoom">
                      <ZoomIn size={20} />
                      View image
                    </span>
                  </button>

                  <figcaption>{screenshot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </motion.section>

          {/* PROJECT INFORMATION */}
          <motion.div
            className="project-detail-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="project-detail-bio">
              <div className="project-bio-heading">
                <span className="section-eyebrow">THE STORY</span>
                <h2>Built to solve a real-world need.</h2>
              </div>

              <div className="project-bio-content">
                <p>{selectedProject.bio}</p>
              </div>
            </div>

            <div className="project-detail-section">
              <span className="section-eyebrow">01 — OVERVIEW</span>
              <h2>About the project</h2>
              <p>{selectedProject.overview}</p>
            </div>

            <div className="project-detail-section">
              <span className="section-eyebrow">02 — THE CHALLENGE</span>
              <h2>The problem to solve</h2>
              <p>{selectedProject.challenge}</p>
            </div>

            <div className="project-detail-section">
              <span className="section-eyebrow">03 — THE SOLUTION</span>
              <h2>A more connected experience</h2>
              <p>{selectedProject.solution}</p>
            </div>

            <div className="project-detail-section">
              <span className="section-eyebrow">04 — PROCESS</span>
              <h2>How it works</h2>
              <p>{selectedProject.howItWorks}</p>
            </div>

            <div className="project-detail-section">
              <span className="section-eyebrow">05 — CAPABILITIES</span>
              <h2>Key features</h2>

              <div className="project-detail-features">
                {selectedProject.features.map((feature) => (
                  <div className="project-detail-feature" key={feature}>
                    <CheckCircle2 size={19} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="project-detail-section">
              <span className="section-eyebrow">06 — TECHNOLOGY</span>
              <h2>Technologies used</h2>

              <div className="project-technologies project-detail-technologies">
                {selectedProject.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="project-detail-bottom">
            <p>Interested in a similar project?</p>

            <Link to="/contact" className="btn btn-primary">
              Let's talk
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        {/* FULL-SCREEN IMAGE VIEWER */}
        {selectedImage && (
          <motion.div
            className="project-image-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Project screenshot viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setSelectedImage(null)}
          >
            <button
              type="button"
              className="project-image-lightbox-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image viewer"
            >
              <X size={25} />
            </button>

            <div
              className="project-image-lightbox-content"
              onClick={(event) => event.stopPropagation()}
            >
              <img src={selectedImage.src} alt={selectedImage.alt} />
              <p>{selectedImage.caption}</p>
            </div>
          </motion.div>
        )}
      </div>
    )
  }

  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="container hero-inner">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="hero-label">
              <span className="hero-dot" />
              Independent digital studio
            </div>

            <h1>
              Websites that help
              <span> your business </span>
              move forward.
            </h1>

            <p>
              ARVEX designs and develops modern, responsive websites
              and custom web applications for schools, small businesses,
              and growing brands.
            </p>

            <div className="hero-buttons">
              <Link to="/contact" className="btn btn-primary">
                Start a project
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </motion.div>

          {/* HERO VISUAL */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="visual-card main-card">
              <div className="visual-top">
                <span>AR / 001</span>

                <span className="visual-status">
                  <span />
                  Live
                </span>
              </div>

              <div className="visual-content">
                <Sparkles size={28} />

                <h3>
                  Ideas become
                  <br />
                  experiences.
                </h3>

                <div className="visual-line" />
                <div className="visual-line short" />
              </div>

              <div className="visual-footer">
                <span>DESIGN</span>
                <span>DEVELOPMENT</span>
                <span>2026</span>
              </div>
            </div>

            <div className="floating-card floating-one">
              <span>01</span>
              <strong>Design</strong>
            </div>

            <div className="floating-card floating-two">
              <span>02</span>
              <strong>Build</strong>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTRO */}
      <section className="intro section">
        <div className="container intro-grid">
          <div className="section-eyebrow">WHAT WE DO</div>

          <div>
            <h2 className="section-title">
              Digital solutions.
              <br />
              Built for real businesses.
            </h2>

            <p className="section-text intro-text">
              Whether you need a professional business website, a school
              website, or a custom web application, ARVEX helps turn
              your ideas into practical digital solutions. We focus on
              clean design, reliable functionality, and experiences
              that work across phones, tablets, and computers.
            </p>

            <Link to="/about" className="text-link">
              More about ARVEX
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">OUR SERVICES</span>
              <h2 className="section-title">
                How we help your business.
              </h2>
            </div>

            <p className="section-text">
              Practical web solutions for schools, small businesses,
              entrepreneurs, and growing brands.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon
              const isFlipped = activeService === service.number

              return (
                <motion.article
                  className={`service-card ${isFlipped ? 'is-flipped' : ''}`}
                  key={service.number}
                  role="button"
                  tabIndex={0}
                  aria-label={`${service.title}. Tap or hover to explore.`}
                  aria-pressed={isFlipped}
                  onClick={() =>
                    setActiveService(isFlipped ? null : service.number)
                  }
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setActiveService(isFlipped ? null : service.number)
                    }
                  }}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                >
                  <div className="service-card-inner">
                    <div
                      className="service-card-face service-card-front"
                      style={{
                        backgroundImage: `linear-gradient(
                          180deg,
                          rgba(0, 0, 0, 0.12) 0%,
                          rgba(0, 0, 0, 0.35) 45%,
                          rgba(0, 0, 0, 0.88) 100%
                        ), url("${service.image}")`,
                      }}
                    >
                      <div className="service-front-top">
                        <span>ARVEX / {service.number}</span>
                        <Icon size={23} />
                      </div>

                      <div className="service-front-bottom">
                        <span className="service-front-label">
                          WHAT WE DO
                        </span>

                        <h3>{service.title}</h3>

                        <span className="service-explore">
                          Hover or tap to explore
                          <ArrowUpRight size={17} />
                        </span>
                      </div>
                    </div>

                    <div className="service-card-face service-card-back">
                      <div className="service-back-top">
                        <span>{service.number} / OUR SERVICES</span>
                        <Icon size={25} />
                      </div>

                      <div className="service-back-content">
                        <span className="service-back-label">
                          {service.title}
                        </span>

                        <h3>Let's bring your ideas to life.</h3>

                        <p>{service.text}</p>
                      </div>

                      <Link
                        to="/contact"
                        className="service-read-more"
                        onClick={(event) => event.stopPropagation()}
                      >
                        Discuss this service
                        <ArrowUpRight size={18} />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="work section" id="work">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">SELECTED WORK</span>
              <h2 className="section-title">
                Projects built with purpose.
              </h2>
            </div>

            <p className="section-text">
              Explore projects we've developed, from business platforms
              to desktop applications, using modern technologies to
              solve real problems.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => {
              const Icon = project.icon

              return (
                <motion.article
                  className={`project-card project-${project.style}`}
                  key={project.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                >
                  <div className="project-preview">
                    <div className="project-preview-top">
                      <span>ARVEX / {project.number}</span>
                      <span>PROJECT</span>
                    </div>

                    <div className="project-preview-center">
                      <div className="project-preview-icon">
                        <Icon size={42} strokeWidth={1.4} />
                      </div>

                      <span className="project-preview-name">
                        {project.title}
                      </span>

                      <span className="project-preview-category">
                        {project.category}
                      </span>
                    </div>

                    <span className="project-preview-bottom">
                      SELECTED WORK — 2026
                    </span>
                  </div>

                  <div className="project-info">
                    <div className="project-info-heading">
                      <div>
                        <span className="project-category">
                          {project.category}
                        </span>

                        <h3>{project.title}</h3>
                      </div>

                      <span className="project-number">
                        {project.number}
                      </span>
                    </div>

                    <p className="project-description">
                      {project.description}
                    </p>

                    <div className="project-technologies">
                      {project.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                  </div>

                  <div className="project-hover-overlay">
                    <span>DISCOVER PROJECT</span>

                    <button
                      type="button"
                      className="project-read-more"
                      onClick={() => openProject(project)}
                    >
                      Read More
                      <ArrowUpRight size={18} />
                    </button>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="home-cta section">
        <div className="container">
          <motion.div
            className="cta-box"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <span className="section-eyebrow">
                HAVE A PROJECT IN MIND?
              </span>

              <h2>
                Ready to take your
                <span> business forward?</span>
              </h2>
            </div>

            <Link to="/contact" className="btn btn-primary">
              Start a conversation
              <ArrowUpRight size={17} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
