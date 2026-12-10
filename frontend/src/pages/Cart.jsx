import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import {
  addItemToCart,
  clearCart,
  decrementItemQuantity,
  removeItemFromCart,
} from '../redux/cartSlice.js'
import { useAuth } from '../context/AuthContext'

const Cart = () => {
  const dispatch = useDispatch()
  const { user } = useAuth()
  const { items, totalAmount } = useSelector((state) => state.cart)

  if (items.length === 0) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-[#3b0d1e] px-5 py-16 text-center text-[#f5f0e8]">
        <section>
          <p className="mb-3 text-[0.68rem] uppercase tracking-[0.3em] text-[#d8c9c1]">
            Your basket
          </p>
          <h1 className="font-serif text-4xl italic">Your cart is empty</h1>
          <p className="mt-4 text-sm text-[#e5dcd5]/75">
            Find something you love and it will appear here.
          </p>
          <Link
            to="/shop"
            className="mt-7 inline-flex bg-[#f5f0e8] px-6 py-3 text-xs uppercase tracking-[0.16em] text-[#3b0d1e] transition-colors hover:bg-[#e5dcd5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f0e8]"
          >
            Browse the shop
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className="min-h-[60vh] bg-[#3b0d1e] px-5 py-12 text-[#f5f0e8] sm:px-8 sm:py-16">
      <section className="mx-auto max-w-7xl">
        <header className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#f5f0e8]/20 pb-7">
          <div>
            <p className="mb-3 text-[0.68rem] uppercase tracking-[0.3em] text-[#d8c9c1]">
              Your basket
            </p>
            <h1 className="font-serif text-4xl italic tracking-tight sm:text-5xl">
              Shopping cart
            </h1>
          </div>
          <button
            type="button"
            onClick={() => dispatch(clearCart())}
            className="border border-[#d8c9c1]/60 px-4 py-3 text-xs uppercase tracking-[0.14em] transition-colors hover:bg-[#f5f0e8] hover:text-[#3b0d1e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5f0e8]"
          >
            Clear cart
          </button>
        </header>

        <div className="grid gap-8 lg:grid-cols-[1fr_19rem]">
          <ul className="flex flex-col gap-5">
            {items.map((item) => (
              <li key={item.id}>
                <article className="flex justify-between items-center border border-[#f5f0e8]/15 bg-[#f5f0e8] p-4 text-[#3b0d1e] sm:grid-cols-[6rem_1fr_auto] sm:items-center sm:p-5">
                  <div className="flex items-center gap-4 sm:gap-5">
                                      <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-10 w-20 bg-[#e5dcd5] object-cover sm:h-24 sm:w-24"
                  />
                  <div>
                    <p className="text-[0.65rem] uppercase tracking-[0.18em] text-[#7b5a61]">
                      {item.category}
                    </p>
                    <h2 className="mt-1 font-serif text-xl">{item.title}</h2>
                    <p className="mt-2 text-sm">₹{Number(item.price).toFixed(2)} each</p>
                    <button
                      type="button"
                      onClick={() => dispatch(removeItemFromCart(item.id))}
                      className="mt-3 text-xs uppercase tracking-[0.12em] text-[#7b5a61] underline underline-offset-4 hover:text-[#3b0d1e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b0d1e]"
                    >
                      Remove
                    </button>
                  </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <div className="inline-flex items-center border border-[#3b0d1e]/20">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.title}`}
                        onClick={() => dispatch(decrementItemQuantity(item.id))}
                        className="px-3 py-2 text-lg leading-none hover:bg-[#e5dcd5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b0d1e]"
                      >
                        -
                      </button>
                      <span aria-live="polite" className="min-w-8 text-center text-sm">
                        {item.quantity}
                      </span>
                      {user ? (
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.title}`}
                          onClick={() => dispatch(addItemToCart(item))}
                          className="px-3 py-2 text-lg leading-none hover:bg-[#e5dcd5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b0d1e]"
                        >
                          +
                        </button>
                      ) : (
                        <Link
                          to="/login"
                          aria-label={`Sign in to add more ${item.title}`}
                          className="px-2 py-2 text-[0.6rem] uppercase tracking-wide text-[#7b5a61] hover:bg-[#e5dcd5]"
                        >
                          Sign in
                        </Link>
                      )}
                    </div>
                    <p className="font-medium">
                      ₹{(Number(item.price) * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>

          <aside className="h-fit border border-[#e5dcd5] border-t-4 border-t-[#8b4b55] bg-[#f5f0e8] p-5 text-[#3b0d1e] shadow-2xl sm:p-6">
            <h2 className="font-serif text-2xl">Order summary</h2>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#7b5a61]">
              {items.reduce((count, item) => count + item.quantity, 0)} items
            </p>
            <div className="mt-5 flex justify-between border-t border-[#3b0d1e]/15 pt-4 text-sm">
              <span className="text-[#5b4147]">Subtotal</span>
              <span>₹{totalAmount.toFixed(2)}</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#5b4147]/75">
              Shipping and taxes are calculated at checkout.
            </p>
            <button
              type="button"
              disabled
              className="mt-6 w-full cursor-not-allowed bg-[#3b0d1e] px-4 py-3 text-xs uppercase tracking-[0.16em] text-[#f5f0e8] opacity-70"
            >
              Checkout coming soon
            </button>
            <Link
              to="/shop"
              className="mt-4 block text-center text-xs uppercase tracking-[0.14em] text-[#5b4147] underline underline-offset-4 hover:text-[#3b0d1e]"
            >
              Continue shopping
            </Link>
          </aside>
        </div>
      </section>
    </main>
  )
}

export default Cart
