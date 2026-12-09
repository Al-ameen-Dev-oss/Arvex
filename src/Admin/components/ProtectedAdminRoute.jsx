
import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { supabase } from '../../lib/supabase'

function ProtectedAdminRoute() {
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    let active = true
    let latestCheck = 0

    // Verify administrator using the authenticated user's ID
    const verifyAdmin = async (userId) => {
      const checkId = ++latestCheck

      if (!userId) {
        if (active && checkId === latestCheck) {
          setIsAdmin(false)
          setLoading(false)
        }
        return
      }

      try {
        const { data, error } = await supabase
          .from('admin_users')
          .select('id')
          .eq('id', userId)
          .maybeSingle()

        if (error) throw error

        if (active && checkId === latestCheck) {
          setIsAdmin(!!data)
          setLoading(false)
        }
      } catch (error) {
        console.error('Admin verification failed:', error)

        if (active && checkId === latestCheck) {
          setIsAdmin(false)
          setLoading(false)
        }
      }
    }

    // Check the existing authentication session
    const checkSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession()

        if (error) throw error
        if (!active) return

        await verifyAdmin(data.session?.user?.id || null)
      } catch (error) {
        console.error('Session verification failed:', error)

        if (active) {
          latestCheck++
          setIsAdmin(false)
          setLoading(false)
        }
      }
    }

    checkSession()

    // Listen for authentication changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return

      if (event === 'SIGNED_OUT' || !session) {
        latestCheck++
        setIsAdmin(false)
        setLoading(false)
        return
      }

      if (
        event === 'SIGNED_IN' ||
        event === 'TOKEN_REFRESHED' ||
        event === 'USER_UPDATED'
      ) {
        setLoading(true)

        // Run verification after the auth callback completes
        setTimeout(() => {
          if (active) {
            verifyAdmin(session.user.id)
          }
        }, 0)
      }
    })

    return () => {
      active = false
      latestCheck++
      subscription.unsubscribe()
    }
  }, [])

  // Show loading while checking access
  if (loading) {
    return (
      <div className="admin-verification">
        <div className="admin-verification-spinner" />
        <p>Verifying admin access...</p>

        <style>
          {`
            .admin-verification {
              min-height: 100vh;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              gap: 14px;
              background: #f8f8f6;
              color: #111;
              font-family: Arial, sans-serif;
            }

            .admin-verification-spinner {
              width: 36px;
              height: 36px;
              border: 3px solid #e5e7eb;
              border-top-color: #2563eb;
              border-radius: 50%;
              animation: adminSpin 0.8s linear infinite;
            }

            @keyframes adminSpin {
              to { transform: rotate(360deg); }
            }
          `}
        </style>
      </div>
    )
  }

  // Redirect anyone who is not an authorized admin
  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />
  }

  // Allow authorized administrators
  return <Outlet />
}

export default ProtectedAdminRoute
