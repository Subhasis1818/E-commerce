import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009fb7]'

const Register = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      })

      const data = await response.json()
      if (!response.ok) {
        setError(data.message || 'Registration failed')
        return
      }

      if (data.user) {
        login(data.user)
        const role =
          typeof data.user?.role === 'string'
            ? data.user.role.trim().toLowerCase()
            : data.user?.role
        navigate(role === 'admin' ? '/admin' : '/')
      } else {
        navigate('/login')
      }
    } catch {
      setError('Unable to reach server. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="bg-white px-5 py-16 text-[#0b132b] sm:px-8">
      <div className="mx-auto max-w-md border border-[#e6e6ea] border-t-4 border-t-[#009fb7] bg-[#f4f4f8] p-8 text-[#0b132b]">
        <p className="text-[0.7rem] font-medium uppercase tracking-[0.34em] text-[#007688]">
          Join us
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Create account
        </h1>

        {error && (
          <p
            role="alert"
            className="mt-5 border border-[#fe4a49] bg-[#fe4a49]/15 px-4 py-3 text-sm text-[#0b132b]"
          >
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="register-name"
              className="block text-[0.72rem] uppercase tracking-[0.14em] text-[#3b4664]"
            >
              Name
            </label>
            <input
              id="register-name"
              type="text"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={`mt-2 w-full border border-[#8b92a6] bg-white px-4 py-3 text-sm text-[#0b132b] placeholder:text-[#3b4664]/60 focus:border-[#009fb7] ${focusRing}`}
              placeholder="Your name"
            />
          </div>

          <div>
            <label
              htmlFor="register-email"
              className="block text-[0.72rem] uppercase tracking-[0.14em] text-[#3b4664]"
            >
              Email
            </label>
            <input
              id="register-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={`mt-2 w-full border border-[#8b92a6] bg-white px-4 py-3 text-sm text-[#0b132b] placeholder:text-[#3b4664]/60 focus:border-[#009fb7] ${focusRing}`}
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="register-password"
              className="block text-[0.72rem] uppercase tracking-[0.14em] text-[#3b4664]"
            >
              Password
            </label>
            <input
              id="register-password"
              type="password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={`mt-2 w-full border border-[#8b92a6] bg-white px-4 py-3 text-sm text-[#0b132b] placeholder:text-[#3b4664]/60 focus:border-[#009fb7] ${focusRing}`}
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full cursor-pointer bg-[#fe4a49] px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#0b132b] transition-colors hover:bg-[#fed766] disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
          >
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="mt-6 text-xs text-[#3b4664]">
          Already have an account?{' '}
          <Link to="/login" className={`font-medium text-[#007688] underline hover:text-[#0b132b] ${focusRing}`}>
            Sign in
          </Link>
        </p>
      </div>
    </main>
  )
}

export default Register
