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

export function useCatalogData() {
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
  const [services, setServices] = useState(FALLBACK_SERVICES);
  const [packages, setPackages] = useState(FALLBACK_PACKAGES);
  const [products, setProducts] = useState(() => FALLBACK_PRODUCTS.filter((p) => p.quantity > 0));
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [usingLiveData, setUsingLiveData] = useState(false);

  const fetchPublicCatalog = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    try {
      const [catRes, svcRes, pkgRes, prodRes, campRes] = await Promise.all([
        supabase
          .from('service_categories')
          .select('*')
          .order('sort_order', { ascending: true }),
        supabase
          .from('services')
          .select('*')
          .eq('is_active', true)
          .order('sort_order', { ascending: true })
          .order('name', { ascending: true }),
        supabase
          .from('packages')
          .select('*')
          .eq('is_active', true)
          .order('sort_order', { ascending: true })
          .order('name', { ascending: true }),
        supabase
          .from('retail_products')
          .select('*')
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
    loading,
    usingLiveData,
    refresh: fetchPublicCatalog,
  };
}
