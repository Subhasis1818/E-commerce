import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'

const defaultLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Our story', to: '/about' },
]

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009fb7]'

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
    <header className="sticky top-0 z-50 border-b border-[#e6e6ea] bg-white text-[#0b132b]">
      <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          className={`flex flex-col leading-none ${focusRing}`}
          aria-label="Ecommerce home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="text-[1.75rem] font-black uppercase tracking-tight text-[#0b132b]">
            Ecommerce
          </span>
          <span className="mt-1 pl-1 text-[0.58rem] font-medium uppercase tracking-[0.34em] text-[#007688]">
            Get what you want
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
          {links.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              className={`text-[0.78rem] uppercase tracking-[0.13em] transition-colors ${focusRing} ${
                to === '/admin'
                  ? 'bg-[#fed766] px-2.5 py-1 font-semibold text-[#0b132b] hover:bg-[#fe4a49]'
                  : 'text-[#3b4664] hover:text-[#007688]'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="text-[0.72rem] uppercase tracking-[0.13em] text-[#3b4664]">
                {user.name}
              </span>
              <Link
                to="/cart"
                aria-label={`Cart, ${cartItemCount} items`}
                className={`border border-[#009fb7] px-5 py-3 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#0b132b] transition-colors hover:bg-[#009fb7] hover:text-[#0b132b] ${focusRing}`}
              >
                Cart <span className="ml-1 font-semibold text-[#007688]">({cartItemCount})</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className={`cursor-pointer border border-[#fe4a49] px-5 py-3 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#0b132b] transition-colors hover:bg-[#fe4a49] ${focusRing}`}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className={`px-4 py-3 text-[0.72rem] uppercase tracking-[0.16em] text-[#3b4664] transition-colors hover:text-[#007688] ${focusRing}`}
              >
                Login
              </Link>
              <Link
                to="/shop"
                className={`bg-[#fe4a49] px-5 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#0b132b] transition-colors hover:bg-[#fed766] ${focusRing}`}
              >
                Shop now
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className={`inline-flex h-10 w-10 items-center justify-center border border-[#009fb7] text-[#0b132b] hover:bg-[#009fb7] md:hidden ${focusRing}`}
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
          className="border-t border-[#e6e6ea] bg-[#f4f4f8] px-5 pb-5 pt-2 md:hidden"
        >
          {links.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              onClick={() => setMenuOpen(false)}
              className={`block border-b border-[#e6e6ea] py-4 text-xs uppercase tracking-[0.16em] ${focusRing} ${
                to === '/admin'
                  ? 'font-semibold text-[#007688]'
                  : 'text-[#3b4664] hover:text-[#0b132b]'
              }`}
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
                className={`block border-b border-[#e6e6ea] py-4 text-xs uppercase tracking-[0.16em] text-[#3b4664] hover:text-[#0b132b] ${focusRing}`}
              >
                Cart ({cartItemCount})
              </Link>
              <div className="flex items-center justify-between pt-4">
                <span className="text-xs uppercase tracking-[0.14em] text-[#3b4664]">
                  {user.name}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className={`cursor-pointer border border-[#fe4a49] px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#0b132b] transition-colors hover:bg-[#fe4a49] ${focusRing}`}
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className={`block py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#007688] ${focusRing}`}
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
