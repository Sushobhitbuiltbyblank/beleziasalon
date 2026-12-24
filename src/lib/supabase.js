import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabasePublishableKey)
  : null;

export function formatINR(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num)) return '₹0';
  return `₹${num.toLocaleString('en-IN')}`;
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function mapCategoryRow(row) {
  return {
    id: row.id,
    name: row.name,
    tagline: row.tagline || '',
    icon: row.icon || 'Sparkles',
    sortOrder: row.sort_order ?? 0,
  };
}

export function mapServiceRow(row) {
  return {
    id: row.id,
    category: row.category_id,
    name: row.name,
    duration: row.duration || '45 mins',
    price: formatINR(row.price_amount),
    priceValue: Number(row.price_amount) || 0,
    isActive: row.is_active !== false,
    sortOrder: row.sort_order ?? 0,
  };
}

export function mapPackageRow(row) {
  const priceValue = Number(row.price_amount) || 0;
  const regularPriceValue = row.regular_price != null ? Number(row.regular_price) : null;
  const savingsValue =
    regularPriceValue && regularPriceValue > priceValue ? regularPriceValue - priceValue : 0;

  let includedItems = [];
  if (Array.isArray(row.included_items)) {
    includedItems = row.included_items;
  } else if (row.included_text) {
    includedItems = String(row.included_text)
      .split(/(?<=\))\s*\+\s*/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  return {
    id: row.id,
    name: row.name,
    includedText: row.included_text || includedItems.join(' + '),
    includedItems,
    regularValue: regularPriceValue ? formatINR(regularPriceValue) : null,
    regularPriceValue,
    price: formatINR(priceValue),
    priceValue,
    savings: savingsValue > 0 ? formatINR(savingsValue) : null,
    savingsValue,
    isOffer: Boolean(row.is_offer),
    isActive: row.is_active !== false,
    sortOrder: row.sort_order ?? 0,
  };
}

export function getProductPricing(product) {
  const mrp = Number(product?.mrp) || 0;
  const rawSale = product?.sale_price != null && product?.sale_price !== '' ? Number(product.sale_price) : null;
  const isOnSale = Boolean(
    product?.is_on_sale && rawSale != null && Number.isFinite(rawSale) && rawSale > 0 && rawSale < mrp
  );
  const effectivePrice = isOnSale ? Math.round(rawSale) : Math.round(mrp);
  const discountAmount = isOnSale ? Math.round(mrp - rawSale) : 0;
  const discountPercent = isOnSale && mrp > 0 ? Math.round(((mrp - rawSale) / mrp) * 100) : 0;

  return {
    mrp: Math.round(mrp),
    salePrice: rawSale != null && Number.isFinite(rawSale) ? Math.round(rawSale) : null,
    isOnSale,
    effectivePrice,
    discountAmount,
    discountPercent,
  };
}

export function sortProductsSaleFirst(products = []) {
  return [...products].sort((a, b) => {
    const aPricing = getProductPricing(a);
    const bPricing = getProductPricing(b);
    const aSale = aPricing.isOnSale ? 1 : 0;
    const bSale = bPricing.isOnSale ? 1 : 0;
    if (aSale !== bSale) return bSale - aSale;
    if (aSale && bSale) {
      if (bPricing.discountPercent !== aPricing.discountPercent) {
        return bPricing.discountPercent - aPricing.discountPercent;
      }
      if (bPricing.discountAmount !== aPricing.discountAmount) {
        return bPricing.discountAmount - aPricing.discountAmount;
      }
    }
    const orderDiff = (a.sortOrder ?? a.sort_order ?? 0) - (b.sortOrder ?? b.sort_order ?? 0);
    if (orderDiff !== 0) return orderDiff;
    return String(a.full_item_name || '').localeCompare(String(b.full_item_name || ''));
  });
}

export function mapProductRow(row) {
  return {
    id: row.id,
    full_item_name: row.full_item_name,
    product_name: row.product_name,
    brand: row.brand || '',
    category: row.category || '',
    mrp: Number(row.mrp) || 0,
    is_on_sale: Boolean(row.is_on_sale),
    sale_price: row.sale_price != null ? Number(row.sale_price) : null,
    quantity: Math.max(0, Number(row.quantity) || 0),
    image_url: row.image_url || '',
    description: row.description || '',
    benefits: Array.isArray(row.benefits) ? row.benefits : [],
    how_to_use: row.how_to_use || '',
    suitable_for: row.suitable_for || '',
    ingredients: row.ingredients || '',
    source_url: row.source_url || '',
    isActive: row.is_active !== false,
    sortOrder: row.sort_order ?? 0,
  };
}

export function mapCampaignRow(row) {
  const originalPrice = row.original_price != null ? Number(row.original_price) : null;
  const offerPrice = row.offer_price != null ? Number(row.offer_price) : null;
  const savings =
    originalPrice && offerPrice && originalPrice > offerPrice ? originalPrice - offerPrice : 0;

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle || '',
    eventDate: row.event_date || '',
    bannerBadge: row.banner_badge || 'Special Event',
    bannerText: row.banner_text || '',
    description: row.description || '',
    originalPrice,
    offerPrice,
    savings,
    inclusions: Array.isArray(row.inclusions) ? row.inclusions : [],
    audience: row.audience || 'For Men & Women',
    imageUrl: row.image_url || '',
    terms: row.terms || '',
    whatsappCta: row.whatsapp_cta || '',
    isActive: Boolean(row.is_active),
    showBanner: row.show_banner !== false,
    sortOrder: row.sort_order ?? 0,
  };
}
