
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

import {
  ArrowUpRight,
  Check,
  Lightbulb,
  Target,
  Layers,
  Code2,
  Palette,
  Smartphone,
  ShieldCheck,
  MessageCircle,
  TrendingUp,
} from 'lucide-react'

import '../styles/About.css'

const principles = [
  {
    number: '01',
    title: 'Think with purpose',
    description:
      'Every successful digital experience begins with understanding. We take time to explore the problem, understand the people involved, and identify what will genuinely make a difference.',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85',
    icon: Lightbulb,
  },
  {
    number: '02',
    title: 'Design with intention',
    description:
      'We believe good design goes beyond appearance. Every layout, interaction, colour and detail should have a reason, making products easier to understand, navigate and enjoy.',
    image:
      'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1100&q=85',
    icon: Target,
  },
  {
    number: '03',
    title: 'Build for the future',
    description:
      'A digital product should do more than look impressive today. We focus on responsive interfaces, thoughtful development and reliable foundations that can grow with changing needs.',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1100&q=85',
    icon: Layers,
  },
]

const values = [
  {
    number: '01',
    title: 'Thoughtful design',
    description:
      'We create visual experiences that feel balanced, intuitive and memorable. Good design should guide people naturally, not make them work harder.',
    icon: Palette,
  },
  {
    number: '02',
    title: 'Purposeful development',
    description:
      'We care about what happens behind the interface. Clean structure, reliable functionality and maintainable code help every product perform as intended.',
    icon: Code2,
  },
  {
    number: '03',
    title: 'Responsive experiences',
    description:
      'People use different devices every day. We build experiences that adapt smoothly across mobile phones, tablets, laptops and larger screens.',
    icon: Smartphone,
  },
  {
    number: '04',
    title: 'Quality and reliability',
    description:
      'Small details make a big difference. We pay attention to usability, consistency and the overall experience so that every part feels considered.',
    icon: ShieldCheck,
  },
  {
    number: '05',
    title: 'Clear communication',
    description:
      'Great results come from understanding one another. We value honest conversations, clear expectations and keeping the people we work with informed.',
    icon: MessageCircle,
  },
  {
    number: '06',
    title: 'Continuous improvement',
    description:
      'Technology and expectations keep changing. We stay curious, learn from every project and look for better ways to create meaningful digital experiences.',
    icon: TrendingUp,
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

const fadeLeft = {
  hidden: { opacity: 0, x: -35 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
}

const fadeRight = {
  hidden: { opacity: 0, x: 35 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
}

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
}

function About() {
  return (
    <main className="about-page">

      {/* ABOUT HERO */}
      <section className="about-hero">
        <div className="about-hero-image" />
        <div className="about-hero-overlay" />

        <div className="about-container about-hero-inner">

          <motion.div
            className="about-hero-content"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.div
              className="about-hero-topline"
              variants={fadeUp}
            >
              <span className="about-status-dot" />
              <span>INDEPENDENT DIGITAL STUDIO</span>
              <span className="about-hero-number">
                ABOUT ARVEX / 001
              </span>
            </motion.div>

            <motion.h1 variants={fadeUp}>
              We turn ideas into
              <span> meaningful digital experiences.</span>
            </motion.h1>

            <motion.p variants={fadeUp}>
              ARVEX is an independent digital studio bringing
              creativity, thoughtful design and modern technology
              together to build digital experiences with purpose.
            </motion.p>

            <motion.div
              className="about-hero-actions"
              variants={fadeUp}
            >
              <Link to="/contact" className="about-primary-btn">
                Let's work together
                <ArrowUpRight size={18} />
              </Link>

              <Link to="/services" className="about-hero-secondary">
                Discover what we do
                <ArrowUpRight size={17} />
              </Link>
            </motion.div>
          </motion.div>

          <motion.aside
            className="about-hero-aside"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="about-aside-index">
              OUR PERSPECTIVE
            </span>

            <h2>
              Thoughtful ideas.
              <span> Meaningful impact.</span>
            </h2>

            <p>
              We bring strategy, creativity and technology together
              to create digital experiences that make a difference.
            </p>

            <div className="about-aside-bottom">
              <span>DESIGN</span>
              <span>DEVELOPMENT</span>
              <span>EXPERIENCE</span>
            </div>
          </motion.aside>

          <motion.div
            className="about-hero-caption"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <span>01 — WHO WE ARE</span>
            <span>CREATIVITY WITH PURPOSE</span>
          </motion.div>

        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="about-introduction about-container">
        <motion.div
          className="about-intro-label"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeLeft}
        >
          <span className="about-eyebrow">WHO WE ARE</span>
          <span className="about-section-index">
            01 — THE STUDIO
          </span>
        </motion.div>

        <div className="about-intro-main">
          <motion.div
            className="about-intro-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2>
              Technology should make life easier.
              <span> Great design should make it enjoyable.</span>
            </h2>
          </motion.div>

          <motion.div
            className="about-intro-copy"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeRight}
          >
            <p>
              The digital world is full of products, platforms and
              experiences competing for attention. But not everything
              that looks impressive is useful, and not everything
              that works well feels enjoyable to use.
            </p>

            <p>
              That is where ARVEX comes in. We believe the best
              digital experiences bring beauty and functionality
              together. They communicate clearly, solve real problems
              and give people a reason to keep coming back.
            </p>

            <p>
              Our focus is on creating websites and digital products
              that combine strong visual direction, thoughtful
              interactions and reliable development. We approach
              every project with curiosity, attention to detail and
              a commitment to making the final experience feel right.
            </p>

            <p>
              We are not interested in building something just
              because it looks good in a screenshot. We want to
              create digital experiences that have a clear purpose,
              work smoothly and leave a lasting impression.
            </p>
          </motion.div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-story">
        <div className="about-container about-story-grid">

          <motion.div
            className="about-story-visual"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeLeft}
          >
            <img
              src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85"
              alt="A modern creative workspace"
              loading="lazy"
            />

            <div className="about-story-image-caption">
              <span>IDEAS INTO EXPERIENCE</span>
              <ArrowUpRight size={20} />
            </div>
          </motion.div>

          <motion.div
            className="about-story-content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeRight}
          >
            <span className="about-eyebrow">OUR STORY</span>

            <h2>
              Built around a simple belief:
              <span> digital experiences can be better.</span>
            </h2>

            <p>
              ARVEX is driven by the belief that technology and
              creativity should work together. A website should
              communicate a brand's identity, guide its visitors
              and make important actions feel effortless.
            </p>

            <p>
              A digital product should be more than a collection
              of screens. It should have a clear structure, a
              consistent experience and functionality that
              genuinely serves its users.
            </p>

            <p>
              This thinking shapes how we approach our work.
              From the first idea to the final details, we look
              beyond appearances and consider the complete
              experience — how it feels, how it works and what
              it helps people achieve.
            </p>

            <Link to="/services" className="about-text-link">
              Explore what we do
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

        </div>
      </section>

      {/* APPROACH */}
      <section className="about-approach about-container">
        <motion.div
          className="about-section-heading"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <div>
            <span className="about-eyebrow">OUR APPROACH</span>
            <h2>Good work starts with the right thinking.</h2>
          </div>

          <span className="about-section-index">
            02 — HOW WE WORK
          </span>
        </motion.div>

        <motion.div
          className="about-approach-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
        >
          {principles.map((item) => {
            const Icon = item.icon

            return (
              <motion.article
                className="about-principle-card"
                key={item.number}
                style={{ '--card-image': `url("${item.image}")` }}
                variants={fadeUp}
                whileHover={{ y: -10, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                <div className="about-principle-top">
                  <span>{item.number}</span>
                  <Icon size={23} strokeWidth={1.7} />
                </div>

                <div className="about-principle-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <div className="about-principle-footer">
                  <span>OUR PRINCIPLE</span>
                  <ArrowUpRight size={19} />
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </section>

      {/* VALUES */}
      <section className="about-values">
        <div className="about-container">

          <motion.div
            className="about-values-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="about-eyebrow">WHAT MATTERS TO US</span>
            <h2>
              The standards behind every experience we create.
            </h2>
            <p>
              Our values shape the decisions we make, the details
              we focus on and the quality we aim to deliver in
              every project.
            </p>
          </motion.div>

          <motion.div
            className="about-values-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
          >
            {values.map((item) => {
              const Icon = item.icon

              return (
                <motion.article
                  className="about-value-card"
                  key={item.number}
                  variants={fadeUp}
                  whileHover={{ y: -7, scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="about-value-top">
                    <span>{item.number}</span>
                    <Icon size={23} strokeWidth={1.7} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <div className="about-value-bottom">
                    <span>THE ARVEX STANDARD</span>
                    <Check size={17} />
                  </div>
                </motion.article>
              )
            })}
          </motion.div>

        </div>
      </section>

      {/* ABOUT PAGE CLOSING CTA */}
      <section className="about-cta">
        <div className="about-cta-glow" />

        <motion.div
          className="about-container about-cta-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <div className="about-cta-text">
            <span className="about-eyebrow">
              HAVE A PROJECT IN MIND?
            </span>

            <h2>
              Let's create something
              <span> worth experiencing.</span>
            </h2>

            <p>
              Have an idea, a challenge or a project in mind?
              Let's talk about how thoughtful design and
              technology can bring it to life.
            </p>
          </div>

          <Link to="/contact" className="about-primary-btn">
            Start a conversation
            <ArrowUpRight size={18} />
          </Link>
        </motion.div>
      </section>

    </main>
  )
}

export default About
