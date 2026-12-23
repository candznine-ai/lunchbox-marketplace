import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Upload,
  Plus,
  Trash2,
  Image as ImageIcon,
  FileEdit,
  Globe,
  Zap,
  Flame,
} from 'lucide-react';
import { CATEGORIES, ALLERGEN_OPTIONS, BUILTIN_GALLERY } from '../data/initialData';
import { compressImageFile } from '../utils/format';

const EMPTY_ITEM = {
  id: '',
  name: '',
  section: 'heavy-food',
  category: 'plats',
  price: 1500,
  description: '',
  contains: [],
  allergens: [],
  image: './images/lunchbox-rice.jpg',
  status: 'draft',
  featured: false,
  badge: '',
  prepTime: '10 min',
  variants: [],
};

export default function AdminItemModal({
  isOpen,
  initialItem,
  defaultStatus = 'published',
  currency,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(EMPTY_ITEM);
  const [newIngredient, setNewIngredient] = useState('');
  const [imageTab, setImageTab] = useState('upload');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      if (initialItem) {
        setForm({
          ...EMPTY_ITEM,
          ...initialItem,
          section: initialItem.section || 'heavy-food',
          contains: initialItem.contains ? [...initialItem.contains] : [],
          allergens: initialItem.allergens ? [...initialItem.allergens] : [],
          variants: initialItem.variants ? initialItem.variants.map((v) => ({ ...v })) : [],
        });
      } else {
        setForm({
          ...EMPTY_ITEM,
          id: `item-${Date.now()}`,
          status: defaultStatus,
        });
      }
      setNewIngredient('');
    }
  }, [isOpen, initialItem, defaultStatus]);

  if (!isOpen) return null;

  const sectionCategories = CATEGORIES.filter(
    (c) => c.id !== 'all' && c.section === form.section
  );

  const handleSectionChange = (newSection) => {
    const firstMatchingCat =
      CATEGORIES.find((c) => c.id !== 'all' && c.section === newSection)?.id || form.category;
    setForm((prev) => ({
      ...prev,
      section: newSection,
      category: firstMatchingCat,
      prepTime: newSection === 'ready-to-go' ? '3 min' : '12 min',
    }));
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const dataUrl = await compressImageFile(file);
      setForm((prev) => ({ ...prev, image: dataUrl }));
    } catch {
      alert('Impossible de lire cette image. Essayez un fichier JPG ou PNG.');
    } finally {
      setUploading(false);
    }
  };

  const addIngredient = () => {
    const trimmed = newIngredient.trim();
    if (!trimmed) return;
    if (!form.contains.includes(trimmed)) {
      setForm((prev) => ({ ...prev, contains: [...prev.contains, trimmed] }));
    }
    setNewIngredient('');
  };

  const removeIngredient = (idx) => {
    setForm((prev) => ({
      ...prev,
      contains: prev.contains.filter((_, i) => i !== idx),
    }));
  };

  const toggleAllergen = (alg) => {
    setForm((prev) => ({
      ...prev,
      allergens: prev.allergens.includes(alg)
        ? prev.allergens.filter((a) => a !== alg)
        : [...prev.allergens, alg],
    }));
  };

  const addVariant = () => {
    setForm((prev) => ({
      ...prev,
      variants: [...prev.variants, { label: '', price: prev.price || 1000 }],
    }));
  };

  const updateVariant = (idx, field, value) => {
    setForm((prev) => ({
      ...prev,
      variants: prev.variants.map((v, i) =>
        i === idx ? { ...v, [field]: field === 'price' ? Number(value) : value } : v
      ),
    }));
  };

  const removeVariant = (idx) => {
    setForm((prev) => ({
      ...prev,
      variants: prev.variants.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = (targetStatus) => {
    if (!form.name.trim()) {
      alert('Veuillez saisir le nom du plat.');
      return;
    }
    const cleanVariants = form.variants.filter((v) => v.label.trim() !== '');
    onSave({
      ...form,
      name: form.name.trim(),
      price: Number(form.price) || 0,
      status: targetStatus || form.status,
      variants: cleanVariants,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#1C1917]/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[92vh] flex flex-col bg-[#FAF8F4] rounded-3xl border border-[#E8E2D6] shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-white border-b border-[#E8E2D6] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="font-serif-display font-bold text-2xl text-[#1C1917]">
              {initialItem ? 'Modifier le plat' : 'Nouveau plat'}
            </h2>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                form.status === 'published'
                  ? 'bg-[#EEF4EC] text-[#3B5434] border-[#C9DEC3]'
                  : 'bg-[#F3EFE6] text-[#57534E] border-[#DED7C9]'
              }`}
            >
              {form.status === 'published' ? 'Publié' : 'Brouillon'}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#FAF8F4] hover:bg-[#F3EFE6] border border-[#E8E2D6] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Kitchen Part Selector: Ready To Go vs Heavy Food */}
          <div className="space-y-2">
            <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#78716C]">
              Partie du menu
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleSectionChange('ready-to-go')}
                className={`p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                  form.section === 'ready-to-go'
                    ? 'bg-[#EEF4EC] border-[#4A6741] ring-1 ring-[#4A6741]'
                    : 'bg-white border-[#E8E2D6] hover:border-[#4A6741]'
                }`}
              >
                <div className="w-9 h-9 rounded-xl bg-white border border-[#C9DEC3] flex items-center justify-center text-[#4A6741]">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#1C1917]">01 · Ready To Go</p>
                  <p className="text-[11px] text-[#57534E]">Rapide, snacks, boissons & sucré</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleSectionChange('heavy-food')}
                className={`p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                  form.section === 'heavy-food'
                    ? 'bg-[#FBF0EE] border-[#C83E2B] ring-1 ring-[#C83E2B]'
                    : 'bg-white border-[#E8E2D6] hover:border-[#C83E2B]'
                }`}
              >
                <div className="w-9 h-9 rounded-xl bg-white border border-[#EBCBC6] flex items-center justify-center text-[#C83E2B]">
                  <Flame className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#1C1917]">02 · Heavy Food</p>
                  <p className="text-[11px] text-[#57534E]">Plats consistants préparés à la commande</p>
                </div>
              </button>
            </div>
          </div>

          {/* Picture Manager */}
          <div className="p-4 rounded-2xl bg-white border border-[#E8E2D6] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#78716C] flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5" /> Photo du plat
              </label>
              <div className="flex gap-1.5">
                {[
                  { id: 'upload', label: 'Importer' },
                  { id: 'gallery', label: 'Galerie' },
                  { id: 'url', label: 'URL' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setImageTab(t.id)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                      imageTab === t.id
                        ? 'bg-[#1C1917] text-[#FAF8F4] border-[#1C1917]'
                        : 'bg-[#FAF8F4] text-[#57534E] border-[#E8E2D6]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-4 aspect-[4/3] rounded-xl overflow-hidden border border-[#E8E2D6] bg-[#F3EFE6]">
                <img
                  src={form.image || './images/lunchbox-rice.jpg'}
                  alt="Aperçu"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="sm:col-span-8">
                {imageTab === 'upload' && (
                  <>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploading}
                      className="w-full py-6 px-4 rounded-xl border border-dashed border-[#C8C0B2] bg-[#FAF8F4] hover:bg-[#F3EFE6] flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Upload className="w-5 h-5 text-[#C83E2B]" />
                      <span className="font-semibold text-xs text-[#1C1917]">
                        {uploading ? 'Optimisation...' : 'Choisir une photo depuis votre appareil'}
                      </span>
                      <span className="text-[11px] text-[#78716C]">JPG, PNG ou WebP</span>
                    </button>
                  </>
                )}

                {imageTab === 'gallery' && (
                  <div className="grid grid-cols-4 gap-2">
                    {BUILTIN_GALLERY.map((pic) => (
                      <button
                        key={pic.url}
                        type="button"
                        onClick={() => setForm((p) => ({ ...p, image: pic.url }))}
                        className={`aspect-square rounded-lg overflow-hidden border-2 cursor-pointer ${
                          form.image === pic.url ? 'border-[#C83E2B]' : 'border-transparent'
                        }`}
                        title={pic.label}
                      >
                        <img src={pic.url} alt={pic.label} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                {imageTab === 'url' && (
                  <input
                    type="url"
                    value={form.image}
                    onChange={(e) => setForm((p) => ({ ...p, image: e.target.value }))}
                    placeholder="https://exemple.com/photo-plat.jpg"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-medium"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Core Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2 space-y-1">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                Nom du plat *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="Ex : Lunch Box Riz au Poulet"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DED7C9] text-sm font-medium focus:outline-none focus:border-[#1C1917]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                Sous-catégorie
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DED7C9] text-sm font-medium focus:outline-none focus:border-[#1C1917]"
              >
                {sectionCategories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                Prix ({currency})
              </label>
              <input
                type="number"
                min="0"
                step="100"
                value={form.price}
                onChange={(e) => setForm((p) => ({ ...p, price: Number(e.target.value) }))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DED7C9] tabular-nums text-sm font-semibold focus:outline-none focus:border-[#1C1917]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                Mention discrète (optionnel)
              </label>
              <input
                type="text"
                value={form.badge}
                onChange={(e) => setForm((p) => ({ ...p, badge: e.target.value }))}
                placeholder="Ex : Signature, Chef Choice, Express"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DED7C9] text-sm focus:outline-none focus:border-[#1C1917]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                Temps de préparation
              </label>
              <input
                type="text"
                value={form.prepTime}
                onChange={(e) => setForm((p) => ({ ...p, prepTime: e.target.value }))}
                placeholder="Ex : 12 min"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DED7C9] text-sm focus:outline-none focus:border-[#1C1917]"
              />
            </div>

            <div className="sm:col-span-2 space-y-1">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                Description
              </label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                placeholder="Décrivez les saveurs et la préparation..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DED7C9] text-sm focus:outline-none focus:border-[#1C1917]"
              />
            </div>
          </div>

          {/* Contains / Ingredients */}
          <div className="p-4 rounded-2xl bg-white border border-[#E8E2D6] space-y-3">
            <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#78716C]">
              Composition / Ingrédients
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newIngredient}
                onChange={(e) => setNewIngredient(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addIngredient();
                  }
                }}
                placeholder="Ajouter un ingrédient puis Entrée..."
                className="flex-1 px-3.5 py-2 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs focus:outline-none focus:border-[#1C1917]"
              />
              <button
                type="button"
                onClick={addIngredient}
                className="px-4 py-2 rounded-xl bg-[#1C1917] text-[#FAF8F4] font-semibold text-xs flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Ajouter
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {form.contains.length === 0 ? (
                <p className="text-xs text-[#A8A29E] italic">Aucun ingrédient ajouté.</p>
              ) : (
                form.contains.map((ing, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-medium"
                  >
                    {ing}
                    <button
                      type="button"
                      onClick={() => removeIngredient(idx)}
                      className="text-[#78716C] hover:text-[#C83E2B] cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))
              )}
            </div>
          </div>

          {/* Allergens */}
          <div className="space-y-2">
            <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#78716C]">
              Allergènes & Régimes
            </label>
            <div className="flex flex-wrap gap-1.5">
              {ALLERGEN_OPTIONS.map((alg) => {
                const selected = form.allergens.includes(alg);
                return (
                  <button
                    key={alg}
                    type="button"
                    onClick={() => toggleAllergen(alg)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#1C1917] text-[#FAF8F4] border-[#1C1917]'
                        : 'bg-white text-[#57534E] border-[#E8E2D6]'
                    }`}
                  >
                    {selected ? '✓ ' : '+ '}
                    {alg}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Variants */}
          <div className="p-4 rounded-2xl bg-white border border-[#E8E2D6] space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#78716C]">
                  Formats / Variantes (optionnel)
                </label>
                <p className="text-[11px] text-[#A8A29E]">
                  Ex : Petit format / Grand format, ou saveurs au choix.
                </p>
              </div>
              <button
                type="button"
                onClick={addVariant}
                className="px-3 py-1.5 rounded-full bg-[#FAF8F4] hover:bg-[#F3EFE6] border border-[#E8E2D6] text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Ajouter
              </button>
            </div>

            {form.variants.map((v, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Nom (ex : Grand format)"
                  value={v.label}
                  onChange={(e) => updateVariant(idx, 'label', e.target.value)}
                  className="flex-1 px-3 py-2 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-medium"
                />
                <input
                  type="number"
                  placeholder="Prix"
                  value={v.price}
                  onChange={(e) => updateVariant(idx, 'price', e.target.value)}
                  className="w-28 px-3 py-2 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] tabular-nums text-xs font-semibold"
                />
                <button
                  type="button"
                  onClick={() => removeVariant(idx)}
                  className="p-2 rounded-xl border border-[#E8E2D6] text-[#C83E2B] hover:bg-[#FBF0EE] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white border-t border-[#E8E2D6] flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => handleSubmit('draft')}
            className="px-5 py-2.5 rounded-full bg-[#FAF8F4] hover:bg-[#F3EFE6] border border-[#DED7C9] text-[#1C1917] font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <FileEdit className="w-3.5 h-3.5" /> Enregistrer en brouillon
          </button>

          <button
            type="button"
            onClick={() => handleSubmit('published')}
            className="px-6 py-2.5 rounded-full bg-[#1C1917] hover:bg-[#292524] text-[#FAF8F4] font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[#E7D7B9]" /> Enregistrer & Publier
          </button>
        </div>
      </div>
    </div>
  );
}
