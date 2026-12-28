import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  Bike,
  ShoppingBag,
  Copy,
  Check,
  ExternalLink,
  Send,
} from 'lucide-react';
import { formatPrice, buildOrderMessage, getWhatsAppUrl } from '../utils/format';
import { detectDevice } from '../utils/analytics';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  settings,
  onRecordOrder,
}) {
  const [orderType, setOrderType] = useState('delivery');
  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    address: '',
    paymentMethod: settings.paymentMethods?.[0] || 'Cash à la livraison',
    notes: '',
  });
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [webhookStatus, setWebhookStatus] = useState(null);
  const [lastOrderId, setLastOrderId] = useState(null);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const isFreeDelivery =
    orderType === 'pickup' ||
    (settings.freeDeliveryOver > 0 && subtotal >= settings.freeDeliveryOver);
  const deliveryFee = isFreeDelivery ? 0 : Number(settings.deliveryFee) || 0;
  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, (Number(settings.freeDeliveryOver) || 0) - subtotal);

  const generateOrderId = () => `LB-${Math.floor(1000 + Math.random() * 9000)}`;

  const dispatchOrder = async (channel) => {
    if (cart.length === 0) return;
    const orderId = generateOrderId();
    setLastOrderId(orderId);

    const message = buildOrderMessage({
      orderId,
      items: cart,
      subtotal,
      deliveryFee,
      total,
      customer,
      orderType,
      settings,
    });

    const orderRecord = {
      id: orderId,
      createdAt: new Date().toISOString(),
      channel,
      orderType,
      device: detectDevice(),
      items: cart,
      subtotal,
      deliveryFee,
      total,
      customer: { ...customer },
      status: 'new',
    };

    onRecordOrder(orderRecord);

    if (settings.webhookUrl && settings.webhookUrl.trim()) {
      setWebhookStatus('sending');
      try {
        await fetch(settings.webhookUrl.trim(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orderRecord),
        });
        setWebhookStatus('sent');
      } catch {
        setWebhookStatus('error');
      }
    }

    if (channel === 'whatsapp') {
      window.open(getWhatsAppUrl(settings.whatsappNumber, message), '_blank', 'noopener,noreferrer');
    } else if (channel === 'copy') {
      try {
        await navigator.clipboard.writeText(message);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } catch {
        setShowPreview(true);
      }
    } else if (channel === 'secondary' && settings.secondaryChannel?.value) {
      try {
        await navigator.clipboard.writeText(message);
      } catch {}
      const val = settings.secondaryChannel.value.trim();
      const targetUrl =
        settings.secondaryChannel.type === 'phone'
          ? `tel:${val}`
          : val.startsWith('http')
          ? val
          : `https://${val}`;
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const previewMessage = buildOrderMessage({
    orderId: lastOrderId || 'LB-PREVIEW',
    items: cart,
    subtotal,
    deliveryFee,
    total,
    customer,
    orderType,
    settings,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1917]/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg h-[100dvh] bg-[#FAF8F4] border-l border-[#E8E2D6] flex flex-col shadow-2xl"
      >
        {/* Header with Authentic Lunchbox Logo */}
        <div className="px-6 py-4 bg-[#171310] text-white border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <img
              src="./images/lunchbox-logo-light.png"
              alt={settings.restaurantName}
              className="h-10 w-auto object-contain shrink-0"
            />
            <div className="border-l border-white/15 pl-3">
              <h2 className="font-serif-display font-bold text-xl text-white leading-none">
                Votre Commande
              </h2>
              <p className="text-[11px] text-[#D6CFC5] mt-1">
                {cart.reduce((s, i) => s + i.quantity, 0)} article(s) • Livraison {settings.estimatedDelivery}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-white border border-[#E8E2D6] flex items-center justify-center">
                <ShoppingBag className="w-7 h-7 text-[#A8A29E]" />
              </div>
              <div>
                <h3 className="font-serif-display font-bold text-2xl text-[#1C1917]">
                  Votre panier est vide
                </h3>
                <p className="text-sm text-[#78716C] mt-1 max-w-xs">
                  Parcourez nos sections Ready To Go et Heavy Food pour composer votre repas.
                </p>
              </div>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-[#1C1917] text-[#FAF8F4] text-xs font-semibold cursor-pointer"
              >
                Découvrir la carte
              </button>
            </div>
          ) : (
            <>
              {/* Delivery / Pickup Toggle */}
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-white border border-[#E8E2D6]">
                <button
                  onClick={() => setOrderType('delivery')}
                  className={`flex items-center justify-center gap-2 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    orderType === 'delivery'
                      ? 'bg-[#1C1917] text-[#FAF8F4]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  <Bike className="w-3.5 h-3.5" /> Livraison
                </button>
                <button
                  onClick={() => setOrderType('pickup')}
                  className={`flex items-center justify-center gap-2 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    orderType === 'pickup'
                      ? 'bg-[#1C1917] text-[#FAF8F4]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  <ShoppingBag className="w-3.5 h-3.5" /> À emporter
                </button>
              </div>

              {/* Free Delivery Progress */}
              {orderType === 'delivery' && settings.freeDeliveryOver > 0 && (
                <div className="p-3.5 rounded-2xl bg-white border border-[#E8E2D6] text-xs">
                  {remainingForFree > 0 ? (
                    <div className="space-y-2">
                      <p className="text-[#57534E]">
                        Plus que{' '}
                        <strong className="text-[#1C1917] tabular-nums">
                          {formatPrice(remainingForFree, settings.currency)}
                        </strong>{' '}
                        pour bénéficier de la livraison offerte.
                      </p>
                      <div className="w-full h-1.5 bg-[#F3EFE6] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#4A6741] transition-all duration-300"
                          style={{
                            width: `${Math.min(100, (subtotal / settings.freeDeliveryOver) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  ) : (
                    <p className="text-[#3B5434] font-semibold">
                      ✓ Livraison offerte appliquée à votre commande
                    </p>
                  )}
                </div>
              )}

              {/* Cart Items */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#78716C]">
                    Articles sélectionnés
                  </h3>
                  <button
                    onClick={onClearCart}
                    className="text-xs font-medium text-[#C83E2B] hover:underline cursor-pointer"
                  >
                    Vider
                  </button>
                </div>

                {cart.map((item) => (
                  <div
                    key={item.cartKey}
                    className="p-3.5 rounded-2xl bg-white border border-[#E8E2D6] flex gap-3.5"
                  >
                    <img
                      src={item.image || './images/lunchbox-rice.jpg'}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 bg-[#F3EFE6]"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-serif-display font-bold text-base text-[#1C1917] leading-tight">
                            {item.name}
                          </h4>
                          {item.variantLabel && (
                            <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-[#FAF8F4] border border-[#E8E2D6] text-[10px] font-semibold text-[#57534E]">
                              {item.variantLabel}
                            </span>
                          )}
                          {item.note && (
                            <p className="text-[11px] text-[#78716C] mt-0.5 italic">
                              “{item.note}”
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.cartKey)}
                          className="text-[#A8A29E] hover:text-[#C83E2B] p-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <span className="tabular-nums font-semibold text-xs text-[#1C1917]">
                          {formatPrice(item.unitPrice * item.quantity, settings.currency)}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => onUpdateQty(item.cartKey, item.quantity - 1)}
                            className="w-7 h-7 rounded-full bg-[#FAF8F4] border border-[#E8E2D6] flex items-center justify-center hover:border-[#1C1917] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="tabular-nums font-semibold text-xs w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQty(item.cartKey, item.quantity + 1)}
                            className="w-7 h-7 rounded-full bg-[#FAF8F4] border border-[#E8E2D6] flex items-center justify-center hover:border-[#1C1917] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Customer Details */}
              <div className="p-4 rounded-2xl bg-white border border-[#E8E2D6] space-y-3">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#78716C]">
                  Coordonnées de livraison
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    placeholder="Votre nom *"
                    value={customer.name}
                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-medium focus:outline-none focus:border-[#1C1917]"
                  />
                  <input
                    type="tel"
                    placeholder="Téléphone *"
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-medium focus:outline-none focus:border-[#1C1917]"
                  />
                </div>
                {orderType === 'delivery' && (
                  <input
                    type="text"
                    placeholder="Quartier / Adresse complète *"
                    value={customer.address}
                    onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-medium focus:outline-none focus:border-[#1C1917]"
                  />
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <select
                    value={customer.paymentMethod}
                    onChange={(e) => setCustomer({ ...customer, paymentMethod: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-semibold focus:outline-none focus:border-[#1C1917]"
                  >
                    {(settings.paymentMethods || ['Cash à la livraison']).map((pm) => (
                      <option key={pm} value={pm}>
                        {pm}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Note au livreur (optionnel)"
                    value={customer.notes}
                    onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs font-medium focus:outline-none focus:border-[#1C1917]"
                  />
                </div>
              </div>

              {/* Message Preview */}
              <div className="space-y-2">
                <button
                  onClick={() => setShowPreview((p) => !p)}
                  className="text-xs font-semibold text-[#78716C] hover:text-[#1C1917] underline cursor-pointer"
                >
                  {showPreview ? 'Masquer' : 'Afficher'} l’aperçu du message WhatsApp
                </button>
                {showPreview && (
                  <pre className="p-4 rounded-2xl bg-[#1C1917] text-[#E7D7B9] text-[11px] font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto">
                    {previewMessage}
                  </pre>
                )}
              </div>

              {webhookStatus === 'sent' && (
                <p className="text-xs font-medium text-[#3B5434] bg-[#EEF4EC] border border-[#C9DEC3] rounded-xl p-3">
                  ✓ Commande synchronisée avec votre système de livraison (Webhook).
                </p>
              )}
            </>
          )}
        </div>

        {/* Sticky Footer (Safe-area aware for iPhone/Android gesture bar) */}
        {cart.length > 0 && (
          <div className="p-5 sm:p-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] bg-white border-t border-[#E8E2D6] space-y-3.5">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#78716C]">
                <span>Sous-total</span>
                <span className="tabular-nums font-medium text-[#1C1917]">
                  {formatPrice(subtotal, settings.currency)}
                </span>
              </div>
              <div className="flex justify-between text-[#78716C]">
                <span>{orderType === 'delivery' ? 'Livraison' : 'Retrait au comptoir'}</span>
                <span className="tabular-nums font-medium text-[#1C1917]">
                  {deliveryFee === 0 ? 'Offert' : formatPrice(deliveryFee, settings.currency)}
                </span>
              </div>
              <div className="flex justify-between items-center pt-2.5 border-t border-[#F0EBE1] text-base font-bold text-[#1C1917]">
                <span className="font-serif-display text-xl">Total</span>
                <span className="tabular-nums">{formatPrice(total, settings.currency)}</span>
              </div>
            </div>

            <button
              onClick={() => dispatchOrder('whatsapp')}
              className="w-full py-3.5 px-5 rounded-full bg-[#2E7D4F] hover:bg-[#256640] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Commander sur WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => dispatchOrder('copy')}
                className="py-2.5 px-3 rounded-full bg-[#FAF8F4] hover:bg-[#F3EFE6] border border-[#E8E2D6] text-[#1C1917] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#4A6741]" /> Copié
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copier le reçu
                  </>
                )}
              </button>

              {settings.secondaryChannel?.enabled && settings.secondaryChannel?.value && (
                <button
                  onClick={() => dispatchOrder('secondary')}
                  className="py-2.5 px-3 rounded-full bg-[#FAF8F4] hover:bg-[#F3EFE6] border border-[#E8E2D6] text-[#1C1917] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-[#C83E2B]" />
                  <span className="truncate">{settings.secondaryChannel.label || 'Autre canal'}</span>
                </button>
              )}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
