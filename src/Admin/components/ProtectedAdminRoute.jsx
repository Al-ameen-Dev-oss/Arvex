
import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { supabase } from '../../lib/supabase'

function ProtectedAdminRoute() {
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    let mounted = true

    // Verify that the authenticated user is an admin
    const checkAdmin = async (userId) => {
      if (!userId) {
        if (mounted) {
          setIsAdmin(false)
          setLoading(false)
        }
        return
      }

      const { data, error } = await supabase
        .from('admin_users')
        .select('id')
        .eq('id', userId)
        .maybeSingle()

      if (!mounted) return

      if (error || !data) {
        setIsAdmin(false)
      } else {
        setIsAdmin(true)
      }

      setLoading(false)
    }

    // Check existing login session
    const verifySession = async () => {
      const { data, error } = await supabase.auth.getSession()

      if (!mounted) return

      if (error || !data.session) {
        setIsAdmin(false)
        setLoading(false)
        return
      }

      await checkAdmin(data.session.user.id)
    }

    verifySession()

    // Listen for authentication changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return

      if (event === 'SIGNED_OUT' || !session) {
        setIsAdmin(false)
        setLoading(false)
        return
      }

      if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
        setLoading(true)

        // Defer the database query until the auth callback completes
        Promise.resolve().then(() => {
          if (mounted) {
            checkAdmin(session.user.id)
          }
        })
      }
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  // Display verification screen
  if (loading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: '14px',
          background: '#f8f8f6',
          color: '#111111',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div
          style={{
            width: '35px',
            height: '35px',
            border: '3px solid #e5e7eb',
            borderTopColor: '#2563eb',
            borderRadius: '50%',
            animation: 'adminSpin 0.8s linear infinite',
          }}
        />

        <p>Verifying admin access...</p>

        <style>
          {`
            @keyframes adminSpin {
              to {
                transform: rotate(360deg);
              }
            }
          `}
        </style>
      </div>
    )
  }

  // Redirect unauthorized users
  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />
  }

  // Authorized administrators can access protected pages
  return <Outlet />
}

export default ProtectedAdminRoute
