import { getProductPricing } from './supabase';

export const SITE_ORIGIN = 'https://beleziasalon.in';

export const BRAND_SEO_MAP = {
  '72': {
    slug: '72',
    brand: '72',
    heading: '72 Hair Products in Laxmi Nagar, Delhi',
    title: '72 Hair Products in Laxmi Nagar, Delhi | Shampoo, Mask, Serum & Conditioner | Belezia Salon',
    description:
      'Buy 100% original 72 Hair products in Laxmi Nagar, East Delhi — 72 Hair Shampoo, Hydrating Conditioner, Intense Replenishing Mask & Repairing Serum. Reserve online & pay on store pickup at Belezia Salon.',
  },
  loreal: {
    slug: 'loreal',
    brand: "L'Oréal",
    heading: "L'Oréal Professionnel Products in Laxmi Nagar, Delhi",
    title: "L'Oréal Professionnel Products in Delhi | Absolut Repair, X-Tenso & KAS | Belezia Salon",
    description:
      "Shop authentic L'Oréal Professionnel haircare in Laxmi Nagar, Delhi — Absolut Repair Shampoo & Masque, X-Tenso Care Blue/Gold & Keratin Alpha Sleek (KAS). Store pickup at Belezia Salon.",
  },
  godrej: {
    slug: 'godrej',
    brand: 'Godrej',
    heading: 'Godrej Professional Keracare Products in Delhi',
    title: 'Godrej Professional Keracare Shampoo, Conditioner & Serum | Belezia Salon Delhi',
    description:
      '100% genuine Godrej Professional Keracare Shampoo, Conditioner & Serum in Laxmi Nagar, Delhi. Reserve online for store pickup at Belezia Salon.',
  },
  krone: {
    slug: 'krone',
    brand: 'Krone',
    heading: 'Krone Professional Hair Products in Delhi',
    title: 'Krone Professional Keratin Shampoo & Mask in Laxmi Nagar, Delhi | Belezia Salon',
    description:
      'Shop authentic Krone Professional Sulphate-Free Keratin Shampoo & Nourishing Hair Mask in Laxmi Nagar, East Delhi at Belezia Salon.',
  },
  kanpeki: {
    slug: 'kanpeki',
    brand: 'Kanpeki',
    heading: 'Kanpeki Skincare Products in Laxmi Nagar, Delhi',
    title: 'Kanpeki Balancing Cleanser, Facial Wash & Serums in Delhi | Belezia Salon',
    description:
      'Genuine Japanese-inspired Kanpeki skincare stocked in Laxmi Nagar, Delhi — Balancing Cleanser, Facial Wash, ABC Serum & C-10 Vitamin C Serum. Store pickup at Belezia Salon.',
  },
  ozone: {
    slug: 'ozone',
    brand: 'Ozone',
    heading: 'Ozone Ayurvedics Skincare Products in Delhi',
    title: 'Ozone Facewash, Creams & Face Oil in Laxmi Nagar, Delhi | Belezia Salon',
    description:
      'Buy authentic Ozone Ayurvedics skincare in Laxmi Nagar, Delhi — Complexion Brightening, Perfect Skin Tone, Youth Restoring & Acne Check Facewash and Creams.',
  },
  lotus: {
    slug: 'lotus',
    brand: 'Lotus',
    heading: 'Lotus Professional Water Burst Skincare in Delhi',
    title: 'Lotus Professional Water Burst Cream & Cleanser in Delhi | Belezia Salon',
    description:
      'Original Lotus Professional Water Burst Moisture Lock Cream & Energising Cleanser available for store pickup at Belezia Salon, Laxmi Nagar, Delhi.',
  },
  'pro-viva': {
    slug: 'pro-viva',
    brand: 'Pro Viva',
    heading: 'Pro Viva Hair Care Products in Delhi',
    title: 'Pro Viva Smooth, Hydration & Repair Shampoo & Conditioner | Belezia Salon Delhi',
    description:
      'Shop Viva Shine Pro Smooth, Hydration & Repair shampoos and conditioners in Laxmi Nagar, Delhi at Belezia Salon.',
  },
  abc: {
    slug: 'abc',
    brand: 'ABC',
    heading: 'Kanpeki ABC Serum in Laxmi Nagar, Delhi',
    title: 'ABC Active Botanical Concentrate Serum in Delhi | Belezia Salon',
    description: 'Authentic ABC Active Botanical Serum available for store pickup at Belezia Salon, Laxmi Nagar, Delhi.',
  },
  'c-10': {
    slug: 'c-10',
    brand: 'C-10',
    heading: 'C-10 Vitamin C Serum in Laxmi Nagar, Delhi',
    title: 'C-10 Vitamin C Concentrate Serum in Delhi | Belezia Salon',
    description: 'Authentic C-10 Vitamin C Serum available for store pickup at Belezia Salon, Laxmi Nagar, Delhi.',
  },
};

