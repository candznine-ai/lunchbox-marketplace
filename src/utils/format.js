export function formatPrice(amount, currency = 'FCFA') {
  const num = Number(amount) || 0;
  return `${num.toLocaleString('fr-FR')} ${currency}`;
}

export function buildOrderMessage({
  orderId,
  items,
  subtotal,
  deliveryFee,
  total,
  customer,
  orderType,
  settings,
}) {
  const lines = [
    `🍱 *NOUVELLE COMMANDE — ${settings.restaurantName}*`,
    `🆔 Réf: #${orderId}`,
    `📦 Mode: ${orderType === 'delivery' ? '🛵 Livraison' : '🛍️ À emporter (Pickup)'}`,
    `━━━━━━━━━━━━━━━━━━`,
    ...items.map((item, idx) => {
      const variantStr = item.variantLabel ? ` (${item.variantLabel})` : '';
      const noteStr = item.note ? `\n   📝 Note: ${item.note}` : '';
      return `${idx + 1}. *${item.quantity}x ${item.name}*${variantStr} — ${formatPrice(
        item.unitPrice * item.quantity,
        settings.currency
      )}${noteStr}`;
    }),
    `━━━━━━━━━━━━━━━━━━`,
    `🧾 Sous-total: ${formatPrice(subtotal, settings.currency)}`,
    orderType === 'delivery'
      ? `🛵 Livraison: ${deliveryFee === 0 ? 'GRATUITE 🎉' : formatPrice(deliveryFee, settings.currency)}`
      : `🛍️ Retrait sur place: Gratuit`,
    `💰 *TOTAL: ${formatPrice(total, settings.currency)}*`,
    `💳 Paiement: ${customer.paymentMethod || 'Cash'}`,
    `━━━━━━━━━━━━━━━━━━`,
    `👤 Client: ${customer.name || 'Non précisé'}`,
    `📞 Téléphone: ${customer.phone || 'Non précisé'}`,
  ];

  if (orderType === 'delivery' && customer.address) {
    lines.push(`📍 Adresse: ${customer.address}`);
  }
  if (customer.notes) {
    lines.push(`💬 Instructions: ${customer.notes}`);
  }

  lines.push(`\nMerci de confirmer ma commande ! ✨`);
  return lines.join('\n');
}

export function getWhatsAppUrl(phoneNumber, message) {
  const cleaned = String(phoneNumber || '').replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleaned}?text=${encoded}`;
}

/**
 * Compresses an uploaded image file to a lightweight JPEG data URL
 * so it stores cleanly in localStorage without hitting quota limits.
 */
export function compressImageFile(file, maxSize = 720, quality = 0.8) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        if (width > height && width > maxSize) {
          height = Math.round((height * maxSize) / width);
          width = maxSize;
        } else if (height > maxSize) {
          width = Math.round((width * maxSize) / height);
          height = maxSize;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
