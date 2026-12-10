import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const ProductCart = ({ product, onAddToCart }) => {
  const [detailsOpen, setDetailsOpen] = useState(false)
  const { user } = useAuth()
  const isOutOfStock = product.stock <= 0

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-[#f5f0e8]/20 bg-gradient-to-br from-[#59172d] via-[#451126] to-[#2b0816] text-[#f5f0e8]">
      {product.imageUrls && (
        <img
          src={product.imageUrls}
          alt={product.name}
          className="aspect-[4/3] w-full object-cover"
          loading="lazy"
        />
      )}
      <div className="flex flex-1 flex-col items-start gap-3 p-4">
        <p className="text-xs uppercase tracking-[0.16em] text-[#d8c9c1]">
          {product.category}
        </p>
        <h2 className="font-serif text-xl">{product.name}</h2>
        <p className="line-clamp-3 text-sm leading-relaxed text-[#e5dcd5]/80">
          {product.description}
        </p>
        <div className="mt-auto flex w-full items-center justify-between gap-3 pt-2">
          <span className="font-medium">${Number(product.price).toFixed(2)}</span>
          <span className="text-xs text-[#d8c9c1]">
            {isOutOfStock ? 'Out of stock' : `${product.stock} in stock`}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setDetailsOpen(true)}
          className="w-full border border-[#d8c9c1]/60 px-4 py-3 text-xs uppercase tracking-[0.16em] transition-colors hover:bg-[#f5f0e8] hover:text-[#3b0d1e]"
        >
          View details
        </button>
        {onAddToCart && user && (
          isOutOfStock ? (
            <button
              type="button"
              disabled
              className="w-full cursor-not-allowed bg-[#f5f0e8]/50 px-4 py-3 text-xs uppercase tracking-[0.16em] text-[#f5f0e8]/60"
            >
              Out of stock
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className="w-full bg-[#f5f0e8] px-4 py-3 text-xs uppercase tracking-[0.16em] text-[#3b0d1e] transition-colors hover:bg-[#e5dcd5]"
            >
              Add to cart
            </button>
          )
        )}
      </div>
      {detailsOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4"
          onClick={() => setDetailsOpen(false)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-details-title"
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg border border-[#f5f0e8]/20 bg-[#3b0d1e] p-6 text-left text-[#f5f0e8] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDetailsOpen(false)}
              aria-label="Close product details"
              className="absolute right-4 top-4 border border-[#d8c9c1]/60 px-3 py-2 text-xs uppercase tracking-wider hover:bg-[#f5f0e8] hover:text-[#3b0d1e]"
            >
              Close
            </button>
            {product.imageUrls && (
              <img
                src={product.imageUrls}
                alt={product.name}
                className="mb-5 aspect-[4/3] w-full rounded object-cover"
              />
            )}
            <p className="text-xs uppercase tracking-[0.16em] text-[#d8c9c1]">
              {product.category}
            </p>
            <h2
              id="product-details-title"
              className="mt-2 font-serif text-2xl"
            >
              {product.name}
            </h2>
            <p className="mt-4 leading-relaxed text-[#e5dcd5]/90">
              {product.description}
            </p>
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#f5f0e8]/20 pt-4">
              <span className="font-medium">
                ${Number(product.price).toFixed(2)}
              </span>
              <span className="text-sm text-[#d8c9c1]">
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
