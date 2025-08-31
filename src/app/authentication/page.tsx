'use client';
import { useRouter } from 'next/navigation';

export default function AuthenticationPage() {
const router = useRouter();

    return(
        <div className="min-h-screen flex items-center justify-center">
      <div className="space-y-4 text-center">
        <h1 className="text-3xl font-bold">Welcome</h1>
        <p>Choose an option to continue:</p>
        <div className="flex gap-4 justify-center">
          <button onClick={() => router.push('/login')} className="btn">Log In</button>
          <button onClick={() => router.push('/signup')} className="btn-inline">Sign up</button>
        </div>
      </div>
    </div>
    )
}
