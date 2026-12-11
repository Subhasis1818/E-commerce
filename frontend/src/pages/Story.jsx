import { Link } from 'react-router'

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009fb7]'

const principles = [
  {
    number: '01',
    title: 'Intentional Selection',
    description:
      'Rather than flooding the catalog with endless variations, every piece in our store earns its place by being genuinely useful, well-proportioned, and built for everyday routines.',
  },
  {
    number: '02',
    title: 'Honest Materials',
    description:
      'We prioritize straightforward construction, reliable hardware, and materials that age gracefully instead of wearing out after a single season.',
  },
  {
    number: '03',
    title: 'Direct & Transparent',
    description:
      'From clear pricing to real-time order status tracking from receipt to doorstep delivery, every step after checkout is kept simple and transparent.',
  },
]

const Story = () => {
  return (
    <main className="bg-white px-5 py-12 text-[#0b132b] sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl space-y-16">
        <section className="grid gap-10 border-b border-[#e6e6ea] pb-12 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div>
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.34em] text-[#007688]">
              Our Story
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Built around fewer,
              <br />
              better things.
            </h1>
          </div>
          <p className="text-sm leading-relaxed text-[#3b4664] sm:text-base">
            Ecommerce started with a simple idea: shopping online should feel
            calm and deliberate, not overwhelming. We curate practical, enduring
            goods for everyday living—objects you reach for without thinking
            twice and keep for years.
          </p>
        </section>

        <section
          aria-labelledby="principles-heading"
          className="grid gap-8 md:grid-cols-[1fr_2fr]"
        >
          <div>
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.3em] text-[#007688]">
              How we work
            </p>
            <h2
              id="principles-heading"
              className="mt-3 text-3xl font-bold tracking-tight"
            >
              Three quiet commitments
            </h2>
          </div>

          <div className="divide-y divide-[#e6e6ea] border-y border-[#e6e6ea]">
            {principles.map(({ number, title, description }) => (
              <article
                key={number}
                className="grid gap-3 py-6 sm:grid-cols-[4rem_1fr]"
              >
                <span className="inline-flex h-7 w-10 items-center justify-center bg-[#fed766] font-mono text-sm font-semibold text-[#0b132b]">
                  {number}
                </span>
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-[#0b132b]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3b4664]">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="flex flex-col items-start justify-between gap-6 border border-[#e6e6ea] border-l-4 border-l-[#009fb7] bg-[#f4f4f8] p-8 text-[#0b132b] sm:flex-row sm:items-center">
          <div>
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.3em] text-[#007688]">
              Explore the catalog
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              See what is in the shop today.
            </h2>
          </div>
          <Link
            to="/shop"
            className={`inline-flex shrink-0 bg-[#fe4a49] px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#0b132b] transition-colors hover:bg-[#fed766] ${focusRing}`}
          >
            Browse the shop
          </Link>
        </section>
      </div>
    </main>
  )
}

export default Story
