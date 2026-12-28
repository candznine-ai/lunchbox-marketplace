import React from 'react';
import { Search, Clock, ArrowRight, Flame, Zap, X } from 'lucide-react';
import { ParallaxImage, Reveal } from './ScrollEffects';
import SearchResultsDropdown from './SearchResultsDropdown';

export default function HeroSection({
  searchQuery,
  setSearchQuery,
  isSearchDocked = false,
  searchResults = [],
  onSelectSearchItem,
  onQuickAddSearchItem,
  onSearchSubmit,
  resultCount,
  settings,
  activeSection,
  onSelectSection,
  readyCount,
  heavyCount,
}) {
  return (
    <section className="relative bg-[#14100D] text-white overflow-x-clip">
      {/* Full-Bleed Sizzling Asian Wok Fire & Charcoal Grill Background with Smooth Parallax */}
      <div className="absolute inset-0">
        <ParallaxImage
          src="./images/hero-wok-grill.jpg"
          alt="Sizzling Asian Wok & Charcoal Grill"
          speed={0.22}
        />
        {/* Rich smoky appetite-enhancing gradient overlay: dark on left for crisp readability, glowing firelight on right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#120D0A]/92 via-[#120D0A]/72 to-[#120D0A]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120D0A] via-transparent to-[#120D0A]/40" />
      </div>

      <div className="relative w-full px-4 sm:px-6 lg:px-10 xl:px-14 pt-10 pb-12 sm:pt-16 sm:pb-16">
        {/* Top Hero Content */}
        <Reveal y={22} className="max-w-3xl space-y-4 sm:space-y-5">
          {/* Authentic Transparent Brand Logo + Kitchen Badge */}
          <div className="flex flex-wrap items-center gap-4">
            <img
              src="./images/lunchbox-logo-light.png"
              alt={settings.restaurantName}
              className="h-16 sm:h-20 w-auto object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.6)]"
            />
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/15 text-xs font-semibold text-[#FDE68A]">
              <Flame className="w-3.5 h-3.5 text-[#F97316]" />
              <span>Wok Flambé • Grillades • Service Express</span>
            </div>
          </div>

          <h1 className="font-serif-display font-bold text-4xl sm:text-6xl leading-[1.03] tracking-tight text-white drop-shadow-sm">
            Saisi au Wok.{' '}
            <span className="italic text-[#FBBF24]">Grillé à la Flamme.</span>{' '}
            Servi Brûlant.
          </h1>

          <p className="text-sm sm:text-base text-[#E7E0D6] leading-relaxed max-w-xl">
            {settings.subtitle} Des nouilles sautées fumantes, du riz sauté à la viande, des wraps
            fondants et des bouchées croustillantes prêtes à emporter.
          </p>

          {/* Fixed High-Contrast Search Input (disappears smoothly the instant 3D header search docks) */}
          <form
            id="hero-search-anchor"
            onSubmit={(e) => {
              e.preventDefault();
              if (onSearchSubmit) onSearchSubmit();
            }}
            className={`pt-1 max-w-xl transition-all duration-200 ${
              isSearchDocked
                ? 'opacity-0 scale-95 pointer-events-none select-none'
                : 'opacity-100 scale-100'
            }`}
          >
            <div className="relative group">
              <Search className="w-4 h-4 text-[#FFE135] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher LB Noodles, Lunch Box Riz, Wrap, Smoothie..."
                style={{ backgroundColor: 'rgba(20, 16, 13, 0.88)', color: '#FFFFFF' }}
                className="w-full pl-11 pr-28 py-3.5 rounded-2xl border border-white/20 focus:border-[#FFE135] placeholder:text-[#A8A29E] text-sm font-medium shadow-2xl backdrop-blur-md focus:outline-none transition-colors"
              />
              {searchQuery ? (
                <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onSearchSubmit && onSearchSubmit()}
                    style={{ backgroundColor: '#FFE135', color: '#14100D' }}
                    className="px-2.5 py-1 rounded-xl text-[11px] font-extrabold cursor-pointer"
                  >
                    {resultCount} plat{resultCount > 1 ? 's' : ''}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Effacer"
                    className="w-7 h-7 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <span
                  style={{ backgroundColor: 'rgba(255, 225, 53, 0.16)', color: '#FFE135' }}
                  className="hidden sm:inline-flex items-center gap-1 absolute right-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-xl border border-[#FFE135]/30 text-[11px] font-bold"
                >
                  <Clock className="w-3 h-3" /> {settings.estimatedDelivery}
                </span>
              )}

              {/* Instant Live Search Results Dropdown (Hero) */}
              {!isSearchDocked && searchQuery && (
                <SearchResultsDropdown
                  query={searchQuery}
                  results={searchResults}
                  currency={settings.currency}
                  onSelectItem={onSelectSearchItem}
                  onQuickAdd={onQuickAddSearchItem}
                  onJumpToGrid={() => onSearchSubmit && onSearchSubmit()}
                  onClear={() => setSearchQuery('')}
                />
              )}
            </div>
          </form>
        </Reveal>

        {/* Two-Part Visual Food Selector Cards */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {/* PART 01: READY TO GO */}
          <Reveal delay={90} y={24}>
          <button
            onClick={() => onSelectSection('ready-to-go')}
            className={`w-full group relative overflow-hidden rounded-2xl border text-left transition-all duration-300 cursor-pointer bg-[#1C1612]/85 backdrop-blur-md hover:-translate-y-1 ${
              activeSection === 'ready-to-go'
                ? 'border-[#FFE135] ring-2 ring-[#FFE135]/50'
                : 'border-white/15 hover:border-white/40'
            }`}
          >
            <div className="flex items-stretch">
              <div className="w-26 sm:w-40 shrink-0 relative overflow-hidden">
                <img
                  src="./images/corndog-meatbox.jpg"
                  alt="Ready To Go"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#1C1612]/60" />
              </div>

              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FFE135] text-[#171310] text-[10px] font-extrabold uppercase tracking-wider">
                    <Zap className="w-3 h-3 fill-current" /> 01 · Ready To Go
                  </span>
                  <span className="text-[11px] font-semibold text-[#FDE68A]">1–6 min</span>
                </div>

                <div>
                  <h2 className="font-serif-display font-bold text-2xl text-white leading-tight">
                    Prêt à Emporter
                  </h2>
                  <p className="text-xs text-[#D6CFC5] mt-1 line-clamp-2">
                    Samosas croustillants, Waffle Corn Dog, frites dorées, crêpes Nutella, smoothies glacés & bissap.
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs font-semibold text-[#FFE135] pt-1">
                  <span>{readyCount} gourmandises express</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </button>
          </Reveal>

          {/* PART 02: HEAVY FOOD */}
          <Reveal delay={170} y={24}>
          <button
            onClick={() => onSelectSection('heavy-food')}
            className={`w-full group relative overflow-hidden rounded-2xl border text-left transition-all duration-300 cursor-pointer bg-[#1C1612]/85 backdrop-blur-md hover:-translate-y-1 ${
              activeSection === 'heavy-food'
                ? 'border-[#E1381F] ring-2 ring-[#E1381F]/60'
                : 'border-white/15 hover:border-white/40'
            }`}
          >
            <div className="flex items-stretch">
              <div className="w-26 sm:w-40 shrink-0 relative overflow-hidden">
                <img
                  src="./images/banner-heavy-food.jpg"
                  alt="Heavy Food Grill & Wok"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#1C1612]/60" />
              </div>

              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E1381F] text-white text-[10px] font-extrabold uppercase tracking-wider">
                    <Flame className="w-3 h-3 fill-current" /> 02 · Heavy Food
                  </span>
                  <span className="text-[11px] font-semibold text-[#FCA5A5]">10–15 min</span>
                </div>

                <div>
                  <h2 className="font-serif-display font-bold text-2xl text-white leading-tight">
                    Plats Chauds & Grill
                  </h2>
                  <p className="text-xs text-[#D6CFC5] mt-1 line-clamp-2">
                    Lunch Box Riz sauté, LB Noodles au wok, wraps chauds, LB Burger grillé, paninis fondants & Meat Box.
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs font-semibold text-[#FCA5A5] pt-1">
                  <span>{heavyCount} plats préparés à la flamme</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
