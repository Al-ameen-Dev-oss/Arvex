
import { useRef, useState } from 'react'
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
  Upload,
  FileText,
  X,
} from 'lucide-react'

import emailjs from '@emailjs/browser'
import { supabase } from '../lib/supabase'

import '../styles/Contact.css'

export default function Contact() {
  const fileInputRef = useRef(null)

  const [form, setForm] = useState({
    name: '',
    email: '',
    project: '',
    message: '',
  })

  const [cvFile, setCvFile] = useState(null)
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

  function handleCvChange(e) {
    const file = e.target.files?.[0]

    if (!file) return

    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ]

    if (!allowedTypes.includes(file.type)) {
      setErrorMessage('Please upload your CV as PDF, DOC or DOCX.')
      e.target.value = ''
      setCvFile(null)
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('Your CV must not be larger than 5MB.')
      e.target.value = ''
      setCvFile(null)
      return
    }

    setCvFile(file)
    setErrorMessage('')
  }

  function removeCv() {
    setCvFile(null)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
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

    const generatedCode = `NX-${Math.floor(
      10000 + Math.random() * 90000
    )}`

    let uploadedCvPath = null

    try {
      // STEP 1: UPLOAD CV IF ONE WAS SELECTED

      if (cvFile) {
        const safeFileName = cvFile.name.replace(/[^a-zA-Z0-9._-]/g, '_')

        uploadedCvPath = `${generatedCode}/${Date.now()}-${safeFileName}`

        const { error: uploadError } = await supabase.storage
          .from('application-cvs')
          .upload(uploadedCvPath, cvFile, {
            cacheControl: '3600',
            upsert: false,
            contentType: cvFile.type,
          })

        if (uploadError) {
          throw new Error(
            uploadError.message || 'Unable to upload your CV.'
          )
        }
      }

      // STEP 2: SAVE REQUEST TO SUPABASE

      const { data, error } = await supabase
        .from('requests')
        .insert({
          request_code: generatedCode,
          name,
          email,
          service: project,
          message,
          cv_path: uploadedCvPath,
          status: 'pending',
        })
        .select('request_code')
        .single()

      if (error) {
        console.error('Supabase error:', error)
        throw new Error(error.message || 'Unable to save your request.')
      }

      // STEP 3: SHOW SUCCESS

      const savedCode = data?.request_code || generatedCode

      setRequestCode(savedCode)
      setSubmitted(true)

      setForm({
        name: '',
        email: '',
        project: '',
        message: '',
      })

      setCvFile(null)

      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }

      // STEP 4: SEND EMAIL IN THE BACKGROUND

      emailjs.send(
        'service_kbgi6vp',
        'template_7t02vrj',
        {
          name,
          email,
          project,
          message,
          request_code: savedCode,
          cv_file_name: cvFile?.name || 'No CV attached',
          cv_path: uploadedCvPath || 'No CV attached',
        },
        'HWTuHh2I-qe3UmkYi'
      ).then(() => {
        console.log('Confirmation email sent successfully.')
      }).catch((emailError) => {
        console.error('EmailJS error:', emailError)
      })

    } catch (error) {
      console.error('Request submission failed:', error)

      // REMOVE THE UPLOADED CV IF THE REQUEST WAS NOT SAVED

      if (uploadedCvPath) {
        const { error: removeError } = await supabase.storage
          .from('application-cvs')
          .remove([uploadedCvPath])

        if (removeError) {
          console.error('CV cleanup failed:', removeError)
        }
      }

      setErrorMessage(
        error.message || 'We could not save your request. Please try again.'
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
    setCvFile(null)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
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
            <span className="section-eyebrow">GET IN TOUCH</span>

            <h1>
              Let's make
              <span> something.</span>
            </h1>

            <p>
              Have a project, idea, or just want to say hello?
              Tell us a little about it and we'll get back to you.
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
            <span className="section-eyebrow">CONTACT DETAILS</span>

            <h2>
              Tell us what
              <br />
              you're working on.
            </h2>

            <p className="contact-info-text">
              Whether you're starting something new or improving
              something that already exists, we'd love to hear
              about it.
            </p>

            <div className="contact-details">
              <a href="mailto:lmuhammad7341585@gmail.com" className="contact-detail">
                <div className="contact-icon">
                  <Mail size={18} />
                </div>
                <div>
                  <span>Email</span>
                  <strong>lmuhammad7341585@gmail.com</strong>
                </div>
              </a>

              <a href="tel:+2349011587408" className="contact-detail">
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

                <span className="success-label">REQUEST RECEIVED</span>

                <h2>Message received.</h2>

                <p className="success-description">
                  Your project request has been saved successfully
                  and is currently awaiting review.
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
                  Pending
                </div>

                <p className="status-note">
                  Copy your request code and keep it safe.
                  You will need it together with your email
                  address to check your request status.
                </p>

                <div className="success-actions">
                  <a
                    href="/track"
                    className="btn btn-primary success-track-button"
                  >
                    Track your request
                    <ArrowUpRight size={17} />
                  </a>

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
              <form className="contact-form" onSubmit={handleSubmit}>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Your name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={handleChange}
                      disabled={loading}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={handleChange}
                      disabled={loading}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="project">What do you need?</label>
                  <select
                    id="project"
                    name="project"
                    value={form.project}
                    onChange={handleChange}
                    disabled={loading}
                  >
                    <option value="">Select a service</option>
                    <option value="Web Development">Web Development</option>
                    <option value="UI / UX Design">UI / UX Design</option>
                    <option value="Mobile Experience">Mobile Experience</option>
                    <option value="Digital Product">Digital Product</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                {/* CV UPLOAD */}

                <div className="form-group">
                  <label htmlFor="cv-upload">Attach your CV (Optional)</label>

                  <div className="cv-upload-box">
                    <input
                      ref={fileInputRef}
                      id="cv-upload"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleCvChange}
                      disabled={loading}
                    />

                    <label
                      htmlFor="cv-upload"
                      className="cv-upload-label"
                    >
                      <Upload size={25} />

                      <span>
                        Click to upload your CV
                      </span>

                      <small>
                        PDF, DOC or DOCX — Maximum 5MB
                      </small>
                    </label>
                  </div>

                  {cvFile && (
                    <div className="selected-cv">
                      <FileText size={19} />

                      <span>{cvFile.name}</span>

                      <button
                        type="button"
                        onClick={removeCv}
                        disabled={loading}
                        aria-label="Remove CV"
                      >
                        <X size={17} />
                      </button>
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="message">Tell us about it</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="7"
                    placeholder="Tell us a little about your project..."
                    value={form.message}
                    onChange={handleChange}
                    disabled={loading}
                    required
                  />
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
                      Saving request...
                    </>
                  ) : (
                    <>
                      Send message
                      <ArrowUpRight size={17} />
                    </>
                  )}
                </button>

              </form>
            )}

          </motion.div>
        </div>
      </section>
    </div>
  )
}
