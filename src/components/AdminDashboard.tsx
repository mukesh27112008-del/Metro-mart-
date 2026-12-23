import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowLeft,
  MessageCircle,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { IMAGE_PRESETS } from '../data/catalog';
import {
  ALL_CATEGORIES,
  ALL_SIZES,
  BulkEnquiry,
  CollectionTag,
  EnquiryStatus,
  GarmentSize,
  Order,
  OrderStatus,
  Product,
  ProductCategory,
} from '../types';
import {
  buildWhatsAppLink,
  formatINR,
  formatShortDate,
} from '../utils/whatsapp';

type AdminTab = 'overview' | 'products' | 'orders' | 'enquiries';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  enquiries: BulkEnquiry[];
  onBackToStore: () => void;
  onAddProduct: (product: Omit<Product, 'id' | 'createdAt'>) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onUpdateEnquiryStatus: (enquiryId: string, status: EnquiryStatus) => void;
  onResetDemoData: () => void;
}

const ORDER_STATUS_OPTIONS: OrderStatus[] = [
  'Pending',
  'Confirmed',
  'Dispatched',
  'Delivered',
  'Cancelled',
];

const ENQUIRY_STATUS_OPTIONS: EnquiryStatus[] = ['New', 'Quoted', 'Closed'];

const TAG_OPTIONS: CollectionTag[] = [
  'New Arrival',
  'Trending',
  'Best Seller',
  'Premium',
  'Wholesale Deal',
];

