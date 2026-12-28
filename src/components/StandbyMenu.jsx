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
} from 'lucide-react';

const ACCENT_STYLES = {
  yellow: { bg: '#FFE11A', text: '#111111', glow: 'rgba(255,225,26,0.22)' },
  purple: { bg: '#7C3AED', text: '#FFFFFF', glow: 'rgba(124,58,237,0.28)' },
  crimson: { bg: '#E1381F', text: '#FFFFFF', glow: 'rgba(225,56,31,0.28)' },
  emerald: { bg: '#10B981', text: '#0B130E', glow: 'rgba(16,185,129,0.25)' },
};

function DishRow({ item, section, onOrderItem, darkCard = false }) {
  return (
    <button
      type="button"
      onClick={() => onOrderItem(item, section)}
      className={`w-full group flex items-center gap-2.5 py-1.5 px-2 -mx-2 rounded-xl transition-all text-left cursor-pointer ${
        darkCard ? 'hover:bg-white/10' : 'hover:bg-[#FFF7C2]'
      }`}
    >
      {/* Optional Per-Dish Thumbnail Picture */}
      {item.image && (
        <img
          src={item.image}
          alt={item.name}
          className="w-10 h-10 rounded-xl object-cover border border-black/15 shadow-sm shrink-0 group-hover:scale-105 transition-transform"
        />
      )}

      {/* Dish Name + Stylish Prompt + Badge */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span
            style={{ color: darkCard ? '#FFFFFF' : '#12100E' }}
            className="font-serif-display font-extrabold text-[13px] sm:text-[14px] leading-tight tracking-tight"
          >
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
                    : '#FFE11A',
                color:
                  item.badge === 'HOT' ||
                  item.badge === 'VIRAL' ||
                  item.badge === 'CHEF' ||
                  item.badge === 'STAR'
                    ? '#FFFFFF'
                    : '#111111',
              }}
              className="px-1.5 py-0.2 rounded-md text-[9px] font-extrabold uppercase tracking-wider leading-tight"
            >
              {item.badge}
            </span>
          )}
        </div>

        {item.prompt && (
          <p
            style={{ color: darkCard ? '#D6CFC5' : '#6B6258' }}
            className="text-[11px] italic leading-snug line-clamp-1 mt-0.5"
          >
            {item.prompt}
          </p>
        )}
      </div>

      {/* Dotted Leader + Price + Hover Add Icon */}
      <div className="flex items-center gap-1.5 shrink-0">
        {item.price && (
          <span
            style={{
              backgroundColor: darkCard ? '#FFE11A' : '#14110F',
              color: darkCard ? '#111111' : '#FFE11A',
            }}
            className="tabular-nums px-2 py-0.5 rounded-lg font-extrabold text-[11px] sm:text-xs shadow-xs"
          >
            {item.price}
          </span>
        )}
        <span className="opacity-0 group-hover:opacity-100 transition-opacity w-5 h-5 rounded-full bg-[#E1381F] text-white flex items-center justify-center">
          <Plus className="w-3 h-3 stroke-[3]" />
        </span>
      </div>
    </button>
  );
}

