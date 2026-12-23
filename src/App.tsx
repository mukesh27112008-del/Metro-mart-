import { useEffect, useMemo, useState } from 'react';
import { AboutAndContact } from './components/AboutAndContact';
import { AdminDashboard } from './components/AdminDashboard';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductDetailModal } from './components/ProductDetailModal';
import { WholesaleAndDeals } from './components/WholesaleAndDeals';
import {
  INITIAL_ENQUIRIES,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
} from './data/catalog';
import {
  BulkEnquiry,
  CartItem,
  CollectionTag,
  ColorOption,
  EnquiryStatus,
  GarmentSize,
  Order,
  OrderStatus,
  PriceMode,
  Product,
  ProductCategory,
} from './types';

const STORAGE_KEYS = {
  products: 'metro_mart_products_v1',
  orders: 'metro_mart_orders_v1',
  enquiries: 'metro_mart_enquiries_v1',
  cart: 'metro_mart_cart_v1',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [products, setProducts] = useState<Product[]>(() =>
    loadFromStorage(STORAGE_KEYS.products, INITIAL_PRODUCTS),
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    loadFromStorage(STORAGE_KEYS.orders, INITIAL_ORDERS),
  );
  const [enquiries, setEnquiries] = useState<BulkEnquiry[]>(() =>
    loadFromStorage(STORAGE_KEYS.enquiries, INITIAL_ENQUIRIES),
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage(STORAGE_KEYS.cart, []),
  );

  const [activeView, setActiveView] = useState<'store' | 'admin'>('store');
  const [priceMode, setPriceMode] = useState<PriceMode>('retail');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [activeCollection, setActiveCollection] = useState<'All' | CollectionTag>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
    } catch {
      // ignore storage quota failures
    }
  }, [products]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.enquiries, JSON.stringify(enquiries));
    } catch {
      // ignore
    }
  }, [enquiries]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2600);
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const bundleProducts = useMemo(
    () => products.filter((p) => p.category === 'Wholesale Garment Bundles'),
    [products],
  );

  const navigateToSection = (sectionId: string) => {
    setActiveView('store');
    window.setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleOpenBundles = () => {
    setPriceMode('wholesale');
    setSelectedCategory('Wholesale Garment Bundles');
    setActiveCollection('All');
    navigateToSection('catalog');
  };

  const handleShopNow = (mode: PriceMode) => {
    setPriceMode(mode);
    navigateToSection('catalog');
  };

  const handleSelectFooterCategory = (category: 'All' | ProductCategory) => {
    setSelectedCategory(category);
    setActiveCollection('All');
    navigateToSection('catalog');
  };

  const addItemToCart = (
    product: Product,
    size: GarmentSize,
    color: ColorOption,
    quantity: number,
    mode: PriceMode,
  ) => {
    const unitPrice = mode === 'wholesale' ? product.wholesalePrice : product.retailPrice;
    const itemId = `${product.id}-${size}-${color.name}-${mode}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + quantity, unitPrice }
            : item,
        );
      }
      return [
        ...prev,
        {
          id: itemId,
          productId: product.id,
          sku: product.sku,
          name: product.name,
          category: product.category,
          image: product.image,
          size,
          color,
          quantity,
          unitPrice,
          priceMode: mode,
          retailUnitPrice: product.retailPrice,
          wholesaleMoq: product.wholesaleMoq,
        },
      ];
    });
    showToast(`Added ${quantity} × ${product.name} (${size}) to bag`);
  };

  const handleQuickAdd = (product: Product, color: ColorOption) => {
    const defaultSize: GarmentSize = product.sizes.includes('L') ? 'L' : product.sizes[0];
    const qty = priceMode === 'wholesale' ? product.wholesaleMoq : 1;
    addItemToCart(product, defaultSize, color, qty, priceMode);
    setCartOpen(true);
  };

  const handleBuyNow = (
    product: Product,
    size: GarmentSize,
    color: ColorOption,
    quantity: number,
    mode: PriceMode,
  ) => {
    addItemToCart(product, size, color, quantity, mode);
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const handleUpdateCartQuantity = (cartItemId: string, nextQty: number) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id !== cartItemId) return item;
        const minQty = item.priceMode === 'wholesale' ? item.wholesaleMoq : 1;
        return { ...item, quantity: Math.max(minQty, nextQty) };
      }),
    );
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const handlePlaceOrder = (
    orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'status'>,
  ): Order => {
    const newOrder: Order = {
      ...orderData,
      id: `ord-${Date.now()}`,
      orderNumber: `MM-26${Math.floor(1043 + Math.random() * 8900)}`,
      createdAt: new Date().toISOString(),
      status: 'Confirmed',
    };
    setOrders((prev) => [newOrder, ...prev]);

    // Deduct stock for purchased SKUs
    setProducts((prev) =>
      prev.map((p) => {
        const bought = newOrder.items
          .filter((item) => item.sku === p.sku)
          .reduce((sum, item) => sum + item.quantity, 0);
        if (bought <= 0) return p;
        return { ...p, stock: Math.max(0, p.stock - bought) };
      }),
    );

    setCart([]);
    showToast(`Order ${newOrder.orderNumber} placed successfully`);
    return newOrder;
  };

  const handleSubmitEnquiry = (
    data: Omit<BulkEnquiry, 'id' | 'createdAt' | 'status'>,
  ) => {
    const enquiry: BulkEnquiry = {
      ...data,
      id: `enq-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'New',
    };
    setEnquiries((prev) => [enquiry, ...prev]);
    showToast(`Bulk enquiry received from ${enquiry.businessName}`);
  };

  // Admin Handlers
  const handleAddProduct = (payload: Omit<Product, 'id' | 'createdAt'>) => {
    const created: Product = {
      ...payload,
      id: `mm-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setProducts((prev) => [created, ...prev]);
    showToast(`Added ${created.name} to catalog`);
  };

  const handleUpdateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    showToast('Product removed from catalog');
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, status } : order)),
    );
    showToast(`Order status updated to ${status}`);
  };

  const handleUpdateEnquiryStatus = (enquiryId: string, status: EnquiryStatus) => {
    setEnquiries((prev) =>
      prev.map((enq) => (enq.id === enquiryId ? { ...enq, status } : enq)),
    );
    showToast(`Enquiry marked as ${status}`);
  };

  const handleResetDemoData = () => {
    setProducts(INITIAL_PRODUCTS);
    setOrders(INITIAL_ORDERS);
    setEnquiries(INITIAL_ENQUIRIES);
    setCart([]);
    showToast('Demo catalog, orders, and enquiries reset');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-950">
      <Header
        activeView={activeView}
        cartCount={cartCount}
        onNavigateSection={navigateToSection}
        onOpenAdmin={() => {
          setActiveView('admin');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenBundles={handleOpenBundles}
        onOpenCart={() => setCartOpen(true)}
        onGoHome={() => {
          setActiveView('store');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {activeView === 'admin' ? (
        <main className="flex-1">
          <AdminDashboard
            products={products}
            orders={orders}
            enquiries={enquiries}
            onBackToStore={() => setActiveView('store')}
            onAddProduct={handleAddProduct}
            onUpdateProduct={handleUpdateProduct}
            onDeleteProduct={handleDeleteProduct}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onUpdateEnquiryStatus={handleUpdateEnquiryStatus}
            onResetDemoData={handleResetDemoData}
          />
        </main>
      ) : (
        <main className="flex-1">
          <Hero
            onShopNow={handleShopNow}
            onScrollToWholesale={() => navigateToSection('wholesale')}
          />

          <CatalogSection
            products={products}
            priceMode={priceMode}
            selectedCategory={selectedCategory}
            activeCollection={activeCollection}
            onChangePriceMode={setPriceMode}
            onSelectCategory={setSelectedCategory}
            onSelectCollection={setActiveCollection}
            onSelectProduct={setSelectedProduct}
            onQuickAdd={handleQuickAdd}
          />

          <WholesaleAndDeals
            bundleProducts={bundleProducts}
            onSelectProduct={setSelectedProduct}
            onSubmitEnquiry={handleSubmitEnquiry}
          />

          <AboutAndContact />
        </main>
      )}

      <Footer
        onSelectCategory={handleSelectFooterCategory}
        onOpenAdmin={() => {
          setActiveView('admin');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onNavigateSection={navigateToSection}
      />

      <ProductDetailModal
        product={selectedProduct}
        initialPriceMode={priceMode}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addItemToCart}
        onBuyNow={handleBuyNow}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        open={checkoutOpen}
        items={cart}
        onClose={() => setCheckoutOpen(false)}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Minimal feedback toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 bg-zinc-950 px-5 py-2.5 text-xs font-medium text-white shadow-lg border border-zinc-800 whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
