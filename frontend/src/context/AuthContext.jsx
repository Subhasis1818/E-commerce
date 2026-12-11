import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const getStoredUser = () => {
  try {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
  } catch {
    return null
  }
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser)

  const login = (userData) => {
    const rawUser = userData?.user ?? userData ?? null
    const nextUser = rawUser
      ? {
          ...rawUser,
          role:
            typeof rawUser.role === 'string'
              ? rawUser.role.trim().toLowerCase()
              : rawUser.role,
        }
      : null
    setUser(nextUser)
    if (nextUser) {
      localStorage.setItem('user', JSON.stringify(nextUser))
    } else {
      localStorage.removeItem('user')
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  const isAdmin =
    typeof user?.role === 'string' &&
    user.role.trim().toLowerCase() === 'admin'

  return (
    <AuthContext.Provider value={{ user, isAdmin, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext)
