import React, { useState } from 'react';
import { Maximize2, Minimize2, Plus, SlidersHorizontal, ShoppingBag, Printer } from 'lucide-react';

function parsePriceNumber(priceStr) {
  if (!priceStr) return 0;
  const first = String(priceStr).split('/')[0].replace(/[^\d]/g, '');
  return Number(first) || 0;
}

function SectionCard({ section, onOrderItem, compact = false }) {
  if (!section) return null;
  const isPurple = section.accent === 'purple';

  return (
    <div
      style={{ backgroundColor: '#FFFFFF', color: '#111111' }}
      className="relative rounded-2xl border-2 border-[#111111] shadow-[0_6px_0_rgba(0,0,0,0.45)] overflow-hidden flex flex-col"
    >
      {/* Header Ribbon + Corner Thumbnail */}
      <div className="flex items-start justify-between gap-2 px-3 pt-2.5 pb-1.5">
        <div
          style={{
            backgroundColor: isPurple ? '#6D28D9' : '#FFE11A',
            color: isPurple ? '#FFFFFF' : '#111111',
          }}
          className="inline-block px-3 py-1 rounded-xl -rotate-2 border-2 border-[#111111] shadow-[2px_2px_0_#111111] font-serif-display font-extrabold text-xs sm:text-sm uppercase tracking-tight leading-tight"
        >
          {section.title}
        </div>
        {section.image && (
          <img
            src={section.image}
            alt={section.title}
            className={`${
              compact ? 'w-12 h-10' : 'w-16 h-12'
            } rounded-xl object-cover border border-[#111111]/15 shadow-sm shrink-0`}
          />
        )}
      </div>

      {/* Items List */}
      <div className="px-3 pb-3 pt-1 space-y-1 flex-1">
        {(section.items || []).map((item) => {
          const numericPrice = parsePriceNumber(item.price);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onOrderItem(item, section)}
              title={
                numericPrice > 0
                  ? `Ajouter "${item.name}" au panier`
                  : `Ajouter "${item.name}" (prix à confirmer)`
              }
              className="w-full group flex items-baseline justify-between gap-2 py-1 px-1.5 -mx-1.5 rounded-lg hover:bg-[#FFF6B8] transition-colors text-left cursor-pointer"
            >
              <span
                style={{ color: '#111111' }}
                className="font-bold text-[12px] sm:text-[13px] leading-snug flex items-center gap-1.5"
              >
                <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#111111] text-[#FFE11A] shrink-0">
                  <Plus className="w-2.5 h-2.5 stroke-[3]" />
                </span>
                <span>{item.name}</span>
              </span>
              {item.price && (
                <span
                  style={{ color: '#111111' }}
                  className="tabular-nums font-extrabold text-[12px] sm:text-[13px] shrink-0"
                >
                  {item.price}
                </span>
              )}
            </button>
          );
        })}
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

  // Any extra custom sections added by the owner in Admin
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
          ? 'fixed inset-0 z-50 overflow-y-auto bg-[#0B0B0B] p-2 sm:p-4'
          : 'w-full px-3 sm:px-6 lg:px-10 xl:px-14 py-6 sm:py-8'
      }
    >
      {/* Top Action Strip */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE11A] keep-dark-ink text-[#111111] text-xs font-extrabold uppercase tracking-wider">
            Standby Menu • Board 1:1
          </span>
          <span className="text-xs text-[#9B9187] hidden sm:inline">
            Cliquez sur n’importe quel plat du tableau pour l’ajouter au panier.
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onOpenAdminStandby}
            className="px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#FFE11A]" />
            <span>Éditer ce Menu</span>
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
              className="px-3.5 py-2 rounded-full bg-[#E1381F] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" /> Panier ({cartCount})
            </button>
          )}
        </div>
      </div>

      {/* =====================================================================
          1-TO-1 REPLICA OF THE LUNCH BOX POSTER MENU BOARD
         ===================================================================== */}
      <div
        style={{ backgroundColor: '#0A0A0A' }}
        className="w-full rounded-3xl overflow-hidden border-2 border-[#FFE11A]/60 shadow-2xl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* ================= COLUMN 1 (LEFT YELLOW SIDEBAR: LOGO + HERO + COMBOS) ================= */}
          <div
            style={{
              background:
                'linear-gradient(165deg, #FFE11A 0%, #FFD600 58%, #111111 58.3%, #111111 63%, #FFE11A 63.3%, #FFD600 100%)',
            }}
            className="lg:col-span-4 p-5 sm:p-6 flex flex-col justify-between gap-5 relative border-b-2 lg:border-b-0 lg:border-r-2 border-[#FFE11A]"
          >
            {/* Brand Header + Petite Restauration */}
            <div className="flex flex-col items-center text-center space-y-2.5">
              <div
                style={{ backgroundColor: '#FFFFFF' }}
                className="px-5 py-3 rounded-3xl shadow-md border-2 border-[#111111]/10"
              >
                <img
                  src="./images/lunchbox-logo-dark.png"
                  alt="LUNCH BOX Ready To Go"
                  className="h-20 sm:h-24 w-auto object-contain mx-auto"
                />
              </div>

              <span
                style={{ backgroundColor: '#111111', color: '#FFFFFF' }}
                className="inline-block px-5 py-1.5 rounded-full font-serif-display font-extrabold text-xs sm:text-sm uppercase tracking-widest -rotate-1 border-2 border-[#FFE11A] shadow"
              >
                {standbyMenu.subtitleBadge || 'PETITE RESTAURATION'}
              </span>
            </div>

            {/* Hero Platter Photo */}
            <div className="relative rounded-2xl overflow-hidden border-3 border-[#111111] shadow-xl aspect-[16/10] bg-[#111111]">
              <img
                src="./images/wraps-burger.jpg"
                alt="Lunch Box Platter"
                className="w-full h-full object-cover"
              />
            </div>

            {/* FORMULES MIDI (COMBOS) */}
            <div className="space-y-3.5 pt-1">
              <div className="text-center">
                <span
                  style={{ backgroundColor: '#FFE11A', color: '#111111' }}
                  className="inline-block px-4 py-1.5 rounded-2xl border-2 border-[#111111] shadow-[3px_3px_0_#111111] font-serif-display font-extrabold text-xl sm:text-2xl uppercase tracking-tight -rotate-1"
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
                        },
                        { title: 'FORMULES MIDI', image: './images/wraps-burger.jpg' }
                      )
                    }
                    style={{ backgroundColor: '#FFFFFF', color: '#111111' }}
                    className="w-full relative pt-5 pb-4 px-4 rounded-2xl border-3 border-[#111111] shadow-[4px_4px_0_#111111] text-left hover:bg-[#FFFDF0] transition-colors cursor-pointer min-h-[82px]"
                  >
                    <span
                      style={{ backgroundColor: '#FFE11A', color: '#111111' }}
                      className="absolute -top-3 left-3 px-3 py-0.5 rounded-xl border-2 border-[#111111] font-serif-display font-extrabold text-xs sm:text-sm uppercase -rotate-2"
                    >
                      {combo.label}
                    </span>
                    <div className="flex items-center justify-between gap-2">
                      <p
                        style={{ color: combo.description ? '#111111' : '#9CA3AF' }}
                        className="text-xs sm:text-sm font-bold leading-snug"
                      >
                        {combo.description || 'Personnalisez ce combo dans Admin → Standby Menu'}
                      </p>
                      {combo.price && (
                        <span
                          style={{ backgroundColor: '#111111', color: '#FFE11A' }}
                          className="tabular-nums px-2.5 py-1 rounded-lg font-extrabold text-xs shrink-0"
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

          {/* ================= COLUMN 2 (MIDDLE BLACK BOARD) ================= */}
          <div
            style={{ backgroundColor: '#0A0A0A' }}
            className="lg:col-span-4 p-4 sm:p-5 flex flex-col justify-between gap-3.5 border-b-2 lg:border-b-0 lg:border-r-2 border-[#FFE11A]"
          >
            {/* Row 1: Sandwichs & Wraps + (Burgers / Nuggets) */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="sm:col-span-7">
                <SectionCard section={getSection('sandwichs-wraps')} onOrderItem={onOrderItem} />
              </div>
              <div className="sm:col-span-5 flex flex-col gap-3">
                <SectionCard section={getSection('burgers')} onOrderItem={onOrderItem} compact />
                <SectionCard section={getSection('nuggets')} onOrderItem={onOrderItem} compact />
              </div>
            </div>

            {/* Row 2: Left (Spécialités, Waffles, Frites) + Right (Paninis & Samosas, Plats) */}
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

            {/* Row 3: LB NOODLES Banner Card */}
            {getSection('lb-noodles') && (
              <div
                style={{ backgroundColor: '#FFFFFF', color: '#111111' }}
                className="rounded-2xl border-2 border-[#FFE11A] p-3.5 flex items-center justify-between gap-4 shadow-lg"
              >
                <div className="flex-1 space-y-2">
                  <div
                    style={{ backgroundColor: '#6D28D9', color: '#FFFFFF' }}
                    className="inline-block px-3.5 py-1 rounded-xl -rotate-2 border-2 border-[#111111] shadow-[2px_2px_0_#111111] font-serif-display font-extrabold text-sm uppercase"
                  >
                    {getSection('lb-noodles').title}
                  </div>
                  <div className="space-y-1">
                    {getSection('lb-noodles').items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onOrderItem(item, getSection('lb-noodles'))}
                        className="w-full group flex items-baseline justify-between gap-2 py-0.5 px-1.5 -mx-1.5 rounded-lg hover:bg-[#FFF6B8] text-left cursor-pointer"
                      >
                        <span style={{ color: '#111111' }} className="font-extrabold text-xs sm:text-sm">
                          {item.name}
                        </span>
                        {item.price && (
                          <span style={{ color: '#111111' }} className="tabular-nums font-extrabold text-xs sm:text-sm">
                            {item.price}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
                <img
                  src={getSection('lb-noodles').image || './images/lb-noodles.jpg'}
                  alt="LB Noodles"
                  className="w-24 h-24 rounded-2xl object-cover border-2 border-[#111111] shadow-md shrink-0"
                />
              </div>
            )}
          </div>

          {/* ================= COLUMN 3 (RIGHT BLACK BOARD) ================= */}
          <div
            style={{ backgroundColor: '#0A0A0A' }}
            className="lg:col-span-4 p-4 sm:p-5 flex flex-col justify-between gap-3.5"
          >
            {/* Row 1: Snacks + Crêpes & Roulés */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <SectionCard section={getSection('snacks')} onOrderItem={onOrderItem} compact />
              <SectionCard section={getSection('crepes-roules')} onOrderItem={onOrderItem} compact />
            </div>

            {/* Row 2: Boissons Chaudes + Boissons Froides */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <SectionCard section={getSection('boissons-chaudes')} onOrderItem={onOrderItem} compact />
              <SectionCard section={getSection('boissons-froides')} onOrderItem={onOrderItem} compact />
            </div>

            {/* Row 3: SMOOTHIES Signature Yellow/Purple Card */}
            {getSection('smoothies') && (
              <div
                style={{ backgroundColor: '#FFE11A', color: '#111111' }}
                className="rounded-2xl border-2 border-[#111111] p-3.5 flex items-center justify-between gap-3 shadow-lg"
              >
                <div className="flex-1 space-y-2">
                  <div
                    style={{ backgroundColor: '#6D28D9', color: '#FFFFFF' }}
                    className="inline-block px-3.5 py-1 rounded-xl -rotate-2 border-2 border-[#111111] shadow-[2px_2px_0_#111111] font-serif-display font-extrabold text-sm uppercase"
                  >
                    {getSection('smoothies').title}
                  </div>
                  <div className="space-y-1">
                    {getSection('smoothies').items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onOrderItem(item, getSection('smoothies'))}
                        className="w-full flex items-baseline justify-between gap-2 py-0.5 px-1.5 -mx-1.5 rounded-lg hover:bg-white/60 text-left cursor-pointer"
                      >
                        <span style={{ color: '#111111' }} className="font-extrabold text-xs sm:text-sm">
                          {item.name}
                        </span>
                        {item.price && (
                          <span style={{ color: '#111111' }} className="tabular-nums font-extrabold text-xs sm:text-sm">
                            {item.price}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
                <img
                  src={getSection('smoothies').image || './images/lb-smoothies.jpg'}
                  alt="LB Smoothies"
                  className="w-24 h-24 rounded-2xl object-cover border-2 border-[#111111] shadow-md shrink-0"
                />
              </div>
            )}

            {/* Row 4: ICE CREAM + SCAN & DISCOVER QR */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <SectionCard section={getSection('ice-cream')} onOrderItem={onOrderItem} compact />

              <div
                style={{ backgroundColor: '#FFE11A', color: '#111111' }}
                className="rounded-2xl border-2 border-[#111111] p-3 flex items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <span
                    style={{ backgroundColor: '#111111', color: '#FFE11A' }}
                    className="inline-block px-2.5 py-0.5 rounded-lg font-serif-display font-extrabold text-[11px] uppercase"
                  >
                    {standbyMenu.qrTitle || 'SCAN & DISCOVER'}
                  </span>
                  <p style={{ color: '#111111' }} className="text-[11px] font-bold leading-tight">
                    Scannez pour commander sur votre téléphone
                  </p>
                </div>
                <div
                  style={{ backgroundColor: '#FFFFFF' }}
                  className="p-1.5 rounded-xl border-2 border-[#111111] shrink-0"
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

            {/* Poster Bottom Tagline + Compact Logo */}
            <div className="pt-2 border-t border-white/15 flex items-center justify-between gap-3">
              <p className="font-serif-display italic font-bold text-sm sm:text-base text-white">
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
