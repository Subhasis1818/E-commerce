import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'

const defaultLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Collections', to: '/collections' },
  { label: 'Our story', to: '/about' },
]

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, isAdmin, logout } = useAuth()
  const cartItemCount = useSelector((state) =>
    state.cart.items.reduce((count, item) => count + item.quantity, 0),
  )
  const navigate = useNavigate()

  const links = isAdmin
    ? [...defaultLinks, { label: 'Admin', to: '/admin' }]
    : defaultLinks

  const handleLogout = () => {
    logout()
    setMenuOpen(false)
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#f5f0e8]/20 bg-[#3b0d1e] text-[#f5f0e8]">
      <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          className="flex flex-col leading-none"
          aria-label="Ecommerce home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="font-serif text-[1.8rem] italic tracking-tight">
            Ecommerce
          </span>
          <span className="mt-1 pl-1 text-[0.58rem] uppercase tracking-[0.34em] text-[#d8c9c1]">
            Get what you want
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
          {links.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              className="text-[0.78rem] uppercase tracking-[0.13em] text-[#e5dcd5]/85 transition-colors hover:text-[#f5f0e8]"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="text-[0.72rem] uppercase tracking-[0.13em] text-[#d8c9c1]">
                {user.name}
              </span>
              <Link
                to="/cart"
                aria-label={`Cart, ${cartItemCount} items`}
                className="border border-[#d8c9c1]/60 px-5 py-3 text-[0.72rem] uppercase tracking-[0.16em] transition-colors hover:bg-[#f5f0e8] hover:text-[#3b0d1e]"
              >
                Cart <span className="ml-1">({cartItemCount})</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="cursor-pointer border border-[#d8c9c1]/60 px-5 py-3 text-[0.72rem] uppercase tracking-[0.16em] transition-colors hover:bg-[#f5f0e8] hover:text-[#3b0d1e]"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-3 text-[0.72rem] uppercase tracking-[0.16em] text-[#e5dcd5]/85 transition-colors hover:text-[#f5f0e8]"
              >
                Login
              </Link>
              <Link
                to="/shop"
                className="border border-[#d8c9c1]/60 px-5 py-3 text-[0.72rem] uppercase tracking-[0.16em] transition-colors hover:bg-[#f5f0e8] hover:text-[#3b0d1e]"
              >
                Shop now
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center border border-[#d8c9c1]/45 text-[#f5f0e8] md:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="h-5 w-5"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            {menuOpen ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M3 7h18M3 12h18M3 17h18" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#f5f0e8]/20 px-5 pb-5 pt-2 md:hidden"
        >
          {links.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-[#f5f0e8]/10 py-4 text-xs uppercase tracking-[0.16em] text-[#e5dcd5]/90"
            >
              {label}
            </Link>
          ))}
          {user ? (
            <>
              <Link
                to="/cart"
                onClick={() => setMenuOpen(false)}
                aria-label={`Cart, ${cartItemCount} items`}
                className="block border-b border-[#f5f0e8]/10 py-4 text-xs uppercase tracking-[0.16em] text-[#e5dcd5]/90"
              >
                Cart ({cartItemCount})
              </Link>
              <div className="flex items-center justify-between pt-4">
                <span className="text-xs uppercase tracking-[0.14em] text-[#d8c9c1]">
                  {user.name}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="cursor-pointer border border-[#d8c9c1]/60 px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#f5f0e8] transition-colors hover:bg-[#f5f0e8] hover:text-[#3b0d1e]"
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="block py-4 text-xs uppercase tracking-[0.16em] text-[#e5dcd5]/90"
            >
              Login
            </Link>
          )}
        </nav>
      )}
    </header>
  )
}

export default NavBar
