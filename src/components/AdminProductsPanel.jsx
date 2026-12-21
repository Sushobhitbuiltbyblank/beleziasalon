import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Package,
  ClipboardList,
  Plus,
  Pencil,
  Trash2,
  Search,
  Minus,
  X,
  Upload,
  Globe,
  CheckCircle2,
  XCircle,
  Sparkles,
  ExternalLink,
  AlertCircle,
  Save,
  Flame,
} from 'lucide-react';
import { supabase, formatINR, slugify, getProductPricing } from '../lib/supabase';

function inferBrand(productName = '') {
  const lower = productName.toLowerCase();
  if (lower.includes("l'oréal") || lower.includes('loreal')) return "L'Oréal";
  if (lower.includes('krone')) return 'Krone';
  if (lower.includes('godrej')) return 'Godrej';
  if (lower.includes('pro viva')) return 'Pro Viva';
  if (lower.includes('ozone')) return 'Ozone';
  if (lower.includes('kanpeki')) return 'Kanpeki';
  if (lower.includes('lotus')) return 'Lotus';
  if (lower.startsWith('72')) return '72';
  if (lower.startsWith('abc')) return 'ABC';
  if (lower.startsWith('c-10')) return 'C-10';
  return productName.split(/\s+/)[0] || '';
}

