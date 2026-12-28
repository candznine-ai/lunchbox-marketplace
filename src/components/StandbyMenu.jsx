import React, { useState } from 'react';
import {
  Maximize2,
  Minimize2,
  Plus,
  SlidersHorizontal,
  ShoppingBag,
  Printer,
  Flame,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';

const ACCENT_PALETTE = {
  yellow: {
    pill: '#FFE135',
    pillText: '#14100D',
    glow: 'rgba(255, 225, 53, 0.24)',
    border: 'rgba(255, 225, 53, 0.55)',
    line: '#FFE135',
  },
  purple: {
    pill: '#A78BFA',
    pillText: '#140E21',
    glow: 'rgba(167, 139, 250, 0.26)',
    border: 'rgba(167, 139, 250, 0.58)',
    line: '#A78BFA',
  },
  crimson: {
    pill: '#F97316',
    pillText: '#140E0A',
    glow: 'rgba(249, 115, 22, 0.26)',
    border: 'rgba(249, 115, 22, 0.58)',
    line: '#F97316',
  },
  emerald: {
    pill: '#34D399',
    pillText: '#0A1611',
    glow: 'rgba(52, 211, 153, 0.24)',
    border: 'rgba(52, 211, 153, 0.55)',
    line: '#34D399',
  },
};

function MenuCategoryCard({ section, index, onOrderItem }) {
  const palette = ACCENT_PALETTE[section.accent] || ACCENT_PALETTE.yellow;
  const num = String(index + 1).padStart(2, '0');

  return (
    <section
      className="standby-section-card group rounded-3xl p-5 sm:p-6 flex flex-col justify-between backdrop-blur-md overflow-hidden"
      style={{
        '--sec-glow': palette.glow,
        '--sec-glow-border': palette.border,
      }}
    >
      {/* Top Animated Accent Hairline */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-40 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${palette.line}, transparent)`,
        }}
      />

      <div>
        {/* Category Header */}
        <div className="flex items-center justify-between gap-3 pb-4 mb-3 border-b border-white/10 group-hover:border-white/20 transition-colors">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="tabular-nums text-[11px] font-bold tracking-widest px-2 py-0.5 rounded-md border border-white/15 text-[#A8A29E] group-hover:text-[#14100D] transition-colors duration-300"
              style={{
                backgroundColor: 'transparent',
              }}
            >
              <span className="group-hover:hidden">{num}</span>
              <span
                className="hidden group-hover:inline font-extrabold"
                style={{ color: palette.pill }}
              >
                {num}
              </span>
            </span>
            <h3 className="font-serif-display font-extrabold text-lg sm:text-xl uppercase tracking-tight text-white group-hover:text-[#FFE135] transition-colors duration-300 truncate">
              {section.title}
            </h3>
          </div>

          <span
            className="w-2 h-2 rounded-full shrink-0 transition-transform duration-300 group-hover:scale-150"
            style={{ backgroundColor: palette.pill }}
          />
        </div>

        {/* Typographic Dish List — No Cluttered Pictures */}
        <div className="space-y-1">
          {(section.items || []).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOrderItem(item, section)}
              className="w-full group/row flex flex-col py-2 px-2.5 -mx-2.5 rounded-xl hover:bg-white/[0.06] transition-all duration-200 text-left cursor-pointer"
            >
              <div className="flex items-baseline justify-between gap-2 w-full">
                {/* Dish Name + Optional Badge */}
                <div className="flex items-center gap-2 min-w-0 transition-transform duration-200 group-hover/row:translate-x-1">
                  <span className="font-serif-display font-bold text-[14px] sm:text-[15px] text-[#F8F4EE] group-hover/row:text-[#FFE135] transition-colors leading-snug">
                    {item.name}
                  </span>
                  {item.badge && (
                    <span
                      style={{
                        backgroundColor:
                          item.badge === 'HOT' || item.badge === 'VIRAL'
                            ? '#E1381F'
                            : item.badge === 'CHEF' || item.badge === 'STAR'
                            ? '#7C3AED'
                            : 'rgba(255,225,53,0.18)',
                        color:
                          item.badge === 'HOT' ||
                          item.badge === 'VIRAL' ||
                          item.badge === 'CHEF' ||
                          item.badge === 'STAR'
                            ? '#FFFFFF'
                            : '#FFE135',
                      }}
                      className="px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wider shrink-0"
                    >
                      {item.badge}
                    </span>
                  )}
                </div>

                {/* Dotted Leader */}
                <span className="flex-1 border-b border-dotted border-white/15 group-hover/row:border-[#FFE135]/45 mx-1.5 min-w-[16px] transition-colors" />

                {/* Price + Subtle Hover Add Icon */}
                <div className="flex items-center gap-2 shrink-0">
                  {item.price ? (
                    <span className="tabular-nums font-bold text-xs sm:text-sm text-[#FFE135] group-hover/row:text-white transition-colors">
                      {item.price}
                    </span>
                  ) : (
                    <span className="text-[11px] font-medium text-[#78716C] italic">—</span>
                  )}
                  <span className="w-5 h-5 rounded-full bg-white/5 group-hover/row:bg-[#E1381F] text-[#A8A29E] group-hover/row:text-white flex items-center justify-center transition-all duration-200 scale-90 group-hover/row:scale-100">
                    <Plus className="w-3 h-3 stroke-[2.5]" />
                  </span>
                </div>
              </div>

              {/* Stylish Subtle Culinary Prompt */}
              {item.prompt && (
                <p className="text-[11px] text-[#9B9187] group-hover/row:text-[#D6CFC5] italic leading-snug mt-0.5 transition-all duration-200 group-hover/row:translate-x-1">
                  {item.prompt}
                </p>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function StandbyMenu({
  standbyMenu,
  onOrderItem,
  onOpenAdminStandby,
  onOpenCart,
  cartCount,
}) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const qrImageSrc = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=4&data=${encodeURIComponent(
    standbyMenu.qrUrl || 'https://candznine-ai.github.io/lunchbox-marketplace/'
  )}`;

  const sections = standbyMenu.sections || [];
  const combos = standbyMenu.combos || [];

  return (
    <div
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 overflow-y-auto bg-[#0B0908] text-white'
          : 'relative w-full min-h-screen bg-[#0B0908] text-white overflow-hidden'
      }
    >
      {/* Bespoke Atmospheric Wok-Ember Background (Pure Creative Backdrop) */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <img
          src="./images/hero-wok-grill.jpg"
          alt=""
          className="w-full h-full object-cover opacity-[0.16] scale-105 blur-[1px]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(225, 56, 31, 0.16), transparent 65%), radial-gradient(ellipse 65% 45% at 85% 90%, rgba(255, 225, 53, 0.11), transparent 60%), linear-gradient(180deg, rgba(11,9,8,0.86) 0%, rgba(11,9,8,0.95) 55%, rgba(11,9,8,0.98) 100%)',
          }}
        />
      </div>

      {/* Main Single-Page Liquid Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-8 sm:py-12 space-y-12">
        {/* Top Utility Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFE135]">
            <Flame className="w-3.5 h-3.5 text-[#E1381F] fill-current" />
            <span>Standby Menu • Édition Complète</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onOpenAdminStandby}
              className="px-4 py-2 rounded-full bg-white/8 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#FFE135]" />
              <span>Éditer le menu</span>
            </button>

            <button
              onClick={() => window.print()}
              className="hidden sm:inline-flex px-3.5 py-2 rounded-full bg-white/8 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimer</span>
            </button>

            <button
              onClick={() => setIsFullscreen((f) => !f)}
              className="px-4 py-2 rounded-full bg-[#FFE135] keep-dark-ink text-[#14100D] text-xs font-extrabold flex items-center gap-1.5 hover:brightness-105 transition-all cursor-pointer"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" /> Quitter TV
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" /> Mode Écran TV
                </>
              )}
            </button>

            {isFullscreen && (
              <button
                onClick={onOpenCart}
                className="px-4 py-2 rounded-full bg-[#E1381F] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" /> Panier ({cartCount})
              </button>
            )}
          </div>
        </div>

        {/* ================= EDITORIAL MASTHEAD ================= */}
        <header className="text-center max-w-4xl mx-auto space-y-5 py-2">
          <img
            src="./images/lunchbox-logo-light.png"
            alt="LUNCH BOX Ready To Go"
            className="h-20 sm:h-24 w-auto object-contain mx-auto drop-shadow-[0_8px_28px_rgba(255,225,53,0.18)]"
          />

          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#FFE135]/60" />
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#FFE135]">
              {standbyMenu.subtitleBadge || 'PETITE RESTAURATION'}
            </span>
            <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#FFE135]/60" />
          </div>

          <h1 className="font-serif-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-[1.02] text-white">
            La Carte <span className="italic text-[#FFE135]">Standby</span>
          </h1>

          <p className="text-sm sm:text-base text-[#C7BEB4] max-w-xl mx-auto leading-relaxed">
            {standbyMenu.footerTagline || 'Des plats savoureux pour tous les goûts !'} Touchez
            n’importe quel plat ou formule pour l’ajouter instantanément à votre panier WhatsApp.
          </p>
        </header>

        {/* ================= SIGNATURE FORMULES MIDI (3 COMBOS) ================= */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFE135]">
                <Sparkles className="w-3.5 h-3.5" /> Sélection du Chef
              </span>
              <h2 className="font-serif-display font-extrabold text-2xl sm:text-3xl text-white mt-1">
                {standbyMenu.combosTitle || 'FORMULES MIDI (COMBOS)'}
              </h2>
            </div>
            <span className="text-xs text-[#9B9187]">Cliquez sur une formule pour commander</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {combos.map((combo, idx) => (
              <button
                key={combo.id}
                type="button"
                onClick={() =>
                  onOrderItem(
                    {
                      id: combo.id,
                      name: combo.description
                        ? `${combo.label} — ${combo.description}`
                        : combo.label,
                      price: combo.price,
                    },
                    { title: 'FORMULES MIDI' }
                  )
                }
                className="standby-combo-card group rounded-3xl p-6 text-left flex flex-col justify-between gap-5 cursor-pointer"
              >
                {/* Decorative Large Watermark Number */}
                <span className="pointer-events-none absolute -top-3 right-5 font-serif-display font-extrabold text-7xl text-white/[0.04] group-hover:text-[#FFE135]/[0.1] transition-colors duration-300 select-none">
                  0{idx + 1}
                </span>

                <div className="space-y-3 relative">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#FFE135] keep-dark-ink text-[#14100D] text-[11px] font-extrabold uppercase tracking-wider">
                      {combo.label}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#9B9187] group-hover:text-[#FFE135] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <p className="font-serif-display font-bold text-lg sm:text-xl text-white leading-snug group-hover:text-[#FFF4B8] transition-colors">
                    {combo.description || 'Personnalisez cette formule dans Admin → Standby Menu'}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9B9187] group-hover:text-white transition-colors">
                    Ajouter au panier
                  </span>
                  {combo.price ? (
                    <span className="tabular-nums font-extrabold text-lg text-[#FFE135]">
                      {combo.price} FCFA
                    </span>
                  ) : (
                    <span className="text-xs text-[#78716C] italic">Prix à définir</span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ================= ALL MENU CATEGORIES — TYPOGRAPHIC BENTO GRID ================= */}
        <section className="space-y-5">
          <div className="flex items-center gap-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9B9187] shrink-0">
              Toutes les catégories ({sections.length})
            </span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {sections.map((section, idx) => (
              <MenuCategoryCard
                key={section.id}
                section={section}
                index={idx}
                onOrderItem={onOrderItem}
              />
            ))}
          </div>
        </section>

        {/* ================= CLOSING SCAN & DISCOVER BAR ================= */}
        <footer className="standby-section-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <img
              src="./images/lunchbox-logo-light.png"
              alt="LUNCH BOX"
              className="h-14 w-auto object-contain shrink-0"
            />
            <div className="sm:border-l sm:border-white/15 sm:pl-5 space-y-1">
              <p className="font-serif-display italic font-bold text-xl sm:text-2xl text-[#FFE135]">
                {standbyMenu.footerTagline || 'Des plats savoureux pour tous les goûts !'}
              </p>
              <p className="text-xs text-[#A8A29E]">
                Commande instantanée sur WhatsApp • Livraison & À emporter
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/[0.04] border border-white/10 rounded-2xl p-3.5">
            <div className="text-right space-y-0.5">
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#FFE135] keep-dark-ink text-[#14100D] text-[10px] font-extrabold uppercase tracking-wider">
                {standbyMenu.qrTitle || 'SCAN & DISCOVER'}
              </span>
              <p className="text-[11px] text-[#C7BEB4] max-w-[140px]">
                Scannez pour ouvrir le menu sur téléphone
              </p>
            </div>
            <div className="p-1.5 rounded-xl bg-white shrink-0">
              <img src={qrImageSrc} alt="QR Code Lunchbox" className="w-16 h-16 object-contain" />
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
