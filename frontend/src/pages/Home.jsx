import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { addItemToCart } from '../redux/cartSlice.js'

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b132b]'

const HERO_PRODUCT = {
  id: 83,
  title: 'Blazer',
  category: 'mens-shirts',
  price: 29999,
  description: 'A clean everyday woven blazer tailored for comfort.',
  thumbnail:
    'https://images.unsplash.com/photo-1635380241982-807ef34ad389?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
}

const FEATURED_PRODUCT = {
  id: 84,
  title: 'Men Graphic Tee',
  category: 'mens-shirts',
  price: 2400,
  description: 'Soft cotton streetwear essential for daily wear.',
  thumbnail:
    'https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/1.webp',
}

const FALLBACK_THUMBS = [
  'https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/thumbnail.webp',
  'https://cdn.dummyjson.com/product-images/tops/blue-frock/thumbnail.webp',
  'https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/thumbnail.webp',
]

const Home = () => {
  const { user } = useAuth()
  const dispatch = useDispatch()
  const [addedFeedback, setAddedFeedback] = useState(false)

  const handleAddFeatured = () => {
    dispatch(addItemToCart(FEATURED_PRODUCT))
    setAddedFeedback(true)
    setTimeout(() => setAddedFeedback(false), 1500)
  }

  return (
    <main className="overflow-x-clip bg-white pb-16 pt-8 text-[#0b132b] sm:pt-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top split display header */}
        <div className="relative z-10 grid items-end gap-4 pb-6 md:grid-cols-[1fr_auto_1fr] md:pb-2">
          <div>
            <p className="text-xl font-bold italic tracking-tight text-[#0b132b] sm:text-2xl">
              Define Your
            </p>
            <h1 className="text-5xl font-black uppercase leading-[0.9] tracking-tight text-[#fe4a49] sm:text-6xl lg:text-[4.5rem]">
              STYLE
            </h1>
          </div>

          <div aria-hidden="true" className="hidden w-64 lg:w-80 md:block" />

          <div className="md:text-right">
            <div className="inline-flex items-center gap-2 md:justify-end">
              <p className="text-xl font-bold italic tracking-tight text-[#0b132b] sm:text-2xl">
                Own Your
              </p>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-6 w-6 text-[#fe4a49]"
                fill="currentColor"
              >
                <path d="M12 1l2.6 7.4L22 11l-7.4 2.6L12 21l-2.6-7.4L2 11l7.4-2.6L12 1z" />
              </svg>
            </div>
            <p className="text-5xl font-black uppercase leading-[0.9] tracking-tight text-[#fe4a49] sm:text-6xl lg:text-[4.5rem]">
              WORLD
            </p>
          </div>
        </div>

        {/* Main rounded showcase banner */}
        <section
          aria-label="Featured collection showcase"
          className="relative rounded-[2rem] bg-[#fe4a49] px-6 py-8 text-[#0b132b] shadow-sm sm:px-10 sm:py-12"
        >
          {/* Warm cream-gold background accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]"
          >
            <div className="absolute -bottom-16 left-1/3 h-64 w-64 rounded-full bg-[#fed766]/35" />
            <div className="absolute -top-12 right-1/4 h-48 w-48 rounded-full bg-[#fed766]/30" />
          </div>

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.05fr_1fr_0.9fr]">
            {/* Left column: Headline, copy, CTA, Story pill */}
            <div className="flex flex-col items-start gap-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fed766] px-3.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[#0b132b]">
                <span aria-hidden="true">✦</span> New Arrivals
              </span>

              <h2 className="text-3xl font-bold leading-[1.12] tracking-tight text-[#0b132b] sm:text-4xl lg:text-[2.65rem]">
                Where Comfort
                <br />
                Meets Confidence
              </h2>

              <p className="max-w-sm text-sm font-medium leading-relaxed text-[#0b132b]/90 sm:text-base">
                Elevate your everyday look with pieces that speak to you.
              </p>

              <Link
                to="/shop"
                className={`inline-flex items-center gap-3 rounded-full bg-[#0b132b] py-2.5 pl-6 pr-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#fed766] hover:text-[#0b132b] ${focusRing}`}
              >
                <span>Explore Now</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-current/25 bg-white/10"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-4 w-4"
                  >
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </span>
              </Link>

              <Link
                to="/about"
                className={`mt-2 inline-flex items-center gap-4 rounded-2xl border border-[#fed766] bg-[#fff5db] px-4 py-3 text-[#0b132b] transition-colors hover:bg-[#fed766] ${focusRing}`}
              >
                <div className="flex -space-x-2">
                  {FALLBACK_THUMBS.map((src, index) => (
                    <img
                      key={src}
                      src={src}
                      alt={`Curated item ${index + 1}`}
                      className="h-9 w-9 rounded-full border-2 border-white bg-[#f4f4f8] object-cover"
                    />
                  ))}
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold leading-snug text-[#0b132b]">
                    Crafted for Everyday
                  </p>
                  <p className="text-[0.7rem] font-medium text-[#3b4664]">
                    Read our story
                  </p>
                </div>
              </Link>
            </div>

            {/* Center column: Overlapping Hero Visual */}
            <div className="flex justify-center lg:-mt-28">
              <div className="relative w-full max-w-[300px] overflow-hidden rounded-[1.75rem] border-4 border-white bg-[#f4f4f8] shadow-xl sm:max-w-[330px]">
                <img
                  src={HERO_PRODUCT.thumbnail}
                  alt={HERO_PRODUCT.title}
                  className="aspect-[3/4] w-full object-cover"
                />
                <div className="flex items-center justify-between gap-2 border-t border-[#e6e6ea] bg-white px-4 py-3 text-[#0b132b]">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold">{HERO_PRODUCT.title}</p>
                    <p className="text-[0.65rem] font-medium uppercase tracking-[0.14em] text-[#c9302f]">
                      {HERO_PRODUCT.category}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#fed766] px-2.5 py-1 text-xs font-bold text-[#0b132b]">
                    ₹{HERO_PRODUCT.price}
                  </span>
                </div>
              </div>
            </div>

            {/* Right column: 3 trust attributes + Featured Look card */}
            <div className="flex flex-col items-center gap-6 lg:items-end">
              <div className="grid w-full max-w-[280px] grid-cols-3 gap-3 text-center text-[0.7rem] font-semibold text-[#0b132b]">
                <div className="flex flex-col items-center gap-1.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#fed766] bg-[#fff5db] text-[#0b132b]">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-5 w-5"
                    >
                      <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
                    </svg>
                  </span>
                  <span>Premium Quality</span>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#fed766] bg-[#fff5db] text-[#0b132b]">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-5 w-5"
                    >
                      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                    </svg>
                  </span>
                  <span>Honest Materials</span>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#fed766] bg-[#fff5db] text-[#0b132b]">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-5 w-5"
                    >
                      <path d="M6 3h12l4 6-10 13L2 9z" />
                    </svg>
                  </span>
                  <span>Limited Pieces</span>
                </div>
              </div>

              <div className="w-full max-w-[260px] rounded-2xl border border-[#e6e6ea] bg-white p-4 text-center text-[#0b132b] shadow-lg">
                <p className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#c9302f]">
                  Featured Look
                </p>
                <div className="overflow-hidden rounded-xl bg-[#f4f4f8]">
                  <img
                    src={FEATURED_PRODUCT.thumbnail}
                    alt={FEATURED_PRODUCT.title}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <h3 className="mt-3 truncate text-sm font-bold text-[#0b132b]">
                  {FEATURED_PRODUCT.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.1em] text-[#3b4664]">
                  {FEATURED_PRODUCT.category}
                </p>

                {user ? (
                  <button
                    type="button"
                    onClick={handleAddFeatured}
                    className={`mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#fe4a49] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0b132b] transition-colors hover:bg-[#fed766] ${focusRing}`}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="h-4 w-4"
                    >
                      <circle cx="9" cy="21" r="1" />
                      <circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                    <span>{addedFeedback ? 'Added to cart' : `₹${FEATURED_PRODUCT.price}`}</span>
                  </button>
                ) : (
                  <Link
                    to="/shop"
                    className={`mt-3 inline-flex w-full items-center justify-center rounded-full bg-[#0b132b] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#fe4a49] hover:text-[#0b132b] ${focusRing}`}
                  >
                    View · ₹{FEATURED_PRODUCT.price}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Home
