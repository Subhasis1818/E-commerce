import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const ORDER_STATUS_OPTIONS = [
  { value: 'order received', label: 'Order Received' },
  { value: 'shipped', label: 'Shipped' },
  { value: 'delivered', label: 'Delivered' },
]

const AdminDashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [orders, setOrders] = useState([])
  const [updatingOrderId, setUpdatingOrderId] = useState(null)
  const [orderFeedback, setOrderFeedback] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user?.token) {
      setLoading(false)
      return
    }

    const fetchAdminInfo = async () => {
      setLoading(true)
      setError('')
      const headers = { Authorization: `Bearer ${user.token}` }

      try {
        const [statsRes, usersRes, ordersRes] = await Promise.all([
          fetch(`${API_URL}/api/analytics`, { method: 'POST', headers }),
          fetch(`${API_URL}/api/auth/user`, { headers }),
          fetch(`${API_URL}/api/orders`, { headers }),
        ])

        if (statsRes.ok) {
          setStats(await statsRes.json())
        }

        if (usersRes.ok) {
          const usersData = await usersRes.json()
          setUsers(Array.isArray(usersData) ? usersData : [])
        }

        if (ordersRes.ok) {
          const ordersData = await ordersRes.json()
          setOrders(Array.isArray(ordersData) ? ordersData : [])
        } else if (!statsRes.ok && !usersRes.ok) {
          setError('Could not load admin data from the server.')
        }
      } catch {
        setError('Unable to reach backend server for admin data.')
      } finally {
        setLoading(false)
      }
    }

    fetchAdminInfo()
  }, [user?.token])

  const handleStatusChange = async (orderId, newStatus) => {
    if (!user?.token) return
    setUpdatingOrderId(orderId)
    setOrderFeedback('')
    setError('')

    try {
      const response = await fetch(`${API_URL}/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      })

      const data = await response.json()
      if (!response.ok) {
        setError(data.message || 'Failed to update order status.')
        return
      }

      setOrders((prevOrders) =>
        prevOrders.map((order) => (order._id === orderId ? data : order)),
      )
      setOrderFeedback(`Order ${orderId} updated to "${newStatus}".`)
    } catch {
      setError('Unable to update order status. Please try again.')
    } finally {
      setUpdatingOrderId(null)
    }
  }

  return (
    <main className="bg-[#3b0d1e] px-5 py-12 text-[#f5f0e8] sm:px-8">
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="border-b border-[#f5f0e8]/20 pb-6">
          <p className="text-[0.7rem] uppercase tracking-[0.34em] text-[#d8c9c1]">
            Admin Dashboard
          </p>
          <h1 className="mt-2 font-serif text-4xl italic tracking-tight">
            Admin Information &amp; Orders
          </h1>
        </div>

        <section
          aria-labelledby="admin-profile-heading"
          className="border border-[#f5f0e8]/20 p-6"
        >
          <h2
            id="admin-profile-heading"
            className="font-serif text-xl italic text-[#f5f0e8]"
          >
            Signed-in Admin
          </h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-[#d8c9c1]">
                Name
              </dt>
              <dd className="mt-1 text-sm">{user?.name}</dd>
            </div>
            <div>
              <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-[#d8c9c1]">
                Email
              </dt>
              <dd className="mt-1 text-sm">{user?.email}</dd>
            </div>
            <div>
              <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-[#d8c9c1]">
                Role
              </dt>
              <dd className="mt-1 text-sm uppercase">{user?.role}</dd>
            </div>
            <div>
              <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-[#d8c9c1]">
                User ID
              </dt>
              <dd className="mt-1 break-all font-mono text-xs text-[#e5dcd5]/80">
                {user?.id || user?._id}
              </dd>
            </div>
          </dl>
        </section>

        {error && (
          <p
            role="alert"
            className="border border-red-300/40 bg-red-950/40 px-4 py-3 text-sm text-red-200"
          >
            {error}
          </p>
        )}

        {orderFeedback && (
          <p
            role="status"
            className="border border-[#d8c9c1]/40 bg-[#59172d] px-4 py-3 text-sm text-[#f5f0e8]"
          >
            {orderFeedback}
          </p>
        )}

        {loading ? (
          <p className="text-sm uppercase tracking-[0.16em] text-[#d8c9c1]">
            Loading admin data...
          </p>
        ) : (
          <>
            {stats && (
              <section aria-labelledby="store-stats-heading">
                <h2
                  id="store-stats-heading"
                  className="mb-4 font-serif text-xl italic"
                >
                  Store Overview
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="border border-[#f5f0e8]/20 p-5">
                    <p className="text-[0.68rem] uppercase tracking-[0.16em] text-[#d8c9c1]">
                      Total Users
                    </p>
                    <p className="mt-2 font-serif text-3xl">{stats.totalUsers}</p>
                  </div>
                  <div className="border border-[#f5f0e8]/20 p-5">
                    <p className="text-[0.68rem] uppercase tracking-[0.16em] text-[#d8c9c1]">
                      Total Orders
                    </p>
                    <p className="mt-2 font-serif text-3xl">{stats.totalOrders}</p>
                  </div>
                  <div className="border border-[#f5f0e8]/20 p-5">
                    <p className="text-[0.68rem] uppercase tracking-[0.16em] text-[#d8c9c1]">
                      Total Products
                    </p>
                    <p className="mt-2 font-serif text-3xl">{stats.totalProducts}</p>
                  </div>
                  <div className="border border-[#f5f0e8]/20 p-5">
                    <p className="text-[0.68rem] uppercase tracking-[0.16em] text-[#d8c9c1]">
                      Total Revenue
                    </p>
                    <p className="mt-2 font-serif text-3xl">
                      ₹{Number(stats.totalRevenue || 0).toFixed(2)}
                    </p>
                  </div>
                </div>
              </section>
            )}

            <section aria-labelledby="ordered-products-heading">
              <h2
                id="ordered-products-heading"
                className="mb-4 font-serif text-xl italic"
              >
                All Orders &amp; Ordered Products ({orders.length})
              </h2>

              {orders.length === 0 ? (
                <div className="border border-[#f5f0e8]/20 p-6 text-sm text-[#e5dcd5]/80">
                  No orders have been placed yet.
                </div>
              ) : (
                <div className="space-y-6">
                  {orders.map((order) => (
                    <article
                      key={order._id}
                      className="border border-[#f5f0e8]/20 p-6"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#f5f0e8]/15 pb-4">
                        <div className="space-y-1">
                          <p className="text-[0.68rem] uppercase tracking-[0.16em] text-[#d8c9c1]">
                            Order ID:{' '}
                            <span className="font-mono text-[#f5f0e8]">
                              {order._id}
                            </span>
                          </p>
                          <p className="text-sm">
                            Customer:{' '}
                            {order.user?.name || order.address?.fullName || 'Customer'}{' '}
                            {order.user?.email ? `(${order.user.email})` : ''}
                          </p>
                          {order.address && (
                            <p className="text-xs text-[#e5dcd5]/75">
                              Ship to: {order.address.fullName}, {order.address.street},{' '}
                              {order.address.city} {order.address.postalCode},{' '}
                              {order.address.country}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-4">
                          <div className="text-right">
                            <p className="text-[0.68rem] uppercase tracking-[0.16em] text-[#d8c9c1]">
                              Total
                            </p>
                            <p className="font-serif text-xl">
                              ₹{Number(order.totalAmount || 0).toFixed(2)}
                            </p>
                          </div>

                          <div>
                            <label
                              htmlFor={`order-status-${order._id}`}
                              className="block text-[0.65rem] uppercase tracking-[0.16em] text-[#d8c9c1]"
                            >
                              Order Status
                            </label>
                            <select
                              id={`order-status-${order._id}`}
                              value={order.status}
                              disabled={updatingOrderId === order._id}
                              onChange={(event) =>
                                handleStatusChange(order._id, event.target.value)
                              }
                              className="mt-1 cursor-pointer border border-[#d8c9c1]/60 bg-[#3b0d1e] px-3 py-2 text-xs uppercase tracking-[0.12em] text-[#f5f0e8] outline-none focus:border-[#f5f0e8] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                              {order.status === 'pending' && (
                                <option value="pending" disabled>
                                  Pending
                                </option>
                              )}
                              {ORDER_STATUS_OPTIONS.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4">
                        <p className="mb-3 text-[0.68rem] uppercase tracking-[0.16em] text-[#d8c9c1]">
                          Ordered Products ({order.items?.length || 0})
                        </p>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-sm">
                            <thead className="border-b border-[#f5f0e8]/15 text-[0.65rem] uppercase tracking-[0.14em] text-[#d8c9c1]">
                              <tr>
                                <th className="py-2 pr-4">Product</th>
                                <th className="py-2 pr-4">Category</th>
                                <th className="py-2 pr-4">Qty</th>
                                <th className="py-2 pr-4">Unit Price</th>
                                <th className="py-2">Subtotal</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#f5f0e8]/10">
                              {(order.items || []).map((item, index) => {
                                const product =
                                  typeof item.productId === 'object' &&
                                  item.productId !== null
                                    ? item.productId
                                    : null

                                return (
                                  <tr key={item._id || `${order._id}-${index}`}>
                                    <td className="py-3 pr-4">
                                      <div className="flex items-center gap-3">
                                        {product?.imageUrls && (
                                          <img
                                            src={product.imageUrls}
                                            alt={product.name || 'Ordered product'}
                                            className="h-10 w-10 border border-[#f5f0e8]/20 object-cover"
                                          />
                                        )}
                                        <span>
                                          {product?.name ||
                                            `Product (${String(item.productId || '')})`}
                                        </span>
                                      </div>
                                    </td>
                                    <td className="py-3 pr-4 text-xs uppercase text-[#e5dcd5]/75">
                                      {product?.category || '—'}
                                    </td>
                                    <td className="py-3 pr-4">{item.quantity}</td>
                                    <td className="py-3 pr-4">
                                      ₹{Number(item.price || 0).toFixed(2)}
                                    </td>
                                    <td className="py-3">
                                      ₹
                                      {(
                                        Number(item.price || 0) *
                                        Number(item.quantity || 0)
                                      ).toFixed(2)}
                                    </td>
                                  </tr>
                                )
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>

            {users.length > 0 && (
              <section aria-labelledby="users-list-heading">
                <h2
                  id="users-list-heading"
                  className="mb-4 font-serif text-xl italic"
                >
                  Registered Accounts ({users.length})
                </h2>
                <div className="overflow-x-auto border border-[#f5f0e8]/20">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[#f5f0e8]/20 text-[0.68rem] uppercase tracking-[0.14em] text-[#d8c9c1]">
                      <tr>
                        <th className="px-4 py-3">Name</th>
                        <th className="px-4 py-3">Email</th>
                        <th className="px-4 py-3">Role</th>
                        <th className="px-4 py-3">Verified</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#f5f0e8]/10">
                      {users.map((account) => (
                        <tr key={account._id}>
                          <td className="px-4 py-3">{account.name}</td>
                          <td className="px-4 py-3 text-[#e5dcd5]/80">
                            {account.email}
                          </td>
                          <td className="px-4 py-3 text-xs uppercase">
                            {account.role}
                          </td>
                          <td className="px-4 py-3 text-xs">
                            {account.verified ? 'Yes' : 'No'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </main>
  )
}

export default AdminDashboard
