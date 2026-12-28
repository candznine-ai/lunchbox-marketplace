import React, { useState } from 'react';
import { Plus, Trash2, RotateCcw, Eye, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { BUILTIN_GALLERY } from '../data/initialData';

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
        { id: `combo-${Date.now()}`, label: `COMBO ${nextNum}`, description: '', price: '' },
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
                { id: `item-${Date.now()}`, name: 'Nouveau plat', price: '1000' },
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
          items: [{ id: `it-${Date.now()}`, name: 'Nouveau plat', price: '1500' }],
        },
      ],
    });
    setExpandedId(id);
    flash('Nouvelle section ajoutée au Standby Menu.');
  };

  return (
    <div className="space-y-6">
      {/* Top Action Header */}
      <div className="washi-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif-display font-bold text-xl text-[#1C1917]">
            Éditeur Standby Menu (Tableau 1:1)
          </h2>
          <p className="text-xs text-[#78716C] mt-0.5">
            Toutes vos modifications s’appliquent instantanément sur la page Standby Menu.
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
            <Plus className="w-3.5 h-3.5" /> Ajouter une section
          </button>
          <button
            onClick={() => {
              if (window.confirm('Réinitialiser le Standby Menu à la version originale 1:1 ?')) {
                onResetStandbyMenu();
                flash('Standby Menu réinitialisé.');
              }
            }}
            className="px-3.5 py-2 rounded-full bg-[#FBF0EE] text-[#C83E2B] text-xs font-semibold flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset 1:1
          </button>
        </div>
      </div>

      {notice && (
        <div className="p-3 rounded-2xl bg-[#EEF4EC] border border-[#C9DEC3] text-[#3B5434] text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {notice}
        </div>
      )}

      {/* General Board Texts & QR */}
      <div className="washi-card rounded-2xl p-5 space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
          Textes du tableau & QR Code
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
              Titre Formules Midi
            </label>
            <input
              type="text"
              value={standbyMenu.combosTitle || ''}
              onChange={(e) => updateField('combosTitle', e.target.value)}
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
              Lien du QR Code (Scan & Discover)
            </label>
            <input
              type="url"
              value={standbyMenu.qrUrl || ''}
              onChange={(e) => updateField('qrUrl', e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs"
            />
          </div>
        </div>
      </div>

      {/* Formules Midi (Combos) Editor */}
      <div className="washi-card rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
            Formules Midi (COMBO 1, COMBO 2, COMBO 3)
          </h3>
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
                  placeholder="Prix (ex: 3500)"
                  className="w-24 px-2.5 py-1.5 rounded-lg bg-white border border-[#E8E2D6] tabular-nums text-xs font-bold"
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
                placeholder="Ex: 1 Wrap omelette + 1 Frites + 1 Boisson fraîche"
                className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#E8E2D6] text-xs"
              />
            </div>
          ))}
        </div>
      </div>

      {/* All Menu Sections Accordion Editor */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#78716C] px-1">
          Catégories & Prix du Tableau ({standbyMenu.sections?.length || 0} sections)
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {(standbyMenu.sections || []).map((sec) => {
            const isOpen = expandedId === sec.id;
            return (
              <div key={sec.id} className="washi-card rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : sec.id)}
                  className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      style={{
                        backgroundColor: sec.accent === 'purple' ? '#6D28D9' : '#FFE11A',
                        color: sec.accent === 'purple' ? '#FFFFFF' : '#111111',
                      }}
                      className="px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold uppercase shrink-0"
                    >
                      {sec.title}
                    </span>
                    <span className="text-xs text-[#78716C]">
                      {sec.items?.length || 0} article(s)
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#78716C]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#78716C]" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-1 border-t border-[#E8E2D6] space-y-3">
                    {/* Section Title, Accent & Thumbnail */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
                      <input
                        type="text"
                        value={sec.title}
                        onChange={(e) => updateSection(sec.id, { title: e.target.value })}
                        placeholder="Nom de la section"
                        className="px-3 py-1.5 rounded-lg bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-bold"
                      />
                      <select
                        value={sec.accent || 'yellow'}
                        onChange={(e) => updateSection(sec.id, { accent: e.target.value })}
                        className="px-3 py-1.5 rounded-lg bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-semibold"
                      >
                        <option value="yellow">Ruban Jaune</option>
                        <option value="purple">Ruban Violet</option>
                      </select>
                      <select
                        value={sec.image || ''}
                        onChange={(e) => updateSection(sec.id, { image: e.target.value })}
                        className="px-3 py-1.5 rounded-lg bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-semibold"
                      >
                        {BUILTIN_GALLERY.map((g) => (
                          <option key={g.url} value={g.url}>
                            Photo : {g.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Items Rows */}
                    <div className="space-y-2">
                      {(sec.items || []).map((item) => (
                        <div key={item.id} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={item.name}
                            onChange={(e) =>
                              updateSectionItem(sec.id, item.id, 'name', e.target.value)
                            }
                            placeholder="Nom du plat"
                            className="flex-1 px-3 py-1.5 rounded-lg bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-medium"
                          />
                          <input
                            type="text"
                            value={item.price}
                            onChange={(e) =>
                              updateSectionItem(sec.id, item.id, 'price', e.target.value)
                            }
                            placeholder="Prix"
                            className="w-24 px-2.5 py-1.5 rounded-lg bg-[#FAF8F4] border border-[#E8E2D6] tabular-nums text-xs font-bold"
                          />
                          <button
                            type="button"
                            onClick={() => removeSectionItem(sec.id, item.id)}
                            className="p-1.5 rounded-lg text-[#C83E2B] hover:bg-[#FBF0EE] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => addSectionItem(sec.id)}
                      className="px-3 py-1.5 rounded-full bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Ajouter un article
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
