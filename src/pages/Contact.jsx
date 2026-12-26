
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  CheckCircle2,
  Loader2,
  Copy,
  Check,
} from 'lucide-react'

import { Link } from 'react-router-dom'
import emailjs from '@emailjs/browser'
import { supabase } from '../lib/supabase'

import '../styles/Contact.css'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    project: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [requestCode, setRequestCode] = useState('')
  const [copied, setCopied] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  function handleChange(e) {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }))

    setErrorMessage('')
  }

  function generateRequestCode() {
    return `ARV-${Math.floor(10000 + Math.random() * 90000)}`
  }

  async function handleSubmit(e) {
    e.preventDefault()

    if (loading) return

    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()
    const project = form.project || 'General Inquiry'

    if (!name || !email || !message) {
      setErrorMessage('Please complete all required fields.')
      return
    }

    setLoading(true)
    setErrorMessage('')

    const generatedCode = generateRequestCode()

    try {
      // STEP 1: SAVE REQUEST TO SUPABASE
      // No SELECT is performed, so public visitors
      // do not need permission to read submitted requests.

      const { error } = await supabase
        .from('requests')
        .insert({
          request_code: generatedCode,
          name,
          email,
          service: project,
          message,
          cv_path: null,
          status: 'pending',
        })

      if (error) {
        console.error('Supabase error:', error)
        throw new Error(
          error.message || 'Unable to save your request.'
        )
      }

      // STEP 2: CONFIRM SUCCESS

      const savedCode = generatedCode

      setRequestCode(savedCode)
      setSubmitted(true)

      setForm({
        name: '',
        email: '',
        project: '',
        message: '',
      })

      // STEP 3: SEND EMAIL IN THE BACKGROUND

      emailjs.send(
        'service_kbgi6vp',
        'template_7t02vrj',
        {
          name,
          email,
          project,
          message,
          request_code: savedCode,
        },
        'HWTuHh2I-qe3UmkYi'
      ).then(() => {
        console.log('Confirmation email sent successfully.')
      }).catch((emailError) => {
        console.error('EmailJS error:', emailError)
      })

    } catch (error) {
      console.error('Request submission failed:', error)

      setErrorMessage(
        error.message ||
        'We could not save your request. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  async function copyRequestCode() {
    try {
      await navigator.clipboard.writeText(requestCode)
      setCopied(true)

      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch (error) {
      console.error('Copy failed:', error)
      setErrorMessage('Unable to copy the request code.')
    }
  }

  function sendAnotherMessage() {
    setSubmitted(false)
    setRequestCode('')
    setCopied(false)
    setErrorMessage('')
  }

  return (
    <div className="contact-page">

      <section className="contact-hero">
        <div className="container">
          <motion.div
            className="contact-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-eyebrow">
              CONTACT ARVEX
            </span>

            <h1>
              Let's make
              <span> something.</span>
            </h1>

            <p>
              Have a project, idea, or question?
              Send us a message and we'll review your request.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="contact-section section">
        <div className="container contact-grid">

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-eyebrow">
              CONTACT DETAILS
            </span>

            <h2>
              Tell us what
              <br />
              you're working on.
            </h2>

            <p className="contact-info-text">
              Whether you're planning a new digital project
              or simply have a question, you can reach us
              using the details below.
            </p>

            <div className="contact-details">

              <a
                href="mailto:lmuhammad7341585@gmail.com"
                className="contact-detail"
              >
                <div className="contact-icon">
                  <Mail size={18} />
                </div>
                <div>
                  <span>Email</span>
                  <strong>lmuhammad7341585@gmail.com</strong>
                </div>
              </a>

              <a
                href="tel:+2349011587408"
                className="contact-detail"
              >
                <div className="contact-icon">
                  <Phone size={18} />
                </div>
                <div>
                  <span>Phone</span>
                  <strong>+234 901 158 7408</strong>
                </div>
              </a>

              <div className="contact-detail">
                <div className="contact-icon">
                  <MapPin size={18} />
                </div>
                <div>
                  <span>Location</span>
                  <strong>Nigeria</strong>
                </div>
              </div>

            </div>
          </motion.div>

          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            {submitted ? (

              <div className="success-message">

                <div className="success-icon-wrapper">
                  <CheckCircle2 size={30} />
                </div>

                <span className="success-label">
                  REQUEST RECEIVED
                </span>

                <h2>Thank you for contacting us.</h2>

                <p className="success-description">
                  Your message has been saved successfully.
                  Our team can now review your request.
                </p>

                <div className="request-code-box">
                  <span className="request-code-label">
                    YOUR REQUEST CODE
                  </span>

                  <div className="request-code-row">
                    <strong className="request-code">
                      {requestCode}
                    </strong>

                    <button
                      type="button"
                      className={`copy-code-button ${copied ? 'copied' : ''}`}
                      onClick={copyRequestCode}
                      aria-label="Copy request code"
                    >
                      {copied ? (
                        <>
                          <Check size={15} />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy size={15} />
                          Copy code
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="pending-status">
                  <span className="status-dot" />
                  Pending review
                </div>

                <p className="status-note">
                  Keep your request code and email address.
                  You will need both to check your request status.
                  Submitting a request does not automatically
                  mean it has been approved.
                </p>

                <div className="success-actions">

                  <Link
                    to="/track"
                    className="btn btn-primary success-track-button"
                  >
                    Track your request
                    <ArrowUpRight size={17} />
                  </Link>

                  <button
                    type="button"
                    className="btn btn-outline success-another-button"
                    onClick={sendAnotherMessage}
                  >
                    Send another message
                    <ArrowRight size={17} />
                  </button>

                </div>
              </div>

            ) : (

              <form
                className="contact-form"
                onSubmit={handleSubmit}
              >

                <div className="form-row">

                  <div className="form-group">
                    <label htmlFor="name">
                      Your name *
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      autoComplete="name"
                      maxLength={100}
                      value={form.name}
                      onChange={handleChange}
                      disabled={loading}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">
                      Email address *
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      maxLength={254}
                      value={form.email}
                      onChange={handleChange}
                      disabled={loading}
                      required
                    />
                  </div>

                </div>

                <div className="form-group">
                  <label htmlFor="project">
                    What are you contacting us about?
                  </label>

                  <select
                    id="project"
                    name="project"
                    value={form.project}
                    onChange={handleChange}
                    disabled={loading}
                  >
                    <option value="">Select an option</option>
                    <option value="Web Development">Web Development</option>
                    <option value="UI / UX Design">UI / UX Design</option>
                    <option value="Mobile Experience">Mobile Experience</option>
                    <option value="Digital Product">Digital Product</option>
                    <option value="General Inquiry">General Question</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">
                    Your message *
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows="7"
                    maxLength={3000}
                    placeholder="Tell us how we can help..."
                    value={form.message}
                    onChange={handleChange}
                    disabled={loading}
                    required
                  />
                </div>

                <div className="contact-privacy-note">
                  <p>
                    Your details are collected to review and
                    respond to your enquiry. Please do not
                    include passwords or sensitive information.
                    {' '}
                    <Link to="/privacy">
                      Read our Privacy Policy
                    </Link>.
                  </p>
                </div>

                {errorMessage && (
                  <div className="form-error" role="alert">
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary submit-button"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 size={17} className="spin" />
                      Submitting request...
                    </>
                  ) : (
                    <>
                      Send message
                      <ArrowUpRight size={17} />
                    </>
                  )}
                </button>

                <p className="form-required-note">
                  Fields marked with * are required.
                </p>

              </form>
            )}

          </motion.div>
        </div>
      </section>
    </div>
  )
}
