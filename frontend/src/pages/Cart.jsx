import { useState } from 'react'
import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import {
  addItemToCart,
  clearCart,
  decrementItemQuantity,
  removeItemFromCart,
} from '../redux/cartSlice.js'
import { useAuth } from '../context/AuthContext'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009fb7]'

const Cart = () => {
  const dispatch = useDispatch()
  const { user, isAdmin } = useAuth()
  const { items, totalAmount } = useSelector((state) => state.cart)

  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [address, setAddress] = useState({
    fullName: user?.name || '',
    street: '',
    city: '',
    postalCode: '',
    country: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [placedOrder, setPlacedOrder] = useState(null)

  const handleAddressChange = (field, value) => {
    setAddress((prev) => ({ ...prev, [field]: value }))
  }

  const handleCheckoutSubmit = async (event) => {
    event.preventDefault()
    if (!user?.token) {
      setError('Please sign in again to place your order.')
      return
    }

    setSubmitting(true)
    setError('')

    try {
      const response = await fetch(`${API_URL}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: String(item.id || item._id),
            name: item.title || item.name,
            image: item.thumbnail || item.imageUrls || '',
            category: item.category || '',
            quantity: item.quantity,
            price: Number(item.price),
          })),
          totalAmount: Number(totalAmount.toFixed(2)),
          address,
        }),
      })

      const data = await response.json()
      if (!response.ok) {
        setError(data.message || 'Could not place your order.')
        return
      }

      setPlacedOrder(data)
      setCheckoutOpen(false)
      dispatch(clearCart())
    } catch {
      setError('Unable to reach server. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (placedOrder) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-white px-5 py-16 text-[#0b132b]">
        <section className="w-full max-w-lg border border-[#e6e6ea] border-t-4 border-t-[#009fb7] bg-[#f4f4f8] p-8">
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.3em] text-[#007688]">
            Order confirmed
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight">
            Thank you for your order
          </h1>
          <p className="mt-4 text-sm text-[#3b4664]">
            Order ID:{' '}
            <span className="font-mono font-medium text-[#0b132b]">{placedOrder._id}</span>
          </p>
          <p className="mt-2 text-sm text-[#3b4664]">
            Status:{' '}
            <span className="bg-[#fed766] px-2 py-0.5 text-xs font-semibold uppercase text-[#0b132b]">
              {placedOrder.status}
            </span>
          </p>
          <p className="mt-2 text-sm text-[#3b4664]">
            Total:{' '}
            <span className="font-semibold text-[#0b132b]">
              ₹{Number(placedOrder.totalAmount || 0).toFixed(2)}
            </span>
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Link
              to="/shop"
              className={`inline-flex bg-[#fe4a49] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0b132b] transition-colors hover:bg-[#fed766] ${focusRing}`}
            >
              Continue shopping
            </Link>
            {isAdmin && (
              <Link
                to="/admin"
                className={`inline-flex border border-[#009fb7] bg-white px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#0b132b] transition-colors hover:bg-[#009fb7] ${focusRing}`}
              >
                View in Admin
              </Link>
            )}
          </div>
        </section>
      </main>
    )
  }

  if (items.length === 0) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-white px-5 py-16 text-center text-[#0b132b]">
        <section>
          <p className="mb-3 text-[0.68rem] font-medium uppercase tracking-[0.3em] text-[#007688]">
            Your basket
          </p>
          <h1 className="text-4xl font-bold tracking-tight">Your cart is empty</h1>
          <p className="mt-4 text-sm text-[#3b4664]">
            Find something you love and it will appear here.
          </p>
          <Link
            to="/shop"
            className={`mt-7 inline-flex bg-[#fe4a49] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0b132b] transition-colors hover:bg-[#fed766] ${focusRing}`}
          >
            Browse the shop
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className="min-h-[60vh] bg-white px-5 py-12 text-[#0b132b] sm:px-8 sm:py-16">
      <section className="mx-auto max-w-7xl">
        <header className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#e6e6ea] pb-7">
          <div>
            <p className="mb-3 text-[0.68rem] font-medium uppercase tracking-[0.3em] text-[#007688]">
              Your basket
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Shopping cart
            </h1>
          </div>
          <button
            type="button"
            onClick={() => dispatch(clearCart())}
            className={`cursor-pointer border border-[#fe4a49] px-4 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#0b132b] transition-colors hover:bg-[#fe4a49] ${focusRing}`}
          >
            Clear cart
          </button>
        </header>

        <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
          <ul className="flex flex-col gap-5">
            {items.map((item) => (
              <li key={item.id}>
                <article className="flex items-center justify-between border border-[#e6e6ea] bg-[#f4f4f8] p-4 text-[#0b132b] sm:p-5">
                  <div className="flex items-center gap-4 sm:gap-5">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="h-16 w-20 bg-[#e6e6ea] object-cover sm:h-24 sm:w-24"
                    />
                    <div>
                      <p className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[#007688]">
                        {item.category}
                      </p>
                      <h2 className="mt-1 text-xl font-bold tracking-tight">{item.title}</h2>
                      <p className="mt-2 text-sm text-[#3b4664]">
                        ₹{Number(item.price).toFixed(2)} each
                      </p>
                      <button
                        type="button"
                        onClick={() => dispatch(removeItemFromCart(item.id))}
                        className={`mt-3 cursor-pointer text-xs uppercase tracking-[0.12em] text-[#3b4664] underline underline-offset-4 hover:text-[#c9302f] ${focusRing}`}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <div className="inline-flex items-center border border-[#8b92a6] bg-white">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.title}`}
                        onClick={() => dispatch(decrementItemQuantity(item.id))}
                        className={`cursor-pointer px-3 py-2 text-lg leading-none hover:bg-[#009fb7] hover:text-[#0b132b] ${focusRing}`}
                      >
                        -
                      </button>
                      <span aria-live="polite" className="min-w-8 text-center text-sm">
                        {item.quantity}
                      </span>
                      {user && (
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.title}`}
                          onClick={() => dispatch(addItemToCart(item))}
                          className={`cursor-pointer px-3 py-2 text-lg leading-none hover:bg-[#009fb7] hover:text-[#0b132b] ${focusRing}`}
                        >
                          +
                        </button>
                      )}
                    </div>
                    <p className="font-semibold text-[#0b132b]">
                      ₹{(Number(item.price) * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>

          <aside className="h-fit border border-[#e6e6ea] border-t-4 border-t-[#fe4a49] bg-[#f4f4f8] p-5 text-[#0b132b] shadow-sm sm:p-6">
            <h2 className="text-2xl font-bold tracking-tight">Order summary</h2>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-[#007688]">
              {items.reduce((count, item) => count + item.quantity, 0)} items
            </p>
            <div className="mt-5 flex justify-between border-t border-[#e6e6ea] pt-4 text-sm">
              <span className="text-[#3b4664]">Subtotal</span>
              <span className="font-semibold">₹{totalAmount.toFixed(2)}</span>
            </div>

            {error && (
              <p
                role="alert"
                className="mt-4 border border-[#fe4a49] bg-[#fe4a49]/15 px-3 py-2 text-xs text-[#0b132b]"
              >
                {error}
              </p>
            )}

            {!checkoutOpen ? (
              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className={`mt-6 w-full cursor-pointer bg-[#fe4a49] px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0b132b] transition-colors hover:bg-[#fed766] ${focusRing}`}
              >
                Checkout
              </button>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="mt-5 space-y-3 border-t border-[#e6e6ea] pt-5">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#007688]">
                  Shipping Address
                </p>
                <div>
                  <label
                    htmlFor="checkout-fullName"
                    className="block text-[0.68rem] uppercase tracking-[0.12em] text-[#3b4664]"
                  >
                    Full Name
                  </label>
                  <input
                    id="checkout-fullName"
                    type="text"
                    required
                    value={address.fullName}
                    onChange={(event) => handleAddressChange('fullName', event.target.value)}
                    placeholder="Your Name"
                    className={`mt-1 w-full border border-[#8b92a6] bg-white px-3 py-2 text-sm text-[#0b132b] focus:border-[#009fb7] ${focusRing}`}
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout-street"
                    className="block text-[0.68rem] uppercase tracking-[0.12em] text-[#3b4664]"
                  >
                    Street
                  </label>
                  <input
                    id="checkout-street"
                    type="text"
                    required
                    value={address.street}
                    onChange={(event) => handleAddressChange('street', event.target.value)}
                    placeholder="Street address"
                    className={`mt-1 w-full border border-[#8b92a6] bg-white px-3 py-2 text-sm text-[#0b132b] focus:border-[#009fb7] ${focusRing}`}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="checkout-city"
                      className="block text-[0.68rem] uppercase tracking-[0.12em] text-[#3b4664]"
                    >
                      City
                    </label>
                    <input
                      id="checkout-city"
                      type="text"
                      required
                      value={address.city}
                      onChange={(event) => handleAddressChange('city', event.target.value)}
                      placeholder="City"
                      className={`mt-1 w-full border border-[#8b92a6] bg-white px-3 py-2 text-sm text-[#0b132b] focus:border-[#009fb7] ${focusRing}`}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-postalCode"
                      className="block text-[0.68rem] uppercase tracking-[0.12em] text-[#3b4664]"
                    >
                      Postal Code
                    </label>
                    <input
                      id="checkout-postalCode"
                      type="text"
                      required
                      value={address.postalCode}
                      onChange={(event) => handleAddressChange('postalCode', event.target.value)}
                      placeholder="Postal code"
                      className={`mt-1 w-full border border-[#8b92a6] bg-white px-3 py-2 text-sm text-[#0b132b] focus:border-[#009fb7] ${focusRing}`}
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="checkout-country"
                    className="block text-[0.68rem] uppercase tracking-[0.12em] text-[#3b4664]"
                  >
                    Country
                  </label>
                  <input
                    id="checkout-country"
                    type="text"
                    required
                    value={address.country}
                    onChange={(event) => handleAddressChange('country', event.target.value)}
                    placeholder="Country"
                    className={`mt-1 w-full border border-[#8b92a6] bg-white px-3 py-2 text-sm text-[#0b132b] focus:border-[#009fb7] ${focusRing}`}
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className={`mt-2 w-full cursor-pointer bg-[#fe4a49] px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0b132b] transition-colors hover:bg-[#fed766] disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
                >
                  {submitting ? 'Placing order...' : 'Place order'}
                </button>
              </form>
            )}

            <Link
              to="/shop"
              className={`mt-4 block text-center text-xs uppercase tracking-[0.14em] text-[#3b4664] underline underline-offset-4 hover:text-[#007688] ${focusRing}`}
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
