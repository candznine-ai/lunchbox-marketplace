import React from 'react';
import { Plus, Clock, Flame, Zap } from 'lucide-react';
import { formatPrice } from '../utils/format';

export default function ProductCard({ item, currency, onInspect, onQuickAdd, cartQty }) {
  const hasVariants = item.variants && item.variants.length > 0;
  const displayPrice = hasVariants
    ? Math.min(...item.variants.map((v) => Number(v.price) || 0))
    : item.price;

  const isReady = item.section === 'ready-to-go';

  return (
    <article className="washi-card washi-card-hover rounded-2xl overflow-hidden flex flex-col bg-white group">
      {/* Large, Mouthwatering Food Photo */}
      <div
        onClick={() => onInspect(item)}
        className="relative aspect-[16/11] overflow-hidden bg-[#1C1612] cursor-pointer"
      >
        <img
          src={item.image || './images/lunchbox-rice.jpg'}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
          loading="lazy"
        />

        {/* Warm Appetizing Vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120D0A]/75 via-transparent to-[#120D0A]/25" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          {item.badge ? (
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm ${
                isReady ? 'bg-[#FFE135] text-[#171310]' : 'bg-[#E1381F] text-white'
              }`}
            >
              {isReady ? <Zap className="w-2.5 h-2.5 fill-current" /> : <Flame className="w-2.5 h-2.5 fill-current" />}
              {item.badge}
            </span>
          ) : (
            <span />
          )}

          {item.prepTime && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#171310]/80 backdrop-blur-md text-[11px] font-semibold text-white">
              <Clock className="w-3 h-3 text-[#FBBF24]" />
              {item.prepTime}
            </span>
          )}
        </div>

        {/* Bottom Overlay: Price + Cart Badge */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
          <div className="px-3 py-1 rounded-xl bg-[#171310]/85 backdrop-blur-md border border-white/15">
            {hasVariants && (
              <span className="block text-[9px] font-semibold uppercase tracking-wider text-[#FDE68A] leading-none mb-0.5">
                Dès
              </span>
            )}
            <span className="tabular-nums font-extrabold text-sm text-white">
              {formatPrice(displayPrice, currency)}
            </span>
          </div>

          {cartQty > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-[#FFE135] text-[#171310] text-[11px] font-extrabold shadow-md">
              {cartQty} au panier
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          <h3
            onClick={() => onInspect(item)}
            className="font-serif-display font-bold text-xl leading-snug text-[#171310] cursor-pointer group-hover:text-[#E1381F] transition-colors"
          >
            {item.name}
          </h3>

          <p className="text-xs text-[#57534E] line-clamp-2 leading-relaxed">
            {item.description}
          </p>

          {/* Contains / Ingredients Pills */}
          {item.contains && item.contains.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-1">
              {item.contains.slice(0, 3).map((ing, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-md bg-[#FBF8F3] border border-[#EAE2D5] text-[11px] font-medium text-[#57534E]"
                >
                  {ing}
                </span>
              ))}
              {item.contains.length > 3 && (
                <button
                  onClick={() => onInspect(item)}
                  className="px-1.5 py-0.5 text-[11px] font-bold text-[#E1381F] hover:underline cursor-pointer"
                >
                  +{item.contains.length - 3}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Action Row */}
        <div className="pt-2.5 border-t border-[#F0E9DC] flex items-center justify-between gap-2">
          <button
            onClick={() => onInspect(item)}
            className="text-xs font-semibold text-[#78716C] hover:text-[#171310] transition-colors cursor-pointer"
          >
            Ingrédients & infos
          </button>

          <button
            onClick={() => (hasVariants ? onInspect(item) : onQuickAdd(item))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#171310] hover:bg-[#E1381F] text-white text-xs font-bold transition-colors shadow-xs cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{hasVariants ? 'Choisir' : 'Commander'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
