import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  RotateCcw,
  Eye,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Upload,
  X,
  Image as ImageIcon,
} from 'lucide-react';
import { BUILTIN_GALLERY } from '../data/initialData';
import { compressImageFile } from '../utils/format';

/**
 * Compact inline photo uploader + URL + remove control (zero popups!).
 */
function InlinePhotoControl({ value, onChange, label = 'Photo' }) {
  const [busy, setBusy] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const dataUrl = await compressImageFile(file, 640, 0.8);
      onChange(dataUrl);
    } catch {
      alert('Impossible de lire cette image.');
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  return (
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#E8E2D6] bg-[#FAF8F4] flex items-center justify-center shrink-0">
        {value ? (
          <img src={value} alt={label} className="w-full h-full object-cover" />
        ) : (
          <ImageIcon className="w-4 h-4 text-[#A8A29E]" />
        )}
      </div>

      <label className="px-2.5 py-1.5 rounded-lg bg-[#1C1917] text-[#FAF8F4] text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer shrink-0 hover:opacity-90">
        <Upload className="w-3 h-3" />
        <span>{busy ? '...' : 'Importer'}</span>
        <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
      </label>

      <input
        type="text"
        value={value?.startsWith('data:') ? '' : value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={value?.startsWith('data:') ? 'Photo importée ✓' : 'ou coller URL photo...'}
        className="flex-1 min-w-[110px] px-2.5 py-1.5 rounded-lg bg-[#FAF8F4] border border-[#E8E2D6] text-[11px]"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          title="Retirer la photo"
          className="p-1.5 rounded-lg text-[#C83E2B] hover:bg-[#FBF0EE] cursor-pointer shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

export default function StandbyMenuEditor({
  standbyMenu,
  onUpdateStandbyMenu,
  onResetStandbyMenu,
  onOpenStandbyView,
}) {
  const [expandedId, setExpandedId] = useState(standbyMenu.sections?.[0]?.id || null);
  const [notice, setNotice] = useState('');

  const flash = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 2200);
  };

  const updateField = (field, value) => {
    onUpdateStandbyMenu({ ...standbyMenu, [field]: value });
  };

  const updateCombo = (comboId, field, value) => {
    onUpdateStandbyMenu({
      ...standbyMenu,
      combos: (standbyMenu.combos || []).map((c) =>
        c.id === comboId ? { ...c, [field]: value } : c
      ),
    });
  };

  const addCombo = () => {
    const nextNum = (standbyMenu.combos?.length || 0) + 1;
    onUpdateStandbyMenu({
      ...standbyMenu,
      combos: [
        ...(standbyMenu.combos || []),
        {
          id: `combo-${Date.now()}`,
          label: `COMBO ${nextNum}`,
          description: '',
          price: '',
          image: './images/wraps-burger.jpg',
        },
      ],
    });
    flash(`COMBO ${nextNum} ajouté.`);
  };

  const removeCombo = (comboId) => {
    onUpdateStandbyMenu({
      ...standbyMenu,
      combos: (standbyMenu.combos || []).filter((c) => c.id !== comboId),
    });
  };

  const updateSection = (secId, patch) => {
    onUpdateStandbyMenu({
      ...standbyMenu,
      sections: (standbyMenu.sections || []).map((s) => (s.id === secId ? { ...s, ...patch } : s)),
    });
  };

  const deleteSection = (secId) => {
    onUpdateStandbyMenu({
      ...standbyMenu,
      sections: (standbyMenu.sections || []).filter((s) => s.id !== secId),
    });
    flash('Section supprimée.');
  };

  const updateSectionItem = (secId, itemId, field, value) => {
    onUpdateStandbyMenu({
      ...standbyMenu,
      sections: (standbyMenu.sections || []).map((s) =>
        s.id === secId
          ? {
              ...s,
              items: (s.items || []).map((it) =>
                it.id === itemId ? { ...it, [field]: value } : it
              ),
            }
          : s
      ),
    });
  };

  const addSectionItem = (secId) => {
    onUpdateStandbyMenu({
      ...standbyMenu,
      sections: (standbyMenu.sections || []).map((s) =>
        s.id === secId
          ? {
              ...s,
              items: [
                ...(s.items || []),
                {
                  id: `item-${Date.now()}`,
                  name: 'Nouveau plat',
                  prompt: 'Description courte & gourmande',
                  price: '1500',
                  badge: 'NEW',
                  image: '',
                },
              ],
            }
          : s
      ),
    });
  };

  const removeSectionItem = (secId, itemId) => {
    onUpdateStandbyMenu({
      ...standbyMenu,
      sections: (standbyMenu.sections || []).map((s) =>
        s.id === secId ? { ...s, items: (s.items || []).filter((it) => it.id !== itemId) } : s
      ),
    });
  };

  const addNewSection = () => {
    const id = `custom-${Date.now()}`;
    onUpdateStandbyMenu({
      ...standbyMenu,
      sections: [
        ...(standbyMenu.sections || []),
        {
          id,
          title: 'NOUVELLE SECTION',
          accent: 'yellow',
          image: './images/wraps-burger.jpg',
          items: [
            {
              id: `it-${Date.now()}`,
              name: 'Nouveau plat',
              prompt: 'Saveur maison',
              price: '1500',
              badge: 'NEW',
              image: '',
            },
          ],
        },
      ],
    });
    setExpandedId(id);
    flash('Nouvelle section ajoutée.');
  };

  return (
    <div className="space-y-6">
      {/* Top Action Header */}
      <div className="washi-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif-display font-bold text-xl text-[#1C1917]">
            Éditeur Complet — Standby Menu
          </h2>
          <p className="text-xs text-[#78716C] mt-0.5">
            Modifiez directement chaque section, chaque plat, son texte descriptif, son badge et sa propre photo (sans pop-up).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={onOpenStandbyView}
            className="px-4 py-2 rounded-full bg-[#FFE11A] keep-dark-ink text-[#111111] text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" /> Voir le Standby Menu
          </button>
          <button
            onClick={addNewSection}
            className="px-4 py-2 rounded-full bg-[#1C1917] text-[#FAF8F4] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Nouvelle section
          </button>
          <button
            onClick={() => {
              if (window.confirm('Réinitialiser tout le Standby Menu par défaut ?')) {
                onResetStandbyMenu();
                flash('Standby Menu réinitialisé.');
              }
            }}
            className="px-3.5 py-2 rounded-full bg-[#FBF0EE] text-[#C83E2B] text-xs font-semibold flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      {notice && (
        <div className="p-3 rounded-2xl bg-[#EEF4EC] border border-[#C9DEC3] text-[#3B5434] text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {notice}
        </div>
      )}

      {/* General Board Texts, Hero Picture & QR */}
      <div className="washi-card rounded-2xl p-5 space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
          En-tête, Photo Principale & QR Code
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-[#78716C] mb-1">
              Badge sous le logo
            </label>
            <input
              type="text"
              value={standbyMenu.subtitleBadge || ''}
              onChange={(e) => updateField('subtitleBadge', e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-semibold"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#78716C] mb-1">
              Légende sur la photo principale
            </label>
            <input
              type="text"
              value={standbyMenu.heroCaption || ''}
              onChange={(e) => updateField('heroCaption', e.target.value)}
              placeholder="Ex: Fait minute • Chaud & Croustillant"
              className="w-full px-3 py-2 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-semibold"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#78716C] mb-1">
              Slogan bas de page
            </label>
            <input
              type="text"
              value={standbyMenu.footerTagline || ''}
              onChange={(e) => updateField('footerTagline', e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-semibold"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#78716C] mb-1">
              Lien du QR Code
            </label>
            <input
              type="url"
              value={standbyMenu.qrUrl || ''}
              onChange={(e) => updateField('qrUrl', e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs"
            />
          </div>
        </div>

        <div className="pt-2 border-t border-[#E8E2D6] grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-semibold text-[#78716C] mb-2">
              Image de fond de la page Standby Menu
            </label>
            <InlinePhotoControl
              value={standbyMenu.backdropImage || './images/banner-heavy-food.jpg'}
              onChange={(url) => updateField('backdropImage', url)}
              label="Fond Standby Menu"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#78716C] mb-2">
              Photo Principale
            </label>
            <InlinePhotoControl
              value={standbyMenu.heroImage}
              onChange={(url) => updateField('heroImage', url)}
              label="Photo Principale"
            />
          </div>
        </div>
      </div>

      {/* Formules Midi (Combos) Editor */}
      <div className="washi-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
              Formules Midi (Combos)
            </h3>
            <input
              type="text"
              value={standbyMenu.combosTitle || ''}
              onChange={(e) => updateField('combosTitle', e.target.value)}
              className="px-3 py-1 rounded-lg bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-bold"
            />
          </div>
          <button
            onClick={addCombo}
            className="px-3 py-1.5 rounded-full bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-semibold flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Ajouter Combo
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {(standbyMenu.combos || []).map((combo) => (
            <div
              key={combo.id}
              className="p-3.5 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] space-y-2.5"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={combo.label}
                  onChange={(e) => updateCombo(combo.id, 'label', e.target.value)}
                  placeholder="COMBO 1"
                  className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#E8E2D6] text-xs font-bold"
                />
                <input
                  type="text"
                  value={combo.price}
                  onChange={(e) => updateCombo(combo.id, 'price', e.target.value)}
                  placeholder="Prix"
                  className="w-20 px-2.5 py-1.5 rounded-lg bg-white border border-[#E8E2D6] tabular-nums text-xs font-bold"
                />
                <button
                  onClick={() => removeCombo(combo.id)}
                  className="p-1.5 text-[#C83E2B] hover:bg-[#FBF0EE] rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <textarea
                rows={2}
                value={combo.description}
                onChange={(e) => updateCombo(combo.id, 'description', e.target.value)}
                placeholder="Contenu du combo..."
                className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#E8E2D6] text-xs"
              />
              <InlinePhotoControl
                value={combo.image}
                onChange={(url) => updateCombo(combo.id, 'image', url)}
                label={combo.label}
              />
            </div>
          ))}
        </div>
      </div>

      {/* All Menu Sections & Per-Dish Picture / Prompt Editor */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#78716C] px-1">
          Sections & Plats — Photos, Textes Stylisés & Prix ({standbyMenu.sections?.length || 0} sections)
        </h3>

        <div className="space-y-3">
          {(standbyMenu.sections || []).map((sec) => {
            const isOpen = expandedId === sec.id;
            return (
              <div key={sec.id} className="washi-card rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : sec.id)}
                  className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {sec.image && (
                      <img
                        src={sec.image}
                        alt={sec.title}
                        className="w-9 h-9 rounded-lg object-cover border border-[#E8E2D6] shrink-0"
                      />
                    )}
                    <span
                      style={{
                        backgroundColor:
                          sec.accent === 'purple'
                            ? '#7C3AED'
                            : sec.accent === 'crimson'
                            ? '#E1381F'
                            : sec.accent === 'emerald'
                            ? '#10B981'
                            : '#FFE11A',
                        color:
                          sec.accent === 'purple' || sec.accent === 'crimson'
                            ? '#FFFFFF'
                            : '#111111',
                      }}
                      className="px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold uppercase shrink-0"
                    >
                      {sec.title}
                    </span>
                    <span className="text-xs text-[#78716C]">
                      {sec.items?.length || 0} plat(s)
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#78716C]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#78716C]" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-4 pb-5 pt-2 border-t border-[#E8E2D6] space-y-4">
                    {/* Section Controls */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 pt-1 items-center">
                      <input
                        type="text"
                        value={sec.title}
                        onChange={(e) => updateSection(sec.id, { title: e.target.value })}
                        placeholder="Nom de la section"
                        className="lg:col-span-4 px-3 py-2 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-bold"
                      />
                      <select
                        value={sec.accent || 'yellow'}
                        onChange={(e) => updateSection(sec.id, { accent: e.target.value })}
                        className="lg:col-span-2 px-3 py-2 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-semibold"
                      >
                        <option value="yellow">Ruban Jaune</option>
                        <option value="purple">Ruban Violet</option>
                        <option value="crimson">Ruban Rouge</option>
                        <option value="emerald">Ruban Émeraude</option>
                      </select>
                      <div className="lg:col-span-5">
                        <InlinePhotoControl
                          value={sec.image}
                          onChange={(url) => updateSection(sec.id, { image: url })}
                          label={sec.title}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Supprimer la section "${sec.title}" ?`)) {
                            deleteSection(sec.id);
                          }
                        }}
                        title="Supprimer cette section"
                        className="lg:col-span-1 justify-self-end p-2 rounded-xl bg-[#FBF0EE] text-[#C83E2B] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Individual Dishes List with Per-Dish Image, Prompt, Badge & Price */}
                    <div className="space-y-2.5">
                      {(sec.items || []).map((item) => (
                        <div
                          key={item.id}
                          className="p-3 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] space-y-2.5"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
                            <input
                              type="text"
                              value={item.name}
                              onChange={(e) =>
                                updateSectionItem(sec.id, item.id, 'name', e.target.value)
                              }
                              placeholder="Nom du plat"
                              className="md:col-span-4 px-3 py-1.5 rounded-lg bg-white border border-[#E8E2D6] text-xs font-bold"
                            />
                            <input
                              type="text"
                              value={item.prompt || ''}
                              onChange={(e) =>
                                updateSectionItem(sec.id, item.id, 'prompt', e.target.value)
                              }
                              placeholder="Texte stylisé / accroche (ex: Croustillant & fondant)"
                              className="md:col-span-4 px-3 py-1.5 rounded-lg bg-white border border-[#E8E2D6] text-xs italic"
                            />
                            <input
                              type="text"
                              value={item.badge || ''}
                              onChange={(e) =>
                                updateSectionItem(sec.id, item.id, 'badge', e.target.value)
                              }
                              placeholder="Badge (TOP, HOT)"
                              className="md:col-span-2 px-2.5 py-1.5 rounded-lg bg-white border border-[#E8E2D6] text-xs font-bold uppercase"
                            />
                            <div className="md:col-span-2 flex items-center gap-1.5">
                              <input
                                type="text"
                                value={item.price}
                                onChange={(e) =>
                                  updateSectionItem(sec.id, item.id, 'price', e.target.value)
                                }
                                placeholder="Prix"
                                className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#E8E2D6] tabular-nums text-xs font-bold"
                              />
                              <button
                                type="button"
                                onClick={() => removeSectionItem(sec.id, item.id)}
                                className="p-1.5 rounded-lg text-[#C83E2B] hover:bg-[#FBF0EE] cursor-pointer shrink-0"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* Per-Dish Editable Picture Row */}
                          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#E8E2D6]/70">
                            <span className="text-[11px] font-semibold text-[#78716C]">
                              Photo du plat :
                            </span>
                            <div className="flex-1 min-w-[240px]">
                              <InlinePhotoControl
                                value={item.image}
                                onChange={(url) =>
                                  updateSectionItem(sec.id, item.id, 'image', url)
                                }
                                label={item.name}
                              />
                            </div>
                            <select
                              value=""
                              onChange={(e) => {
                                if (e.target.value) {
                                  updateSectionItem(sec.id, item.id, 'image', e.target.value);
                                }
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-white border border-[#E8E2D6] text-[11px] font-medium"
                            >
                              <option value="">Galerie rapide...</option>
                              {BUILTIN_GALLERY.map((g) => (
                                <option key={g.url} value={g.url}>
                                  {g.label}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => addSectionItem(sec.id)}
                      className="px-4 py-2 rounded-full bg-[#1C1917] text-[#FAF8F4] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Ajouter un plat dans {sec.title}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
