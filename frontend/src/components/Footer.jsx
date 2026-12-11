import { Link } from 'react-router'

const columns = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Shop', to: '/shop' },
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
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009fb7]'

const linkClass = `text-[0.78rem] uppercase tracking-[0.13em] text-[#3b4664] transition-colors hover:text-[#007688] ${focusRing}`

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[#e6e6ea] bg-[#f4f4f8] text-[#0b132b]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Call to action */}
        <div className="grid gap-6 border-b border-[#e6e6ea] py-6 md:grid-cols-[1.3fr_2fr] md:gap-10 md:py-8">
          <div>
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.34em] text-[#007688]">
              We are here to help
            </p>
            <Link
              to="/contact"
              className={`mt-4 inline-flex border border-[#009fb7] bg-white px-5 py-3 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#0b132b] transition-colors hover:bg-[#009fb7] ${focusRing}`}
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
                <h3 className="border-b border-[#e6e6ea] pb-2 text-base font-bold tracking-tight text-[#0b132b]">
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
        <div className="flex flex-col gap-3 py-4 text-[0.65rem] uppercase tracking-[0.14em] text-[#3b4664] md:flex-row md:items-center md:justify-between">
          <p>&copy; {year} Ecommerce. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className={`transition-colors hover:text-[#007688] ${focusRing}`}>
              Privacy
            </Link>
            <Link to="/about" className={`transition-colors hover:text-[#007688] ${focusRing}`}>
              About
            </Link>
            <Link to="/contact" className={`transition-colors hover:text-[#007688] ${focusRing}`}>
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
