import { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import {
  ALL_SIZES,
  ColorOption,
  GarmentSize,
  PriceMode,
  Product,
} from '../types';
import {
  buildProductWhatsAppMessage,
  buildWhatsAppLink,
  formatINR,
} from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  initialPriceMode: PriceMode;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    size: GarmentSize,
    color: ColorOption,
    quantity: number,
    mode: PriceMode,
  ) => void;
  onBuyNow: (
    product: Product,
    size: GarmentSize,
    color: ColorOption,
    quantity: number,
    mode: PriceMode,
  ) => void;
}

export function ProductDetailModal({
  product,
  initialPriceMode,
  onClose,
  onAddToCart,
  onBuyNow,
}: ProductDetailModalProps) {
  const [priceMode, setPriceMode] = useState<PriceMode>(initialPriceMode);
  const [selectedSize, setSelectedSize] = useState<GarmentSize>('L');
  const [selectedColor, setSelectedColor] = useState<ColorOption | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!product) return;
    setPriceMode(initialPriceMode);
    setSelectedColor(product.colors[0]);
    setSelectedSize(product.sizes.includes('L') ? 'L' : product.sizes[0]);
    setQuantity(initialPriceMode === 'wholesale' ? product.wholesaleMoq : 1);
    setCopied(false);
  }, [product, initialPriceMode]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeColor = selectedColor || product.colors[0];
  const minQty = priceMode === 'wholesale' ? product.wholesaleMoq : 1;
  const unitPrice =
    priceMode === 'wholesale' ? product.wholesalePrice : product.retailPrice;
  const lineTotal = unitPrice * quantity;
  const savingsPct = Math.round(
    ((product.retailPrice - product.wholesalePrice) / product.retailPrice) * 100,
  );

  const handleSwitchMode = (nextMode: PriceMode) => {
    setPriceMode(nextMode);
    if (nextMode === 'wholesale' && quantity < product.wholesaleMoq) {
      setQuantity(product.wholesaleMoq);
    } else if (nextMode === 'retail' && quantity === product.wholesaleMoq) {
      setQuantity(1);
    }
  };

  const waMessage = buildProductWhatsAppMessage(
    product,
    selectedSize,
    activeColor.name,
    quantity,
    priceMode,
  );
  const waLink = buildWhatsAppLink(waMessage);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(waMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-0 sm:p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-4xl max-h-[100vh] sm:max-h-[92vh] grid-cols-1 overflow-y-auto bg-white shadow-2xl md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center bg-white/95 border border-zinc-200 text-zinc-900 hover:bg-zinc-950 hover:text-white transition-colors cursor-pointer"
          aria-label="Close product details"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: Lookbook Image & Specs */}
        <div className="md:col-span-6 bg-zinc-100 flex flex-col">
          <div className="aspect-[4/3] md:aspect-auto md:flex-1 w-full min-h-[260px] sm:min-h-[380px]">
            <ResilientImage
              src={product.image}
              alt={product.name}
              className="h-full w-full"
              objectPosition={product.imagePosition || 'object-center'}
            />
          </div>
          <div className="grid grid-cols-2 gap-px bg-zinc-200 border-t border-zinc-200 text-xs">
            <div className="bg-zinc-50 p-3">
              <p className="text-zinc-500">Fabric</p>
              <p className="mt-0.5 font-medium text-zinc-950">{product.fabric}</p>
            </div>
            <div className="bg-zinc-50 p-3">
              <p className="text-zinc-500">Fit Profile</p>
              <p className="mt-0.5 font-medium text-zinc-950">{product.fit}</p>
            </div>
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="md:col-span-6 flex flex-col p-6">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{product.sku}</span>
            <span aria-hidden="true">·</span>
            <span className={product.stock > 20 ? 'text-zinc-700' : 'text-red-600 font-semibold'}>
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </span>
          </div>

          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-zinc-950 leading-tight pr-8">
            {product.name}
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">{product.description}</p>

          {product.bundleSummary && (
            <p className="mt-2 text-xs font-semibold text-red-600">{product.bundleSummary}</p>
          )}

          {/* Retail vs Wholesale Pricing Toggle */}
          <div className="mt-5 grid grid-cols-2 border border-zinc-300 bg-zinc-50 p-0.5">
            <button
              type="button"
              onClick={() => handleSwitchMode('retail')}
              className={`py-2 px-3 text-left transition-colors cursor-pointer ${
                priceMode === 'retail' ? 'bg-zinc-950 text-white' : 'text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              <span className="block text-[11px] opacity-80">Retail (1+ pc)</span>
              <span className="font-mono text-sm font-semibold tabular-nums">
                {formatINR(product.retailPrice)}
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchMode('wholesale')}
              className={`py-2 px-3 text-left transition-colors cursor-pointer ${
                priceMode === 'wholesale' ? 'bg-red-600 text-white' : 'text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              <span className="block text-[11px] opacity-90">
                Wholesale ({product.wholesaleMoq}+ · -{savingsPct}%)
              </span>
              <span className="font-mono text-sm font-semibold tabular-nums">
                {formatINR(product.wholesalePrice)}
              </span>
            </button>
          </div>

          {/* Color Selector */}
          <div className="mt-5">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-semibold text-zinc-950">Color</span>
              <span className="text-zinc-600">{activeColor.name}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {product.colors.map((color) => {
                const active = activeColor.name === color.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`inline-flex items-center gap-2 border px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
                      active
                        ? 'border-zinc-950 bg-zinc-950 text-white'
                        : 'border-zinc-300 bg-white text-zinc-800 hover:border-zinc-600'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-zinc-300 shrink-0"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span>{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector (S, M, L, XL, XXL) */}
          <div className="mt-5">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-semibold text-zinc-950">Size</span>
              <span className="text-zinc-500">Standard Indian Men&apos;s Fit</span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {ALL_SIZES.map((size) => {
                const available = product.sizes.includes(size);
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    disabled={!available}
                    onClick={() => setSelectedSize(size)}
                    className={`h-10 border text-xs font-semibold transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                      active
                        ? 'border-zinc-950 bg-zinc-950 text-white'
                        : 'border-zinc-300 bg-white text-zinc-900 hover:border-zinc-950'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Live Line Total */}
          <div className="mt-5 flex items-center justify-between gap-4 border-y border-zinc-200 py-3.5">
            <div>
              <p className="text-xs font-semibold text-zinc-950">Quantity</p>
              {priceMode === 'wholesale' && (
                <p className="text-[11px] text-red-600">Minimum {product.wholesaleMoq} for wholesale rate</p>
              )}
            </div>
            <div className="flex items-center border border-zinc-300">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(minQty, q - 1))}
                className="flex h-9 w-9 items-center justify-center text-zinc-800 hover:bg-zinc-100 cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <input
                type="number"
                min={minQty}
                max={Math.max(minQty, product.stock)}
                value={quantity}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  if (!Number.isNaN(val)) {
                    setQuantity(Math.max(minQty, Math.min(Math.max(minQty, product.stock), val)));
                  }
                }}
                className="h-9 w-14 border-x border-zinc-300 text-center font-mono text-sm font-semibold tabular-nums focus:outline-none"
                aria-label="Quantity"
              />
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="flex h-9 w-9 items-center justify-center text-zinc-800 hover:bg-zinc-100 cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-xs font-medium text-zinc-500">
              Estimated Total ({quantity} × {formatINR(unitPrice)})
            </span>
            <span className="font-mono text-xl font-bold text-zinc-950 tabular-nums">
              {formatINR(lineTotal)}
            </span>
          </div>

          {/* Primary Actions: Add to Cart, Buy Now, WhatsApp */}
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              disabled={product.stock <= 0}
              onClick={() => {
                onAddToCart(product, selectedSize, activeColor, quantity, priceMode);
                onClose();
              }}
              className="inline-flex h-11 items-center justify-center gap-2 border border-zinc-950 bg-white px-4 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-100 disabled:opacity-40 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Add to Bag</span>
            </button>
            <button
              type="button"
              disabled={product.stock <= 0}
              onClick={() => {
                onBuyNow(product, selectedSize, activeColor, quantity, priceMode);
                onClose();
              }}
              className="inline-flex h-11 items-center justify-center bg-red-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-zinc-950 disabled:opacity-40 cursor-pointer"
            >
              Buy Now · UPI / COD
            </button>
          </div>

          <div className="mt-2.5 flex items-center gap-2">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 flex-1 items-center justify-center gap-2 bg-zinc-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
            >
              <MessageCircle className="h-4 w-4 text-red-500" />
              <span>WhatsApp Direct Order</span>
            </a>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex h-10 items-center justify-center gap-1.5 border border-zinc-300 px-3 text-xs font-medium text-zinc-700 hover:border-zinc-950 hover:text-zinc-950 cursor-pointer shrink-0"
              title="Copy order text"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-red-600" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
