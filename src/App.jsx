import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  MessageCircle,
  Clock,
  Check,
  Zap,
  Flame,
  LayoutGrid,
} from 'lucide-react';
import { SECTIONS, CATEGORIES, INITIAL_MENU_ITEMS, DEFAULT_SETTINGS } from './data/initialData';
import { INITIAL_STANDBY_MENU } from './data/standbyMenuData';
import { INITIAL_REVIEWS, DEFAULT_REVIEWS_CONFIG } from './data/reviewsData';
import { INITIAL_DAILY_BANNERS } from './data/dailyBannersData';
import { formatPrice } from './utils/format';
import { recordVisit } from './utils/analytics';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import DailyBanners from './components/DailyBanners';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import StandbyMenu from './components/StandbyMenu';
import ReviewsSection from './components/ReviewsSection';
import { Reveal, ParallaxImage, ScrollToTopButton } from './components/ScrollEffects';

const STORAGE_KEYS = {
  items: 'lunchbox_menu_items_v2',
  settings: 'lunchbox_settings_v2',
  orders: 'lunchbox_orders_v2',
  cart: 'lunchbox_cart_v2',
  theme: 'lunchbox_theme_v1',
  standby: 'lunchbox_standby_menu_v2',
  reviews: 'lunchbox_reviews_v1',
  reviewsConfig: 'lunchbox_reviews_config_v1',
  dailyBanners: 'lunchbox_daily_banners_v1',
};

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [view, setView] = useState('store'); // 'store' | 'standby' (Customer-Only Host)
  // Always land in Dark Mode on every visit, while keeping the Bright Mode toggle available during the session
  const [theme, setTheme] = useState('dark');
  const [items] = useState(() => loadFromStorage(STORAGE_KEYS.items, INITIAL_MENU_ITEMS));
  const [standbyMenu] = useState(() =>
    loadFromStorage(STORAGE_KEYS.standby, INITIAL_STANDBY_MENU)
  );
  const [settings] = useState(() =>
    loadFromStorage(STORAGE_KEYS.settings, DEFAULT_SETTINGS)
  );
  const [orders, setOrders] = useState(() => loadFromStorage(STORAGE_KEYS.orders, []));
  const [cart, setCart] = useState(() => loadFromStorage(STORAGE_KEYS.cart, []));
  const [reviews, setReviews] = useState(() =>
    loadFromStorage(STORAGE_KEYS.reviews, INITIAL_REVIEWS)
  );
  const [reviewsConfig] = useState(() =>
    loadFromStorage(STORAGE_KEYS.reviewsConfig, DEFAULT_REVIEWS_CONFIG)
  );
  const [dailyBanners] = useState(() =>
    loadFromStorage(STORAGE_KEYS.dailyBanners, INITIAL_DAILY_BANNERS)
  );

  const [activeSection, setActiveSection] = useState('all'); // 'all' | 'ready-to-go' | 'heavy-food'
  const [readyCategory, setReadyCategory] = useState('all');
  const [heavyCategory, setHeavyCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchDocked, setIsSearchDocked] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState('');

  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (view !== 'store') {
        setIsSearchDocked(false);
        return;
      }
      const anchor = document.getElementById('hero-search-anchor');
      if (anchor) {
        const rect = anchor.getBoundingClientRect();
        // Mutually exclusive switch: as soon as hero search hits the header zone, hide hero search and show 3D docked search
        setIsSearchDocked(rect.top < 108);
      } else {
        setIsSearchDocked(false);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [view]);

  useEffect(() => {
    const label =
      view === 'standby'
        ? 'Standby Menu'
        : activeSection === 'ready-to-go'
        ? 'Ready To Go'
        : activeSection === 'heavy-food'
        ? 'Heavy Food'
        : 'Toute la Carte';
    recordVisit(label);
  }, [view, activeSection]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.items, JSON.stringify(items));
    } catch {}
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    } catch {}
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {}
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.standby, JSON.stringify(standbyMenu));
    } catch {}
  }, [standbyMenu]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
    } catch {}
  }, [reviews]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  };

  const publishedItems = useMemo(
    () => items.filter((item) => item.status === 'published'),
    [items]
  );

  const draftCount = useMemo(
    () => items.filter((item) => item.status === 'draft').length,
    [items]
  );

  const normalizeText = (str) =>
    String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/œ/g, 'oe');

  const matchesSearch = (item) => {
    if (!searchQuery.trim()) return true;
    const q = normalizeText(searchQuery.trim());
    const haystack = normalizeText(
      [
        item.name,
        item.description,
        item.category,
        item.badge,
        ...(item.contains || []),
        ...(item.variants || []).map((v) => v.label),
      ].join(' ')
    );
    return haystack.includes(q);
  };

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return publishedItems.filter(matchesSearch);
  }, [publishedItems, searchQuery]);

  const readyAll = useMemo(
    () => publishedItems.filter((i) => i.section === 'ready-to-go'),
    [publishedItems]
  );
  const heavyAll = useMemo(
    () => publishedItems.filter((i) => i.section !== 'ready-to-go'),
    [publishedItems]
  );

  const readyItems = useMemo(
    () =>
      readyAll.filter(
        (i) => (readyCategory === 'all' || i.category === readyCategory) && matchesSearch(i)
      ),
    [readyAll, readyCategory, searchQuery]
  );

  const heavyItems = useMemo(
    () =>
      heavyAll.filter(
        (i) => (heavyCategory === 'all' || i.category === heavyCategory) && matchesSearch(i)
      ),
    [heavyAll, heavyCategory, searchQuery]
  );

  const readySubcats = useMemo(
    () => CATEGORIES.filter((c) => c.id === 'all' || c.section === 'ready-to-go'),
    []
  );
  const heavySubcats = useMemo(
    () => CATEGORIES.filter((c) => c.id === 'all' || c.section === 'heavy-food'),
    []
  );

  // Cart helpers
  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0),
    [cart]
  );

  const getCartQtyForItem = (itemId) =>
    cart.filter((c) => c.itemId === itemId).reduce((s, c) => s + c.quantity, 0);

  const addToCart = ({ item, variantLabel = null, unitPrice = item.price, quantity = 1, note = '' }) => {
    const cartKey = `${item.id}__${variantLabel || 'base'}__${note}`;
    setCart((prev) => {
      const existing = prev.find((c) => c.cartKey === cartKey);
      if (existing) {
        return prev.map((c) =>
          c.cartKey === cartKey ? { ...c, quantity: c.quantity + quantity } : c
        );
      }
      return [
        ...prev,
        {
          cartKey,
          itemId: item.id,
          name: item.name,
          image: item.image,
          variantLabel,
          unitPrice: Number(unitPrice) || 0,
          quantity,
          note,
        },
      ];
    });
    showToast(`${quantity} × ${item.name} ajouté au panier`);
  };

  const quickAdd = (item) => {
    addToCart({ item, unitPrice: item.price, quantity: 1 });
  };

  const handleOrderFromStandby = (standbyItem, section) => {
    const raw = String(standbyItem.price || '').split('/')[0].replace(/[^\d]/g, '');
    const numericPrice = Number(raw) || 0;
    addToCart({
      item: {
        id: `standby-${standbyItem.id}`,
        name: standbyItem.name,
        image: section?.image || './images/wraps-burger.jpg',
        price: numericPrice,
      },
      unitPrice: numericPrice,
      quantity: 1,
    });
  };

  const updateCartQty = (cartKey, newQty) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((c) => c.cartKey !== cartKey));
    } else {
      setCart((prev) =>
        prev.map((c) => (c.cartKey === cartKey ? { ...c, quantity: newQty } : c))
      );
    }
  };

  const removeCartItem = (cartKey) => {
    setCart((prev) => prev.filter((c) => c.cartKey !== cartKey));
  };

  // Admin handlers
  const handleSaveItem = (savedItem) => {
    setItems((prev) => {
      const exists = prev.some((i) => i.id === savedItem.id);
      if (exists) {
        return prev.map((i) => (i.id === savedItem.id ? savedItem : i));
      }
      return [savedItem, ...prev];
    });
  };

  const handleDeleteItem = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handleToggleStatus = (id) => {
    setItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, status: i.status === 'published' ? 'draft' : 'published' } : i
      )
    );
  };

  const handleDuplicateItem = (item) => {
    const copy = {
      ...item,
      id: `item-${Date.now()}`,
      name: `${item.name} (Copie)`,
      status: 'draft',
    };
    setItems((prev) => [copy, ...prev]);
    showToast(`"${copy.name}" créé en brouillon`);
  };

  const handleSelectSection = (sectionId) => {
    setActiveSection(sectionId);
    if (sectionId !== 'all') {
      menuRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const showReady = activeSection === 'all' || activeSection === 'ready-to-go';
  const showHeavy = activeSection === 'all' || activeSection === 'heavy-food';

  return (
    <div className="min-h-screen flex flex-col theme-surface bg-[#FAF8F4] text-[#1C1917] transition-colors duration-300">
      <Navbar
        view={view}
        setView={setView}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        isSearchDocked={isSearchDocked}
        searchResults={searchResults}
        onSelectSearchItem={(it) => setSelectedItem(it)}
        onQuickAddSearchItem={quickAdd}
        onSearchSubmit={() => {
          setActiveSection('all');
          setReadyCategory('all');
          setHeavyCategory('all');
          menuRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
        resultCount={searchResults.length}
        cartCount={cartCount}
        cartSubtotal={cartSubtotal}
        onOpenCart={() => setCartOpen(true)}
        settings={settings}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />

      {view === 'store' ? (
        <>
          <HeroSection
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            isSearchDocked={isSearchDocked}
            searchResults={searchResults}
            onSelectSearchItem={(it) => setSelectedItem(it)}
            onQuickAddSearchItem={quickAdd}
            onSearchSubmit={() => {
              setActiveSection('all');
              setReadyCategory('all');
              setHeavyCategory('all');
              menuRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            resultCount={searchResults.length}
            settings={settings}
            activeSection={activeSection}
            onSelectSection={handleSelectSection}
            readyCount={readyAll.length}
            heavyCount={heavyAll.length}
          />

          {/* FRONT SPOTLIGHT BANNERS: TODAY'S SPECIAL & TODAY'S DISCOUNT */}
          <DailyBanners
            banners={dailyBanners}
            currency={settings.currency}
            onOrderSpecial={(special) =>
              addToCart({
                item: {
                  id: 'daily-special',
                  name: special.title,
                  image: special.image || './images/lunchbox-rice.jpg',
                  price: Number(special.price) || 0,
                },
                unitPrice: Number(special.price) || 0,
                quantity: 1,
              })
            }
            onExploreDiscount={() => handleSelectSection('heavy-food')}
          />

          {/* Main Two-Part Liquid Full-Width Marketplace */}
          <main
            ref={menuRef}
            className="flex-1 w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-10 sm:py-14 space-y-16"
          >
            {/* Active Section Filter Bar (especially useful on mobile or when zoomed into one part) */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E8E2D6]">
              <div className="flex items-center gap-2">
                {[
                  { id: 'all', label: 'Les deux parties' },
                  { id: 'ready-to-go', label: '01 · Ready To Go' },
                  { id: 'heavy-food', label: '02 · Heavy Food' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveSection(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                      activeSection === tab.id
                        ? 'bg-[#1C1917] text-[#FAF8F4] border-[#1C1917]'
                        : 'bg-white text-[#57534E] border-[#E8E2D6] hover:border-[#1C1917]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              {searchQuery && (
                <p className="text-xs text-[#78716C]">
                  Résultats pour <strong className="text-[#1C1917]">“{searchQuery}”</strong>
                </p>
              )}
            </div>

            {/* ================= PART 01: READY TO GO ================= */}
            {showReady && (
              <section className="space-y-6">
                {/* Sizzling Parallax Visual Banner for Part 01 */}
                <Reveal y={28}>
                  <div className="relative rounded-3xl overflow-hidden bg-[#171310] text-white shadow-lg">
                    <ParallaxImage
                      src="./images/corndog-meatbox.jpg"
                      alt="Ready To Go Counter"
                      className="opacity-65"
                      speed={0.32}
                      zoom={0.14}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#14100D]/95 via-[#14100D]/75 to-[#14100D]/30" />
                    <div className="relative p-5 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-5">
                      <div className="space-y-2 max-w-xl">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE135] text-[#171310] text-[11px] font-extrabold uppercase tracking-wider">
                          <Zap className="w-3.5 h-3.5 fill-current" /> Partie 01 • Ready To Go ({SECTIONS[0].timing})
                        </span>
                        <h2 className="font-serif-display font-bold text-2xl sm:text-4xl text-white">
                          Bouchées Croustillantes & Boissons Glacées
                        </h2>
                        <p className="text-xs sm:text-sm text-[#E7E0D6] leading-relaxed">
                          {SECTIONS[0].description}
                        </p>
                      </div>
                      <img
                        src="./images/lunchbox-logo-light.png"
                        alt="Lunch Box Ready To Go"
                        className="h-10 sm:h-12 w-auto object-contain self-start md:self-end shrink-0 opacity-90 drop-shadow-md"
                      />
                    </div>
                  </div>
                </Reveal>

                {/* Ready To Go Sub-Category Pills */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                  {readySubcats.map((cat) => {
                    const count =
                      cat.id === 'all'
                        ? readyAll.length
                        : readyAll.filter((i) => i.category === cat.id).length;
                    if (cat.id !== 'all' && count === 0) return null;
                    const active = readyCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setReadyCategory(cat.id)}
                        className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#171310] text-[#FFE135] border-[#171310]'
                            : 'bg-white text-[#57534E] border-[#E8E2D6] hover:border-[#171310]'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                {readyItems.length === 0 ? (
                  <div className="washi-card rounded-2xl p-10 text-center text-sm text-[#78716C]">
                    Aucun article Ready To Go ne correspond à votre recherche.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
                    {readyItems.map((item, idx) => (
                      <Reveal key={item.id} delay={(idx % 4) * 65} y={28}>
                        <ProductCard
                          item={item}
                          currency={settings.currency}
                          onInspect={(it) => setSelectedItem(it)}
                          onQuickAdd={quickAdd}
                          cartQty={getCartQtyForItem(item.id)}
                        />
                      </Reveal>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* FULL-BLEED CINEMATIC SCROLL BANNER BETWEEN PART 01 & PART 02 */}
            {showReady && showHeavy && (
              <div className="relative left-1/2 right-1/2 -mx-[50vw] w-screen h-64 sm:h-80 overflow-hidden bg-[#120D0A] border-y border-white/10">
                <ParallaxImage
                  src="./images/hero-wok-grill.jpg"
                  alt="Sizzling Wok Fire & Charcoal Grill"
                  className="opacity-80"
                  speed={0.42}
                  zoom={0.16}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#120D0A]/85 via-[#120D0A]/45 to-[#120D0A]/80" />
                <div className="relative h-full w-full px-4 sm:px-6 lg:px-10 xl:px-14 flex flex-col justify-center items-center text-center gap-3">
                  <Reveal y={20}>
                    <img
                      src="./images/lunchbox-logo-light.png"
                      alt={settings.restaurantName}
                      className="h-10 sm:h-12 w-auto object-contain mx-auto mb-2 drop-shadow-lg"
                    />
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E1381F]/90 text-white text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.18em]">
                      <Flame className="w-3.5 h-3.5 fill-current" /> Cuisine au Wok & Grill
                    </span>
                    <h3 className="font-serif-display font-bold text-3xl sm:text-5xl text-white mt-2 drop-shadow">
                      La chaleur de la flamme, <span className="italic text-[#FBBF24]">à chaque bouchée.</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-[#E7E0D6] max-w-lg mx-auto mt-1.5">
                      Découvrez maintenant notre partie Heavy Food — plats chauds saisis minute.
                    </p>
                  </Reveal>
                </div>
              </div>
            )}

            {/* ================= PART 02: HEAVY FOOD (PREPARED TO ORDER) ================= */}
            {showHeavy && (
              <section className="space-y-6">
                {/* Sizzling Wok & Charcoal Grill Parallax Banner for Part 02 */}
                <Reveal y={28}>
                  <div className="relative rounded-3xl overflow-hidden bg-[#171310] text-white shadow-lg">
                    <ParallaxImage
                      src="./images/banner-heavy-food.jpg"
                      alt="Heavy Food Wok & Charcoal Grill"
                      className="opacity-70"
                      speed={0.32}
                      zoom={0.14}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#14100D]/95 via-[#14100D]/72 to-[#14100D]/25" />
                    <div className="relative p-5 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-5">
                      <div className="space-y-2 max-w-xl">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E1381F] text-white text-[11px] font-extrabold uppercase tracking-wider">
                          <Flame className="w-3.5 h-3.5 fill-current" /> Partie 02 • Heavy Food ({SECTIONS[1].timing})
                        </span>
                        <h2 className="font-serif-display font-bold text-2xl sm:text-4xl text-white">
                          Wok Flambé, Grillades & Plats Consistants
                        </h2>
                        <p className="text-xs sm:text-sm text-[#E7E0D6] leading-relaxed">
                          {SECTIONS[1].description}
                        </p>
                      </div>
                      <img
                        src="./images/lunchbox-logo-light.png"
                        alt="Lunch Box Kitchen"
                        className="h-10 sm:h-12 w-auto object-contain self-start md:self-end shrink-0 opacity-90 drop-shadow-md"
                      />
                    </div>
                  </div>
                </Reveal>

                {/* Heavy Food Sub-Category Pills */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                  {heavySubcats.map((cat) => {
                    const count =
                      cat.id === 'all'
                        ? heavyAll.length
                        : heavyAll.filter((i) => i.category === cat.id).length;
                    if (cat.id !== 'all' && count === 0) return null;
                    const active = heavyCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setHeavyCategory(cat.id)}
                        className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#E1381F] text-white border-[#E1381F]'
                            : 'bg-white text-[#57534E] border-[#E8E2D6] hover:border-[#E1381F]'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                {heavyItems.length === 0 ? (
                  <div className="washi-card rounded-2xl p-10 text-center text-sm text-[#78716C]">
                    Aucun plat préparé ne correspond à votre recherche.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
                    {heavyItems.map((item, idx) => (
                      <Reveal key={item.id} delay={(idx % 4) * 65} y={28}>
                        <ProductCard
                          item={item}
                          currency={settings.currency}
                          onInspect={(it) => setSelectedItem(it)}
                          onQuickAdd={quickAdd}
                          cartQty={getCartQtyForItem(item.id)}
                        />
                      </Reveal>
                    ))}
                  </div>
                )}
              </section>
            )}
          </main>

          {/* CUSTOMER REVIEWS SECTION (Bottom of website, controlled from Admin) */}
          <ReviewsSection
            reviews={reviews}
            config={reviewsConfig}
            onSubmitReview={(rev) => setReviews((prev) => [rev, ...prev])}
          />

          {/* FULL-BLEED CLOSING SCROLL BANNER — WHATSAPP ORDER CALLOUT */}
          <section className="relative w-full h-72 sm:h-88 overflow-hidden bg-[#120D0A] border-t border-white/10 mt-6">
            <ParallaxImage
              src="./images/banner-heavy-food.jpg"
              alt="Steaming Lunchbox Bowls & Grill"
              className="opacity-75"
              speed={0.4}
              zoom={0.16}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#14100D] via-[#14100D]/60 to-[#14100D]/45" />
            <div className="relative h-full w-full px-4 sm:px-6 lg:px-10 xl:px-14 flex flex-col items-center justify-center text-center gap-4">
              <Reveal y={22}>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE135] text-[#171310] text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.16em]">
                  Livraison {settings.estimatedDelivery} • Prêt à déguster
                </span>
                <h2 className="font-serif-display font-bold text-3xl sm:text-5xl text-white mt-2.5 drop-shadow">
                  Déjà faim ? <span className="italic text-[#FFE135]">Commandez en 30 secondes.</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#E7E0D6] max-w-md mx-auto mt-1.5">
                  Composez votre panier et envoyez votre commande directement sur WhatsApp.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={() => setCartOpen(true)}
                    className="px-6 py-3 rounded-full bg-[#E1381F] hover:bg-[#C92F19] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-xl transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" /> Ouvrir mon panier WhatsApp
                  </button>
                </div>
              </Reveal>
            </div>
          </section>

          {/* Footer with Authentic Lunchbox Logo */}
          <footer className="bg-[#14100D] text-[#FAF8F4] border-t border-white/10">
            <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <img
                  src="./images/lunchbox-logo-light.png"
                  alt={settings.restaurantName}
                  className="h-16 w-auto object-contain shrink-0"
                />
                <div className="space-y-1 border-l border-white/15 pl-4">
                  <span className="font-serif-display font-bold text-xl tracking-wide block text-white">
                    {settings.restaurantName}
                  </span>
                  <p className="text-xs text-[#A8A29E] max-w-md leading-relaxed">
                    {settings.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#A8A29E] mr-2">
                  <Clock className="w-3.5 h-3.5 text-[#FBBF24]" /> Livraison {settings.estimatedDelivery}
                </span>
                <button
                  onClick={() => setCartOpen(true)}
                  className="px-4 py-2.5 rounded-full bg-[#E1381F] hover:bg-[#C92F19] text-white font-semibold text-xs flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> Commander sur WhatsApp
                </button>
                <button
                  onClick={() => setView('standby')}
                  className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-[#FAF8F4] border border-white/15 font-semibold text-xs flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <LayoutGrid className="w-3.5 h-3.5 text-[#FFE135]" /> Standby Menu
                </button>
              </div>
            </div>
          </footer>
        </>
      ) : (
        <main className="flex-1 w-full">
          <StandbyMenu
            standbyMenu={standbyMenu}
            onOrderItem={handleOrderFromStandby}
            onOpenCart={() => setCartOpen(true)}
            cartCount={cartCount}
          />
        </main>
      )}

      {/* Subtle Floating Cart Pill when Cart > 0 (Safe-area aware for iPhone notch/home bar) */}
      {(view === 'store' || view === 'standby') && cartCount > 0 && !cartOpen && (
        <div className="fixed bottom-0 left-0 right-0 sm:bottom-5 sm:left-auto sm:right-6 sm:w-auto z-30 flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-0 pointer-events-none">
          <button
            onClick={() => setCartOpen(true)}
            className="pointer-events-auto w-full sm:w-auto px-5 py-3.5 rounded-full bg-[#1C1917] text-[#FAF8F4] shadow-xl flex items-center justify-between sm:justify-center gap-4 hover:bg-[#292524] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-full bg-[#E1381F] text-white font-bold text-xs flex items-center justify-center">
                {cartCount}
              </span>
              <span className="font-semibold text-sm">Voir mon panier</span>
            </div>
            <span className="tabular-nums font-bold text-sm text-[#FFE135]">
              {formatPrice(cartSubtotal, settings.currency)}
            </span>
          </button>
        </div>
      )}

      {/* Elegant Scroll-to-Top Button */}
      <ScrollToTopButton hasFloatingCart={view === 'store' && cartCount > 0 && !cartOpen} />

      {/* Subtle Toast Notification */}
      {toast && (
        <div className="fixed top-24 right-5 z-50 px-4 py-2.5 rounded-full bg-[#1C1917] text-[#FAF8F4] shadow-lg text-xs font-semibold flex items-center gap-2">
          <Check className="w-3.5 h-3.5 text-[#86EFAC]" /> {toast}
        </div>
      )}

      {/* Product Detail Modal */}
      <ProductModal
        item={selectedItem}
        currency={settings.currency}
        onClose={() => setSelectedItem(null)}
        onAddToCart={addToCart}
      />

      {/* Cart & WhatsApp Checkout Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeCartItem}
        onClearCart={() => setCart([])}
        settings={settings}
        onRecordOrder={(order) => setOrders((prev) => [order, ...prev])}
      />
    </div>
  );
}