export default function AdminProductsPanel({ showToast, onCatalogUpdated, initialSubTab = 'inventory' }) {
  const [subTab, setSubTab] = useState(initialSubTab);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  // Inventory filters
  const [search, setSearch] = useState('');
  const [stockFilter, setStockFilter] = useState('all'); // all | in | out
  const [qtyDrafts, setQtyDrafts] = useState({});
  const [savingId, setSavingId] = useState(null);

  // Order filters
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');

  // Product Add/Edit Modal
  const [productModal, setProductModal] = useState(null);
  const [fetchingImages, setFetchingImages] = useState(false);
  const [fetchedImages, setFetchedImages] = useState([]);
  const [fetchError, setFetchError] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);

  const loadData = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    try {
      const [prodRes, ordRes] = await Promise.all([
        supabase
          .from('retail_products')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('full_item_name', { ascending: true }),
        supabase
          .from('pickup_orders')
          .select('*')
          .order('created_at', { ascending: false }),
      ]);
      if (prodRes.error) throw prodRes.error;
      if (ordRes.error) throw ordRes.error;
      setProducts(prodRes.data || []);
      setOrders(ordRes.data || []);
      setQtyDrafts({});
    } catch (err) {
      showToast(err.message || 'Failed to load retail inventory.', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Dashboard metrics
  const stats = useMemo(() => {
    const total = products.length;
    const inStock = products.filter((p) => p.quantity > 0).length;
    const outOfStock = total - inStock;
    const onSale = products.filter((p) => getProductPricing(p).isOnSale).length;
    const pendingOrders = orders.filter((o) => o.status === 'pending').length;
    return { total, inStock, outOfStock, onSale, pendingOrders };
  }, [products, orders]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (stockFilter === 'in' && p.quantity <= 0) return false;
      if (stockFilter === 'out' && p.quantity > 0) return false;
      if (stockFilter === 'sale' && !getProductPricing(p).isOnSale) return false;
      if (q) {
        return (
          p.full_item_name.toLowerCase().includes(q) ||
          p.product_name.toLowerCase().includes(q) ||
          (p.brand || '').toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [products, search, stockFilter]);

  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === 'all') return orders;
    return orders.filter((o) => o.status === orderStatusFilter);
  }, [orders, orderStatusFilter]);

  // Quick quantity update (+ / - or direct save)
  const updateProductQty = async (product, nextQty) => {
    const safeQty = Math.max(0, Math.round(Number(nextQty)));
    if (!Number.isFinite(safeQty)) return;
    setSavingId(product.id);
    try {
      const { error } = await supabase
        .from('retail_products')
        .update({ quantity: safeQty })
        .eq('id', product.id);
      if (error) throw error;
      setProducts((prev) =>
        prev.map((row) => (row.id === product.id ? { ...row, quantity: safeQty } : row))
      );
      setQtyDrafts((prev) => {
        const next = { ...prev };
        delete next[product.id];
        return next;
      });
      showToast(`Stock for "${product.full_item_name}" set to ${safeQty}`);
      if (onCatalogUpdated) onCatalogUpdated();
    } catch (err) {
      showToast(err.message || 'Could not update stock.', 'error');
    } finally {
      setSavingId(null);
    }
  };

  // Upload image file to Supabase Storage product-images bucket
  const handleImageUpload = async (file) => {
    if (!file || !supabase) return;
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file.', 'error');
      return;
    }
    setUploadingImage(true);
    try {
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const base = slugify(productModal?.full_item_name || 'product');
      const filename = `${base}-${Date.now()}.${ext}`;
      const { error: uploadErr } = await supabase.storage
        .from('product-images')
        .upload(filename, file, { upsert: true });
      if (uploadErr) throw uploadErr;

      const { data: pubData } = supabase.storage
        .from('product-images')
        .getPublicUrl(filename);
      setProductModal((prev) => ({ ...prev, image_url: pubData.publicUrl }));
      showToast('Product image uploaded!');
    } catch (err) {
      showToast(err.message || 'Image upload failed.', 'error');
    } finally {
      setUploadingImage(false);
    }
  };

  // Fetch product images from web (serverless endpoint with direct browser fallback)
  const handleFetchImage = async () => {
    const query = (productModal?.full_item_name || productModal?.product_name || '').trim();
    if (!query) {
      setFetchError('Enter a Full Item Name first to search for images.');
      return;
    }
    setFetchingImages(true);
    setFetchError('');
    setFetchedImages([]);

    const cleanedQuery = query.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
    let found = [];

    // 1. Try our Vercel serverless endpoint first
    try {
      const res = await fetch(`/api/fetch-product-image?q=${encodeURIComponent(cleanedQuery)}`);
      if (res.ok && res.headers.get('content-type')?.includes('application/json')) {
        const data = await res.json();
        if (Array.isArray(data?.images)) found = data.images;
      }
    } catch {
      // fall through to direct Open Beauty Facts query
    }

    // 2. Fallback direct CORS lookup against Open Beauty Facts (works in local vite dev too)
    if (found.length === 0) {
      try {
        const obfUrl = `https://world.openbeautyfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(
          cleanedQuery
        )}&search_simple=1&action=process&json=1&page_size=8&fields=product_name,brands,image_front_url,image_url`;
        const obfRes = await fetch(obfUrl);
        if (obfRes.ok) {
          const data = await obfRes.json();
          const seen = new Set();
          for (const p of data?.products || []) {
            const url = p.image_front_url || p.image_url;
            if (url && !seen.has(url)) {
              seen.add(url);
              found.push({
                url,
                title: [p.brands, p.product_name].filter(Boolean).join(' — ') || cleanedQuery,
                source: 'Open Beauty Facts',
              });
            }
          }
        }
      } catch {
        // ignore
      }
    }

    if (found.length === 0) {
      setFetchError(
        'No automatic matches found in open product databases. Use "Google Images" below to find a photo, then paste the URL or upload it.'
      );
    } else {
      setFetchedImages(found);
      // Pre-fill preview if empty
      setProductModal((prev) => ({
        ...prev,
        image_url: prev.image_url || found[0].url,
      }));
    }
    setFetchingImages(false);
  };

  // Save Add / Edit Product
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const form = productModal;
    const mrp = Number(form.mrp);
    const qty = Number(form.quantity);

    if (!form.full_item_name.trim() || !form.product_name.trim() || !form.category.trim()) {
      showToast('Please fill Full Item Name, Product Name, and Category.', 'error');
      return;
    }
    if (!Number.isFinite(mrp) || mrp < 0 || !Number.isFinite(qty) || qty < 0) {
      showToast('MRP and Quantity must be valid non-negative numbers.', 'error');
      return;
    }

    const isOnSale = Boolean(form.is_on_sale);
    const rawSalePrice = form.sale_price === '' || form.sale_price == null ? null : Number(form.sale_price);
    if (isOnSale) {
      if (rawSalePrice === null || !Number.isFinite(rawSalePrice) || rawSalePrice <= 0) {
        showToast('Enter a valid Sale Price greater than ₹0.', 'error');
        return;
      }
      if (rawSalePrice >= mrp) {
        showToast('Sale Price must be less than the MRP.', 'error');
        return;
      }
    }

    const brand = (form.brand || inferBrand(form.product_name)).trim();
    const benefitsArr = String(form.benefitsText || '')
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const payload = {
      full_item_name: form.full_item_name.trim(),
      product_name: form.product_name.trim(),
      brand,
      category: form.category.trim(),
      mrp: Math.round(mrp),
      is_on_sale: isOnSale,
      sale_price: rawSalePrice !== null && Number.isFinite(rawSalePrice) ? Math.round(rawSalePrice) : null,
      quantity: Math.round(qty),
      image_url: (form.image_url || '').trim(),
      description: (form.description || '').trim(),
      suitable_for: (form.suitable_for || '').trim(),
      ingredients: (form.ingredients || '').trim(),
      how_to_use: (form.how_to_use || '').trim(),
      benefits: benefitsArr,
      source_url: (form.source_url || '').trim(),
      is_active: form.is_active !== false,
    };

    setSavingId('product-modal');
    try {
      if (form.isNew) {
        const newId = `prd-${slugify(form.full_item_name)}-${Date.now().toString(36).slice(-4)}`;
        const maxSort = products.reduce((m, p) => Math.max(m, p.sort_order ?? 0), 0);
        const { data, error } = await supabase
          .from('retail_products')
          .insert({ id: newId, ...payload, sort_order: maxSort + 1 })
          .select()
          .single();
        if (error) throw error;
        setProducts((prev) => [...prev, data]);
        showToast(`Added "${data.full_item_name}"`);
      } else {
        const { data, error } = await supabase
          .from('retail_products')
          .update(payload)
          .eq('id', form.id)
          .select()
          .single();
        if (error) throw error;
        setProducts((prev) => prev.map((row) => (row.id === data.id ? data : row)));
        showToast(`Updated "${data.full_item_name}"`);
      }
      setProductModal(null);
      setFetchedImages([]);
      setFetchError('');
      if (onCatalogUpdated) onCatalogUpdated();
    } catch (err) {
      showToast(err.message || 'Failed to save product.', 'error');
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteProduct = async (product) => {
    if (!window.confirm(`Delete "${product.full_item_name}"? This cannot be undone.`)) return;
    setSavingId(product.id);
    try {
      const { error } = await supabase.from('retail_products').delete().eq('id', product.id);
      if (error) throw error;
      setProducts((prev) => prev.filter((row) => row.id !== product.id));
      showToast(`Deleted "${product.full_item_name}"`);
      if (onCatalogUpdated) onCatalogUpdated();
    } catch (err) {
      showToast(err.message || 'Failed to delete product.', 'error');
    } finally {
      setSavingId(null);
    }
  };

  // Update Pickup Order Status (atomic restock on cancel via RPC)
  const handleOrderStatus = async (order, newStatus) => {
    const promptMsg =
      newStatus === 'cancelled'
        ? `Cancel order ${order.order_code} and restock all ordered items back into inventory?`
        : `Mark order ${order.order_code} as Collected & Paid?`;
    if (!window.confirm(promptMsg)) return;

    setSavingId(order.id);
    try {
      const { data, error } = await supabase.rpc('update_pickup_order_status', {
        p_order_id: order.id,
        p_new_status: newStatus,
      });
      if (error) throw error;
      setOrders((prev) => prev.map((row) => (row.id === order.id ? data : row)));
      showToast(
        newStatus === 'cancelled'
          ? `Order ${order.order_code} cancelled & stock restored.`
          : `Order ${order.order_code} marked Collected & Paid.`
      );
      if (newStatus === 'cancelled') {
        await loadData();
      }
      if (onCatalogUpdated) onCatalogUpdated();
    } catch (err) {
      showToast(err.message || 'Could not update order status.', 'error');
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Dashboard Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-dark-900 border border-neutral-800 p-4">
          <div className="text-xs text-neutral-400">Total Products</div>
          <div className="text-2xl font-serif font-bold text-white mt-1">{stats.total}</div>
        </div>
        <div className="rounded-xl bg-dark-900 border border-emerald-500/30 p-4">
          <div className="text-xs text-emerald-300 font-semibold">In Stock Items</div>
          <div className="text-2xl font-serif font-bold text-emerald-300 mt-1">{stats.inStock}</div>
        </div>
        <div className="rounded-xl bg-dark-900 border border-rose-500/30 p-4">
          <div className="text-xs text-rose-300 font-semibold">Out of Stock</div>
          <div className="text-2xl font-serif font-bold text-rose-300 mt-1">{stats.outOfStock}</div>
        </div>
        <div className="rounded-xl bg-dark-900 border border-gold-500/35 p-4">
          <div className="text-xs text-gold-400 font-semibold">Pending Pickup Orders</div>
          <div className="text-2xl font-serif font-bold text-gold-gradient mt-1">{stats.pendingOrders}</div>
        </div>
      </div>

      {/* Sub-tabs: Inventory vs Pickup Orders */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 bg-dark-900 p-1 rounded-xl border border-neutral-800">
          <button
            onClick={() => setSubTab('inventory')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              subTab === 'inventory'
                ? 'bg-gold-metallic text-dark-950'
                : 'text-neutral-300 hover:text-white'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>Inventory ({stats.total})</span>
          </button>
          <button
            onClick={() => setSubTab('orders')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              subTab === 'orders'
                ? 'bg-gold-metallic text-dark-950'
                : 'text-neutral-300 hover:text-white'
            }`}
          >
            <ClipboardList className="w-3.5 h-3.5" />
            <span>Pickup Orders ({stats.pendingOrders} pending)</span>
          </button>
        </div>

        {subTab === 'inventory' && (
          <button
            onClick={() => {
              setFetchedImages([]);
              setFetchError('');
              setProductModal({
                isNew: true,
                full_item_name: '',
                product_name: '',
                brand: '',
                category: '',
                mrp: '',
                is_on_sale: false,
                sale_price: '',
                quantity: 0,
                image_url: '',
                description: '',
                suitable_for: '',
                ingredients: '',
                how_to_use: '',
                benefitsText: '',
                source_url: '',
                is_active: true,
              });
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold-metallic text-dark-950 font-bold text-xs sm:text-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>
        )}
      </div>

      {/* ---------- INVENTORY TABLE ---------- */}
      {subTab === 'inventory' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search item, brand, or category..."
                className="w-full bg-dark-900 border border-neutral-700 focus:border-gold-500 rounded-xl pl-10 pr-4 py-2 text-sm text-white outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5">
              {[
                { id: 'all', label: `All (${stats.total})` },
                { id: 'in', label: `In Stock (${stats.inStock})` },
                { id: 'out', label: `Out (${stats.outOfStock})` },
                { id: 'sale', label: `On Sale (${stats.onSale})` },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setStockFilter(f.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                    stockFilter === f.id
                      ? 'bg-gold-500/20 text-gold-300 border-gold-500/50'
                      : 'bg-dark-900 text-neutral-400 border-neutral-800 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-dark-900 border border-neutral-800 overflow-x-auto">
            <table className="w-full text-left text-sm min-w-[780px]">
              <thead className="bg-dark-850 border-b border-neutral-800 text-xs uppercase tracking-wider text-neutral-400">
                <tr>
                  <th className="px-4 py-3">Image</th>
                  <th className="px-4 py-3">Full Item Name</th>
                  <th className="px-4 py-3">Product Line</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">MRP / Sale</th>
                  <th className="px-4 py-3">Quantity</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/70">
                {filteredProducts.map((p) => {
                  const draft = qtyDrafts[p.id];
                  const isDirty = draft !== undefined && String(draft) !== String(p.quantity);
                  const pricing = getProductPricing(p);
                  return (
                    <tr key={p.id} className="hover:bg-dark-850/50">
                      <td className="px-4 py-2.5">
                        <div className="w-11 h-11 rounded-lg bg-[#F7F4EE] border border-gold-500/25 flex items-center justify-center overflow-hidden">
                          {p.image_url ? (
                            <img
                              src={p.image_url}
                              alt={p.full_item_name}
                              className="w-full h-full object-contain p-0.5"
                            />
                          ) : (
                            <Sparkles className="w-4 h-4 text-amber-700/60" />
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-2.5 font-medium text-white">{p.full_item_name}</td>
                      <td className="px-4 py-2.5 text-xs text-neutral-400">{p.product_name}</td>
                      <td className="px-4 py-2.5">
                        <span className="px-2 py-0.5 rounded bg-dark-850 border border-neutral-700 text-neutral-300 text-xs">
                          {p.category}
                        </span>
                      </td>
                      <td className="px-4 py-2.5">
                        {pricing.isOnSale ? (
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs text-neutral-500 line-through">
                                {formatINR(pricing.mrp)}
                              </span>
                              <span className="px-1.5 py-0.5 rounded bg-rose-500/20 border border-rose-500/40 text-rose-300 text-[9px] font-black uppercase">
                                -{pricing.discountPercent}%
                              </span>
                            </div>
                            <div className="font-serif font-bold text-gold-400">
                              {formatINR(pricing.effectivePrice)}
                            </div>
                          </div>
                        ) : (
                          <span className="font-serif font-bold text-gold-400">
                            {formatINR(p.mrp)}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={savingId === p.id || p.quantity <= 0}
                            onClick={() => updateProductQty(p, p.quantity - 1)}
                            className="p-1 rounded bg-dark-800 border border-neutral-700 text-neutral-300 hover:text-white disabled:opacity-40 cursor-pointer"
                            aria-label="Decrease stock"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <input
                            type="number"
                            min="0"
                            value={draft !== undefined ? draft : p.quantity}
                            onChange={(e) =>
                              setQtyDrafts((prev) => ({ ...prev, [p.id]: e.target.value }))
                            }
                            className={`w-16 bg-dark-950 border rounded-lg px-2 py-1 text-center text-sm font-bold outline-none ${
                              p.quantity > 0
                                ? 'border-emerald-500/40 text-emerald-300'
                                : 'border-rose-500/40 text-rose-300'
                            }`}
                          />
                          <button
                            type="button"
                            disabled={savingId === p.id}
                            onClick={() => updateProductQty(p, p.quantity + 1)}
                            className="p-1 rounded bg-dark-800 border border-neutral-700 text-neutral-300 hover:text-white disabled:opacity-40 cursor-pointer"
                            aria-label="Increase stock"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                          {isDirty && (
                            <button
                              type="button"
                              disabled={savingId === p.id}
                              onClick={() => updateProductQty(p, draft)}
                              className="p-1.5 rounded bg-gold-500 text-dark-950 hover:brightness-110 cursor-pointer"
                              title="Save quantity"
                            >
                              <Save className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-2.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => {
                              setFetchedImages([]);
                              setFetchError('');
                              setProductModal({
                                ...p,
                                is_on_sale: Boolean(p.is_on_sale),
                                sale_price: p.sale_price ?? '',
                                benefitsText: Array.isArray(p.benefits) ? p.benefits.join('\n') : '',
                                isNew: false,
                              });
                            }}
                            className="p-1.5 rounded-lg bg-dark-800 hover:bg-dark-750 text-neutral-300 hover:text-gold-300 border border-neutral-700 cursor-pointer"
                            title="Edit product"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p)}
                            className="p-1.5 rounded-lg bg-dark-800 hover:bg-red-950 text-neutral-400 hover:text-red-300 border border-neutral-700 cursor-pointer"
                            title="Delete product"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filteredProducts.length === 0 && (
                  <tr>
                    <td colSpan="7" className="px-4 py-10 text-center text-neutral-400 text-sm">
                      {loading ? 'Loading inventory...' : 'No products found.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ---------- PICKUP ORDERS TAB ---------- */}
      {subTab === 'orders' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {['all', 'pending', 'collected', 'cancelled'].map((status) => (
              <button
                key={status}
                onClick={() => setOrderStatusFilter(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize border cursor-pointer ${
                  orderStatusFilter === status
                    ? 'bg-gold-500/20 text-gold-300 border-gold-500/50'
                    : 'bg-dark-900 text-neutral-400 border-neutral-800 hover:text-white'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className={`rounded-2xl bg-dark-900 border p-5 space-y-3 ${
                  order.status === 'pending'
                    ? 'border-gold-500/40'
                    : order.status === 'collected'
                    ? 'border-emerald-500/30'
                    : 'border-neutral-800 opacity-75'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-cinzel font-black text-gold-gradient text-lg">
                        {order.order_code}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                          order.status === 'pending'
                            ? 'bg-amber-500/15 text-amber-300 border-amber-500/35'
                            : order.status === 'collected'
                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                            : 'bg-rose-500/15 text-rose-300 border-rose-500/35'
                        }`}
                      >
                        {order.status === 'collected' ? 'Collected & Paid' : order.status}
                      </span>
                    </div>
                    <div className="text-xs text-neutral-300 mt-1">
                      <strong>{order.customer_name}</strong> •{' '}
                      <a href={`tel:${order.customer_phone}`} className="text-gold-300 hover:underline">
                        {order.customer_phone}
                      </a>{' '}
                      • Pickup: <span className="text-white">{order.pickup_datetime || '—'}</span>
                    </div>
                    {order.notes && (
                      <div className="text-xs text-neutral-400 italic mt-0.5">Note: {order.notes}</div>
                    )}
                  </div>

                  <div className="sm:text-right shrink-0">
                    <div className="text-[10px] uppercase tracking-wider text-neutral-500">Total MRP</div>
                    <div className="text-xl font-serif font-black text-gold-400">
                      {formatINR(order.total_amount)}
                    </div>
                  </div>
                </div>

                <div className="bg-dark-950/70 rounded-xl border border-neutral-800/80 p-3 space-y-1 text-xs">
                  {(order.items || []).map((it, idx) => {
                    const unit = it.unit_price ?? it.mrp;
                    const sale = it.is_on_sale && it.mrp > unit;
                    return (
                    <div key={idx} className="flex justify-between gap-3 text-neutral-300">
                      <span>
                        {it.full_item_name} <strong className="text-neutral-500">× {it.quantity}</strong>
                        {sale && (
                          <span className="ml-1.5 text-[10px] text-rose-300">
                            (Sale: <span className="line-through text-neutral-500">{formatINR(it.mrp)}</span> {formatINR(unit)})
                          </span>
                        )}
                      </span>
                      <span className="text-gold-300 font-semibold">{formatINR(it.subtotal)}</span>
                    </div>
                    );
                  })}
                </div>

                {order.status === 'pending' && (
                  <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                    <button
                      disabled={savingId === order.id}
                      onClick={() => handleOrderStatus(order, 'cancelled')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-dark-850 hover:bg-red-950 text-rose-300 border border-rose-500/35 text-xs font-semibold cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Cancel & Restock</span>
                    </button>
                    <button
                      disabled={savingId === order.id}
                      onClick={() => handleOrderStatus(order, 'collected')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Collected & Paid</span>
                    </button>
                  </div>
                )}
              </div>
            ))}

            {filteredOrders.length === 0 && (
              <div className="rounded-2xl bg-dark-900 border border-neutral-800 p-10 text-center text-sm text-neutral-400">
                No pickup orders yet.
              </div>
            )}
          </div>
        </div>
      )}

      {/* ---------- ADD / EDIT PRODUCT MODAL ---------- */}
      {productModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-dark-900 border border-gold-500/40 rounded-2xl p-6 max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-serif font-bold text-white">
                {productModal.isNew ? 'Add Retail Product' : 'Edit Retail Product'}
              </h3>
              <button
                onClick={() => setProductModal(null)}
                className="text-neutral-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-xs text-neutral-300 mb-1">Full Item Name *</label>
                <input
                  required
                  type="text"
                  value={productModal.full_item_name}
                  onChange={(e) => setProductModal({ ...productModal, full_item_name: e.target.value })}
                  placeholder="e.g. L'Oréal Absolute Repair - Shampoo"
                  className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Product Name / Line *</label>
                  <input
                    required
                    type="text"
                    value={productModal.product_name}
                    onChange={(e) => setProductModal({ ...productModal, product_name: e.target.value })}
                    placeholder="e.g. L'Oréal Absolute Repair"
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Brand (Filter Chip)</label>
                  <input
                    type="text"
                    value={productModal.brand || ''}
                    onChange={(e) => setProductModal({ ...productModal, brand: e.target.value })}
                    placeholder="Auto-detected if blank (e.g. L'Oréal)"
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Category / Type *</label>
                  <input
                    required
                    type="text"
                    value={productModal.category}
                    onChange={(e) => setProductModal({ ...productModal, category: e.target.value })}
                    placeholder="Shampoo, Mask, Serum..."
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-neutral-300 mb-1">MRP (₹) *</label>
                  <input
                    required
                    type="number"
                    min="0"
                    value={productModal.mrp}
                    onChange={(e) => setProductModal({ ...productModal, mrp: e.target.value })}
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Quantity *</label>
                  <input
                    required
                    type="number"
                    min="0"
                    value={productModal.quantity}
                    onChange={(e) => setProductModal({ ...productModal, quantity: e.target.value })}
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                  />
                </div>
              </div>

              {/* On Sale / Discount Pricing Controls */}
              <div className="p-3.5 rounded-xl bg-dark-950 border border-gold-500/25 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-300">
                    <Flame className="w-4 h-4 text-rose-400" />
                    <span>On Sale / Discount Pricing</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setProductModal((prev) => ({ ...prev, is_on_sale: !prev.is_on_sale }))
                    }
                    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      productModal.is_on_sale
                        ? 'bg-rose-600 border-rose-500 text-white'
                        : 'bg-dark-900 border-neutral-700 text-neutral-400'
                    }`}
                  >
                    <span>{productModal.is_on_sale ? 'ON SALE: ON' : 'ON SALE: OFF'}</span>
                  </button>
                </div>

                {productModal.is_on_sale && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                    <div>
                      <label className="block text-xs text-neutral-300 mb-1">
                        Discount / Sale Price (₹) *
                      </label>
                      <input
                        required
                        type="number"
                        min="1"
                        value={productModal.sale_price}
                        onChange={(e) =>
                          setProductModal({ ...productModal, sale_price: e.target.value })
                        }
                        placeholder="Must be less than MRP"
                        className="w-full bg-dark-900 border border-rose-500/40 focus:border-rose-400 rounded-xl px-3 py-2 text-sm text-white outline-none"
                      />
                    </div>
                    <div className="p-2.5 rounded-xl bg-dark-900 border border-neutral-800 text-xs">
                      {(() => {
                        const preview = getProductPricing(productModal);
                        if (preview.isOnSale) {
                          return (
                            <div className="space-y-0.5">
                              <div className="text-neutral-400 text-[10px] uppercase tracking-wider font-semibold">
                                Customer Sees:
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="line-through text-neutral-500">
                                  {formatINR(preview.mrp)}
                                </span>
                                <strong className="text-gold-400 font-serif text-base">
                                  {formatINR(preview.effectivePrice)}
                                </strong>
                                <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-black">
                                  {preview.discountPercent}% OFF
                                </span>
                              </div>
                              <div className="text-[11px] text-emerald-400">
                                Save {formatINR(preview.discountAmount)}
                              </div>
                            </div>
                          );
                        }
                        return (
                          <span className="text-neutral-500">
                            Enter a sale price below MRP ({formatINR(productModal.mrp || 0)}) to preview discount.
                          </span>
                        );
                      })()}
                    </div>
                  </div>
                )}
              </div>

              {/* Image URL + Fetch Image + Upload */}
              <div className="space-y-2.5">
                <label className="block text-xs text-neutral-300">Product Image URL</label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={productModal.image_url || ''}
                    onChange={(e) => setProductModal({ ...productModal, image_url: e.target.value })}
                    placeholder="https://... or click Fetch Image"
                    className="flex-1 bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                  />
                  <button
                    type="button"
                    disabled={fetchingImages}
                    onClick={handleFetchImage}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-dark-800 border border-gold-500/40 text-gold-300 text-xs font-bold hover:bg-gold-500/15 disabled:opacity-50 cursor-pointer shrink-0"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>{fetchingImages ? 'Fetching...' : 'Fetch Image'}</span>
                  </button>
                  <label className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-dark-800 border border-neutral-700 text-neutral-200 text-xs font-semibold hover:bg-dark-750 cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingImage ? '...' : 'Upload'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={uploadingImage}
                      onChange={(e) => handleImageUpload(e.target.files?.[0])}
                    />
                  </label>
                </div>

                {/* Live Preview */}
                {productModal.image_url && (
                  <div className="flex items-center gap-3 p-2.5 rounded-xl bg-dark-950 border border-neutral-800">
                    <div className="w-16 h-16 rounded-lg bg-[#F7F4EE] border border-gold-500/25 overflow-hidden shrink-0">
                      <img
                        src={productModal.image_url}
                        alt="Preview"
                        className="w-full h-full object-contain p-1"
                      />
                    </div>
                    <div className="min-w-0 flex-1 text-xs text-neutral-400">
                      <div className="text-white font-semibold mb-0.5">Selected Image Preview</div>
                      <div className="truncate">{productModal.image_url}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setProductModal({ ...productModal, image_url: '' })}
                      className="text-xs text-rose-300 hover:underline cursor-pointer shrink-0"
                    >
                      Clear
                    </button>
                  </div>
                )}

                {fetchError && (
                  <div className="p-2.5 rounded-xl bg-amber-950/40 border border-amber-500/30 text-xs text-amber-200 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p>{fetchError}</p>
                      <a
                        href={`https://www.google.com/search?tbm=isch&q=${encodeURIComponent(
                          (productModal.full_item_name || productModal.product_name) + ' product'
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-gold-300 font-semibold hover:underline"
                      >
                        <ExternalLink className="w-3 h-3" /> Search on Google Images
                      </a>
                    </div>
                  </div>
                )}

                {/* Candidate Picker Grid */}
                {fetchedImages.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="text-[11px] uppercase tracking-wider text-gold-400 font-semibold">
                      Pick a fetched image:
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {fetchedImages.map((img, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setProductModal({ ...productModal, image_url: img.url })}
                          className={`rounded-lg bg-[#F7F4EE] border-2 overflow-hidden aspect-square cursor-pointer transition-all ${
                            productModal.image_url === img.url
                              ? 'border-gold-400 ring-2 ring-gold-400/50'
                              : 'border-neutral-700 hover:border-gold-500/50'
                          }`}
                          title={`${img.title} (${img.source})`}
                        >
                          <img src={img.url} alt={img.title} className="w-full h-full object-contain p-1" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Product Details Section */}
              <div className="pt-3 border-t border-neutral-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-400">
                    Product Details (Shown to Customers)
                  </span>
                  <div className="flex items-center gap-2 text-[11px]">
                    <a
                      href={`https://www.nykaa.com/search/result/?q=${encodeURIComponent(productModal.full_item_name || productModal.product_name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pink-300 hover:underline inline-flex items-center gap-0.5"
                    >
                      Nykaa <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                    <span className="text-neutral-600">•</span>
                    <a
                      href={`https://www.amazon.in/s?k=${encodeURIComponent(productModal.full_item_name || productModal.product_name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-300 hover:underline inline-flex items-center gap-0.5"
                    >
                      Amazon <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-neutral-300 mb-1">About / Description</label>
                  <textarea
                    rows="2"
                    value={productModal.description || ''}
                    onChange={(e) => setProductModal({ ...productModal, description: e.target.value })}
                    placeholder="Concise product overview..."
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Key Benefits (one per line)</label>
                  <textarea
                    rows="3"
                    value={productModal.benefitsText || ''}
                    onChange={(e) => setProductModal({ ...productModal, benefitsText: e.target.value })}
                    placeholder={"Deeply nourishes damaged hair\nControls frizz and humidity\nAdds glossy shine"}
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-white outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-neutral-300 mb-1">Suitable For</label>
                    <input
                      type="text"
                      value={productModal.suitable_for || ''}
                      onChange={(e) => setProductModal({ ...productModal, suitable_for: e.target.value })}
                      placeholder="e.g. Dry & damaged hair"
                      className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-neutral-300 mb-1">Key Ingredients</label>
                    <input
                      type="text"
                      value={productModal.ingredients || ''}
                      onChange={(e) => setProductModal({ ...productModal, ingredients: e.target.value })}
                      placeholder="e.g. Gold Quinoa, Protein"
                      className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-white outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-neutral-300 mb-1">How to Use</label>
                  <textarea
                    rows="2"
                    value={productModal.how_to_use || ''}
                    onChange={(e) => setProductModal({ ...productModal, how_to_use: e.target.value })}
                    placeholder="Application directions..."
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Brand / Retailer Link (optional)</label>
                  <input
                    type="text"
                    value={productModal.source_url || ''}
                    onChange={(e) => setProductModal({ ...productModal, source_url: e.target.value })}
                    placeholder="https://www.nykaa.com/... or official brand page"
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-white outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setProductModal(null)}
                  className="px-4 py-2 rounded-lg bg-dark-800 text-neutral-300 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingId === 'product-modal' || uploadingImage}
                  className="px-5 py-2 rounded-lg bg-gold-metallic text-dark-950 text-xs font-bold cursor-pointer"
                >
                  {savingId === 'product-modal' ? 'Saving...' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
