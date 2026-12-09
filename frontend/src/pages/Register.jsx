import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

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
        navigate(data.user?.role === 'admin' ? '/admin' : '/')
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
    <main className="bg-[#3b0d1e] px-5 py-16 text-[#f5f0e8] sm:px-8">
      <div className="mx-auto max-w-md border border-[#f5f0e8]/20 p-8">
        <p className="text-[0.7rem] uppercase tracking-[0.34em] text-[#d8c9c1]">
          Join us
        </p>
        <h1 className="mt-2 font-serif text-3xl italic tracking-tight">
          Create account
        </h1>

        {error && (
          <p
            role="alert"
            className="mt-5 border border-red-300/40 bg-red-950/40 px-4 py-3 text-sm text-red-200"
          >
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="register-name"
              className="block text-[0.72rem] uppercase tracking-[0.14em] text-[#d8c9c1]"
            >
              Name
            </label>
            <input
              id="register-name"
              type="text"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 w-full border border-[#f5f0e8]/30 bg-transparent px-4 py-3 text-sm text-[#f5f0e8] outline-none focus:border-[#f5f0e8]"
              placeholder="Your name"
            />
          </div>

          <div>
            <label
              htmlFor="register-email"
              className="block text-[0.72rem] uppercase tracking-[0.14em] text-[#d8c9c1]"
            >
              Email
            </label>
            <input
              id="register-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full border border-[#f5f0e8]/30 bg-transparent px-4 py-3 text-sm text-[#f5f0e8] outline-none focus:border-[#f5f0e8]"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="register-password"
              className="block text-[0.72rem] uppercase tracking-[0.14em] text-[#d8c9c1]"
            >
              Password
            </label>
            <input
              id="register-password"
              type="password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 w-full border border-[#f5f0e8]/30 bg-transparent px-4 py-3 text-sm text-[#f5f0e8] outline-none focus:border-[#f5f0e8]"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full cursor-pointer bg-[#f5f0e8] px-6 py-3 text-[0.72rem] uppercase tracking-[0.16em] text-[#3b0d1e] transition-colors hover:bg-[#e5dcd5] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="mt-6 text-xs text-[#d8c9c1]">
          Already have an account?{' '}
          <Link to="/login" className="underline hover:text-[#f5f0e8]">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  )
}

export default Register
