// /app/dashboard/page.tsx
'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    fetch('/api/user/me', { credentials: 'include' })
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          router.push('/login')
        } else {
          setUser(data.user)
        }
      })
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center">
      {user ? (
        <div className="text-center">
          <h2 className="text-2xl font-bold">Welcome, {user.email}</h2>
          <p>This is your dashboard.</p>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  )
}