export function AdminDashboard({
  products,
  orders,
  enquiries,
  onBackToStore,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  onUpdateEnquiryStatus,
  onResetDemoData,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [productSearch, setProductSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | ProductCategory>('All');
  const [orderStatusFilter, setOrderStatusFilter] = useState<'All' | OrderStatus>('All');
  const [confirmReset, setConfirmReset] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productFormOpen, setProductFormOpen] = useState(false);

  // Product Form State
  const [formSku, setFormSku] = useState('');
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState<ProductCategory>("Men's T-Shirts");
  const [formDescription, setFormDescription] = useState('');
  const [formFabric, setFormFabric] = useState('');
  const [formFit, setFormFit] = useState('Regular Modern Fit');
  const [formRetail, setFormRetail] = useState('999');
  const [formWholesale, setFormWholesale] = useState('499');
  const [formMoq, setFormMoq] = useState('12');
  const [formStock, setFormStock] = useState('100');
  const [formImage, setFormImage] = useState<string>(IMAGE_PRESETS[0].value);
  const [formColorName, setFormColorName] = useState('Jet Black');
  const [formColorHex, setFormColorHex] = useState('#18181B');
  const [formSizes, setFormSizes] = useState<GarmentSize[]>(['S', 'M', 'L', 'XL', 'XXL']);
  const [formTags, setFormTags] = useState<CollectionTag[]>(['New Arrival']);

  const openAddForm = () => {
    setEditingProduct(null);
    setFormSku(`MM-${Math.floor(100 + Math.random() * 899)}`);
    setFormName('');
    setFormCategory("Men's T-Shirts");
    setFormDescription('');
    setFormFabric('100% Combed Cotton');
    setFormFit('Regular Modern Fit');
    setFormRetail('999');
    setFormWholesale('499');
    setFormMoq('12');
    setFormStock('100');
    setFormImage(IMAGE_PRESETS[0].value);
    setFormColorName('Jet Black');
    setFormColorHex('#18181B');
    setFormSizes(['S', 'M', 'L', 'XL', 'XXL']);
    setFormTags(['New Arrival']);
    setProductFormOpen(true);
  };

  const openEditForm = (product: Product) => {
    setEditingProduct(product);
    setFormSku(product.sku);
    setFormName(product.name);
    setFormCategory(product.category);
    setFormDescription(product.description);
    setFormFabric(product.fabric);
    setFormFit(product.fit);
    setFormRetail(String(product.retailPrice));
    setFormWholesale(String(product.wholesalePrice));
    setFormMoq(String(product.wholesaleMoq));
    setFormStock(String(product.stock));
    setFormImage(product.image);
    setFormColorName(product.colors[0]?.name || 'Jet Black');
    setFormColorHex(product.colors[0]?.hex || '#18181B');
    setFormSizes(product.sizes);
    setFormTags(product.tags);
    setProductFormOpen(true);
  };

  const handleSaveProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formSku.trim()) return;

    const payload = {
      sku: formSku.trim().toUpperCase(),
      name: formName.trim(),
      category: formCategory,
      description: formDescription.trim() || 'Premium readymade menswear from METRO MART.',
      fabric: formFabric.trim() || 'Cotton Blend',
      fit: formFit.trim() || 'Regular Fit',
      retailPrice: Math.max(1, Number(formRetail) || 0),
      wholesalePrice: Math.max(1, Number(formWholesale) || 0),
      wholesaleMoq: Math.max(1, Number(formMoq) || 1),
      stock: Math.max(0, Number(formStock) || 0),
      image: formImage,
      imagePosition: editingProduct?.imagePosition || 'object-top',
      sizes: formSizes.length ? formSizes : (['S', 'M', 'L', 'XL', 'XXL'] as GarmentSize[]),
      colors: editingProduct
        ? [
            { name: formColorName.trim() || 'Black', hex: formColorHex },
            ...editingProduct.colors.slice(1),
          ]
        : [{ name: formColorName.trim() || 'Black', hex: formColorHex }],
      tags: formTags,
      featuredLabel: formTags[0],
      bundleSummary: editingProduct?.bundleSummary,
    };

    if (editingProduct) {
      onUpdateProduct({ ...editingProduct, ...payload });
    } else {
      onAddProduct(payload);
    }
    setProductFormOpen(false);
  };

  const toggleSize = (size: GarmentSize) => {
    setFormSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size],
    );
  };

  const toggleTag = (tag: CollectionTag) => {
    setFormTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  const stats = useMemo(() => {
    const validOrders = orders.filter((o) => o.status !== 'Cancelled');
    const revenue = validOrders.reduce((sum, o) => sum + o.totalAmount, 0);
    const openEnquiries = enquiries.filter((e) => e.status === 'New').length;
    const lowStockCount = products.filter((p) => p.stock < 50).length;
    return { revenue, orderCount: orders.length, openEnquiries, lowStockCount };
  }, [orders, enquiries, products]);

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    return products.filter((p) => {
      if (categoryFilter !== 'All' && p.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [products, productSearch, categoryFilter]);

  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === 'All') return orders;
    return orders.filter((o) => o.status === orderStatusFilter);
  }, [orders, orderStatusFilter]);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Top Utility Header */}
        <div className="flex flex-col gap-4 border-b border-zinc-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <button
              type="button"
              onClick={onBackToStore}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-red-600 mb-3 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Storefront</span>
            </button>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950">
              Merchant Admin Dashboard
            </h1>
            <p className="mt-1 text-sm text-zinc-600">
              Manage METRO MART products, retail &amp; wholesale pricing, customer orders, and bulk
              enquiries. Changes persist locally in your browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {confirmReset ? (
              <div className="inline-flex items-center gap-2 border border-red-300 bg-red-50 px-3 py-1.5 text-xs">
                <span className="text-red-700 font-medium">Reset sample data?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetDemoData();
                    setConfirmReset(false);
                  }}
                  className="font-semibold text-red-700 underline cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="text-zinc-600 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:border-zinc-950 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Demo Data</span>
              </button>
            )}

            <button
              type="button"
              onClick={openAddForm}
              className="inline-flex items-center gap-1.5 bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-950 transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Add Product</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 flex items-center gap-1 border-b border-zinc-200 overflow-x-auto">
          {(
            [
              { id: 'overview', label: 'Overview' },
              { id: 'products', label: `Products & Pricing (${products.length})` },
              { id: 'orders', label: `Orders (${orders.length})` },
              { id: 'enquiries', label: `Bulk Enquiries (${enquiries.length})` },
            ] as { id: AdminTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'border-red-600 text-zinc-950'
                  : 'border-transparent text-zinc-500 hover:text-zinc-950'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              <div className="border border-zinc-200 bg-white p-5">
                <p className="text-xs font-medium text-zinc-500">Order Revenue</p>
                <p className="mt-2 font-display text-3xl font-bold text-zinc-950 tabular-nums">
                  {formatINR(stats.revenue)}
                </p>
                <p className="mt-1 text-[11px] text-zinc-500">Excludes cancelled orders</p>
              </div>
              <div className="border border-zinc-200 bg-white p-5">
                <p className="text-xs font-medium text-zinc-500">Total Orders</p>
                <p className="mt-2 font-display text-3xl font-bold text-zinc-950 tabular-nums">
                  {stats.orderCount}
                </p>
                <p className="mt-1 text-[11px] text-zinc-500">Retail &amp; wholesale bookings</p>
              </div>
              <div className="border border-zinc-200 bg-white p-5">
                <p className="text-xs font-medium text-zinc-500">Active Catalog SKUs</p>
                <p className="mt-2 font-display text-3xl font-bold text-zinc-950 tabular-nums">
                  {products.length}
                </p>
                <p className="mt-1 text-[11px] text-zinc-500 tabular-nums">
                  {stats.lowStockCount} low stock (&lt;50 units)
                </p>
              </div>
              <div className="border border-zinc-200 bg-white p-5">
                <p className="text-xs font-medium text-zinc-500">New Bulk Enquiries</p>
                <p className="mt-2 font-display text-3xl font-bold text-red-600 tabular-nums">
                  {stats.openEnquiries}
                </p>
                <p className="mt-1 text-[11px] text-zinc-500">Awaiting wholesale quote</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7 border border-zinc-200 bg-white p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-lg font-bold text-zinc-950">Recent Orders</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('orders')}
                    className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                  >
                    Manage all
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-zinc-200 text-zinc-500">
                        <th className="py-2 pr-3 font-medium">Order</th>
                        <th className="py-2 pr-3 font-medium">Customer</th>
                        <th className="py-2 pr-3 font-medium">Type</th>
                        <th className="py-2 pr-3 font-medium">Status</th>
                        <th className="py-2 font-medium text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100">
                      {orders.slice(0, 5).map((order) => (
                        <tr key={order.id}>
                          <td className="py-3 pr-3 font-mono font-semibold text-zinc-950">
                            {order.orderNumber}
                          </td>
                          <td className="py-3 pr-3 text-zinc-700">{order.customerName}</td>
                          <td className="py-3 pr-3 capitalize text-zinc-500">{order.orderType}</td>
                          <td className="py-3 pr-3 font-medium text-zinc-900">{order.status}</td>
                          <td className="py-3 font-mono font-semibold text-right tabular-nums">
                            {formatINR(order.totalAmount)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="lg:col-span-5 border border-zinc-200 bg-white p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-lg font-bold text-zinc-950">Low Stock Watch</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('products')}
                    className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                  >
                    Update stock
                  </button>
                </div>
                <ul className="divide-y divide-zinc-100 text-xs">
                  {products
                    .slice()
                    .sort((a, b) => a.stock - b.stock)
                    .slice(0, 5)
                    .map((p) => (
                      <li key={p.id} className="flex items-center justify-between gap-3 py-3">
                        <div className="min-w-0">
                          <p className="font-semibold text-zinc-950 truncate">{p.name}</p>
                          <p className="text-zinc-500 font-mono">{p.sku}</p>
                        </div>
                        <span
                          className={`font-mono font-semibold tabular-nums shrink-0 ${
                            p.stock < 50 ? 'text-red-600' : 'text-zinc-700'
                          }`}
                        >
                          {p.stock} left
                        </span>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS & PRICING TAB */}
        {activeTab === 'products' && (
          <div className="mt-6 space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
              <div className="relative flex-1 sm:max-w-sm">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Search product name or SKU..."
                  className="h-9 w-full border border-zinc-300 bg-white pl-9 pr-3 text-xs focus:border-zinc-950 focus:outline-none"
                />
              </div>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as 'All' | ProductCategory)}
                className="h-9 border border-zinc-300 bg-white px-3 text-xs font-medium text-zinc-800 cursor-pointer"
              >
                <option value="All">All Categories</option>
                {ALL_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="border border-zinc-200 bg-white overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50 text-zinc-500">
                    <th className="px-4 py-3 font-semibold">SKU &amp; Product</th>
                    <th className="px-4 py-3 font-semibold">Category</th>
                    <th className="px-4 py-3 font-semibold">Retail (₹)</th>
                    <th className="px-4 py-3 font-semibold">Wholesale (₹)</th>
                    <th className="px-4 py-3 font-semibold">MOQ</th>
                    <th className="px-4 py-3 font-semibold">Stock</th>
                    <th className="px-4 py-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-zinc-50/70">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-zinc-950">{product.name}</p>
                        <p className="font-mono text-[11px] text-zinc-500">{product.sku}</p>
                      </td>
                      <td className="px-4 py-3 text-zinc-600 whitespace-nowrap">
                        {product.category}
                      </td>
                      <td className="px-4 py-3">
                        <input
                          type="number"
                          min={1}
                          value={product.retailPrice}
                          onChange={(e) =>
                            onUpdateProduct({
                              ...product,
                              retailPrice: Math.max(1, Number(e.target.value) || 0),
                            })
                          }
                          className="h-8 w-24 border border-zinc-300 px-2 font-mono text-xs tabular-nums focus:border-zinc-950 focus:outline-none"
                          aria-label={`Retail price for ${product.name}`}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <input
                          type="number"
                          min={1}
                          value={product.wholesalePrice}
                          onChange={(e) =>
                            onUpdateProduct({
                              ...product,
                              wholesalePrice: Math.max(1, Number(e.target.value) || 0),
                            })
                          }
                          className="h-8 w-24 border border-zinc-300 px-2 font-mono text-xs tabular-nums focus:border-red-600 focus:outline-none"
                          aria-label={`Wholesale price for ${product.name}`}
                        />
                      </td>
                      <td className="px-4 py-3 font-mono tabular-nums text-zinc-700">
                        {product.wholesaleMoq}
                      </td>
                      <td className="px-4 py-3">
                        <input
                          type="number"
                          min={0}
                          value={product.stock}
                          onChange={(e) =>
                            onUpdateProduct({
                              ...product,
                              stock: Math.max(0, Number(e.target.value) || 0),
                            })
                          }
                          className="h-8 w-20 border border-zinc-300 px-2 font-mono text-xs tabular-nums focus:border-zinc-950 focus:outline-none"
                          aria-label={`Stock for ${product.name}`}
                        />
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEditForm(product)}
                          className="inline-flex h-8 w-8 items-center justify-center border border-zinc-200 text-zinc-700 hover:border-zinc-950 hover:text-zinc-950 cursor-pointer mr-1.5"
                          aria-label={`Edit ${product.name}`}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteProduct(product.id)}
                          className="inline-flex h-8 w-8 items-center justify-center border border-zinc-200 text-zinc-500 hover:border-red-600 hover:text-red-600 cursor-pointer"
                          aria-label={`Delete ${product.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {(['All', ...ORDER_STATUS_OPTIONS] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setOrderStatusFilter(status)}
                  className={`px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                    orderStatusFilter === status
                      ? 'border-zinc-950 bg-zinc-950 text-white'
                      : 'border-zinc-300 bg-white text-zinc-700 hover:border-zinc-600'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {filteredOrders.length === 0 ? (
                <div className="border border-zinc-200 bg-white p-10 text-center text-sm text-zinc-500">
                  No orders in this status.
                </div>
              ) : (
                filteredOrders.map((order) => (
                  <div key={order.id} className="border border-zinc-200 bg-white p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-zinc-100 pb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono font-bold text-zinc-950">
                            {order.orderNumber}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-zinc-500">{formatShortDate(order.createdAt)}</span>
                          <span aria-hidden="true">·</span>
                          <span className="capitalize font-medium text-red-600">
                            {order.orderType} Order
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-zinc-700 font-medium">{order.paymentMethod}</span>
                        </div>
                        <p className="mt-1.5 text-sm font-semibold text-zinc-950">
                          {order.customerName}{' '}
                          <span className="font-normal text-zinc-500">({order.phone})</span>
                        </p>
                        <p className="text-xs text-zinc-600">
                          {order.address}, {order.city}, {order.state} - {order.pincode}
                          {order.gstin ? ` · GSTIN: ${order.gstin}` : ''}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-mono text-lg font-bold text-zinc-950 tabular-nums">
                          {formatINR(order.totalAmount)}
                        </span>
                        <select
                          value={order.status}
                          onChange={(e) =>
                            onUpdateOrderStatus(order.id, e.target.value as OrderStatus)
                          }
                          className="h-9 border border-zinc-300 bg-white px-2.5 text-xs font-semibold text-zinc-900 cursor-pointer"
                          aria-label={`Order status for ${order.orderNumber}`}
                        >
                          {ORDER_STATUS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <ul className="space-y-1 text-xs text-zinc-700">
                        {order.items.map((item, idx) => (
                          <li key={`${item.sku}-${idx}`}>
                            <span className="font-mono text-zinc-400">{item.sku}</span> ·{' '}
                            <strong className="text-zinc-950">{item.name}</strong> ({item.size},{' '}
                            {item.color}) × {item.quantity} —{' '}
                            <span className="font-mono tabular-nums">
                              {formatINR(item.unitPrice * item.quantity)}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <a
                        href={buildWhatsAppLink(
                          `Hello ${order.customerName}, update for your METRO MART order ${order.orderNumber}: Status is now ${order.status}.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-800 hover:border-zinc-950 shrink-0 self-start"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-red-600" />
                        <span>Notify Buyer</span>
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* BULK ENQUIRIES TAB */}
        {activeTab === 'enquiries' && (
          <div className="mt-6 space-y-4">
            {enquiries.length === 0 ? (
              <div className="border border-zinc-200 bg-white p-10 text-center text-sm text-zinc-500">
                No bulk enquiries submitted yet.
              </div>
            ) : (
              enquiries.map((enq) => (
                <div key={enq.id} className="border border-zinc-200 bg-white p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                        <span className="font-semibold text-zinc-950">{enq.businessName}</span>
                        <span aria-hidden="true">·</span>
                        <span>{formatShortDate(enq.createdAt)}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-red-600 font-medium">{enq.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono font-semibold text-zinc-900 tabular-nums">
                          {enq.estimatedQuantity} pcs
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm font-medium text-zinc-900">
                        {enq.contactName} — {enq.phone}
                        {enq.city ? ` · ${enq.city}` : ''}
                      </p>
                      <p className="mt-1 text-xs text-zinc-600">
                        Sizes: {enq.preferredSizes}
                        {enq.notes ? ` · ${enq.notes}` : ''}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={enq.status}
                        onChange={(e) =>
                          onUpdateEnquiryStatus(enq.id, e.target.value as EnquiryStatus)
                        }
                        className="h-9 border border-zinc-300 bg-white px-2.5 text-xs font-semibold text-zinc-900 cursor-pointer"
                      >
                        {ENQUIRY_STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>

                      <a
                        href={buildWhatsAppLink(
                          `Hello ${enq.contactName} (${enq.businessName}), regarding your METRO MART bulk enquiry for ${enq.estimatedQuantity} pcs of ${enq.category}, here is our quotation:`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 bg-zinc-950 px-3 text-xs font-semibold text-white hover:bg-red-600 transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Quote</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      {productFormOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setProductFormOpen(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
              <h2 className="font-display text-2xl font-bold text-zinc-950">
                {editingProduct ? `Edit ${editingProduct.sku}` : 'Add New Product'}
              </h2>
              <button
                type="button"
                onClick={() => setProductFormOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center border border-zinc-200 text-zinc-700 hover:bg-zinc-950 hover:text-white cursor-pointer"
                aria-label="Close product form"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">SKU *</label>
                <input
                  type="text"
                  required
                  value={formSku}
                  onChange={(e) => setFormSku(e.target.value)}
                  className="h-9 w-full border border-zinc-300 px-3 text-xs font-mono uppercase focus:border-zinc-950 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">Category *</label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value as ProductCategory)}
                  className="h-9 w-full border border-zinc-300 bg-white px-3 text-xs focus:border-zinc-950 focus:outline-none"
                >
                  {ALL_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Classic Oxford Button-Down Shirt"
                  className="h-9 w-full border border-zinc-300 px-3 text-sm focus:border-zinc-950 focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full border border-zinc-300 px-3 py-2 text-xs focus:border-zinc-950 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">Fabric</label>
                <input
                  type="text"
                  value={formFabric}
                  onChange={(e) => setFormFabric(e.target.value)}
                  className="h-9 w-full border border-zinc-300 px-3 text-xs focus:border-zinc-950 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Studio Image Preset
                </label>
                <select
                  value={formImage}
                  onChange={(e) => setFormImage(e.target.value)}
                  className="h-9 w-full border border-zinc-300 bg-white px-3 text-xs focus:border-zinc-950 focus:outline-none"
                >
                  {IMAGE_PRESETS.map((preset) => (
                    <option key={preset.value} value={preset.value}>
                      {preset.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Retail (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={formRetail}
                    onChange={(e) => setFormRetail(e.target.value)}
                    className="h-9 w-full border border-zinc-300 px-2.5 text-xs font-mono tabular-nums focus:border-zinc-950 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Wholesale (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={formWholesale}
                    onChange={(e) => setFormWholesale(e.target.value)}
                    className="h-9 w-full border border-zinc-300 px-2.5 text-xs font-mono tabular-nums focus:border-red-600 focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">MOQ *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={formMoq}
                    onChange={(e) => setFormMoq(e.target.value)}
                    className="h-9 w-full border border-zinc-300 px-2.5 text-xs font-mono tabular-nums focus:border-zinc-950 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">Stock *</label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={formStock}
                    onChange={(e) => setFormStock(e.target.value)}
                    className="h-9 w-full border border-zinc-300 px-2.5 text-xs font-mono tabular-nums focus:border-zinc-950 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Primary Color
                </label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={formColorHex}
                    onChange={(e) => setFormColorHex(e.target.value)}
                    className="h-9 w-10 border border-zinc-300 p-0.5 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formColorName}
                    onChange={(e) => setFormColorName(e.target.value)}
                    className="h-9 flex-1 border border-zinc-300 px-3 text-xs focus:border-zinc-950 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">Sizes</label>
                <div className="flex flex-wrap gap-1.5">
                  {ALL_SIZES.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => toggleSize(sz)}
                      className={`h-9 w-10 border text-xs font-semibold cursor-pointer ${
                        formSizes.includes(sz)
                          ? 'border-zinc-950 bg-zinc-950 text-white'
                          : 'border-zinc-300 bg-white text-zinc-600'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Collection Tags
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {TAG_OPTIONS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`px-2.5 py-1 border text-xs font-medium cursor-pointer ${
                        formTags.includes(tag)
                          ? 'border-red-600 bg-red-600 text-white'
                          : 'border-zinc-300 bg-white text-zinc-600'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-2 flex justify-end gap-2.5 border-t border-zinc-200 pt-4">
                <button
                  type="button"
                  onClick={() => setProductFormOpen(false)}
                  className="border border-zinc-300 px-4 py-2 text-xs font-semibold text-zinc-700 hover:border-zinc-950 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-red-600 px-5 py-2 text-xs font-semibold text-white hover:bg-zinc-950 transition-colors cursor-pointer"
                >
                  {editingProduct ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
