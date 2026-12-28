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
    glow: 'rgba(255, 225, 53, 0.26)',
    border: 'rgba(255, 225, 53, 0.6)',
    line: '#FFE135',
  },
  purple: {
    pill: '#A78BFA',
    pillText: '#140E21',
    glow: 'rgba(167, 139, 250, 0.28)',
    border: 'rgba(167, 139, 250, 0.6)',
    line: '#A78BFA',
  },
  crimson: {
    pill: '#F97316',
    pillText: '#140E0A',
    glow: 'rgba(249, 115, 22, 0.28)',
    border: 'rgba(249, 115, 22, 0.6)',
    line: '#F97316',
  },
  emerald: {
    pill: '#34D399',
    pillText: '#0A1611',
    glow: 'rgba(52, 211, 153, 0.26)',
    border: 'rgba(52, 211, 153, 0.6)',
    line: '#34D399',
  },
};

function MenuCategoryCard({ section, index, onOrderItem }) {
  const palette = ACCENT_PALETTE[section.accent] || ACCENT_PALETTE.yellow;
  const num = String(index + 1).padStart(2, '0');
  const cardPhoto = section.image || './images/hero-wok-grill.jpg';

  return (
    <section
      className="standby-section-card group rounded-3xl flex flex-col justify-between backdrop-blur-md overflow-hidden"
      style={{
        '--sec-glow': palette.glow,
        '--sec-glow-border': palette.border,
      }}
    >
      {/* Top Juicy Food Photo Header with Smooth Hover Zoom */}
      <div className="relative h-36 sm:h-40 w-full overflow-hidden bg-[#14100D]">
        <img
          src={cardPhoto}
          alt={section.title}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        {/* Smoky gradient melting seamlessly into the obsidian card body */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#130F0C] via-[#130F0C]/55 to-black/20" />

        {/* Top Animated Accent Hairline */}
        <div
          className="absolute top-0 left-0 right-0 h-[2.5px] opacity-60 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `linear-gradient(90deg, transparent, ${palette.line}, transparent)`,
          }}
        />

        {/* Floating Section Number Badge */}
        <div className="absolute top-3 left-3.5 flex items-center gap-2">
          <span
            style={{ backgroundColor: palette.pill, color: palette.pillText }}
            className="tabular-nums px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-widest shadow-md"
          >
            {num}
          </span>
        </div>

        {/* Category Title Floating Cleanly Over Bottom of Photo */}
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
          <h3 className="font-serif-display font-extrabold text-xl sm:text-2xl uppercase tracking-tight text-white group-hover:text-[#FFE135] transition-colors duration-300 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            {section.title}
          </h3>
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0 mb-1.5 transition-transform duration-300 group-hover:scale-150 shadow"
            style={{ backgroundColor: palette.pill }}
          />
        </div>
      </div>

      {/* Dish List Body */}
      <div className="p-4 sm:p-5 pt-3 flex-1 space-y-1">
        {(section.items || []).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onOrderItem(item, section)}
            className="w-full group/row flex flex-col py-2 px-2.5 -mx-2.5 rounded-xl hover:bg-white/[0.07] transition-all duration-200 text-left cursor-pointer"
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
              <span className="flex-1 border-b border-dotted border-white/15 group-hover/row:border-[#FFE135]/50 mx-1.5 min-w-[14px] transition-colors" />

              {/* Price + Hover Add Icon */}
              <div className="flex items-center gap-2 shrink-0">
                {item.price ? (
                  <span className="tabular-nums font-bold text-xs sm:text-sm text-[#FFE135] group-hover/row:text-white transition-colors">
                    {item.price}
                  </span>
                ) : (
                  <span className="text-[11px] font-medium text-[#78716C] italic">—</span>
                )}
                <span className="w-5 h-5 rounded-full bg-white/8 group-hover/row:bg-[#E1381F] text-[#A8A29E] group-hover/row:text-white flex items-center justify-center transition-all duration-200 scale-90 group-hover/row:scale-100">
                  <Plus className="w-3 h-3 stroke-[2.5]" />
                </span>
              </div>
            </div>

            {item.prompt && (
              <p className="text-[11px] text-[#9B9187] group-hover/row:text-[#D6CFC5] italic leading-snug mt-0.5 transition-all duration-200 group-hover/row:translate-x-1">
                {item.prompt}
              </p>
            )}
          </button>
        ))}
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
      {/* Bespoke Atmospheric Asian Charcoal Grill & Steaming Wok Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <img
          src={standbyMenu.backdropImage || './images/banner-heavy-food.jpg'}
          alt=""
          className="w-full h-full object-cover opacity-[0.28] scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 85% 55% at 50% 0%, rgba(225, 56, 31, 0.22), transparent 65%), radial-gradient(ellipse 70% 50% at 85% 92%, rgba(255, 225, 53, 0.14), transparent 60%), linear-gradient(180deg, rgba(11,9,8,0.72) 0%, rgba(11,9,8,0.88) 45%, rgba(11,9,8,0.95) 100%)',
          }}
        />
      </div>

      {/* Main Single-Page Liquid Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-8 sm:py-12 space-y-12">
        {/* Top Utility Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFE135]">
            <Flame className="w-3.5 h-3.5 text-[#E1381F] fill-current" />
            <span>Standby Menu • Édition Complète</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onOpenAdminStandby}
              className="px-4 py-2 rounded-full bg-black/50 hover:bg-white/15 backdrop-blur-md border border-white/15 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#FFE135]" />
              <span>Éditer le menu</span>
            </button>

            <button
              onClick={() => window.print()}
              className="hidden sm:inline-flex px-3.5 py-2 rounded-full bg-black/50 hover:bg-white/15 backdrop-blur-md border border-white/15 text-xs font-semibold text-white items-center gap-1.5 transition-colors cursor-pointer"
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
            className="h-20 sm:h-24 w-auto object-contain mx-auto drop-shadow-[0_10px_30px_rgba(255,225,53,0.22)]"
          />

          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#FFE135]/70" />
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#FFE135]">
              {standbyMenu.subtitleBadge || 'PETITE RESTAURATION'}
            </span>
            <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#FFE135]/70" />
          </div>

          <h1 className="font-serif-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-[1.02] text-white drop-shadow">
            La Carte <span className="italic text-[#FFE135]">Standby</span>
          </h1>

          <p className="text-sm sm:text-base text-[#E2D9CE] max-w-xl mx-auto leading-relaxed">
            {standbyMenu.footerTagline || 'Des plats savoureux pour tous les goûts !'} Touchez
            n’importe quel plat ou formule pour l’ajouter instantanément à votre panier WhatsApp.
          </p>
        </header>

        {/* ================= SIGNATURE FORMULES MIDI (3 COMBOS WITH JUICY PHOTOS) ================= */}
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
            <span className="text-xs text-[#C7BEB4]">Cliquez sur une formule pour commander</span>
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
                      image: combo.image,
                    },
                    { title: 'FORMULES MIDI', image: combo.image || './images/wraps-burger.jpg' }
                  )
                }
                className="standby-combo-card group rounded-3xl text-left flex flex-col justify-between cursor-pointer"
              >
                {/* Juicy Combo Photo Strip */}
                <div className="relative h-36 w-full overflow-hidden bg-[#14100D]">
                  <img
                    src={combo.image || './images/wraps-burger.jpg'}
                    alt={combo.label}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#16110D] via-[#16110D]/40 to-transparent" />
                  <div className="absolute top-3 left-4 right-4 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#FFE135] keep-dark-ink text-[#14100D] text-[11px] font-extrabold uppercase tracking-wider shadow-md">
                      {combo.label}
                    </span>
                    <span className="w-7 h-7 rounded-full bg-black/50 backdrop-blur-md border border-white/15 flex items-center justify-center text-white group-hover:bg-[#FFE135] group-hover:text-[#14100D] transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                  <span className="pointer-events-none absolute bottom-1 right-4 font-serif-display font-extrabold text-5xl text-white/15 group-hover:text-[#FFE135]/30 transition-colors">
                    0{idx + 1}
                  </span>
                </div>

                {/* Combo Copy & Price */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <p className="font-serif-display font-bold text-base sm:text-lg text-white leading-snug group-hover:text-[#FFF4B8] transition-colors">
                    {combo.description || 'Personnalisez cette formule dans Admin → Standby Menu'}
                  </p>

                  <div className="pt-3.5 border-t border-white/10 flex items-center justify-between">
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
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ================= ALL MENU CATEGORIES — JUICY PHOTO CARDS GRID ================= */}
        <section className="space-y-5">
          <div className="flex items-center gap-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C7BEB4] shrink-0">
              Toutes les catégories ({sections.length})
            </span>
            <div className="h-px flex-1 bg-white/15" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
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
