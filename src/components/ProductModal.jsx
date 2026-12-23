import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, Clock, Check, ShieldAlert, Zap, Flame } from 'lucide-react';
import { formatPrice } from '../utils/format';

export default function ProductModal({ item, currency, onClose, onAddToCart }) {
  const hasVariants = item?.variants && item.variants.length > 0;
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');

  useEffect(() => {
    setSelectedVariantIdx(0);
    setQuantity(1);
    setNote('');
  }, [item?.id]);

  if (!item) return null;

  const activeVariant = hasVariants ? item.variants[selectedVariantIdx] : null;
  const unitPrice = activeVariant ? Number(activeVariant.price) : Number(item.price);
  const totalPrice = unitPrice * quantity;
  const isReady = item.section === 'ready-to-go';

  const handleAdd = () => {
    onAddToCart({
      item,
      variantLabel: activeVariant ? activeVariant.label : null,
      unitPrice,
      quantity,
      note: note.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1917]/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[92dvh] overflow-y-auto bg-[#FAF8F4] rounded-3xl border border-[#E8E2D6] shadow-2xl"
      >
        {/* Top Photo */}
        <div className="relative h-64 sm:h-72 bg-[#F3EFE6]">
          <img
            src={item.image || './images/lunchbox-rice.jpg'}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 hover:bg-white border border-[#E8E2D6] flex items-center justify-center shadow-sm cursor-pointer"
          >
            <X className="w-4 h-4 text-[#1C1917]" />
          </button>

          <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md ${
                isReady
                  ? 'bg-[#EEF4EC]/95 text-[#3B5434]'
                  : 'bg-[#1C1917]/85 text-[#FAF8F4]'
              }`}
            >
              {isReady ? <Zap className="w-3 h-3" /> : <Flame className="w-3 h-3 text-[#E7D7B9]" />}
              {isReady ? 'Ready To Go' : 'Heavy Food • Cuisiné minute'}
            </span>
            {item.prepTime && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/95 text-[11px] font-medium text-[#1C1917]">
                <Clock className="w-3 h-3 text-[#78716C]" /> {item.prepTime}
              </span>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="p-6 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="font-serif-display font-bold text-3xl leading-tight text-[#1C1917]">
                {item.name}
              </h2>
              <p className="text-sm text-[#57534E] leading-relaxed">{item.description}</p>
            </div>
            <div className="shrink-0 text-right">
              <span className="tabular-nums font-bold text-xl text-[#1C1917]">
                {formatPrice(unitPrice, currency)}
              </span>
            </div>
          </div>

          {/* Contains / Ingredients */}
          {item.contains && item.contains.length > 0 && (
            <div className="p-4 rounded-2xl bg-white border border-[#E8E2D6]">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#78716C] mb-3">
                Composition & Ingrédients
              </h3>
              <div className="flex flex-wrap gap-2">
                {item.contains.map((ing, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-medium text-[#1C1917]"
                  >
                    <Check className="w-3 h-3 text-[#4A6741]" /> {ing}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Allergens */}
          {item.allergens && item.allergens.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#78716C]">
                <ShieldAlert className="w-3.5 h-3.5" /> Informations :
              </span>
              {item.allergens.map((alg, i) => (
                <span
                  key={i}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${
                    alg === 'Halal' || alg === 'Végétarien'
                      ? 'bg-[#EEF4EC] text-[#3B5434] border-[#C9DEC3]'
                      : 'bg-white text-[#57534E] border-[#E8E2D6]'
                  }`}
                >
                  {alg}
                </span>
              ))}
            </div>
          )}

          {/* Variants */}
          {hasVariants && (
            <div className="space-y-2.5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#78716C]">
                Choisissez votre format / option
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {item.variants.map((variant, idx) => {
                  const active = idx === selectedVariantIdx;
                  return (
                    <button
                      key={idx}
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[#1C1917] text-[#FAF8F4] border-[#1C1917]'
                          : 'bg-white text-[#1C1917] border-[#E8E2D6] hover:border-[#1C1917]'
                      }`}
                    >
                      <span className="font-medium text-sm">{variant.label}</span>
                      <span className="tabular-nums font-semibold text-xs opacity-90">
                        {formatPrice(variant.price, currency)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Note */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#78716C]">
              Préférences cuisine (optionnel)
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ex : peu épicé, sans oignons, sauce à part..."
              className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#DED7C9] text-sm focus:outline-none focus:border-[#1C1917]"
            />
          </div>

          {/* Quantity & Add */}
          <div className="pt-4 border-t border-[#E8E2D6] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex items-center justify-between sm:justify-start gap-3 px-3 py-2 rounded-full bg-white border border-[#E8E2D6]">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-full hover:bg-[#F3EFE6] flex items-center justify-center cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="tabular-nums font-semibold text-base w-8 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-8 h-8 rounded-full hover:bg-[#F3EFE6] flex items-center justify-center cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handleAdd}
              className="flex-1 flex items-center justify-between px-6 py-3.5 rounded-full bg-[#1C1917] hover:bg-[#292524] text-[#FAF8F4] font-semibold text-sm transition-colors cursor-pointer"
            >
              <span>Ajouter au panier</span>
              <span className="tabular-nums text-[#E7D7B9]">
                {formatPrice(totalPrice, currency)}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
