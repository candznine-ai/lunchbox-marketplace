import React, { useState, useEffect } from 'react';
import { Flame, Tag, Plus, Copy, Check, ArrowRight, Sparkles, Clock } from 'lucide-react';
import { formatPrice } from '../utils/format';
import { Reveal } from './ScrollEffects';

function useMidnightCountdown() {
  const getRemaining = () => {
    const now = new Date();
    const end = new Date(now);
    end.setHours(23, 59, 59, 999);
    const diff = Math.max(0, Math.floor((end - now) / 1000));
    const h = String(Math.floor(diff / 3600)).padStart(2, '0');
    const m = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
    const s = String(diff % 60).padStart(2, '0');
    return `${h}h ${m}m ${s}s`;
  };

  const [timeLeft, setTimeLeft] = useState(getRemaining);

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getRemaining()), 1000);
    return () => clearInterval(id);
  }, []);

  return timeLeft;
}

export default function DailyBanners({
  banners,
  currency = 'FCFA',
  onOrderSpecial,
  onExploreDiscount,
}) {
  const [copiedCode, setCopiedCode] = useState(false);
  const countdown = useMidnightCountdown();

  const showSpecial = banners?.special?.enabled !== false;
  const showDiscount = banners?.discount?.enabled !== false;

  if (!showSpecial && !showDiscount) return null;

  const special = banners.special;
  const discount = banners.discount;
  const savings =
    Number(special?.originalPrice) > Number(special?.price)
      ? Number(special.originalPrice) - Number(special.price)
      : 0;

  const copyPromo = async () => {
    if (!discount?.promoCode) return;
    try {
      await navigator.clipboard.writeText(discount.promoCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2400);
    } catch {}
  };

  return (
    <section className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 pt-8 sm:pt-10">
      <div
        className={`grid grid-cols-1 ${
          showSpecial && showDiscount ? 'lg:grid-cols-2' : ''
        } gap-5 lg:gap-6`}
      >
        {/* ================= BANNER 1: CHEF'S GOLD SPOTLIGHT (TODAY'S SPECIAL) ================= */}
        {showSpecial && (
          <Reveal y={22}>
            <div className="standby-combo-card group relative rounded-3xl overflow-hidden bg-[#14100D] text-white border-2 border-[#FFE135]/50 hover:border-[#FFE135] shadow-[0_20px_50px_-14px_rgba(255,225,53,0.22)] transition-all duration-300 hover:-translate-y-1.5 min-h-[265px] sm:min-h-[285px] flex flex-col justify-between">
              {/* Full-bleed Food Photo with Smooth Hover Zoom */}
              <img
                src={special.image || './images/lunchbox-rice.jpg'}
                alt={special.title}
                className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              {/* Warm golden-charcoal gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(105deg, rgba(16,12,9,0.94) 0%, rgba(16,12,9,0.72) 55%, rgba(255,200,0,0.12) 100%)',
                }}
              />

              {/* Subtle Hover Sheen Sweep */}
              <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-tr from-transparent via-[#FFE135]/10 to-transparent" />

              {/* Top Right Savings Pill */}
              {savings > 0 && (
                <div className="absolute top-4 right-4 sm:top-5 sm:right-5 px-3 py-1 rounded-full bg-[#14100D]/90 border border-[#FFE135] text-[#FFE135] text-[11px] font-extrabold tracking-wide shadow-lg">
                  Économisez {formatPrice(savings, currency)}
                </div>
              )}

              <div className="relative p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2.5 max-w-lg pr-24">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE135] keep-dark-ink text-[#14100D] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider shadow">
                      <Sparkles className="w-3 h-3" /> {special.badge || 'SPÉCIAL DU JOUR'}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#FDE68A]">
                      <span className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse" />
                      Fait minute
                    </span>
                  </div>

                  <h2 className="font-serif-display font-extrabold text-2xl sm:text-3xl leading-tight text-white drop-shadow">
                    {special.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#E7DDD2] leading-relaxed line-clamp-2">
                    {special.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                  <div className="flex items-baseline gap-2.5">
                    <span className="tabular-nums font-extrabold text-2xl sm:text-3xl text-[#FFE135] drop-shadow">
                      {formatPrice(special.price, currency)}
                    </span>
                    {savings > 0 && (
                      <span className="tabular-nums text-xs sm:text-sm text-[#A8A29E] line-through">
                        {formatPrice(special.originalPrice, currency)}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => onOrderSpecial(special)}
                    style={{ backgroundColor: '#FFE135', color: '#14100D' }}
                    className="relative overflow-hidden px-5 py-2.5 rounded-full hover:brightness-105 font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-[0_8px_24px_rgba(255,225,53,0.35)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" />
                    <span>{special.ctaLabel || 'Commander le Spécial'}</span>
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* ================= BANNER 2: CRIMSON COUPON TICKET (TODAY'S DISCOUNT) ================= */}
        {showDiscount && (
          <Reveal delay={90} y={22}>
            <div className="group relative rounded-3xl overflow-hidden bg-[#1D0906] text-white border-2 border-[#E1381F]/70 hover:border-[#FF5733] shadow-[0_20px_50px_-14px_rgba(225,56,31,0.45)] transition-all duration-300 hover:-translate-y-1.5 min-h-[265px] sm:min-h-[285px] flex flex-col justify-between">
              {/* Perforated Coupon Ticket Notches (Left & Right) */}
              <span className="pointer-events-none absolute top-1/2 -left-3.5 -translate-y-1/2 w-7 h-7 rounded-full bg-[#110E0C] border-r-2 border-[#E1381F]/60 z-20" />
              <span className="pointer-events-none absolute top-1/2 -right-3.5 -translate-y-1/2 w-7 h-7 rounded-full bg-[#110E0C] border-l-2 border-[#E1381F]/60 z-20" />

              {/* Full-bleed Sizzling Background Photo */}
              <img
                src={discount.image || './images/hero-wok-grill.jpg'}
                alt={discount.title}
                className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              {/* Vibrant Crimson-Sunset Flame Gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(110deg, rgba(130,18,8,0.94) 0%, rgba(28,10,7,0.82) 58%, rgba(225,56,31,0.45) 100%)',
                }}
              />

              {/* Giant Tilted Discount Stamp */}
              {discount.discountTag && (
                <div className="absolute top-4 right-4 sm:top-5 sm:right-6 px-4 py-1.5 rounded-2xl bg-[#FFE135] keep-dark-ink text-[#14100D] font-serif-display font-extrabold text-2xl sm:text-4xl shadow-[0_10px_28px_rgba(0,0,0,0.5)] rotate-3 group-hover:rotate-0 group-hover:scale-105 transition-all duration-300 border-2 border-[#14100D]">
                  {discount.discountTag}
                </div>
              )}

              <div className="relative z-10 p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2.5 max-w-md pr-20">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E1381F] text-white text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider shadow border border-white/20">
                      <Flame className="w-3 h-3 fill-current" /> {discount.badge || 'OFFRE DU JOUR'}
                    </span>

                    {/* Live Midnight Countdown Timer */}
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[11px] font-bold text-[#FFE135] tabular-nums">
                      <Clock className="w-3 h-3 text-[#F97316]" /> {countdown}
                    </span>
                  </div>

                  <h2 className="font-serif-display font-extrabold text-2xl sm:text-3xl leading-tight text-white drop-shadow">
                    {discount.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#F5E6E3] leading-relaxed line-clamp-2">
                    {discount.subtitle}
                  </p>
                </div>

                {/* Tactile Ticket Promo Code + CTA Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-dashed border-white/25">
                  {discount.promoCode ? (
                    <button
                      type="button"
                      onClick={copyPromo}
                      className={`px-4 py-2 rounded-xl border-2 border-dashed text-xs font-extrabold inline-flex items-center gap-2 cursor-pointer transition-all ${
                        copiedCode
                          ? 'bg-[#10B981]/25 border-[#34D399] text-[#A7F3D0] shadow-[0_0_20px_rgba(52,211,153,0.4)]'
                          : 'bg-black/60 hover:bg-black/80 border-[#FFE135] text-[#FFE135]'
                      }`}
                    >
                      <Tag className="w-3.5 h-3.5" />
                      <span className="tracking-[0.18em]">
                        {copiedCode ? 'CODE COPIÉ !' : discount.promoCode}
                      </span>
                      {copiedCode ? (
                        <Check className="w-3.5 h-3.5 text-[#34D399]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 opacity-85" />
                      )}
                    </button>
                  ) : (
                    <span />
                  )}

                  <button
                    onClick={onExploreDiscount}
                    style={{ backgroundColor: '#FFE135', color: '#14100D' }}
                    className="px-5 py-2.5 rounded-full hover:brightness-105 font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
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
