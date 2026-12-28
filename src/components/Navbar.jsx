import React from 'react';
import { ShoppingBag, SlidersHorizontal, UtensilsCrossed, Sun, Moon, LayoutGrid } from 'lucide-react';
import { formatPrice } from '../utils/format';
import { ScrollProgressBar } from './ScrollEffects';

export default function Navbar({
  view,
  setView,
  activeSection,
  onSelectSection,
  cartCount,
  cartSubtotal,
  onOpenCart,
  draftCount,
  settings,
  theme,
  onToggleTheme,
}) {
  return (
    <header className="sticky top-0 z-40 bg-[#171310]/95 backdrop-blur-md border-b border-white/10 text-[#FBF8F3]">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
        {/* Authentic Transparent LUNCH BOX Logo */}
        <button
          onClick={() => {
            setView('store');
            onSelectSection('all');
          }}
          className="flex items-center gap-3 text-left group cursor-pointer shrink-0"
        >
          <img
            src="./images/lunchbox-logo-light.png"
            alt={settings.restaurantName}
            className="h-9 sm:h-12 w-auto object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
          />
          <div className="hidden sm:block pl-3 border-l border-white/15">
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full ${
                  settings.isOpen
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                    : 'bg-red-500/20 text-red-300 border border-red-400/30'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    settings.isOpen ? 'bg-emerald-400' : 'bg-red-400'
                  }`}
                />
                {settings.isOpen ? 'Ouvert' : 'Fermé'}
              </span>
            </div>
            <p className="text-[11px] font-medium text-[#D6CFC5] tracking-wider uppercase mt-1">
              Wok • Grill • Ready To Go
            </p>
          </div>
        </button>

        {/* Center Still Navigation (No moving ticker) */}
        {(view === 'store' || view === 'standby') && (
          <nav className="hidden lg:flex items-center gap-1 bg-white/8 p-1 rounded-full border border-white/10">
            {[
              { id: 'all', label: 'Toute la Carte' },
              { id: 'ready-to-go', label: '01 · Ready To Go' },
              { id: 'heavy-food', label: '02 · Heavy Food' },
            ].map((nav) => {
              const active = view === 'store' && activeSection === nav.id;
              return (
                <button
                  key={nav.id}
                  onClick={() => {
                    setView('store');
                    onSelectSection(nav.id);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                    active
                      ? 'bg-[#E1381F] text-white shadow-sm'
                      : 'text-[#D6CFC5] hover:text-white'
                  }`}
                >
                  {nav.label}
                </button>
              );
            })}
            <button
              onClick={() => setView('standby')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all flex items-center gap-1.5 cursor-pointer ${
                view === 'standby'
                  ? 'bg-[#FFE135] keep-dark-ink text-[#171310] shadow-sm'
                  : 'text-[#FFE135] hover:bg-white/10'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Standby Menu</span>
            </button>
          </nav>
        )}

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Light / Dark Mode Toggle */}
          <button
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
            aria-label={theme === 'dark' ? 'Activer le mode clair' : 'Activer le mode sombre'}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[#FFE135] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Store / Standby / Admin Switcher */}
          <div className="flex items-center bg-white/8 p-1 rounded-full border border-white/10">
            <button
              onClick={() => setView('store')}
              style={view === 'store' ? { backgroundColor: '#FAF8F4', color: '#171310' } : undefined}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                view === 'store' ? '' : 'text-[#D6CFC5] hover:text-white'
              }`}
            >
              <UtensilsCrossed className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Menu</span>
            </button>
            <button
              onClick={() => setView('standby')}
              style={view === 'standby' ? { backgroundColor: '#FFE135', color: '#171310' } : undefined}
              className={`lg:hidden flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                view === 'standby' ? '' : 'text-[#FFE135] hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">Standby</span>
            </button>
            <button
              onClick={() => setView('admin')}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                view === 'admin'
                  ? 'bg-[#FFE135] keep-dark-ink text-[#171310]'
                  : 'text-[#D6CFC5] hover:text-white'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Admin</span>
              {draftCount > 0 && (
                <span className="px-1.5 py-0.2 bg-[#E1381F] text-white text-[10px] font-bold rounded-full">
                  {draftCount}
                </span>
              )}
            </button>
          </div>

          {/* Cart Button */}
          {(view === 'store' || view === 'standby') && (
            <button
              onClick={onOpenCart}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-[#E1381F] hover:bg-[#C92F19] text-white text-xs font-semibold transition-colors shadow-md cursor-pointer"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 min-w-[17px] h-[17px] px-1 flex items-center justify-center rounded-full bg-[#FFE135] text-[#171310] text-[10px] font-extrabold">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline tabular-nums">
                {cartCount > 0 ? formatPrice(cartSubtotal, settings.currency) : 'Panier'}
              </span>
            </button>
          )}
        </div>
      </div>
      <ScrollProgressBar />
    </header>
  );
}
