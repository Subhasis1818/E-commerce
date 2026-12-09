import { Link } from 'react-router'

const focusRing =
  'focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#f5f0e8]'

const Home = () => {
  return (
    <main className="bg-[#3b0d1e] py-15 text-[#f5f0e8]">
      <section className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-6 sm:px-8 md:grid-cols-2 md:gap-10 md:py-8">
        <div className="flex min-h-[25.5rem] flex-col justify-around">
          <p className="text-[0.7rem] uppercase tracking-[0.34em] text-[#d8c9c1]">
            Get what you want
          </p>
          <h1 className="font-serif text-4xl italic leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Things worth
            <br />
            keeping.
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-[#e5dcd5]/80 sm:text-base">
            A small, carefully edited selection for the way you live.
          </p>
          <div className="flex flex-wrap gap-5">
            <Link
              to="/shop"
              className={`inline-flex bg-[#f5f0e8] px-6 py-3 text-[0.72rem] uppercase tracking-[0.16em] text-[#3b0d1e] transition-colors hover:bg-[#e5dcd5] ${focusRing}`}
            >
              Shop now
            </Link>
            <Link
              to="/collections"
              className={`inline-flex border border-[#d8c9c1]/60 px-6 py-3 text-[0.72rem] uppercase tracking-[0.16em] transition-colors hover:bg-[#f5f0e8] hover:text-[#3b0d1e] ${focusRing}`}
            >
              Collections
            </Link>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="h-48 w-full border border-[#f5f0e8]/20 bg-gradient-to-br from-[#59172d] via-[#451126] to-[#2b0816] md:h-56"
        />
      </section>
    </main>
  )
}

export default Home