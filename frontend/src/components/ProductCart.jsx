import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009fb7]'

const ProductCart = ({ product, onAddToCart }) => {
  const [detailsOpen, setDetailsOpen] = useState(false)
  const { user } = useAuth()
  const isOutOfStock = product.stock <= 0

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-[#e6e6ea] bg-[#f4f4f8] text-[#0b132b]">
      {product.imageUrls && (
        <img
          src={product.imageUrls}
          alt={product.name}
          className="aspect-[4/3] w-full bg-[#e6e6ea] object-cover"
          loading="lazy"
        />
      )}
      <div className="flex flex-1 flex-col items-start gap-3 p-4">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#007688]">
          {product.category}
        </p>
        <h2 className="text-xl font-bold tracking-tight">{product.name}</h2>
        <p className="line-clamp-3 text-sm leading-relaxed text-[#3b4664]">
          {product.description}
        </p>
        <div className="mt-auto flex w-full items-center justify-between gap-3 pt-2">
          <span className="font-semibold">${Number(product.price).toFixed(2)}</span>
          <span className="text-xs text-[#3b4664]">
            {isOutOfStock ? 'Out of stock' : `${product.stock} in stock`}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setDetailsOpen(true)}
          className={`w-full cursor-pointer border border-[#009fb7] bg-white px-4 py-3 text-xs font-medium uppercase tracking-[0.16em] transition-colors hover:bg-[#009fb7] ${focusRing}`}
        >
          View details
        </button>
        {onAddToCart && user && (
          isOutOfStock ? (
            <button
              type="button"
              disabled
              className="w-full cursor-not-allowed bg-[#e6e6ea] px-4 py-3 text-xs uppercase tracking-[0.16em] text-[#3b4664]"
            >
              Out of stock
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className={`w-full cursor-pointer bg-[#fe4a49] px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0b132b] transition-colors hover:bg-[#fed766] ${focusRing}`}
            >
              Add to cart
            </button>
          )
        )}
      </div>
      {detailsOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0b132b]/60 p-4"
          onClick={() => setDetailsOpen(false)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-details-title"
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg border border-[#e6e6ea] bg-white p-6 text-left text-[#0b132b] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDetailsOpen(false)}
              aria-label="Close product details"
              className={`absolute right-4 top-4 cursor-pointer border border-[#8b92a6] bg-[#f4f4f8] px-3 py-2 text-xs uppercase tracking-wider hover:bg-[#fe4a49] ${focusRing}`}
            >
              Close
            </button>
            {product.imageUrls && (
              <img
                src={product.imageUrls}
                alt={product.name}
                className="mb-5 aspect-[4/3] w-full rounded bg-[#e6e6ea] object-cover"
              />
            )}
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#007688]">
              {product.category}
            </p>
            <h2
              id="product-details-title"
              className="mt-2 text-2xl font-bold tracking-tight"
            >
              {product.name}
            </h2>
            <p className="mt-4 leading-relaxed text-[#3b4664]">
              {product.description}
            </p>
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#e6e6ea] pt-4">
              <span className="font-semibold">
                ${Number(product.price).toFixed(2)}
              </span>
              <span className="text-sm text-[#3b4664]">
                {isOutOfStock ? 'Out of stock' : `${product.stock} in stock`}
              </span>
            </div>
          </section>
        </div>
      )}
    </article>
  )
}

export default ProductCart
