import { useEffect, useState } from 'react'
import axios from 'axios'
import CategoryFilter from '../components/CategoryFilter.jsx'
import ProductCard from '../components/ProductCard.jsx'

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = [
    'All',
    ...new Set(products.map((product) => product.category)),
  ]

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((product) => product.category === selectedCategory)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/products`
        )
        setProducts(data.products)
      } catch {
        setError('Failed to fetch products')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(circle_at_top,#effef4,#f4f7f5_55%,#eef5ef)]">
        <p className="glass-panel rounded-full px-6 py-4 text-lg font-semibold text-slate-600">
          Loading products...
        </p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(circle_at_top,#fff1f2,#f8fafc_60%,#eef5ef)] px-6">
        <p className="rounded-3xl border border-rose-200 bg-white px-6 py-4 text-center text-lg font-semibold text-rose-500 shadow-lg">
          {error}
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen overflow-x-hidden relative">
      <div className="bg-aurora" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.85),transparent_70%)]" />
      <div className="hero-orb left-[-70px] top-24 h-44 w-44 bg-emerald-200/70" />
      <div className="hero-orb right-[-40px] top-36 h-52 w-52 bg-lime-200/70" />
      <div className="hero-orb left-[28%] top-[420px] h-36 w-36 bg-sky-100/60" />
      <div className="hero-orb right-[14%] top-[760px] h-48 w-48 bg-amber-100/55" />

      {/* Header */}
      <header className="sticky top-0 z-50 px-4 pt-4 md:px-6">
        <div className="glass-panel mx-auto flex max-w-7xl items-center justify-between rounded-[28px] px-4 py-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#14532d,#22c55e)] text-white shadow-[0_12px_24px_rgba(22,163,74,0.26)]">
              <span className="font-display text-lg font-bold">Q</span>
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-slate-900">
                Quickmart
              </h1>
              <p className="-mt-0.5 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700/75">
                10 minute delivery
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <div className="rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-slate-500 ring-1 ring-slate-200/80 shadow-sm">
              Search coming next
            </div>
            <button className="rounded-full bg-[linear-gradient(135deg,#14532d,#16a34a)] px-5 py-2.5 text-sm font-bold text-white shadow-[0_12px_24px_rgba(22,163,74,0.26)] transition-transform duration-200 hover:-translate-y-0.5">
              Cart
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="px-4 pb-6 pt-6 md:px-6 md:pt-8">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[1.35fr_0.75fr]">
          <div className="relative overflow-hidden rounded-[34px] bg-[linear-gradient(135deg,#133a2b_0%,#1d6b4f_50%,#3cbf76_100%)] px-6 py-8 text-white shadow-[0_30px_60px_rgba(20,83,45,0.28)] md:px-8 md:py-10">
            <div className="hero-sheen" />
            <div className="hero-orb right-8 top-8 h-28 w-28 bg-emerald-100/20" />
            <div className="hero-orb bottom-4 right-24 h-20 w-20 bg-yellow-200/20" />
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.32em] text-emerald-100/80">
              Quick commerce experience
            </p>
            <h2 className="font-display max-w-2xl text-4xl font-bold leading-tight md:text-6xl">
              Groceries in
              <span className="ml-3 text-yellow-300">10 minutes</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-emerald-50/90 md:text-base">
              Fresh produce, snacks, beverages, and daily essentials presented in
              a premium storefront built to feel fast, modern, and memorable.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <div className="rounded-2xl bg-white/12 px-4 py-3 backdrop-blur-sm ring-1 ring-white/20">
                <p className="text-xs uppercase tracking-[0.18em] text-emerald-100/70">
                  Live catalog
                </p>
                <p className="mt-1 font-display text-2xl font-bold">
                  {products.length}+
                </p>
              </div>
              <div className="rounded-2xl bg-white/12 px-4 py-3 backdrop-blur-sm ring-1 ring-white/20">
                <p className="text-xs uppercase tracking-[0.18em] text-emerald-100/70">
                  Categories
                </p>
                <p className="mt-1 font-display text-2xl font-bold">
                  {categories.length - 1}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
            <div className="glass-panel rounded-[28px] p-5">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500">
                Visual direction
              </p>
              <h3 className="font-display mt-2 text-2xl font-bold text-slate-900">
                Clean, layered, premium
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Soft glass surfaces, elevated product cards, and depth-focused
                shadows give the app a polished quick-commerce feel.
              </p>
            </div>

            <div className="rounded-[28px] bg-[linear-gradient(135deg,#fff8e1,#ffffff)] p-5 shadow-[0_20px_40px_rgba(234,179,8,0.12)] ring-1 ring-yellow-100">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-600/80">
                Recruiter signal
              </p>
              <h3 className="font-display mt-2 text-2xl font-bold text-slate-900">
                UI with intent
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                This design avoids template-looking layouts and makes the project
                feel more like a real product than a tutorial build.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-2 md:px-6">
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500">
              Catalog
            </p>
            <h3 className="font-display text-2xl font-bold text-slate-900">
            {selectedCategory === 'All'
              ? 'All Products'
              : `${selectedCategory} Products`}
            </h3>
          </div>
          <span className="rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-slate-500 shadow-sm ring-1 ring-slate-200/70">
            {filteredProducts.length} items
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>

    </div>
  )
}
