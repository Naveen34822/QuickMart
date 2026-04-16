export default function ProductCard({ product }) {
  const discount =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) * 100
        )
      : 0;

  return (
    <div className="product-card-3d group relative overflow-hidden rounded-[28px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(244,251,246,0.95))] shadow-[0_18px_45px_rgba(15,23,42,0.10)] float-in">
      <div className="pointer-events-none absolute inset-x-5 top-0 h-20 rounded-b-[30px] bg-[radial-gradient(circle,rgba(74,222,128,0.22),transparent_70%)]" />

      {/* Image */}
      <div className="relative h-44 overflow-hidden rounded-[24px] bg-[linear-gradient(180deg,#f7fff8,#ecf7ef)] m-3 shadow-inner">
        {discount > 0 && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-[linear-gradient(135deg,#166534,#22c55e)] px-2.5 py-1 text-[10px] font-bold tracking-wide text-white shadow-[0_12px_24px_rgba(22,163,74,0.3)]">
            {discount}% OFF
          </span>
        )}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.85),transparent_45%)]" />
        <img
          src={product.image}
          alt={product.name}
          className="product-image-tilt h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />
      </div>

      {/* Info */}
      <div className="px-4 pb-4 pt-1">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-700/60">
              {product.category}
            </p>
            <p className="font-semibold text-[15px] text-slate-900 leading-tight">
          {product.name}
            </p>
          </div>
        </div>
        <p className="mb-4 text-xs font-medium text-slate-400">
          {product.quantity}
        </p>

        <div className="flex items-center justify-between rounded-2xl bg-white/75 px-3 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-slate-100">
          <div className="flex flex-col">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Price
            </span>
            <div className="mt-1">
              <span className="font-display text-lg font-bold text-slate-900">
                ₹{product.price}
              </span>
              {product.originalPrice > product.price && (
                <span className="ml-2 text-xs font-medium text-slate-400 line-through">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>
          </div>
          <button className="rounded-2xl bg-[linear-gradient(135deg,#14532d,#16a34a)] px-4 py-2 text-xs font-bold tracking-wide text-white shadow-[0_10px_20px_rgba(22,163,74,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_24px_rgba(22,163,74,0.34)]">
            ADD
          </button>
        </div>
      </div>
    </div>
  );
}
