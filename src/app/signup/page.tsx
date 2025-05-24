// /app/signup/page.tsx
import AuthForm from '../../components/AuthForm'

export default function SignupPage() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <AuthForm type="signup" />
    </div>
  )
}