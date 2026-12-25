
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ShieldCheck } from 'lucide-react'
import '../styles/Privacy.css'

export default function Privacy() {
  return (
    <main className="privacy-page">
      <section className="privacy-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/contact" className="privacy-back">
              <ArrowLeft size={16} />
              Back to Contact
            </Link>

            <div className="privacy-icon">
              <ShieldCheck size={28} />
            </div>

            <span className="section-eyebrow">
              ARVEX INFORMATION
            </span>

            <h1>Privacy Policy</h1>

            <p>
              This policy explains what information is collected
              when you contact ARVEX through this website and
              how that information is used.
            </p>

            <small>Last updated: 25 December 2026</small>
          </motion.div>
        </div>
      </section>

      <section className="privacy-content-section">
        <div className="container">
          <article className="privacy-content">

            <section>
              <h2>1. Information We Collect</h2>
              <p>
                When you submit a contact request, we may collect
                the information you provide, including:
              </p>
              <ul>
                <li>Your name.</li>
                <li>Your email address.</li>
                <li>The service or subject of your enquiry.</li>
                <li>The message you send us.</li>
                <li>Your CV, if you choose to attach one.</li>
              </ul>
              <p>
                Please do not submit passwords, payment card
                information or other highly sensitive information
                through the contact form.
              </p>
            </section>

            <section>
              <h2>2. How We Use Your Information</h2>
              <p>
                Information submitted through the contact form
                is used to:
              </p>
              <ul>
                <li>Review and understand your enquiry.</li>
                <li>Respond to your message.</li>
                <li>Evaluate an attached CV when relevant.</li>
                <li>Manage and track submitted requests.</li>
                <li>Communicate updates about your request.</li>
              </ul>
            </section>

            <section>
              <h2>3. How Information Is Processed</h2>
              <p>
                ARVEX uses third-party services to operate its
                contact and request-management features.
                Information submitted through the form is
                processed using Supabase for database and file
                storage services and EmailJS for email
                notifications.
              </p>
              <p>
                These providers process information as part of
                delivering the services used by the website.
                Their own privacy policies and terms may also
                apply.
              </p>
            </section>

            <section>
              <h2>4. CV Attachments</h2>
              <p>
                Attaching a CV is optional. If you choose to
                upload one, the file is submitted with your
                contact request and stored using the website's
                Supabase Storage service.
              </p>
              <p>
                Only upload a CV if you are comfortable sharing
                its contents for the purpose of your enquiry
                or consideration.
              </p>
            </section>

            <section>
              <h2>5. Data Retention</h2>
              <p>
                Submitted information may be retained for as
                long as it is reasonably needed to manage,
                review and respond to requests, subject to
                applicable obligations and operational
                requirements.
              </p>
              <p>
                If you would like to request deletion of
                information you submitted, contact us using
                the email address below.
              </p>
            </section>

            <section>
              <h2>6. Sharing of Information</h2>
              <p>
                Information may be processed by the service
                providers described in this policy where
                necessary to operate the website and manage
                requests. We do not ask visitors to provide
                information unrelated to their enquiry.
              </p>
            </section>

            <section>
              <h2>7. Your Choices and Requests</h2>
              <p>
                You may contact us to ask about the personal
                information you have submitted or to request
                its correction or deletion.
              </p>
              <p>
                We may need enough information to identify
                the relevant request before acting on it.
              </p>
            </section>

            <section>
              <h2>8. Changes to This Policy</h2>
              <p>
                This policy may be updated when the website's
                features or information-handling practices
                change. The latest version will be published
                on this page with its updated date.
              </p>
            </section>

            <section className="privacy-contact-box">
              <h2>9. Contact Us</h2>
              <p>
                If you have questions about this Privacy
                Policy or information you submitted through
                the website, contact ARVEX:
              </p>
              <a href="mailto:lmuhammad7341585@gmail.com">
                lmuhammad7341585@gmail.com
              </a>
            </section>

            <div className="privacy-footer">
              <Link to="/contact">
                Return to Contact Page
                <ArrowLeft size={15} />
              </Link>
            </div>

          </article>
        </div>
      </section>
    </main>
  )
}
