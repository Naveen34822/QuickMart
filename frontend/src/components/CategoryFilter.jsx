export default function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700/70">
            Browse Faster
          </p>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            Shop by category
          </h3>
        </div>
        <div className="hidden md:flex items-center gap-2 rounded-full bg-white/70 px-3 py-2 text-xs font-semibold text-slate-500 shadow-sm ring-1 ring-slate-200/60">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.6)]" />
          Live catalog
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2">
      {categories.map((category) => {
        const isActive = selectedCategory === category

        return (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
              isActive
                ? 'bg-[linear-gradient(135deg,#14532d,#16a34a)] text-white shadow-[0_12px_26px_rgba(22,163,74,0.28)] ring-1 ring-emerald-300/60'
                : 'bg-white/75 text-slate-700 shadow-sm ring-1 ring-slate-200/80 hover:-translate-y-0.5 hover:text-emerald-700 hover:shadow-md hover:ring-emerald-300/60'
            }`}
          >
            {category}
          </button>
        )
      })}
      </div>
    </div>
  )
}
