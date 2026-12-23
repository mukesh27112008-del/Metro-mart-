import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem } from '../types';
import {
  buildCartWhatsAppMessage,
  buildWhatsAppLink,
  formatINR,
  FREE_SHIPPING_THRESHOLD,
} from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartItemId: string, nextQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onCheckout: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalPieces = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalRetailValue = items.reduce(
    (sum, item) => sum + item.retailUnitPrice * item.quantity,
    0,
  );
  const wholesaleSavings = Math.max(0, totalRetailValue - subtotal);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 120;
  const waLink = buildWhatsAppLink(buildCartWhatsAppMessage(items, subtotal));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-zinc-950" />
            <h2 className="font-display text-lg font-bold tracking-wide text-zinc-950">
              Your Bag ({totalPieces})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center border border-zinc-200 text-zinc-700 hover:bg-zinc-950 hover:text-white transition-colors cursor-pointer"
            aria-label="Close bag"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free shipping indicator */}
        {items.length > 0 && (
          <div className="border-b border-zinc-100 bg-zinc-50 px-5 py-2.5 text-xs text-zinc-700">
            {remainingForFreeShipping === 0 ? (
              <span className="font-medium text-zinc-950">
                Free standard shipping unlocked for this order.
              </span>
            ) : (
              <span>
                Add{' '}
                <strong className="font-semibold text-zinc-950 tabular-nums">
                  {formatINR(remainingForFreeShipping)}
                </strong>{' '}
                more for free shipping.
              </span>
            )}
          </div>
        )}

        {/* Itemized List */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="h-10 w-10 text-zinc-300 mb-3" strokeWidth={1.5} />
              <p className="font-display text-xl font-semibold text-zinc-950">Your bag is empty</p>
              <p className="mt-1 max-w-xs text-xs text-zinc-500 leading-relaxed">
                Explore men&apos;s formal shirts, heavyweight tees, denim, ethnic wear, or wholesale
                bundles to add items.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-red-600 transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-zinc-200">
              {items.map((item) => {
                const minQty = item.priceMode === 'wholesale' ? item.wholesaleMoq : 1;
                return (
                  <li key={item.id} className="flex gap-3.5 py-4 first:pt-0">
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 shrink-0 border border-zinc-200"
                    />
                    <div className="flex flex-1 flex-col min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-zinc-950 truncate">
                            {item.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-zinc-500">
                            Size {item.size} · {item.color.name} ·{' '}
                            <span
                              className={
                                item.priceMode === 'wholesale' ? 'text-red-600 font-semibold' : ''
                              }
                            >
                              {item.priceMode === 'wholesale' ? 'Wholesale' : 'Retail'}
                            </span>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          className="text-zinc-400 hover:text-red-600 cursor-pointer p-1"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-zinc-300">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= minQty}
                            className="flex h-7 w-7 items-center justify-center text-zinc-700 hover:bg-zinc-100 disabled:opacity-35 cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-9 text-center font-mono text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="flex h-7 w-7 items-center justify-center text-zinc-700 hover:bg-zinc-100 cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="font-mono text-sm font-bold text-zinc-950 tabular-nums">
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Summary & Actions */}
        {items.length > 0 && (
          <div className="border-t border-zinc-200 bg-zinc-50 px-5 py-4 space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-zinc-600">
                <span>Subtotal ({totalPieces} pcs)</span>
                <span className="font-mono font-medium text-zinc-950 tabular-nums">
                  {formatINR(subtotal)}
                </span>
              </div>
              {wholesaleSavings > 0 && (
                <div className="flex justify-between text-red-600 font-medium">
                  <span>Wholesale Savings vs MRP</span>
                  <span className="font-mono tabular-nums">-{formatINR(wholesaleSavings)}</span>
                </div>
              )}
              <div className="flex justify-between text-zinc-600">
                <span>Shipping</span>
                <span className="font-mono tabular-nums">
                  {shippingFee === 0 ? 'Free' : formatINR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-zinc-200 pt-2 text-sm font-bold text-zinc-950">
                <span>Total Payable</span>
                <span className="font-mono tabular-nums">{formatINR(subtotal + shippingFee)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="w-full h-11 bg-red-600 text-xs font-semibold text-white transition-colors hover:bg-zinc-950 cursor-pointer"
            >
              Proceed to Checkout · UPI / COD
            </button>

            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-10 inline-flex items-center justify-center gap-2 border border-zinc-950 bg-white text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-950 hover:text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Order Bag on WhatsApp</span>
            </a>
          </div>
        )}
      </aside>
    </div>
  );
}
