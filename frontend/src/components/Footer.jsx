import { Link } from 'react-router'

const columns = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Shop', to: '/shop' },
      { label: 'Collections', to: '/collections' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Our story', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [{ label: 'Privacy policy', to: '/privacy' }],
  },
]

const focusRing =
  'focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#f5f0e8]'

const linkClass = `text-[0.78rem] uppercase tracking-[0.13em] text-[#e5dcd5]/80 transition-colors hover:text-[#f5f0e8] ${focusRing}`

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[#f5f0e8]/20 bg-[#3b0d1e] text-[#f5f0e8]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Call to action */}
        <div className="grid gap-6 border-b border-[#f5f0e8]/20 py-5 md:grid-cols-[1.3fr_2fr] md:gap-10 md:py-6">
          <div>
            <p className="text-[0.7rem] uppercase tracking-[0.34em] text-[#d8c9c1]">
              We are here to help
            </p>
            <Link
              to="/contact"
              className={`mt-4 inline-flex border border-[#d8c9c1]/60 px-5 py-3 text-[0.72rem] uppercase tracking-[0.16em] transition-colors hover:bg-[#f5f0e8] hover:text-[#3b0d1e] ${focusRing}`}
            >
              Get in touch
            </Link>
          </div>

          {/* Link columns */}
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 md:pt-1"
          >
            {columns.map(({ title, links }) => (
              <div key={title}>
                <h3 className="border-b border-[#f5f0e8]/20 pb-2 font-serif text-base italic">
                  {title}
                </h3>
                <ul className="mt-3 space-y-2">
                  {links.map(({ label, to }) => (
                    <li key={to}>
                      <Link to={to} className={linkClass}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 py-3 text-[0.65rem] uppercase tracking-[0.14em] text-[#d8c9c1]/70 md:flex-row md:items-center md:justify-between">
          <p>&copy; {year} Ecommerce. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="transition-colors hover:text-[#f5f0e8]">
              Privacy
            </Link>
            <Link to="/about" className="transition-colors hover:text-[#f5f0e8]">
              About
            </Link>
            <Link to="/contact" className="transition-colors hover:text-[#f5f0e8]">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer