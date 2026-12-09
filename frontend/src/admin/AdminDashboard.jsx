import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const AdminDashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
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
        const [statsRes, usersRes] = await Promise.all([
          fetch(`${API_URL}/api/analytics`, { method: 'POST', headers }),
          fetch(`${API_URL}/api/auth/user`, { headers }),
        ])

        if (statsRes.ok) {
          setStats(await statsRes.json())
        }

        if (usersRes.ok) {
          const usersData = await usersRes.json()
          setUsers(Array.isArray(usersData) ? usersData : [])
        } else if (!statsRes.ok) {
          setError('Could not load admin analytics from the server.')
        }
      } catch {
        setError('Unable to reach backend server for admin stats.')
      } finally {
        setLoading(false)
      }
    }

    fetchAdminInfo()
  }, [user?.token])

  return (
    <main className="bg-[#3b0d1e] px-5 py-12 text-[#f5f0e8] sm:px-8">
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="border-b border-[#f5f0e8]/20 pb-6">
          <p className="text-[0.7rem] uppercase tracking-[0.34em] text-[#d8c9c1]">
            Admin Dashboard
          </p>
          <h1 className="mt-2 font-serif text-4xl italic tracking-tight">
            Admin Information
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
                      ${Number(stats.totalRevenue || 0).toFixed(2)}
                    </p>
                  </div>
                </div>
              </section>
            )}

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
                          <td className="px-4 py-3 uppercase text-xs">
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
