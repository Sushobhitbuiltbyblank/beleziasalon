import { useState, useEffect, useCallback } from 'react';
import {
  supabase,
  isSupabaseConfigured,
  mapCategoryRow,
  mapServiceRow,
  mapPackageRow,
  mapProductRow,
  mapCampaignRow,
  sortProductsSaleFirst,
} from '../lib/supabase';
import {
  SERVICE_CATEGORIES as FALLBACK_CATEGORIES,
  SERVICES as FALLBACK_SERVICES,
  PACKAGES_COMBOS as FALLBACK_PACKAGES,
} from '../data/menuData';
import { INITIAL_RETAIL_PRODUCTS as FALLBACK_PRODUCTS } from '../data/products';
import { DEFAULT_SITE_SETTINGS } from '../config/themes';

export function useCatalogData() {
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
  const [services, setServices] = useState(FALLBACK_SERVICES);
  const [packages, setPackages] = useState(FALLBACK_PACKAGES);
  const [products, setProducts] = useState(() => FALLBACK_PRODUCTS.filter((p) => p.quantity > 0));
  const [campaigns, setCampaigns] = useState([]);
  const [siteSettings, setSiteSettings] = useState(DEFAULT_SITE_SETTINGS);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [usingLiveData, setUsingLiveData] = useState(false);

  const fetchPublicCatalog = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    try {
      const [catRes, svcRes, pkgRes, prodRes, campRes, settingsRes] = await Promise.all([
        supabase
          .from('service_categories')
          .select('id,name,tagline,icon,sort_order')
          .order('sort_order', { ascending: true }),
        supabase
          .from('services')
          .select('id,category_id,name,duration,price_amount,is_active,sort_order')
          .eq('is_active', true)
          .order('sort_order', { ascending: true })
          .order('name', { ascending: true }),
        supabase
          .from('packages')
          .select('id,name,included_text,included_items,regular_price,price_amount,is_offer,is_active,sort_order')
          .eq('is_active', true)
          .order('sort_order', { ascending: true })
          .order('name', { ascending: true }),
        supabase
          .from('retail_products')
          .select('id,full_item_name,product_name,brand,category,mrp,sale_price,is_on_sale,quantity,image_url,description,benefits,how_to_use,suitable_for,ingredients,source_url,is_active,sort_order')
          .eq('is_active', true)
          .gt('quantity', 0)
          .order('is_on_sale', { ascending: false })
          .order('sort_order', { ascending: true })
          .order('full_item_name', { ascending: true }),
        supabase
          .from('campaigns')
          .select('*')
          .eq('is_active', true)
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: false }),
        supabase
          .from('site_settings')
          .select('id,active_theme,show_theme_effects,show_theme_banner,theme_banner_text')
          .eq('id', 'default')
          .maybeSingle(),
      ]);

      if (catRes.error) throw catRes.error;
      if (svcRes.error) throw svcRes.error;
      if (pkgRes.error) throw pkgRes.error;
      if (prodRes.error) throw prodRes.error;
      if (campRes.error) throw campRes.error;

      if (catRes.data?.length) setCategories(catRes.data.map(mapCategoryRow));
      if (svcRes.data) setServices(svcRes.data.map(mapServiceRow));
      if (pkgRes.data) setPackages(pkgRes.data.map(mapPackageRow));
      if (prodRes.data) setProducts(sortProductsSaleFirst(prodRes.data.map(mapProductRow)));
      if (campRes.data) setCampaigns(campRes.data.map(mapCampaignRow));
      if (!settingsRes.error && settingsRes.data) setSiteSettings(settingsRes.data);
      setUsingLiveData(true);
    } catch (err) {
      console.error('Failed to load live catalog from Supabase, using fallback:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPublicCatalog();
  }, [fetchPublicCatalog]);

  return {
    categories,
    services,
    packages,
    products,
    campaigns,
    siteSettings,
    loading,
    usingLiveData,
    refresh: fetchPublicCatalog,
  };
}
