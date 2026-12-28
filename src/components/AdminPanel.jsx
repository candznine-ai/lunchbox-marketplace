import React, { useState } from 'react';
import {
  Plus,
  Edit3,
  Trash2,
  Copy,
  Globe,
  FileEdit,
  Search,
  MessageCircle,
  Settings,
  ClipboardList,
  UtensilsCrossed,
  Download,
  RotateCcw,
  CheckCircle2,
  ExternalLink,
  Zap,
  Flame,
  LayoutGrid,
} from 'lucide-react';
import { formatPrice, getWhatsAppUrl } from '../utils/format';
import AdminItemModal from './AdminItemModal';
import StandbyMenuEditor from './StandbyMenuEditor';

export default function AdminPanel({
  items,
  onSaveItem,
  onDeleteItem,
  onToggleStatus,
  onDuplicateItem,
  orders,
  onUpdateOrderStatus,
  settings,
  onUpdateSettings,
  onResetMenu,
  onImportMenu,
  theme,
  standbyMenu,
  onUpdateStandbyMenu,
  onResetStandbyMenu,
  onOpenStandbyView,
  initialTab = 'menu',
}) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [statusFilter, setStatusFilter] = useState('all');
  const [sectionFilter, setSectionFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalDefaultStatus, setModalDefaultStatus] = useState('published');
  const [savedNotice, setSavedNotice] = useState('');

  const publishedCount = items.filter((i) => i.status === 'published').length;
  const draftCount = items.filter((i) => i.status === 'draft').length;
  const readyCount = items.filter((i) => i.section === 'ready-to-go').length;
  const heavyCount = items.filter((i) => i.section !== 'ready-to-go').length;

  const filteredItems = items.filter((item) => {
    if (statusFilter !== 'all' && item.status !== statusFilter) return false;
    if (sectionFilter !== 'all' && (item.section || 'heavy-food') !== sectionFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        (item.description || '').toLowerCase().includes(q) ||
        (item.contains || []).some((c) => c.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const openCreateModal = (status = 'published') => {
    setEditingItem(null);
    setModalDefaultStatus(status);
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setModalDefaultStatus(item.status);
    setModalOpen(true);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify({ items, settings }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lunchbox-menu-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (Array.isArray(parsed.items)) {
          onImportMenu(parsed);
          notifySaved('Sauvegarde importée avec succès.');
        }
      } catch {
        alert('Fichier JSON invalide.');
      }
    };
    reader.readAsText(file);
  };

  const notifySaved = (msg = 'Modifications enregistrées.') => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(''), 2500);
  };

  return (
    <main className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-8 sm:py-10 space-y-6">
      {/* Studio Header with Authentic Lunchbox Logo */}
      <div className="washi-card rounded-3xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <img
            src={theme === 'dark' ? './images/lunchbox-logo-light.png' : './images/lunchbox-logo-dark.png'}
            alt={settings.restaurantName}
            className="h-14 w-auto object-contain shrink-0"
          />
          <div className="border-l border-[#E8E2D6] pl-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E1381F]">
              Administration • {settings.restaurantName}
            </span>
            <h1 className="font-serif-display font-bold text-2xl sm:text-3xl text-[#1C1917] mt-0.5">
              Gestion de la Carte & Livraisons
            </h1>
            <p className="text-xs sm:text-sm text-[#57534E] mt-0.5">
              Organisez vos articles en Ready To Go ou Heavy Food, préparez vos brouillons et configurez WhatsApp.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => openCreateModal('draft')}
            className="px-4 py-2.5 rounded-full bg-[#FAF8F4] hover:bg-[#F3EFE6] border border-[#DED7C9] text-[#1C1917] font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <FileEdit className="w-3.5 h-3.5" /> Nouveau Brouillon
          </button>
          <button
            onClick={() => openCreateModal('published')}
            className="px-5 py-2.5 rounded-full bg-[#1C1917] hover:bg-[#292524] text-[#FAF8F4] font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#E7D7B9]" /> Nouveau Plat
          </button>
        </div>
      </div>

      {savedNotice && (
        <div className="p-3.5 rounded-2xl bg-[#EEF4EC] border border-[#C9DEC3] text-[#3B5434] font-semibold text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {savedNotice}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#E8E2D6] pb-4">
        {[
          { id: 'menu', label: `Carte & Brouillons (${items.length})`, icon: UtensilsCrossed },
          { id: 'standby', label: 'Standby Menu (1:1)', icon: LayoutGrid },
          { id: 'orders', label: `Commandes (${orders.length})`, icon: ClipboardList },
          { id: 'settings', label: 'WhatsApp & Livraison', icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#1C1917] text-[#FAF8F4] border-[#1C1917]'
                  : 'bg-white text-[#57534E] border-[#E8E2D6] hover:border-[#1C1917]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" /> {tab.label}
            </button>
          );
        })}
      </div>

      {/* ================= TAB 1: MENU & DRAFTS ================= */}
      {activeTab === 'menu' && (
        <div className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="washi-card rounded-2xl p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                Publiés (En ligne)
              </p>
              <p className="font-serif-display font-bold text-3xl text-[#1C1917] mt-1">
                {publishedCount}
              </p>
            </div>
            <div className="washi-card rounded-2xl p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C83E2B]">
                Brouillons (Drafts)
              </p>
              <p className="font-serif-display font-bold text-3xl text-[#C83E2B] mt-1">
                {draftCount}
              </p>
            </div>
            <div className="washi-card rounded-2xl p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#4A6741]">
                01 · Ready To Go
              </p>
              <p className="font-serif-display font-bold text-3xl text-[#4A6741] mt-1">
                {readyCount}
              </p>
            </div>
            <div className="washi-card rounded-2xl p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                02 · Heavy Food
              </p>
              <p className="font-serif-display font-bold text-3xl text-[#1C1917] mt-1">
                {heavyCount}
              </p>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: `Tous (${items.length})` },
                { id: 'published', label: `Publiés (${publishedCount})` },
                { id: 'draft', label: `Brouillons (${draftCount})` },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setStatusFilter(f.id)}
                  className={`px-3.5 py-1.5 rounded-full border text-xs font-semibold cursor-pointer ${
                    statusFilter === f.id
                      ? 'bg-[#1C1917] text-[#FAF8F4] border-[#1C1917]'
                      : 'bg-white text-[#57534E] border-[#E8E2D6]'
                  }`}
                >
                  {f.label}
                </button>
              ))}

              <span className="w-px h-6 bg-[#E8E2D6] self-center mx-1 hidden sm:block" />

              {[
                { id: 'all', label: 'Toutes parties' },
                { id: 'ready-to-go', label: '01 · Ready To Go' },
                { id: 'heavy-food', label: '02 · Heavy Food' },
              ].map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSectionFilter(s.id)}
                  className={`px-3.5 py-1.5 rounded-full border text-xs font-semibold cursor-pointer ${
                    sectionFilter === s.id
                      ? 'bg-[#F3EFE6] text-[#1C1917] border-[#1C1917]'
                      : 'bg-white text-[#57534E] border-[#E8E2D6]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div className="relative lg:w-64">
              <Search className="w-4 h-4 text-[#A8A29E] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filtrer un plat..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#E8E2D6] text-xs focus:outline-none focus:border-[#1C1917]"
              />
            </div>
          </div>

          {/* Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredItems.map((item) => {
              const isDraft = item.status === 'draft';
              const isReady = item.section === 'ready-to-go';
              return (
                <div
                  key={item.id}
                  className={`washi-card rounded-2xl p-4 flex gap-4 ${
                    isDraft ? 'bg-[#FAF7F2] border-dashed border-[#C8C0B2]' : 'bg-white'
                  }`}
                >
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-[#F3EFE6]">
                    <img
                      src={item.image || './images/lunchbox-rice.jpg'}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                    <span
                      className={`absolute bottom-1.5 left-1.5 right-1.5 text-center py-0.5 rounded-full text-[10px] font-semibold ${
                        isDraft
                          ? 'bg-[#1C1917]/80 text-[#FAF8F4]'
                          : 'bg-[#EEF4EC]/95 text-[#3B5434]'
                      }`}
                    >
                      {isDraft ? 'Brouillon' : 'En ligne'}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif-display font-bold text-lg text-[#1C1917] leading-snug truncate">
                          {item.name}
                        </h3>
                        <span className="tabular-nums font-bold text-xs text-[#1C1917] shrink-0">
                          {formatPrice(item.price, settings.currency)}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            isReady
                              ? 'bg-[#EEF4EC] text-[#3B5434]'
                              : 'bg-[#FBF0EE] text-[#A63121]'
                          }`}
                        >
                          {isReady ? <Zap className="w-2.5 h-2.5" /> : <Flame className="w-2.5 h-2.5" />}
                          {isReady ? 'Ready To Go' : 'Heavy Food'}
                        </span>
                        {item.contains?.length > 0 && (
                          <span className="text-[11px] text-[#78716C]">
                            {item.contains.length} ingrédients
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 mt-3">
                      <button
                        onClick={() => openEditModal(item)}
                        className="px-3 py-1.5 rounded-full bg-[#1C1917] text-[#FAF8F4] text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="w-3 h-3" /> Modifier
                      </button>

                      <button
                        onClick={() => onToggleStatus(item.id)}
                        className="px-3 py-1.5 rounded-full bg-[#FAF8F4] hover:bg-[#F3EFE6] border border-[#E8E2D6] text-[#1C1917] text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        {isDraft ? (
                          <>
                            <Globe className="w-3 h-3 text-[#4A6741]" /> Publier
                          </>
                        ) : (
                          <>
                            <FileEdit className="w-3 h-3 text-[#78716C]" /> Brouillon
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => onDuplicateItem(item)}
                        title="Dupliquer en brouillon"
                        className="p-1.5 rounded-full bg-white border border-[#E8E2D6] text-[#57534E] hover:text-[#1C1917] cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => {
                          if (window.confirm(`Supprimer "${item.name}" ?`)) {
                            onDeleteItem(item.id);
                          }
                        }}
                        title="Supprimer"
                        className="p-1.5 rounded-full bg-white border border-[#E8E2D6] text-[#C83E2B] hover:bg-[#FBF0EE] cursor-pointer ml-auto"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================= TAB: STANDBY MENU EDITOR ================= */}
      {activeTab === 'standby' && (
        <StandbyMenuEditor
          standbyMenu={standbyMenu}
          onUpdateStandbyMenu={onUpdateStandbyMenu}
          onResetStandbyMenu={onResetStandbyMenu}
          onOpenStandbyView={onOpenStandbyView}
        />
      )}

      {/* ================= TAB 2: ORDERS ================= */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="washi-card rounded-3xl p-12 text-center space-y-2">
              <h3 className="font-serif-display font-bold text-2xl text-[#1C1917]">
                Aucune commande enregistrée
              </h3>
              <p className="text-sm text-[#78716C] max-w-md mx-auto">
                Toutes les commandes passées via WhatsApp ou votre canal secondaire seront archivées ici.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="washi-card rounded-2xl p-5 flex flex-col sm:flex-row justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="tabular-nums font-bold text-xs px-2.5 py-0.5 rounded-full bg-[#1C1917] text-[#FAF8F4]">
                        #{ord.id}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FAF8F4] border border-[#E8E2D6] text-[11px] font-semibold uppercase">
                        {ord.channel}
                      </span>
                      <span className="text-xs text-[#78716C]">
                        {new Date(ord.createdAt).toLocaleString('fr-FR')}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[#1C1917]">
                      {ord.customer?.name || 'Client'} • {ord.customer?.phone || '—'}
                      {ord.customer?.address ? ` • ${ord.customer.address}` : ''}
                    </p>
                    <ul className="text-xs text-[#57534E] space-y-0.5">
                      {ord.items.map((it, idx) => (
                        <li key={idx}>
                          • {it.quantity} × <strong>{it.name}</strong>
                          {it.variantLabel ? ` (${it.variantLabel})` : ''}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                    <span className="tabular-nums font-bold text-base text-[#1C1917]">
                      {formatPrice(ord.total, settings.currency)}
                    </span>
                    <select
                      value={ord.status}
                      onChange={(e) => onUpdateOrderStatus(ord.id, e.target.value)}
                      className="px-3 py-1.5 rounded-full border border-[#E8E2D6] text-xs font-semibold bg-[#FAF8F4]"
                    >
                      <option value="new">Nouvelle</option>
                      <option value="preparing">En préparation</option>
                      <option value="delivered">Livrée</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 3: SETTINGS ================= */}
      {activeTab === 'settings' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="washi-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#EEF4EC] text-[#2E7D4F] flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif-display font-bold text-xl text-[#1C1917]">
                  WhatsApp & Livraison
                </h3>
                <p className="text-xs text-[#78716C]">
                  Numéro de réception des commandes et tarifs de livraison.
                </p>
              </div>
            </div>

            <div className="space-y-3.5">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#78716C] mb-1">
                  Numéro WhatsApp (indicatif pays sans +)
                </label>
                <input
                  type="text"
                  value={settings.whatsappNumber}
                  onChange={(e) =>
                    onUpdateSettings({ ...settings, whatsappNumber: e.target.value })
                  }
                  placeholder="Ex : 221771234567"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] tabular-nums text-sm font-semibold focus:outline-none focus:border-[#1C1917]"
                />
                <a
                  href={getWhatsAppUrl(
                    settings.whatsappNumber,
                    `Test de commande depuis ${settings.restaurantName}`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 mt-1.5 text-xs font-semibold text-[#2E7D4F] hover:underline"
                >
                  Tester le lien WhatsApp <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#78716C] mb-1">
                    Devise
                  </label>
                  <input
                    type="text"
                    value={settings.currency}
                    onChange={(e) => onUpdateSettings({ ...settings, currency: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#78716C] mb-1">
                    Délai estimé
                  </label>
                  <input
                    type="text"
                    value={settings.estimatedDelivery}
                    onChange={(e) =>
                      onUpdateSettings({ ...settings, estimatedDelivery: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-sm font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#78716C] mb-1">
                    Frais de livraison
                  </label>
                  <input
                    type="number"
                    value={settings.deliveryFee}
                    onChange={(e) =>
                      onUpdateSettings({ ...settings, deliveryFee: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] tabular-nums text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#78716C] mb-1">
                    Gratuit dès
                  </label>
                  <input
                    type="number"
                    value={settings.freeDeliveryOver}
                    onChange={(e) =>
                      onUpdateSettings({ ...settings, freeDeliveryOver: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] tabular-nums text-sm font-semibold"
                  />
                </div>
              </div>

              <label className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] cursor-pointer">
                <span className="text-xs font-semibold text-[#1C1917]">
                  Restaurant actuellement ouvert aux commandes
                </span>
                <input
                  type="checkbox"
                  checked={settings.isOpen}
                  onChange={(e) => onUpdateSettings({ ...settings, isOpen: e.target.checked })}
                  className="w-4 h-4 accent-[#1C1917]"
                />
              </label>
            </div>
          </div>

          <div className="space-y-5">
            <div className="washi-card rounded-3xl p-6 space-y-4">
              <div>
                <h3 className="font-serif-display font-bold text-xl text-[#1C1917]">
                  Canal secondaire & Webhook
                </h3>
                <p className="text-xs text-[#78716C]">
                  Connectez Instagram, Telegram, téléphone ou un webhook livraison (Make, Zapier, n8n).
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#78716C] mb-1">
                    Canal
                  </label>
                  <select
                    value={settings.secondaryChannel?.type || 'instagram'}
                    onChange={(e) =>
                      onUpdateSettings({
                        ...settings,
                        secondaryChannel: {
                          ...settings.secondaryChannel,
                          type: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-semibold"
                  >
                    <option value="instagram">Instagram DM</option>
                    <option value="telegram">Telegram</option>
                    <option value="messenger">Messenger</option>
                    <option value="phone">Téléphone</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#78716C] mb-1">
                    Nom du bouton
                  </label>
                  <input
                    type="text"
                    value={settings.secondaryChannel?.label || ''}
                    onChange={(e) =>
                      onUpdateSettings({
                        ...settings,
                        secondaryChannel: {
                          ...settings.secondaryChannel,
                          label: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#78716C] mb-1">
                  Lien ou numéro
                </label>
                <input
                  type="text"
                  value={settings.secondaryChannel?.value || ''}
                  onChange={(e) =>
                    onUpdateSettings({
                      ...settings,
                      secondaryChannel: {
                        ...settings.secondaryChannel,
                        value: e.target.value,
                      },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#78716C] mb-1">
                  Webhook Livraison JSON (optionnel)
                </label>
                <input
                  type="url"
                  value={settings.webhookUrl || ''}
                  onChange={(e) => onUpdateSettings({ ...settings, webhookUrl: e.target.value })}
                  placeholder="https://hook.eu1.make.com/..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs"
                />
              </div>

              <button
                onClick={() => notifySaved('Configuration enregistrée.')}
                className="w-full py-3 rounded-full bg-[#1C1917] hover:bg-[#292524] text-[#FAF8F4] font-semibold text-xs cursor-pointer"
              >
                Enregistrer les paramètres
              </button>
            </div>

            <div className="washi-card rounded-3xl p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="font-semibold text-xs text-[#1C1917]">Sauvegarde JSON</h4>
                <p className="text-[11px] text-[#78716C]">Exportez ou restaurez votre carte.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={handleExportJson}
                  className="px-3.5 py-2 rounded-full bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Exporter
                </button>
                <label className="px-3.5 py-2 rounded-full bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-semibold cursor-pointer">
                  Importer
                  <input type="file" accept=".json" onChange={handleImportFile} className="hidden" />
                </label>
                <button
                  onClick={() => {
                    if (window.confirm('Réinitialiser la carte Lunchbox par défaut ?')) {
                      onResetMenu();
                      notifySaved('Carte réinitialisée.');
                    }
                  }}
                  className="px-3.5 py-2 rounded-full bg-[#FBF0EE] text-[#C83E2B] text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Item Editor Modal */}
      <AdminItemModal
        isOpen={modalOpen}
        initialItem={editingItem}
        defaultStatus={modalDefaultStatus}
        currency={settings.currency}
        onClose={() => setModalOpen(false)}
        onSave={(item) => {
          onSaveItem(item);
          notifySaved(
            item.status === 'draft'
              ? `"${item.name}" enregistré en brouillon.`
              : `"${item.name}" publié sur la carte.`
          );
        }}
      />
    </main>
  );
}
