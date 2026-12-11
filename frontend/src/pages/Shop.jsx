import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useAuth } from '../context/AuthContext'
import { addItemToCart } from '../redux/cartSlice.js'

const Shop = () => {
    const dispatch = useDispatch()
    const { user } = useAuth()
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('https://dummyjson.com/products')
                const data = await response.json()
                setProducts(data.products)
            } catch (error) {
                console.log(error)
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [])

    if (loading) {
        return (
            <main className="flex min-h-[60vh] items-center justify-center bg-white px-5 text-[#0b132b]">
                <div role="status" className="flex items-center gap-3">
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#e6e6ea] border-t-[#009fb7]" />
                    <span className="text-sm uppercase tracking-[0.18em] text-[#3b4664]">Loading products</span>
                </div>
            </main>
        )
    }

    return (
        <main className="min-h-[60vh] bg-white px-5 py-12 text-[#0b132b] sm:px-8 sm:py-16">
            <section className="mx-auto max-w-7xl">
                <header className="mb-10 border-b border-[#e6e6ea] pb-7 sm:mb-12 sm:flex sm:items-end sm:justify-between">
                    <div>
                        <p className="mb-3 text-[0.68rem] font-medium uppercase tracking-[0.34em] text-[#007688]">
                            Find your next favorite
                        </p>
                        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                            The shop
                        </h1>
                    </div>
                    <p className="mt-4 text-sm text-[#3b4664] sm:mt-0">
                        A considered collection for everyday living.
                    </p>
                </header>

                <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {products.map(product => (
                        <li key={product.id} className="min-w-0">
                            <article className="group flex h-full flex-col overflow-hidden border border-[#e6e6ea] bg-[#f4f4f8] text-[#0b132b] transition-transform duration-300 hover:-translate-y-1 hover:border-[#009fb7]">
                                <div className="aspect-[4/3] overflow-hidden bg-[#e6e6ea]">
                                    <img
                                        src={product.thumbnail}
                                        alt={product.title}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="flex flex-1 flex-col p-5">
                                    <p className="mb-2 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#007688]">
                                        {product.category}
                                    </p>
                                    <h2 className="text-xl font-bold leading-snug tracking-tight text-[#0b132b]">
                                        {product.title}
                                    </h2>
                                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#3b4664]">
                                        {product.description}
                                    </p>
                                    <p className="mt-auto pt-5 text-base font-semibold text-[#0b132b]">
                                        ₹{product.price}
                                    </p>
                                    {user && (
                                        <button
                                            type="button"
                                            onClick={() => dispatch(addItemToCart(product))}
                                            className="mt-4 w-full cursor-pointer bg-[#fe4a49] px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0b132b] transition-colors hover:bg-[#fed766] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009fb7]"
                                        >
                                            Add to cart
                                        </button>
                                    )}
                                </div>
                            </article>
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    )
}

export default Shop
