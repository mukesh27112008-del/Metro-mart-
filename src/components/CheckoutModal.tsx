import { FormEvent, useState } from 'react';
import { Check, CheckCircle2, Copy, MessageCircle, QrCode, X } from 'lucide-react';
import { CartItem, Order, PaymentMethod } from '../types';
import {
  buildOrderWhatsAppMessage,
  buildWhatsAppLink,
  formatINR,
  FREE_SHIPPING_THRESHOLD,
  STORE_UPI_ID,
} from '../utils/whatsapp';

interface CheckoutModalProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onPlaceOrder: (order: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'status'>) => Order;
}

export function CheckoutModal({
  open,
  items,
  onClose,
  onPlaceOrder,
}: CheckoutModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [pincode, setPincode] = useState('');
  const [gstin, setGstin] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [upiReference, setUpiReference] = useState('');
  const [upiCopied, setUpiCopied] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 120;
  const totalAmount = subtotal + shippingFee;
  const hasWholesale = items.some((i) => i.priceMode === 'wholesale');

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(STORE_UPI_ID);
      setUpiCopied(true);
      window.setTimeout(() => setUpiCopied(false), 1800);
    } catch {
      setUpiCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!items.length || !customerName.trim() || !phone.trim() || !address.trim()) return;

    const order = onPlaceOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      city: city.trim(),
      state: stateName.trim(),
      pincode: pincode.trim(),
      gstin: gstin.trim() || undefined,
      orderType: hasWholesale ? 'wholesale' : 'retail',
      paymentMethod,
      upiReference: paymentMethod === 'UPI' ? upiReference.trim() || undefined : undefined,
      items: items.map((item) => ({
        sku: item.sku,
        name: item.name,
        size: item.size,
        color: item.color.name,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        priceMode: item.priceMode,
      })),
      subtotal,
      shippingFee,
      totalAmount,
    });

    setConfirmedOrder(order);
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-0 sm:p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[100vh] sm:max-h-[92vh] overflow-y-auto bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-zinc-200 bg-white px-6 py-4">
          <h2 className="font-display text-2xl font-bold text-zinc-950">
            {confirmedOrder ? 'Order Confirmed' : 'Checkout & Payment'}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="inline-flex h-8 w-8 items-center justify-center border border-zinc-200 text-zinc-700 hover:bg-zinc-950 hover:text-white cursor-pointer"
            aria-label="Close checkout"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {confirmedOrder ? (
          <div className="p-6 sm:p-10 max-w-2xl mx-auto">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-7 w-7 text-red-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-red-600">
                  Order #{confirmedOrder.orderNumber} Confirmed — Preparing Shipment
                </p>
                <h3 className="mt-1 font-display text-3xl font-bold text-zinc-950">
                  Thank you, {confirmedOrder.customerName}
                </h3>
                <p className="mt-2 text-sm text-zinc-600">
                  Your order has been saved to our dispatch desk. We&apos;ll confirm shipping on{' '}
                  <strong className="text-zinc-950">{confirmedOrder.phone}</strong>.
                </p>
              </div>
            </div>

            <div className="mt-8 border border-zinc-200 divide-y divide-zinc-200 text-xs">
              <div className="grid grid-cols-2 gap-4 bg-zinc-50 p-4">
                <div>
                  <p className="text-zinc-500">Payment Method</p>
                  <p className="mt-0.5 font-semibold text-zinc-950">
                    {confirmedOrder.paymentMethod}
                    {confirmedOrder.upiReference ? ` (Ref: ${confirmedOrder.upiReference})` : ''}
                  </p>
                </div>
                <div>
                  <p className="text-zinc-500">Delivery Address</p>
                  <p className="mt-0.5 font-medium text-zinc-950">
                    {confirmedOrder.address}, {confirmedOrder.city}, {confirmedOrder.state} -{' '}
                    {confirmedOrder.pincode}
                  </p>
                </div>
              </div>
              <div className="p-4 space-y-2">
                {confirmedOrder.items.map((item, idx) => (
                  <div key={`${item.sku}-${idx}`} className="flex justify-between gap-4">
                    <span className="text-zinc-700">
                      {item.name} ({item.size}, {item.color}) × {item.quantity}
                    </span>
                    <span className="font-mono font-semibold text-zinc-950 tabular-nums">
                      {formatINR(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between bg-zinc-950 text-white p-4 text-sm font-bold">
                <span>Total Amount</span>
                <span className="font-mono tabular-nums">
                  {formatINR(confirmedOrder.totalAmount)}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppLink(buildOrderWhatsAppMessage(confirmedOrder))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-red-600 px-5 py-3 text-xs font-semibold text-white hover:bg-zinc-950 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send Receipt on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleClose}
                className="border border-zinc-950 px-5 py-3 text-xs font-semibold text-zinc-950 hover:bg-zinc-100 cursor-pointer"
              >
                Back to Store
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12">
            {/* Customer & Payment Form */}
            <div className="lg:col-span-7 p-6 space-y-6">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-3">
                  1. Delivery Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Receiver's full name"
                      className="h-10 w-full border border-zinc-300 px-3 text-sm focus:border-zinc-950 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="h-10 w-full border border-zinc-300 px-3 text-sm focus:border-zinc-950 focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">
                      Email (for invoice)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="h-10 w-full border border-zinc-300 px-3 text-sm focus:border-zinc-950 focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">
                      Street Address / Shop No. *
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House / Shop / Building, Road, Landmark"
                      className="h-10 w-full border border-zinc-300 px-3 text-sm focus:border-zinc-950 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">City *</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City"
                      className="h-10 w-full border border-zinc-300 px-3 text-sm focus:border-zinc-950 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1">
                        State *
                      </label>
                      <input
                        type="text"
                        required
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        placeholder="State"
                        className="h-10 w-full border border-zinc-300 px-3 text-sm focus:border-zinc-950 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1">
                        PIN Code *
                      </label>
                      <input
                        type="text"
                        required
                        pattern="[0-9]{6}"
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        placeholder="6 digits"
                        className="h-10 w-full border border-zinc-300 px-3 text-sm font-mono tabular-nums focus:border-zinc-950 focus:outline-none"
                      />
                    </div>
                  </div>
                  {hasWholesale && (
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-zinc-700 mb-1">
                        GSTIN (Optional for wholesale tax invoice)
                      </label>
                      <input
                        type="text"
                        value={gstin}
                        onChange={(e) => setGstin(e.target.value.toUpperCase())}
                        placeholder="e.g. 07AABCS1429B1Z5"
                        className="h-10 w-full border border-zinc-300 px-3 text-sm font-mono uppercase focus:border-zinc-950 focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-3">
                  2. Payment Method
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('UPI')}
                    className={`border p-4 text-left transition-colors cursor-pointer ${
                      paymentMethod === 'UPI'
                        ? 'border-red-600 bg-red-50/40'
                        : 'border-zinc-300 hover:border-zinc-500'
                    }`}
                  >
                    <p className="text-sm font-semibold text-zinc-950">UPI Payment</p>
                    <p className="mt-0.5 text-xs text-zinc-600">
                      GPay, PhonePe, Paytm or BHIM UPI
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Cash on Delivery')}
                    className={`border p-4 text-left transition-colors cursor-pointer ${
                      paymentMethod === 'Cash on Delivery'
                        ? 'border-red-600 bg-red-50/40'
                        : 'border-zinc-300 hover:border-zinc-500'
                    }`}
                  >
                    <p className="text-sm font-semibold text-zinc-950">Cash on Delivery</p>
                    <p className="mt-0.5 text-xs text-zinc-600">
                      Pay in cash or UPI at your doorstep
                    </p>
                  </button>
                </div>

                {paymentMethod === 'UPI' ? (
                  <div className="mt-4 border border-zinc-200 bg-zinc-50 p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center border border-zinc-300 bg-white">
                      <QrCode className="h-12 w-12 text-zinc-900" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1 min-w-0 w-full">
                      <p className="text-xs font-medium text-zinc-600">
                        Pay <strong className="text-zinc-950 tabular-nums">{formatINR(totalAmount)}</strong>{' '}
                        to our official UPI ID:
                      </p>
                      <div className="mt-1.5 flex items-center gap-2">
                        <code className="bg-white border border-zinc-300 px-2.5 py-1 text-xs font-mono font-semibold text-zinc-950 truncate">
                          {STORE_UPI_ID}
                        </code>
                        <button
                          type="button"
                          onClick={handleCopyUpi}
                          className="inline-flex items-center gap-1 border border-zinc-300 bg-white px-2.5 py-1 text-xs font-medium text-zinc-800 hover:border-zinc-950 cursor-pointer shrink-0"
                        >
                          {upiCopied ? (
                            <Check className="h-3 w-3 text-red-600" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                          <span>{upiCopied ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                      <input
                        type="text"
                        value={upiReference}
                        onChange={(e) => setUpiReference(e.target.value)}
                        placeholder="Optional: Enter 12-digit UPI UTR / Ref ID"
                        className="mt-2.5 h-9 w-full border border-zinc-300 bg-white px-3 text-xs font-mono focus:border-zinc-950 focus:outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <p className="mt-3 text-xs text-zinc-600 bg-zinc-50 border border-zinc-200 p-3">
                    Cash on Delivery selected. Please keep exact payable amount{' '}
                    <strong className="text-zinc-950 tabular-nums">{formatINR(totalAmount)}</strong>{' '}
                    ready upon delivery.
                  </p>
                )}
              </div>
            </div>

            {/* Order Summary Column */}
            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-zinc-200 bg-zinc-50 p-6 flex flex-col">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-4">
                Order Summary
              </h3>

              <ul className="divide-y divide-zinc-200 text-xs flex-1">
                {items.map((item) => (
                  <li key={item.id} className="py-3 flex justify-between gap-3">
                    <div>
                      <p className="font-semibold text-zinc-950">{item.name}</p>
                      <p className="text-zinc-500 mt-0.5">
                        Size {item.size} · {item.color.name} · {item.quantity} ×{' '}
                        {formatINR(item.unitPrice)}
                      </p>
                    </div>
                    <span className="font-mono font-semibold text-zinc-950 tabular-nums shrink-0">
                      {formatINR(item.unitPrice * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 border-t border-zinc-200 pt-4 space-y-2 text-xs">
                <div className="flex justify-between text-zinc-600">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-zinc-600">
                  <span>Shipping</span>
                  <span className="font-mono tabular-nums">
                    {shippingFee === 0 ? 'Free' : formatINR(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-zinc-300 pt-2.5 text-base font-bold text-zinc-950">
                  <span>Total Payable</span>
                  <span className="font-mono tabular-nums">{formatINR(totalAmount)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 h-12 w-full bg-red-600 text-sm font-semibold text-white transition-colors hover:bg-zinc-950 cursor-pointer"
              >
                Place Order · {formatINR(totalAmount)}
              </button>
              <p className="mt-2.5 text-center text-[11px] text-zinc-500">
                Instant confirmation stored in METRO MART order desk.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
