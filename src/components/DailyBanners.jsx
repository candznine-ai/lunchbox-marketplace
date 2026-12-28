import React, { useState } from 'react';
import { Flame, Tag, Plus, Copy, Check, ArrowRight, Sparkles } from 'lucide-react';
import { formatPrice } from '../utils/format';
import { Reveal } from './ScrollEffects';

export default function DailyBanners({
  banners,
  currency = 'FCFA',
  onOrderSpecial,
  onExploreDiscount,
}) {
  const [copiedCode, setCopiedCode] = useState(false);

  const showSpecial = banners?.special?.enabled !== false;
  const showDiscount = banners?.discount?.enabled !== false;

  if (!showSpecial && !showDiscount) return null;

  const special = banners.special;
  const discount = banners.discount;

  const copyPromo = async () => {
    if (!discount?.promoCode) return;
    try {
      await navigator.clipboard.writeText(discount.promoCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2200);
    } catch {}
  };

  return (
    <section className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 pt-8 sm:pt-10">
      <div
        className={`grid grid-cols-1 ${
          showSpecial && showDiscount ? 'lg:grid-cols-2' : ''
        } gap-5 lg:gap-6`}
      >
        {/* ================= BANNER 1: TODAY'S SPECIAL ================= */}
        {showSpecial && (
          <Reveal y={22}>
            <div className="group relative rounded-3xl overflow-hidden bg-[#14100D] text-white border border-[#FFE135]/35 hover:border-[#FFE135]/80 shadow-[0_18px_44px_-14px_rgba(0,0,0,0.65)] transition-all duration-300 hover:-translate-y-1 min-h-[250px] sm:min-h-[270px] flex flex-col justify-between">
              {/* Juicy Background Photo with Smooth Hover Zoom */}
              <img
                src={special.image || './images/lunchbox-rice.jpg'}
                alt={special.title}
                className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-108 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#120D0A]/95 via-[#120D0A]/75 to-[#120D0A]/25" />

              <div className="relative p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2.5 max-w-lg">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE135] keep-dark-ink text-[#14100D] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider shadow">
                      <Sparkles className="w-3 h-3" /> {special.badge || 'SPÉCIAL DU JOUR'}
                    </span>
                    <span className="text-[11px] font-semibold text-[#FDE68A]">
                      Quantité limitée aujourd’hui
                    </span>
                  </div>

                  <h2 className="font-serif-display font-extrabold text-2xl sm:text-3xl leading-tight text-white drop-shadow">
                    {special.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#E2D9CE] leading-relaxed line-clamp-2">
                    {special.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="tabular-nums font-extrabold text-xl sm:text-2xl text-[#FFE135]">
                      {formatPrice(special.price, currency)}
                    </span>
                    {Number(special.originalPrice) > Number(special.price) && (
                      <span className="tabular-nums text-xs sm:text-sm text-[#A8A29E] line-through">
                        {formatPrice(special.originalPrice, currency)}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => onOrderSpecial(special)}
                    className="px-5 py-2.5 rounded-full bg-[#FFE135] hover:bg-[#FFD400] keep-dark-ink text-[#14100D] font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-lg transition-transform active:scale-95 cursor-pointer"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" />
                    <span>{special.ctaLabel || 'Commander le Spécial'}</span>
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* ================= BANNER 2: TODAY'S DISCOUNT ================= */}
        {showDiscount && (
          <Reveal delay={90} y={22}>
            <div className="group relative rounded-3xl overflow-hidden bg-[#180C0A] text-white border border-[#E1381F]/45 hover:border-[#E1381F]/90 shadow-[0_18px_44px_-14px_rgba(225,56,31,0.35)] transition-all duration-300 hover:-translate-y-1 min-h-[250px] sm:min-h-[270px] flex flex-col justify-between">
              {/* Juicy Sizzling Background Photo with Smooth Hover Zoom */}
              <img
                src={discount.image || './images/hero-wok-grill.jpg'}
                alt={discount.title}
                className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-108 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1A0B08]/95 via-[#1A0B08]/78 to-[#E1381F]/25" />

              {/* Big Floating Discount Stamp */}
              {discount.discountTag && (
                <div className="absolute top-4 right-4 sm:top-5 sm:right-5 px-3.5 py-1.5 rounded-2xl bg-[#E1381F] text-white font-serif-display font-extrabold text-2xl sm:text-3xl shadow-xl rotate-3 group-hover:rotate-0 transition-transform duration-300 border border-white/20">
                  {discount.discountTag}
                </div>
              )}

              <div className="relative p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2.5 max-w-md pr-16">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E1381F] text-white text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider shadow">
                    <Flame className="w-3 h-3 fill-current" /> {discount.badge || 'OFFRE DU JOUR'}
                  </span>

                  <h2 className="font-serif-display font-extrabold text-2xl sm:text-3xl leading-tight text-white drop-shadow">
                    {discount.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#E7DDD8] leading-relaxed line-clamp-2">
                    {discount.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  {discount.promoCode ? (
                    <button
                      type="button"
                      onClick={copyPromo}
                      className="px-3.5 py-2 rounded-xl bg-black/55 hover:bg-black/75 border border-dashed border-[#FFE135]/70 text-xs font-bold text-[#FFE135] inline-flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <Tag className="w-3.5 h-3.5" />
                      <span className="tracking-widest font-extrabold">{discount.promoCode}</span>
                      {copiedCode ? (
                        <Check className="w-3.5 h-3.5 text-[#34D399]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 opacity-80" />
                      )}
                    </button>
                  ) : (
                    <span />
                  )}

                  <button
                    onClick={onExploreDiscount}
                    className="px-5 py-2.5 rounded-full bg-white hover:bg-[#FFE135] keep-dark-ink text-[#14100D] font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-lg transition-colors cursor-pointer"
                  >
                    <span>{discount.ctaLabel || 'Profiter de l’offre'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