function SectionCard({ section, onOrderItem, compact = false }) {
  if (!section) return null;
  const accent = ACCENT_STYLES[section.accent] || ACCENT_STYLES.yellow;

  return (
    <div
      style={{
        background: 'linear-gradient(180deg, #FFFFFF 0%, #FFFDF7 100%)',
        color: '#111111',
        boxShadow: `0 10px 26px -10px ${accent.glow}, 0 4px 0 #111111`,
      }}
      className="relative rounded-2xl border-2 border-[#111111] overflow-hidden flex flex-col"
    >
      {/* Subtle Top Decorative Strip */}
      <div
        style={{ backgroundColor: accent.bg }}
        className="h-1.5 w-full opacity-90"
      />

      {/* Header Ribbon + Section Graphic Photo */}
      <div className="flex items-center justify-between gap-2 px-3.5 pt-3 pb-2">
        <div
          style={{ backgroundColor: accent.bg, color: accent.text }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl -rotate-1 border-2 border-[#111111] shadow-[2px_2px_0_#111111] font-serif-display font-extrabold text-xs sm:text-sm uppercase tracking-tight"
        >
          <Sparkles className="w-3 h-3 shrink-0" />
          <span>{section.title}</span>
        </div>

        {section.image && (
          <img
            src={section.image}
            alt={section.title}
            className={`${
              compact ? 'w-13 h-11' : 'w-16 h-12'
            } rounded-xl object-cover border-2 border-[#111111]/15 shadow-md shrink-0`}
          />
        )}
      </div>

      {/* Dish Rows */}
      <div className="px-3.5 pb-3.5 pt-0.5 space-y-1 flex-1 divide-y divide-[#111111]/8">
        {(section.items || []).map((item) => (
          <DishRow key={item.id} item={item} section={section} onOrderItem={onOrderItem} />
        ))}
      </div>
    </div>
  );
}

export default function StandbyMenu({
  standbyMenu,
  onOrderItem,
  onOpenAdminStandby,
  onOpenCart,
  cartCount,
}) {
  const [isStandbyFullscreen, setIsStandbyFullscreen] = useState(false);

  const getSection = (id) => (standbyMenu.sections || []).find((s) => s.id === id);

  const coreIds = new Set([
    'sandwichs-wraps',
    'burgers',
    'nuggets',
    'specialites',
    'paninis-samosas',
    'waffles',
    'frites',
    'plats',
    'lb-noodles',
    'snacks',
    'crepes-roules',
    'boissons-chaudes',
    'boissons-froides',
    'smoothies',
    'ice-cream',
  ]);
  const extraSections = (standbyMenu.sections || []).filter((s) => !coreIds.has(s.id));

  const qrImageSrc = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=4&data=${encodeURIComponent(
    standbyMenu.qrUrl || 'https://candznine-ai.github.io/lunchbox-marketplace/'
  )}`;

  return (
    <div
      className={
        isStandbyFullscreen
          ? 'fixed inset-0 z-50 overflow-y-auto bg-[#080706] p-2 sm:p-4'
          : 'w-full px-3 sm:px-6 lg:px-10 xl:px-14 py-6 sm:py-8'
      }
    >
      {/* Top Action Strip */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE11A] keep-dark-ink text-[#111111] text-xs font-extrabold uppercase tracking-wider shadow-sm">
            <Flame className="w-3.5 h-3.5 fill-current" /> Standby Menu • Live Board
          </span>
          <span className="text-xs text-[#9B9187] hidden sm:inline">
            Cliquez sur un plat ou combo pour commander directement.
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onOpenAdminStandby}
            className="px-4 py-2 rounded-full bg-[#E1381F] hover:bg-[#C92F19] text-white text-xs font-bold flex items-center gap-1.5 shadow-md cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Éditer le Standby Menu</span>
          </button>

          <button
            onClick={() => window.print()}
            className="hidden sm:inline-flex px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Imprimer</span>
          </button>

          <button
            onClick={() => setIsStandbyFullscreen((f) => !f)}
            className="px-3.5 py-2 rounded-full bg-[#FFE11A] keep-dark-ink text-[#111111] text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
          >
            {isStandbyFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" /> Quitter Plein Écran
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" /> Mode Écran TV
              </>
            )}
          </button>

          {isStandbyFullscreen && (
            <button
              onClick={onOpenCart}
              className="px-3.5 py-2 rounded-full bg-[#1C1917] text-[#FFE11A] border border-[#FFE11A]/40 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" /> Panier ({cartCount})
            </button>
          )}
        </div>
      </div>

      {/* =====================================================================
          ENHANCED 1-TO-1 GRAPHIC STANDBY MENU BOARD
         ===================================================================== */}
      <div
        style={{
          backgroundColor: '#0B0908',
          backgroundImage:
            'radial-gradient(circle at 18% 12%, rgba(255,225,26,0.12), transparent 36%), radial-gradient(circle at 82% 85%, rgba(124,58,237,0.16), transparent 40%)',
        }}
        className="w-full rounded-3xl overflow-hidden border-2 border-[#FFE11A]/75 shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
      >
        {/* Top Street-Food Checkered Graphic Accent Bar */}
        <div
          className="h-2.5 w-full"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #FFE11A 0 18px, #111111 18px 36px)',
          }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* ================= COLUMN 1 (LEFT GRAPHIC SIDEBAR: LOGO + HERO + COMBOS) ================= */}
          <div
            style={{
              background:
                'linear-gradient(160deg, #FFE11A 0%, #FFC800 50%, #14110F 50.4%, #14110F 55%, #FFE11A 55.4%, #FFD000 100%)',
            }}
            className="lg:col-span-4 p-5 sm:p-6 flex flex-col justify-between gap-5 relative border-b-2 lg:border-b-0 lg:border-r-2 border-[#FFE11A]"
          >
            {/* Brand Header + Petite Restauration */}
            <div className="flex flex-col items-center text-center space-y-2.5">
              <div
                style={{ backgroundColor: '#FFFFFF' }}
                className="px-6 py-3 rounded-3xl shadow-[0_10px_25px_rgba(0,0,0,0.2)] border-2 border-[#111111]"
              >
                <img
                  src="./images/lunchbox-logo-dark.png"
                  alt="LUNCH BOX Ready To Go"
                  className="h-20 sm:h-24 w-auto object-contain mx-auto"
                />
              </div>

              <span
                style={{ backgroundColor: '#111111', color: '#FFE11A' }}
                className="inline-flex items-center gap-1.5 px-5 py-1.5 rounded-full font-serif-display font-extrabold text-xs sm:text-sm uppercase tracking-widest -rotate-1 border-2 border-[#FFE11A] shadow-lg"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {standbyMenu.subtitleBadge || 'PETITE RESTAURATION'}
              </span>
            </div>

            {/* Editable Hero Platter Visual with Graphic Caption */}
            <div className="relative rounded-2xl overflow-hidden border-3 border-[#111111] shadow-[0_14px_30px_rgba(0,0,0,0.45)] aspect-[16/10] bg-[#111111] group">
              <img
                src={standbyMenu.heroImage || './images/wraps-burger.jpg'}
                alt="Lunch Box Signature Platter"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              {standbyMenu.heroCaption && (
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#FFE11A] text-[#111111] font-extrabold text-[11px] uppercase tracking-wider shadow">
                    {standbyMenu.heroCaption}
                  </span>
                </div>
              )}
            </div>

            {/* FORMULES MIDI (COMBOS) */}
            <div className="space-y-3.5 pt-1">
              <div className="text-center">
                <span
                  style={{ backgroundColor: '#111111', color: '#FFE11A' }}
                  className="inline-block px-5 py-1.5 rounded-2xl border-2 border-[#FFE11A] shadow-[4px_4px_0_rgba(0,0,0,0.45)] font-serif-display font-extrabold text-xl sm:text-2xl uppercase tracking-tight -rotate-1"
                >
                  {standbyMenu.combosTitle || 'FORMULES MIDI (COMBOS)'}
                </span>
              </div>

              <div className="space-y-3">
                {(standbyMenu.combos || []).map((combo) => (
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
                    style={{ backgroundColor: '#FFFFFF', color: '#111111' }}
                    className="w-full group relative pt-5 pb-3.5 px-3.5 rounded-2xl border-3 border-[#111111] shadow-[4px_4px_0_#111111] text-left hover:bg-[#FFFDF0] transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span
                      style={{ backgroundColor: '#FFE11A', color: '#111111' }}
                      className="absolute -top-3 left-3 px-3 py-0.5 rounded-xl border-2 border-[#111111] font-serif-display font-extrabold text-xs uppercase -rotate-2 shadow-xs"
                    >
                      {combo.label}
                    </span>

                    <div className="flex items-center gap-3">
                      {combo.image && (
                        <img
                          src={combo.image}
                          alt={combo.label}
                          className="w-13 h-13 rounded-xl object-cover border border-[#111111]/20 shrink-0"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <p
                          style={{ color: combo.description ? '#111111' : '#9CA3AF' }}
                          className="font-serif-display font-extrabold text-xs sm:text-sm leading-snug"
                        >
                          {combo.description || 'Personnalisez ce combo dans Admin → Standby Menu'}
                        </p>
                      </div>
                      {combo.price && (
                        <span
                          style={{ backgroundColor: '#111111', color: '#FFE11A' }}
                          className="tabular-nums px-2.5 py-1 rounded-xl font-extrabold text-xs shrink-0"
                        >
                          {combo.price}
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ================= COLUMN 2 (MIDDLE GRAPHIC BOARD) ================= */}
          <div className="lg:col-span-4 p-4 sm:p-5 flex flex-col justify-between gap-3.5 border-b-2 lg:border-b-0 lg:border-r-2 border-[#FFE11A]/60">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="sm:col-span-7">
                <SectionCard section={getSection('sandwichs-wraps')} onOrderItem={onOrderItem} />
              </div>
              <div className="sm:col-span-5 flex flex-col gap-3">
                <SectionCard section={getSection('burgers')} onOrderItem={onOrderItem} compact />
                <SectionCard section={getSection('nuggets')} onOrderItem={onOrderItem} compact />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="sm:col-span-5 flex flex-col gap-3">
                <SectionCard section={getSection('specialites')} onOrderItem={onOrderItem} compact />
                <SectionCard section={getSection('waffles')} onOrderItem={onOrderItem} compact />
                <SectionCard section={getSection('frites')} onOrderItem={onOrderItem} compact />
              </div>
              <div className="sm:col-span-7 flex flex-col gap-3">
                <SectionCard section={getSection('paninis-samosas')} onOrderItem={onOrderItem} />
                <SectionCard section={getSection('plats')} onOrderItem={onOrderItem} />
              </div>
            </div>

            {/* LB NOODLES Dark Signature Spotlight Card */}
            {getSection('lb-noodles') && (
              <div
                style={{
                  background: 'linear-gradient(135deg, #1E142B 0%, #120D18 100%)',
                  boxShadow: '0 10px 30px rgba(124,58,237,0.35)',
                }}
                className="rounded-2xl border-2 border-[#A78BFA] p-4 flex items-center justify-between gap-4"
              >
                <div className="flex-1 space-y-2">
                  <div
                    style={{ backgroundColor: '#7C3AED', color: '#FFFFFF' }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-xl -rotate-2 border-2 border-white/25 font-serif-display font-extrabold text-sm uppercase shadow"
                  >
                    <Flame className="w-3.5 h-3.5 text-[#FFE11A] fill-current" />
                    {getSection('lb-noodles').title}
                  </div>
                  <div className="space-y-1">
                    {getSection('lb-noodles').items.map((item) => (
                      <DishRow
                        key={item.id}
                        item={item}
                        section={getSection('lb-noodles')}
                        onOrderItem={onOrderItem}
                        darkCard
                      />
                    ))}
                  </div>
                </div>
                {getSection('lb-noodles').image && (
                  <img
                    src={getSection('lb-noodles').image}
                    alt="LB Noodles"
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-[#FFE11A] shadow-xl shrink-0"
                  />
                )}
              </div>
            )}
          </div>

          {/* ================= COLUMN 3 (RIGHT GRAPHIC BOARD) ================= */}
          <div className="lg:col-span-4 p-4 sm:p-5 flex flex-col justify-between gap-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <SectionCard section={getSection('snacks')} onOrderItem={onOrderItem} compact />
              <SectionCard section={getSection('crepes-roules')} onOrderItem={onOrderItem} compact />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <SectionCard section={getSection('boissons-chaudes')} onOrderItem={onOrderItem} compact />
              <SectionCard section={getSection('boissons-froides')} onOrderItem={onOrderItem} compact />
            </div>

            {/* SMOOTHIES Signature Vibrant Spotlight Card */}
            {getSection('smoothies') && (
              <div
                style={{
                  background: 'linear-gradient(135deg, #FFE11A 0%, #FFB800 100%)',
                  color: '#111111',
                }}
                className="rounded-2xl border-2 border-[#111111] p-4 flex items-center justify-between gap-3 shadow-[0_10px_28px_rgba(255,225,26,0.28)]"
              >
                <div className="flex-1 space-y-2">
                  <div
                    style={{ backgroundColor: '#7C3AED', color: '#FFFFFF' }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-xl -rotate-2 border-2 border-[#111111] shadow-[2px_2px_0_#111111] font-serif-display font-extrabold text-sm uppercase"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#FFE11A]" />
                    {getSection('smoothies').title}
                  </div>
                  <div className="space-y-1">
                    {getSection('smoothies').items.map((item) => (
                      <DishRow
                        key={item.id}
                        item={item}
                        section={getSection('smoothies')}
                        onOrderItem={onOrderItem}
                      />
                    ))}
                  </div>
                </div>
                {getSection('smoothies').image && (
                  <img
                    src={getSection('smoothies').image}
                    alt="LB Smoothies"
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-[#111111] shadow-lg shrink-0"
                  />
                )}
              </div>
            )}

            {/* ICE CREAM + SCAN & DISCOVER QR */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <SectionCard section={getSection('ice-cream')} onOrderItem={onOrderItem} compact />

              <div
                style={{
                  background: 'linear-gradient(135deg, #FFE11A 0%, #FFD000 100%)',
                  color: '#111111',
                }}
                className="rounded-2xl border-2 border-[#111111] p-3.5 flex items-center justify-between gap-3 shadow-lg"
              >
                <div className="space-y-1.5">
                  <span
                    style={{ backgroundColor: '#111111', color: '#FFE11A' }}
                    className="inline-block px-2.5 py-0.5 rounded-lg font-serif-display font-extrabold text-[11px] uppercase tracking-wide"
                  >
                    {standbyMenu.qrTitle || 'SCAN & DISCOVER'}
                  </span>
                  <p style={{ color: '#111111' }} className="text-[11px] font-bold leading-snug">
                    Scannez pour commander en 30s sur mobile
                  </p>
                </div>
                <div
                  style={{ backgroundColor: '#FFFFFF' }}
                  className="p-1.5 rounded-xl border-2 border-[#111111] shadow shrink-0"
                >
                  <img
                    src={qrImageSrc}
                    alt="QR Code Lunchbox"
                    className="w-16 h-16 object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Extra custom sections added by owner from Admin */}
            {extraSections.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {extraSections.map((sec) => (
                  <SectionCard key={sec.id} section={sec} onOrderItem={onOrderItem} compact />
                ))}
              </div>
            )}

            {/* Poster Bottom Tagline + Transparent Logo */}
            <div className="pt-2.5 border-t border-white/15 flex items-center justify-between gap-3">
              <p className="font-serif-display italic font-bold text-sm sm:text-base text-[#FFE11A]">
                {standbyMenu.footerTagline || 'Des plats savoureux pour tous les goûts !'}
              </p>
              <img
                src="./images/lunchbox-logo-light.png"
                alt="LUNCH BOX"
                className="h-9 w-auto object-contain shrink-0"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
