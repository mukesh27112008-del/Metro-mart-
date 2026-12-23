import { CartItem, Order, Product } from '../types';

export const STORE_WHATSAPP_NUMBER = '919820445566';
export const STORE_PHONE_DISPLAY = '+91 98204 45566';
export const STORE_EMAIL = 'orders@metromartgarments.in';
export const STORE_UPI_ID = 'metromart.garments@upi';
export const FREE_SHIPPING_THRESHOLD = 1999;

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppMessage(
  product: Product,
  size: string,
  color: string,
  quantity: number,
  priceMode: 'retail' | 'wholesale',
): string {
  const unitPrice = priceMode === 'wholesale' ? product.wholesalePrice : product.retailPrice;
  return [
    `Hello METRO MART, I would like to place an order:`,
    `Product: ${product.name} (${product.sku})`,
    `Order Type: ${priceMode === 'wholesale' ? 'Wholesale' : 'Retail'}`,
    `Size: ${size} | Color: ${color}`,
    `Quantity: ${quantity} pcs`,
    `Unit Price: ${formatINR(unitPrice)}`,
    `Estimated Total: ${formatINR(unitPrice * quantity)}`,
    `Please confirm availability and dispatch timeline.`,
  ].join('\n');
}

export function buildCartWhatsAppMessage(items: CartItem[], subtotal: number): string {
  const lines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.name} (${item.sku}) — ${item.size}, ${item.color.name}, ${item.priceMode.toUpperCase()} × ${item.quantity} = ${formatINR(item.unitPrice * item.quantity)}`,
  );
  return [
    `Hello METRO MART, I'd like to confirm my bag order:`,
    ...lines,
    `Subtotal: ${formatINR(subtotal)}`,
    `Please share payment & delivery confirmation.`,
  ].join('\n');
}

export function buildOrderWhatsAppMessage(order: Order): string {
  const lines = order.items.map(
    (item) =>
      `• ${item.name} (${item.size}, ${item.color}) × ${item.quantity} — ${formatINR(item.unitPrice * item.quantity)}`,
  );
  return [
    `METRO MART Order ${order.orderNumber}`,
    `Customer: ${order.customerName} (${order.phone})`,
    `Payment: ${order.paymentMethod}${order.upiReference ? ` (Ref: ${order.upiReference})` : ''}`,
    `Address: ${order.address}, ${order.city}, ${order.state} - ${order.pincode}`,
    ...lines,
    `Total Amount: ${formatINR(order.totalAmount)}`,
  ].join('\n');
}

export function formatShortDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