export function getBrandSlugFromName(brandName) {
  if (!brandName) return null;
  const match = Object.values(BRAND_SEO_MAP).find(
    (entry) => entry.brand.toLowerCase() === String(brandName).toLowerCase()
  );
  return match ? match.slug : null;
}

export function getBrandSeoBySlug(slug) {
  if (!slug) return null;
  return BRAND_SEO_MAP[String(slug).toLowerCase()] || null;
}

function setMetaTag(selector, attr, attrValue, content) {
  if (typeof document === 'undefined') return;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function updatePageMeta({ title, description, canonicalPath = '/' }) {
  if (typeof document === 'undefined') return;
  const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`;

  if (title) {
    document.title = title;
    setMetaTag('meta[name="title"]', 'name', 'title', title);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="twitter:title"]', 'property', 'twitter:title', title);
  }

  if (description) {
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="twitter:description"]', 'property', 'twitter:description', description);
  }

  setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', canonicalUrl);
}

export function updateProductSchema(products = []) {
  if (typeof document === 'undefined') return;
  const scriptId = 'belezia-product-jsonld';
  const existing = document.getElementById(scriptId);

  const inStock = products.filter((p) => p.quantity > 0);
  if (inStock.length === 0) {
    if (existing) existing.remove();
    return;
  }

  const itemListElement = inStock.map((p, idx) => {
    const pricing = getProductPricing(p);
    const brandSlug = getBrandSlugFromName(p.brand);
    const productUrl = brandSlug
      ? `${SITE_ORIGIN}/shop/${brandSlug}`
      : `${SITE_ORIGIN}/shop`;

    const displayName = p.brand === '72' ? `72 Hair ${p.category}` : p.full_item_name;

    const productNode = {
      '@type': 'Product',
      name: displayName,
      alternateName: p.full_item_name,
      sku: p.id,
      category: p.category,
      brand: {
        '@type': 'Brand',
        name: p.brand === '72' ? '72 Hair' : p.brand || 'Belezia Salon',
      },
      description:
        p.description ||
        `100% authentic ${displayName} available for store pickup at Belezia Salon, Laxmi Nagar, Delhi.`,
      offers: {
        '@type': 'Offer',
        url: productUrl,
        priceCurrency: 'INR',
        price: pricing.effectivePrice,
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
        seller: {
          '@type': 'BeautySalon',
          name: 'Belezia Salon',
        },
        availableDeliveryMethod: 'http://purl.org/goodrelations/v1#DeliveryModePickUp',
      },
    };

    if (p.image_url && /^https?:\/\//i.test(p.image_url)) {
      productNode.image = p.image_url;
    }

    return {
      '@type': 'ListItem',
      position: idx + 1,
      item: productNode,
    };
  });

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Belezia Salon Retail Products (Store Pickup in Laxmi Nagar, Delhi)',
    url: `${SITE_ORIGIN}/shop`,
    numberOfItems: itemListElement.length,
    itemListElement,
  };

  const el = existing || document.createElement('script');
  el.id = scriptId;
  el.type = 'application/ld+json';
  el.textContent = JSON.stringify(schema);
  if (!existing) document.head.appendChild(el);
}
