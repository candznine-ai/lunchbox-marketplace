import React from 'react';
import { Plus, Search, ArrowDown } from 'lucide-react';
import { formatPrice } from '../utils/format';

export default function SearchResultsDropdown({
  query,
  results = [],
  currency = 'FCFA',
  onSelectItem,
  onQuickAdd,
  onJumpToGrid,
  onClear,
}) {
  if (!query || !query.trim()) return null;

  return (
    <div
      style={{ backgroundColor: '#181310', borderColor: 'rgba(255, 225, 53, 0.35)' }}
      className="absolute left-0 right-0 top-full mt-2 z-50 rounded-2xl border shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden backdrop-blur-xl"
    >
      {results.length === 0 ? (
        <div className="p-5 text-center space-y-1.5">
          <Search className="w-5 h-5 text-[#78716C] mx-auto" />
          <p className="text-sm font-bold text-white">Aucun plat trouvé pour “{query}”</p>
          <p className="text-xs text-[#A8A29E]">
            Essayez : Wrap, Burger, Noodles, Riz, Panini, Samosa, Smoothie, Crêpes...
          </p>
        </div>
      ) : (
        <>
          <div className="px-3.5 py-2 border-b border-white/10 flex items-center justify-between text-[11px] text-[#A8A29E]">
            <span>
              <strong className="text-[#FFE135]">{results.length}</strong> plat
              {results.length > 1 ? 's' : ''} trouvé{results.length > 1 ? 's' : ''}
            </span>
            <button
              type="button"
              onClick={onJumpToGrid}
              className="text-[#FFE135] hover:underline font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              Voir dans la carte <ArrowDown className="w-3 h-3" />
            </button>
          </div>

          <div className="max-h-72 overflow-y-auto divide-y divide-white/8">
            {results.slice(0, 8).map((item) => {
              const hasVariants = item.variants && item.variants.length > 0;
              const price = hasVariants
                ? Math.min(...item.variants.map((v) => Number(v.price) || 0))
                : item.price;

              return (
                <div
                  key={item.id}
                  className="px-3.5 py-2.5 flex items-center gap-3 hover:bg-white/[0.06] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelectItem(item);
                      onClear();
                    }}
                    className="flex-1 min-w-0 flex items-center gap-3 text-left cursor-pointer"
                  >
                    <img
                      src={item.image || './images/lunchbox-rice.jpg'}
                      alt={item.name}
                      className="w-11 h-11 rounded-xl object-cover shrink-0 border border-white/10"
                    />
                    <div className="min-w-0">
                      <p className="font-serif-display font-bold text-sm text-white truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#A8A29E] truncate">
                        {item.section === 'ready-to-go' ? '01 · Ready To Go' : '02 · Heavy Food'} •{' '}
                        <span className="text-[#FFE135] font-bold tabular-nums">
                          {hasVariants ? 'Dès ' : ''}
                          {formatPrice(price, currency)}
                        </span>
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (hasVariants) {
                        onSelectItem(item);
                        onClear();
                      } else {
                        onQuickAdd(item);
                      }
                    }}
                    style={{ backgroundColor: '#FFE135', color: '#14100D' }}
                    title={hasVariants ? 'Choisir format' : 'Ajouter au panier'}
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 hover:brightness-105 cursor-pointer shadow"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" />
                  </button>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
