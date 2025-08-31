// /app/page.tsx
'use client'

import { useRouter } from 'next/navigation'

export default function HomePage() {
  const router = useRouter()
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="space-y-4 text-center">
        <h1 className="text-3xl font-bold">Welcome</h1>
        <p>Choose an option to continue:</p>
        <div className="flex gap-4 justify-center">
          <button onClick={() => router.push('/authentication')} className="btn">Log In/Sign up</button>
        </div>
      </div>
    </div>
  )
}