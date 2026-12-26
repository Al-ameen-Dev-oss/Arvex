
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import emailjs from '@emailjs/browser'

import {
  FiSearch,
  FiLogOut,
  FiRefreshCw,
  FiEye,
  FiCheck,
  FiX,
  FiClock,
  FiFileText,
  FiMail,
  FiUser,
  FiCalendar,
  FiChevronDown,
  FiMenu,
  FiAlertCircle,
  FiCheckCircle,
  FiSun,
  FiMoon,
  FiDownload,
} from 'react-icons/fi'

import { supabase } from '../../lib/supabase'
import '../styles/AdminDashboard.css'

// EmailJS configuration
const EMAILJS_SERVICE_ID = 'service_kbgi6vp'
const EMAILJS_TEMPLATE_ID = 'template_7t02vrj'
const EMAILJS_PUBLIC_KEY = 'HWTuHh2I-qe3UmkYi'

function AdminDashboard() {
  const navigate = useNavigate()

  const [requests, setRequests] = useState([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [selectedRequest, setSelectedRequest] = useState(null)

  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState(null)
  const [loggingOut, setLoggingOut] = useState(false)

  const [sidebarOpen, setSidebarOpen] = useState(false)

  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  // CV preview states
  const [cvUrl, setCvUrl] = useState('')
  const [cvLoading, setCvLoading] = useState(false)
  const [cvError, setCvError] = useState('')

  // Theme preference
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('nexora-admin-theme') || 'light'
    } catch {
      return 'light'
    }
  })

  // Apply and remember theme
  useEffect(() => {
    document.documentElement.setAttribute('data-admin-theme', theme)

    try {
      localStorage.setItem('nexora-admin-theme', theme)
    } catch (error) {
      console.error('Could not save theme preference:', error)
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) =>
      current === 'light' ? 'dark' : 'light'
    )
  }

  // Fetch customer requests
  const fetchRequests = useCallback(async () => {
    setLoading(true)
    setError('')
    setNotice('')

    const { data, error: fetchError } = await supabase
      .from('requests')
      .select('*')
      .order('created_at', { ascending: false })

    if (fetchError) {
      setError(fetchError.message)
      setRequests([])
    } else {
      setRequests(data || [])
    }

    setLoading(false)
  }, [])

  useEffect(() => {
    fetchRequests()
  }, [fetchRequests])

  // Search and filter
  const filteredRequests = useMemo(() => {
    const term = search.trim().toLowerCase()

    return requests.filter((request) => {
      const matchesSearch =
        !term ||
        request.request_code?.toLowerCase().includes(term) ||
        request.name?.toLowerCase().includes(term) ||
        request.email?.toLowerCase().includes(term)

      const matchesFilter =
        filter === 'all' || request.status === filter

      return matchesSearch && matchesFilter
    })
  }, [requests, search, filter])

  // Dashboard statistics
  const counts = useMemo(() => ({
    total: requests.length,
    pending: requests.filter(
      (item) => item.status === 'pending'
    ).length,
    approved: requests.filter(
      (item) => item.status === 'approved'
    ).length,
    rejected: requests.filter(
      (item) => item.status === 'rejected'
    ).length,
  }), [requests])

  // Open request details and securely load attached CV
  const openRequest = async (request) => {
    setSelectedRequest(request)
    setCvUrl('')
    setCvError('')

    if (!request.cv_path) {
      setCvLoading(false)
      return
    }

    setCvLoading(true)

    const { data, error: storageError } = await supabase.storage
      .from('application-cvs')
      .createSignedUrl(request.cv_path, 3600)

    if (storageError) {
      setCvError(storageError.message)
    } else {
      setCvUrl(data.signedUrl)
    }

    setCvLoading(false)
  }

  // Update request status and notify applicant by email
  const updateStatus = async (requestId, newStatus) => {
    setUpdatingId(requestId)
    setError('')
    setNotice('')

    const request = requests.find(
      (item) => item.id === requestId
    )

    if (!request) {
      setError('Request could not be found.')
      setUpdatingId(null)
      return
    }

    const previousStatus = request.status

    // Prevent duplicate updates
    if (previousStatus === newStatus) {
      setNotice(`Request is already ${newStatus}.`)
      setUpdatingId(null)
      return
    }

    // Update Supabase first
    const { data, error: updateError } = await supabase
      .from('requests')
      .update({ status: newStatus })
      .eq('id', requestId)
      .select()
      .single()

    if (updateError) {
      setError(updateError.message)
      setUpdatingId(null)
      return
    }

    // Update dashboard records
    setRequests((current) =>
      current.map((item) =>
        item.id === requestId
          ? { ...item, ...data }
          : item
      )
    )

    setSelectedRequest((current) =>
      current?.id === requestId
        ? { ...current, ...data }
        : current
    )

    // Send email for both approval and rejection
    try {
      if (!request.email) {
        throw new Error('Applicant email address is missing.')
      }

      const isApproved = newStatus === 'approved'

      const emailMessage = isApproved
        ? `Good news! Your ARVEX request has been APPROVED.

Your request has been reviewed and approved by our team.

We will contact you shortly with the next steps.

Thank you for choosing ARVEX.`
        : `Thank you for your interest in ARVEX.

After reviewing your request, we regret to inform you that your request has NOT been approved at this time.

Thank you for considering ARVEX. We appreciate your interest.`

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: request.name || 'Applicant',
          email: request.email,
          project: request.service || 'General Inquiry',
          message: `REQUEST STATUS: ${newStatus.toUpperCase()}

REQUEST CODE: ${request.request_code || 'N/A'}

SERVICE: ${request.service || 'General Inquiry'}

${emailMessage}`,
          request_code: request.request_code || '',
        },
        EMAILJS_PUBLIC_KEY
      )

      setNotice(
        `Request ${newStatus} successfully. Notification email sent to ${request.email}.`
      )

    } catch (emailError) {
      console.error('Status notification email error:', emailError)

      setNotice(
        `Request ${newStatus} successfully, but the notification email could not be sent. ${emailError?.text || emailError?.message || 'Please check your EmailJS settings.'}`
      )
    }

    setUpdatingId(null)
  }

  // Admin logout
  const handleLogout = async () => {
    setLoggingOut(true)
    setError('')

    const { error: logoutError } = await supabase.auth.signOut()

    if (logoutError) {
      setError(logoutError.message)
      setLoggingOut(false)
      return
    }

    navigate('/admin/login', { replace: true })
  }

  // Format date
  const formatDate = (date) => {
    if (!date) return 'Date unavailable'

    return new Date(date).toLocaleString('en-NG', {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  }

  // Close sidebar
  const closeSidebar = () => {
    setSidebarOpen(false)
  }

  // Close modal and sidebar with Escape
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedRequest(null)
        setSidebarOpen(false)
        setCvUrl('')
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <div className="admin-dashboard" data-admin-theme={theme}>

      {/* Mobile sidebar overlay */}
      <div
        className={`admin-sidebar-overlay ${sidebarOpen ? 'active' : ''}`}
        onClick={closeSidebar}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'active' : ''}`}>

        <div className="admin-brand-logo">A</div>

        <div className="admin-sidebar-brand">
          <div>
            <h2>ARVEX</h2>
            <span>ADMIN PORTAL</span>
          </div>
        </div>

        <div className="admin-sidebar-label">
          WORKSPACE
        </div>

        <button
          type="button"
          className="admin-sidebar-link active"
          onClick={closeSidebar}
        >
          <FiFileText />
          <span>Customer Requests</span>
        </button>

        <div className="admin-sidebar-bottom">

          <div className="admin-profile">
            <div className="admin-profile-avatar">A</div>

            <div>
              <strong>Administrator</strong>
              <span>Admin account</span>
            </div>
          </div>

          <button
            type="button"
            className="admin-logout"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            <FiLogOut />
            <span>
              {loggingOut ? 'Signing out...' : 'Sign out'}
            </span>
          </button>

        </div>
      </aside>

      {/* Main dashboard */}
      <main className="admin-main">

        {/* Topbar */}
        <header className="admin-topbar">

          <div className="admin-heading-left">

            <button
              type="button"
              className="admin-mobile-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle sidebar"
              aria-expanded={sidebarOpen}
            >
              {sidebarOpen ? <FiX /> : <FiMenu />}
            </button>

            <div>
              <h1>Customer Requests</h1>
              <p>
                Manage and review customer service requests and CV submissions.
              </p>
            </div>

          </div>

          <div className="admin-topbar-actions">

            <button
              type="button"
              className="admin-theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <FiMoon /> : <FiSun />}
              <span>
                {theme === 'light' ? 'Dark mode' : 'Light mode'}
              </span>
            </button>

            <button
              type="button"
              className="admin-refresh-button"
              onClick={fetchRequests}
              disabled={loading}
            >
              <FiRefreshCw className={loading ? 'spinning' : ''} />
              <span>Refresh</span>
            </button>

          </div>

        </header>

        {/* Notifications */}
        {error && (
          <div className="admin-alert error">
            <FiAlertCircle />
            <span>{error}</span>
          </div>
        )}

        {notice && (
          <div className="admin-alert success">
            <FiCheckCircle />
            <span>{notice}</span>
          </div>
        )}

        {/* Statistics */}
        <section className="admin-stats">

          <div className="admin-stat-card">
            <div className="admin-stat-icon total">
              <FiFileText />
            </div>
            <div>
              <span>Total requests</span>
              <h2>{counts.total}</h2>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon pending">
              <FiClock />
            </div>
            <div>
              <span>Pending</span>
              <h2>{counts.pending}</h2>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon approved">
              <FiCheck />
            </div>
            <div>
              <span>Approved</span>
              <h2>{counts.approved}</h2>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon rejected">
              <FiX />
            </div>
            <div>
              <span>Rejected</span>
              <h2>{counts.rejected}</h2>
            </div>
          </div>

        </section>

        {/* Requests panel */}
        <section className="admin-requests-panel">

          <div className="admin-panel-heading">

            <div>
              <h2>All Requests</h2>
              <p>
                Review customer submissions, attached CVs and update their status.
              </p>
            </div>

            <span className="admin-result-count">
              {filteredRequests.length} results
            </span>

          </div>

          {/* Search and filter */}
          <div className="admin-toolbar">

            <div className="admin-search">
              <FiSearch />
              <input
                type="search"
                placeholder="Search code, name or email..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <div className="admin-filter">
              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                aria-label="Filter requests by status"
              >
                <option value="all">All requests</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
              <FiChevronDown />
            </div>

          </div>

          {/* Request list */}
          {loading ? (
            <div className="admin-empty-state">
              <FiRefreshCw className="spinning" />
              <p>Loading requests...</p>
            </div>
          ) : filteredRequests.length === 0 ? (
            <div className="admin-empty-state">
              <FiFileText />
              <h3>No requests found</h3>
              <p>
                There are no requests matching your search.
              </p>
            </div>
          ) : (
            <div className="admin-table-wrap">

              <table className="admin-requests-table">

                <thead>
                  <tr>
                    <th>Request code</th>
                    <th>Customer</th>
                    <th>Service</th>
                    <th>Date submitted</th>
                    <th>CV</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredRequests.map((request) => (
                    <tr key={request.id}>

                      <td className="request-code">
                        {request.request_code || 'N/A'}
                      </td>

                      <td>
                        <strong>
                          {request.name || 'Unknown'}
                        </strong>
                        <small>
                          {request.email || 'No email'}
                        </small>
                      </td>

                      <td>
                        {request.service || 'N/A'}
                      </td>

                      <td>
                        {formatDate(request.created_at)}
                      </td>

                      <td>
                        {request.cv_path ? (
                          <span className="request-status approved">
                            CV Attached
                          </span>
                        ) : (
                          <span className="request-status">
                            No CV
                          </span>
                        )}
                      </td>

                      <td>
                        <span
                          className={`request-status ${request.status || 'pending'}`}
                        >
                          {request.status || 'pending'}
                        </span>
                      </td>

                      <td>
                        <button
                          type="button"
                          className="admin-view-button"
                          onClick={() => openRequest(request)}
                        >
                          <FiEye />
                          View
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>

            </div>
          )}

        </section>

      </main>

      {/* Request details modal */}
      {selectedRequest && (
        <div
          className="admin-modal-overlay"
          onClick={() => {
            setSelectedRequest(null)
            setCvUrl('')
            setCvError('')
          }}
        >
          <section
            className="admin-request-modal"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="request-modal-title"
          >

            {/* Modal heading */}
            <div className="admin-modal-heading">

              <div>
                <span>REQUEST DETAILS</span>
                <h2 id="request-modal-title">
                  {selectedRequest.request_code || 'Request details'}
                </h2>
              </div>

              <button
                type="button"
                className="admin-modal-close"
                onClick={() => {
                  setSelectedRequest(null)
                  setCvUrl('')
                  setCvError('')
                }}
                aria-label="Close request details"
              >
                <FiX />
              </button>

            </div>

            {/* Customer details */}
            <div className="admin-modal-details">

              <div className="admin-detail-item">
                <FiUser />
                <div>
                  <span>Customer name</span>
                  <strong>
                    {selectedRequest.name || 'N/A'}
                  </strong>
                </div>
              </div>

              <div className="admin-detail-item">
                <FiMail />
                <div>
                  <span>Email address</span>
                  <strong>
                    {selectedRequest.email || 'N/A'}
                  </strong>
                </div>
              </div>

              <div className="admin-detail-item">
                <FiFileText />
                <div>
                  <span>Service requested</span>
                  <strong>
                    {selectedRequest.service || 'N/A'}
                  </strong>
                </div>
              </div>

              <div className="admin-detail-item">
                <FiCalendar />
                <div>
                  <span>Date submitted</span>
                  <strong>
                    {formatDate(selectedRequest.created_at)}
                  </strong>
                </div>
              </div>

            </div>

            {/* Customer message */}
            <div className="admin-message-box">
              <span>CUSTOMER MESSAGE</span>
              <p>
                {selectedRequest.message || 'No message provided.'}
              </p>
            </div>

            {/* CV preview section */}
            <div className="admin-cv-section">

              <div className="admin-cv-heading">

                <div>
                  <FiFileText />
                  <strong>Applicant CV</strong>
                </div>

                {cvUrl && (
                  <a
                    href={cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="admin-cv-download"
                  >
                    <FiDownload />
                    Download CV
                  </a>
                )}

              </div>

              {!selectedRequest.cv_path ? (
                <div className="admin-cv-empty">
                  <FiFileText />
                  <p>
                    No CV was attached to this submission.
                  </p>
                </div>
              ) : cvLoading ? (
                <div className="admin-cv-loading">
                  <FiRefreshCw className="spinning" />
                  <p>Loading applicant CV...</p>
                </div>
              ) : cvError ? (
                <div className="admin-cv-error">
                  <FiAlertCircle />
                  <p>{cvError}</p>
                </div>
              ) : cvUrl ? (
                selectedRequest.cv_path.toLowerCase().endsWith('.pdf') ? (
                  <iframe
                    src={cvUrl}
                    title="Applicant CV Preview"
                    className="admin-cv-preview"
                  />
                ) : (
                  <div className="admin-cv-document">
                    <FiFileText />

                    <h3>CV document ready</h3>

                    <p>
                      This file format cannot be previewed directly
                      inside the dashboard. Download it to read the CV.
                    </p>

                    <a
                      href={cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                    >
                      <FiDownload />
                      Download and read CV
                    </a>
                  </div>
                )
              ) : (
                <div className="admin-cv-error">
                  <p>Unable to load the applicant's CV.</p>
                </div>
              )}

            </div>

            {/* Current status */}
            <div className="admin-modal-status">
              <span>Current status</span>

              <span
                className={`request-status ${selectedRequest.status || 'pending'}`}
              >
                {selectedRequest.status || 'pending'}
              </span>
            </div>

            {/* Approve and reject */}
            <div className="admin-modal-actions">

              <button
                type="button"
                className="admin-reject-button"
                disabled={
                  updatingId === selectedRequest.id ||
                  selectedRequest.status === 'rejected'
                }
                onClick={() =>
                  updateStatus(selectedRequest.id, 'rejected')
                }
              >
                <FiX />
                {updatingId === selectedRequest.id
                  ? 'Updating...'
                  : 'Reject'}
              </button>

              <button
                type="button"
                className="admin-approve-button"
                disabled={
                  updatingId === selectedRequest.id ||
                  selectedRequest.status === 'approved'
                }
                onClick={() =>
                  updateStatus(selectedRequest.id, 'approved')
                }
              >
                <FiCheck />
                {updatingId === selectedRequest.id
                  ? 'Updating...'
                  : 'Approve'}
              </button>

            </div>

          </section>
        </div>
      )}

    </div>
  )
}

export default AdminDashboard
