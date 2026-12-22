import React, { useState, useEffect, useCallback } from 'react';
import {
  Lock,
  LogOut,
  ArrowLeft,
  Scissors,
  Gift,
  Megaphone,
  Plus,
  Pencil,
  Trash2,
  Search,
  Check,
  X,
  ExternalLink,
  Copy,
  Upload,
  AlertCircle,
  CheckCircle2,
  Save,
  RefreshCw,
  ShoppingBag,
  Palette,
} from 'lucide-react';
import { supabase, isSupabaseConfigured, formatINR, slugify } from '../lib/supabase';
import AdminProductsPanel from './AdminProductsPanel';
import AdminThemePanel from './AdminThemePanel';

function Toast({ toast, onClose }) {
  if (!toast) return null;
  const isError = toast.type === 'error';
  return (
    <div
      className={`fixed bottom-5 right-5 z-[100] flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-2xl text-sm font-medium max-w-sm ${
        isError
          ? 'bg-red-950/95 border-red-500/50 text-red-200'
          : 'bg-dark-900/95 border-gold-500/50 text-gold-200'
      }`}
    >
      {isError ? (
        <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
      ) : (
        <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
      )}
      <span className="flex-1">{toast.message}</span>
      <button onClick={onClose} className="text-neutral-400 hover:text-white cursor-pointer">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

function Toggle({ checked, onChange, label, disabled }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-bold border transition-all cursor-pointer disabled:opacity-50 ${
        checked
          ? 'bg-green-500/20 border-green-500/50 text-green-300'
          : 'bg-dark-950 border-neutral-700 text-neutral-400'
      }`}
      aria-pressed={checked}
    >
      <span
        className={`w-2 h-2 rounded-full ${checked ? 'bg-green-400' : 'bg-neutral-500'}`}
      ></span>
      <span>{label ? `${label}: ` : ''}{checked ? 'ON' : 'OFF'}</span>
    </button>
  );
}

export default function AdminPage({
  onNavigateHome,
  onNavigateCampaign,
  onCatalogUpdated,
  initialTab = 'services',
}) {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [activeTab, setActiveTab] = useState(initialTab);
  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);
  const [packages, setPackages] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [toast, setToast] = useState(null);

  // Filters
  const [svcSearch, setSvcSearch] = useState('');
  const [svcCatFilter, setSvcCatFilter] = useState('all');
  const [inlinePrices, setInlinePrices] = useState({});
  const [savingId, setSavingId] = useState(null);

  // Modals
  const [serviceModal, setServiceModal] = useState(null);
  const [packageModal, setPackageModal] = useState(null);
  const [campaignModal, setCampaignModal] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [copiedSlug, setCopiedSlug] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3500);
  }, []);

  const verifyAdminRole = useCallback(async (user) => {
    if (!supabase || !user) {
      setIsAdmin(false);
      return false;
    }
    const { data, error } = await supabase
      .from('admin_users')
      .select('user_id, role')
      .eq('user_id', user.id)
      .maybeSingle();

    const ok = !error && Boolean(data);
    setIsAdmin(ok);
    return ok;
  }, []);

  const loadAdminData = useCallback(async () => {
    if (!supabase) return;
    setDataLoading(true);
    try {
      const [catRes, svcRes, pkgRes, campRes] = await Promise.all([
        supabase.from('service_categories').select('*').order('sort_order', { ascending: true }),
        supabase
          .from('services')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('name', { ascending: true }),
        supabase
          .from('packages')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('name', { ascending: true }),
        supabase
          .from('campaigns')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: false }),
      ]);

      if (catRes.error) throw catRes.error;
      if (svcRes.error) throw svcRes.error;
      if (pkgRes.error) throw pkgRes.error;
      if (campRes.error) throw campRes.error;

      setCategories(catRes.data || []);
      setServices(svcRes.data || []);
      setPackages(pkgRes.data || []);
      setCampaigns(campRes.data || []);
      setInlinePrices({});
    } catch (err) {
      showToast(err.message || 'Failed to load data.', 'error');
    } finally {
      setDataLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    supabase.auth.getSession().then(async ({ data }) => {
      const currentSession = data.session;
      setSession(currentSession);
      if (currentSession?.user) {
        const ok = await verifyAdminRole(currentSession.user);
        if (ok) await loadAdminData();
      }
      setAuthLoading(false);
    });

    const { data: sub } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
      setSession(nextSession);
      if (nextSession?.user) {
        const ok = await verifyAdminRole(nextSession.user);
        if (ok) await loadAdminData();
      } else {
        setIsAdmin(false);
      }
    });

    return () => sub.subscription.unsubscribe();
  }, [verifyAdminRole, loadAdminData]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setSigningIn(true);
    setLoginError('');
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: loginEmail.trim(),
        password: loginPassword,
      });
      if (error) throw error;
    } catch (err) {
      setLoginError(err.message || 'Invalid email or password.');
    } finally {
      setSigningIn(false);
    }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
    setIsAdmin(false);
  };

  const notifyUpdated = () => {
    if (onCatalogUpdated) onCatalogUpdated();
  };

  // ---------- SERVICES HANDLERS ----------
  const handleInlinePriceSave = async (svc) => {
    const raw = inlinePrices[svc.id];
    const parsed = Number(raw);
    if (!Number.isFinite(parsed) || parsed < 0) {
      showToast('Enter a valid non-negative price.', 'error');
      return;
    }
    setSavingId(svc.id);
    try {
      const { error } = await supabase
        .from('services')
        .update({ price_amount: Math.round(parsed) })
        .eq('id', svc.id);
      if (error) throw error;
      setServices((prev) =>
        prev.map((row) => (row.id === svc.id ? { ...row, price_amount: Math.round(parsed) } : row))
      );
      setInlinePrices((prev) => {
        const next = { ...prev };
        delete next[svc.id];
        return next;
      });
      showToast(`Updated "${svc.name}" to ${formatINR(Math.round(parsed))}`);
      notifyUpdated();
    } catch (err) {
      showToast(err.message || 'Could not update price.', 'error');
    } finally {
      setSavingId(null);
    }
  };

  const handleToggleServiceActive = async (svc, nextVal) => {
    setSavingId(svc.id);
    try {
      const { error } = await supabase
        .from('services')
        .update({ is_active: nextVal })
        .eq('id', svc.id);
      if (error) throw error;
      setServices((prev) =>
        prev.map((row) => (row.id === svc.id ? { ...row, is_active: nextVal } : row))
      );
      showToast(`"${svc.name}" is now ${nextVal ? 'visible' : 'hidden'}`);
      notifyUpdated();
    } catch (err) {
      showToast(err.message || 'Could not update service.', 'error');
    } finally {
      setSavingId(null);
    }
  };

  const handleSaveServiceModal = async (e) => {
    e.preventDefault();
    const form = serviceModal;
    const price = Number(form.price_amount);
    if (!form.name.trim() || !form.category_id || !Number.isFinite(price) || price < 0) {
      showToast('Please provide name, category, and a valid price.', 'error');
      return;
    }

    setSavingId('service-modal');
    try {
      if (form.isNew) {
        const newId = `svc-${form.category_id}-${slugify(form.name)}-${Date.now().toString(36).slice(-4)}`;
        const maxSort = services.reduce((m, s) => Math.max(m, s.sort_order ?? 0), 0);
        const { data, error } = await supabase
          .from('services')
          .insert({
            id: newId,
            category_id: form.category_id,
            name: form.name.trim(),
            duration: form.duration.trim() || '45 mins',
            price_amount: Math.round(price),
            is_active: form.is_active !== false,
            sort_order: maxSort + 1,
          })
          .select()
          .single();
        if (error) throw error;
        setServices((prev) => [...prev, data]);
        showToast(`Added service "${data.name}"`);
      } else {
        const { data, error } = await supabase
          .from('services')
          .update({
            category_id: form.category_id,
            name: form.name.trim(),
            duration: form.duration.trim() || '45 mins',
            price_amount: Math.round(price),
            is_active: form.is_active !== false,
          })
          .eq('id', form.id)
          .select()
          .single();
        if (error) throw error;
        setServices((prev) => prev.map((row) => (row.id === data.id ? data : row)));
        showToast(`Saved "${data.name}"`);
      }
      setServiceModal(null);
      notifyUpdated();
    } catch (err) {
      showToast(err.message || 'Failed to save service.', 'error');
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteService = async (svc) => {
    if (!window.confirm(`Delete service "${svc.name}"? This cannot be undone.`)) return;
    setSavingId(svc.id);
    try {
      const { error } = await supabase.from('services').delete().eq('id', svc.id);
      if (error) throw error;
      setServices((prev) => prev.filter((row) => row.id !== svc.id));
      showToast(`Deleted "${svc.name}"`);
      notifyUpdated();
    } catch (err) {
      showToast(err.message || 'Failed to delete service.', 'error');
    } finally {
      setSavingId(null);
    }
  };

  // ---------- PACKAGES HANDLERS ----------
  const handleTogglePackageActive = async (pkg, nextVal) => {
    setSavingId(pkg.id);
    try {
      const { error } = await supabase
        .from('packages')
        .update({ is_active: nextVal })
        .eq('id', pkg.id);
      if (error) throw error;
      setPackages((prev) =>
        prev.map((row) => (row.id === pkg.id ? { ...row, is_active: nextVal } : row))
      );
      showToast(`"${pkg.name}" is now ${nextVal ? 'visible' : 'hidden'}`);
      notifyUpdated();
    } catch (err) {
      showToast(err.message || 'Could not update package.', 'error');
    } finally {
      setSavingId(null);
    }
  };

  const handleSavePackageModal = async (e) => {
    e.preventDefault();
    const form = packageModal;
    const price = Number(form.price_amount);
    const regular = form.regular_price === '' || form.regular_price == null ? null : Number(form.regular_price);

    if (!form.name.trim() || !Number.isFinite(price) || price < 0) {
      showToast('Please provide package name and a valid price.', 'error');
      return;
    }
    if (regular !== null && (!Number.isFinite(regular) || regular < 0)) {
      showToast('Regular price must be a valid number.', 'error');
      return;
    }

    const cleanedItems = (form.included_items || []).map((i) => i.trim()).filter(Boolean);
    const includedText = cleanedItems.join(' + ');

    setSavingId('package-modal');
    try {
      const payload = {
        name: form.name.trim(),
        included_items: cleanedItems,
        included_text: includedText,
        regular_price: regular !== null ? Math.round(regular) : null,
        price_amount: Math.round(price),
        is_offer: Boolean(form.is_offer),
        is_active: form.is_active !== false,
      };

      if (form.isNew) {
        const newId = `pkg-${slugify(form.name)}-${Date.now().toString(36).slice(-4)}`;
        const maxSort = packages.reduce((m, p) => Math.max(m, p.sort_order ?? 0), 0);
        const { data, error } = await supabase
          .from('packages')
          .insert({ id: newId, ...payload, sort_order: maxSort + 1 })
          .select()
          .single();
        if (error) throw error;
        setPackages((prev) => [...prev, data]);
        showToast(`Added package "${data.name}"`);
      } else {
        const { data, error } = await supabase
          .from('packages')
          .update(payload)
          .eq('id', form.id)
          .select()
          .single();
        if (error) throw error;
        setPackages((prev) => prev.map((row) => (row.id === data.id ? data : row)));
        showToast(`Saved "${data.name}"`);
      }
      setPackageModal(null);
      notifyUpdated();
    } catch (err) {
      showToast(err.message || 'Failed to save package.', 'error');
    } finally {
      setSavingId(null);
    }
  };

  const handleDeletePackage = async (pkg) => {
    if (!window.confirm(`Delete package "${pkg.name}"? This cannot be undone.`)) return;
    setSavingId(pkg.id);
    try {
      const { error } = await supabase.from('packages').delete().eq('id', pkg.id);
      if (error) throw error;
      setPackages((prev) => prev.filter((row) => row.id !== pkg.id));
      showToast(`Deleted "${pkg.name}"`);
      notifyUpdated();
    } catch (err) {
      showToast(err.message || 'Failed to delete package.', 'error');
    } finally {
      setSavingId(null);
    }
  };

  // ---------- CAMPAIGNS HANDLERS ----------
  const handleToggleCampaignField = async (camp, field, nextVal) => {
    setSavingId(camp.id);
    try {
      const { error } = await supabase
        .from('campaigns')
        .update({ [field]: nextVal })
        .eq('id', camp.id);
      if (error) throw error;
      setCampaigns((prev) =>
        prev.map((row) => (row.id === camp.id ? { ...row, [field]: nextVal } : row))
      );
      const label = field === 'is_active' ? 'Campaign' : 'Top banner';
      showToast(`${label} for "${camp.title}" turned ${nextVal ? 'ON' : 'OFF'}`);
      notifyUpdated();
    } catch (err) {
      showToast(err.message || 'Failed to update campaign.', 'error');
    } finally {
      setSavingId(null);
    }
  };

  const handleImageUpload = async (file) => {
    if (!file || !supabase) return;
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file.', 'error');
      return;
    }
    setUploadingImage(true);
    try {
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const safeName = `${slugify(campaignModal?.slug || 'campaign')}-${Date.now()}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from('campaign-images')
        .upload(safeName, file, { upsert: true });
      if (uploadError) throw uploadError;

      const { data: pubData } = supabase.storage
        .from('campaign-images')
        .getPublicUrl(safeName);

      setCampaignModal((prev) => ({ ...prev, image_url: pubData.publicUrl }));
      showToast('Poster uploaded successfully!');
    } catch (err) {
      showToast(err.message || 'Image upload failed.', 'error');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveCampaignModal = async (e) => {
    e.preventDefault();
    const form = campaignModal;
    const cleanSlug = slugify(form.slug || form.title);
    if (!form.title.trim() || !cleanSlug) {
      showToast('Please enter a campaign title and valid slug.', 'error');
      return;
    }

    const offerPrice =
      form.offer_price === '' || form.offer_price == null ? null : Math.round(Number(form.offer_price));
    const originalPrice =
      form.original_price === '' || form.original_price == null
        ? null
        : Math.round(Number(form.original_price));

    const inclusions = (form.inclusions || [])
      .filter((item) => item.title?.trim())
      .map((item) => ({
        title: item.title.trim(),
        worth: (item.worth || '').trim(),
        description: (item.description || '').trim(),
      }));

    const payload = {
      slug: cleanSlug,
      title: form.title.trim(),
      subtitle: (form.subtitle || '').trim(),
      event_date: (form.event_date || '').trim(),
      banner_badge: (form.banner_badge || 'Special Event').trim(),
      banner_text: (form.banner_text || '').trim(),
      description: (form.description || '').trim(),
      original_price: originalPrice,
      offer_price: offerPrice,
      inclusions,
      audience: (form.audience || 'For Men & Women').trim(),
      image_url: (form.image_url || '').trim(),
      terms: (form.terms || '').trim(),
      whatsapp_cta: (form.whatsapp_cta || '').trim(),
      is_active: Boolean(form.is_active),
      show_banner: form.show_banner !== false,
    };

    setSavingId('campaign-modal');
    try {
      if (form.isNew) {
        const { data, error } = await supabase
          .from('campaigns')
          .insert(payload)
          .select()
          .single();
        if (error) throw error;
        setCampaigns((prev) => [data, ...prev]);
        showToast(`Created campaign "${data.title}"`);
      } else {
        const { data, error } = await supabase
          .from('campaigns')
          .update(payload)
          .eq('id', form.id)
          .select()
          .single();
        if (error) throw error;
        setCampaigns((prev) => prev.map((row) => (row.id === data.id ? data : row)));
        showToast(`Saved campaign "${data.title}"`);
      }
      setCampaignModal(null);
      notifyUpdated();
    } catch (err) {
      showToast(err.message || 'Failed to save campaign.', 'error');
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteCampaign = async (camp) => {
    if (!window.confirm(`Delete campaign "${camp.title}"? This cannot be undone.`)) return;
    setSavingId(camp.id);
    try {
      const { error } = await supabase.from('campaigns').delete().eq('id', camp.id);
      if (error) throw error;
      setCampaigns((prev) => prev.filter((row) => row.id !== camp.id));
      showToast(`Deleted "${camp.title}"`);
      notifyUpdated();
    } catch (err) {
      showToast(err.message || 'Failed to delete campaign.', 'error');
    } finally {
      setSavingId(null);
    }
  };

  const copyCampaignLink = (slug) => {
    const url = `${window.location.origin}/campaign/${slug}`;
    navigator.clipboard.writeText(url);
    setCopiedSlug(slug);
    showToast('Campaign link copied!');
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  const filteredServices = services.filter((s) => {
    const matchesCat = svcCatFilter === 'all' || s.category_id === svcCatFilter;
    const q = svcSearch.trim().toLowerCase();
    const matchesQ = !q || s.name.toLowerCase().includes(q) || String(s.price_amount).includes(q);
    return matchesCat && matchesQ;
  });

  const catNameMap = {};
  categories.forEach((c) => {
    catNameMap[c.id] = c.name;
  });

  // ---------- RENDER STATES ----------
  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen bg-dark-950 text-neutral-200 flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-2xl bg-dark-900 border border-gold-500/30 p-8 text-center space-y-4">
          <AlertCircle className="w-10 h-10 text-gold-400 mx-auto" />
          <h1 className="text-xl font-serif font-bold text-white">Supabase Not Configured</h1>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Set <code className="text-gold-300">VITE_SUPABASE_URL</code> and{' '}
            <code className="text-gold-300">VITE_SUPABASE_PUBLISHABLE_KEY</code> in your environment variables to enable the admin panel.
          </p>
          <button
            onClick={onNavigateHome}
            className="px-4 py-2 rounded-lg bg-gold-metallic text-dark-950 font-bold text-xs cursor-pointer"
          >
            Back to Website
          </button>
        </div>
      </div>
    );
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-dark-950 text-neutral-200 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Login Screen
  if (!session) {
    return (
      <div className="min-h-screen bg-dark-950 text-neutral-200 flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full rounded-2xl bg-dark-900 border border-gold-500/35 p-6 sm:p-8 shadow-2xl">
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mx-auto mb-3">
              <Lock className="w-6 h-6 text-gold-400" />
            </div>
            <span className="font-cinzel text-lg font-black tracking-[0.2em] text-gold-gradient block">
              BELEZIA SALON
            </span>
            <h1 className="text-2xl font-serif font-bold text-white mt-1">Admin Portal</h1>
            <p className="text-xs text-neutral-400 mt-1">
              Sign in with your Supabase admin account to manage prices, packages & campaigns.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1.5">Email</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@beleziasalon.in"
                className="w-full bg-dark-950 border border-neutral-700 focus:border-gold-500 rounded-xl px-4 py-2.5 text-sm text-white outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1.5">Password</label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-dark-950 border border-neutral-700 focus:border-gold-500 rounded-xl px-4 py-2.5 text-sm text-white outline-none"
              />
            </div>

            {loginError && (
              <div className="p-3 rounded-lg bg-red-950/60 border border-red-500/40 text-xs text-red-200">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={signingIn}
              className="w-full py-3 rounded-xl bg-gold-metallic text-dark-950 font-bold text-sm hover:brightness-110 transition-all disabled:opacity-60 cursor-pointer"
            >
              {signingIn ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <button
            onClick={onNavigateHome}
            className="mt-5 w-full inline-flex items-center justify-center gap-1.5 text-xs text-neutral-400 hover:text-gold-300 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Belezia Salon</span>
          </button>
        </div>
      </div>
    );
  }

  // Signed in but not authorized in admin_users
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-dark-950 text-neutral-200 flex items-center justify-center p-4">
        <div className="max-w-md w-full rounded-2xl bg-dark-900 border border-red-500/35 p-8 text-center space-y-4">
          <AlertCircle className="w-10 h-10 text-red-400 mx-auto" />
          <h1 className="text-xl font-serif font-bold text-white">Admin Access Required</h1>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Signed in as <strong className="text-neutral-200">{session.user.email}</strong>, but this account is not listed in{' '}
            <code className="text-gold-300">public.admin_users</code>. Add your user ID in Supabase to enable editing.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg bg-dark-800 border border-neutral-700 text-xs font-semibold text-white cursor-pointer"
            >
              Sign Out
            </button>
            <button
              onClick={onNavigateHome}
              className="px-4 py-2 rounded-lg bg-gold-metallic text-dark-950 text-xs font-bold cursor-pointer"
            >
              Back to Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  const activeCampaignCount = campaigns.filter((c) => c.is_active).length;

  return (
    <div className="min-h-screen bg-dark-950 text-neutral-200 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-dark-900/95 backdrop-blur-md border-b border-gold-500/25 px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex flex-col">
              <span className="font-cinzel text-base sm:text-lg font-black tracking-[0.2em] text-gold-gradient leading-tight">
                BELEZIA ADMIN
              </span>
              <span className="text-[10px] text-neutral-400">{session.user.email}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={loadAdminData}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-850 border border-neutral-700 text-xs text-neutral-300 hover:text-white cursor-pointer"
              title="Refresh data"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${dataLoading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-850 border border-gold-500/30 text-xs font-semibold text-gold-300 hover:bg-gold-500/10 cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Site</span>
            </button>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-850 border border-neutral-700 text-xs text-neutral-300 hover:text-red-300 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex-1 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl bg-dark-900 border border-neutral-800 p-4">
            <div className="text-xs text-neutral-400">Total Services</div>
            <div className="text-2xl font-serif font-bold text-white mt-1">{services.length}</div>
          </div>
          <div className="rounded-xl bg-dark-900 border border-neutral-800 p-4">
            <div className="text-xs text-neutral-400">Packages & Combos</div>
            <div className="text-2xl font-serif font-bold text-white mt-1">{packages.length}</div>
          </div>
          <div className="rounded-xl bg-dark-900 border border-neutral-800 p-4">
            <div className="text-xs text-neutral-400">Total Campaigns</div>
            <div className="text-2xl font-serif font-bold text-white mt-1">{campaigns.length}</div>
          </div>
          <div className="rounded-xl bg-dark-900 border border-gold-500/30 p-4">
            <div className="text-xs text-gold-400 font-semibold">Live Campaigns (ON)</div>
            <div className="text-2xl font-serif font-bold text-gold-gradient mt-1">
              {activeCampaignCount}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-neutral-800 pb-3">
          {[
            { id: 'services', label: `Services (${services.length})`, icon: Scissors },
            { id: 'packages', label: `Packages (${packages.length})`, icon: Gift },
            { id: 'products', label: 'Retail Products & Orders', icon: ShoppingBag },
            { id: 'campaigns', label: `Campaigns (${campaigns.length})`, icon: Megaphone },
            { id: 'themes', label: 'Themes', icon: Palette },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-gold-metallic text-dark-950 font-bold shadow-gold-sm'
                    : 'bg-dark-900 text-neutral-300 hover:text-white border border-neutral-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ---------------- SERVICES TAB ---------------- */}
        {activeTab === 'services' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
              <div className="flex flex-col sm:flex-row gap-2.5 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search service name or price..."
                    value={svcSearch}
                    onChange={(e) => setSvcSearch(e.target.value)}
                    className="w-full bg-dark-900 border border-neutral-700 focus:border-gold-500 rounded-xl pl-10 pr-4 py-2 text-sm text-white outline-none"
                  />
                </div>
                <select
                  value={svcCatFilter}
                  onChange={(e) => setSvcCatFilter(e.target.value)}
                  className="bg-dark-900 border border-neutral-700 focus:border-gold-500 rounded-xl px-3.5 py-2 text-sm text-white outline-none"
                >
                  <option value="all">All Categories ({services.length})</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={() =>
                  setServiceModal({
                    isNew: true,
                    category_id: svcCatFilter !== 'all' ? svcCatFilter : categories[0]?.id || '',
                    name: '',
                    duration: '45 mins',
                    price_amount: '',
                    is_active: true,
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gold-metallic text-dark-950 font-bold text-xs sm:text-sm cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Add Service</span>
              </button>
            </div>

            <div className="rounded-2xl bg-dark-900 border border-neutral-800 overflow-x-auto">
              <table className="w-full text-left text-sm min-w-[680px]">
                <thead className="bg-dark-850 border-b border-neutral-800 text-xs uppercase tracking-wider text-neutral-400">
                  <tr>
                    <th className="px-4 py-3">Service</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Duration</th>
                    <th className="px-4 py-3">Price (₹)</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800/70">
                  {filteredServices.map((svc) => {
                    const draftPrice = inlinePrices[svc.id];
                    const isDirty = draftPrice !== undefined && String(draftPrice) !== String(svc.price_amount);
                    return (
                      <tr key={svc.id} className="hover:bg-dark-850/60">
                        <td className="px-4 py-3 font-medium text-white">{svc.name}</td>
                        <td className="px-4 py-3 text-xs text-neutral-400">
                          {catNameMap[svc.category_id] || svc.category_id}
                        </td>
                        <td className="px-4 py-3 text-xs text-neutral-400">{svc.duration}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5">
                            <input
                              type="number"
                              min="0"
                              value={draftPrice !== undefined ? draftPrice : svc.price_amount}
                              onChange={(e) =>
                                setInlinePrices((prev) => ({ ...prev, [svc.id]: e.target.value }))
                              }
                              className="w-24 bg-dark-950 border border-neutral-700 focus:border-gold-500 rounded-lg px-2.5 py-1 text-sm text-gold-300 font-semibold outline-none"
                            />
                            {isDirty && (
                              <button
                                disabled={savingId === svc.id}
                                onClick={() => handleInlinePriceSave(svc)}
                                className="p-1.5 rounded-lg bg-gold-500 text-dark-950 hover:brightness-110 cursor-pointer"
                                title="Save price"
                              >
                                <Save className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <Toggle
                            checked={svc.is_active}
                            disabled={savingId === svc.id}
                            onChange={(val) => handleToggleServiceActive(svc, val)}
                          />
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              onClick={() => setServiceModal({ ...svc, isNew: false })}
                              className="p-1.5 rounded-lg bg-dark-800 hover:bg-dark-750 text-neutral-300 hover:text-gold-300 border border-neutral-700 cursor-pointer"
                              title="Edit service"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteService(svc)}
                              className="p-1.5 rounded-lg bg-dark-800 hover:bg-red-950 text-neutral-400 hover:text-red-300 border border-neutral-700 cursor-pointer"
                              title="Delete service"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {filteredServices.length === 0 && (
                    <tr>
                      <td colSpan="6" className="px-4 py-10 text-center text-neutral-400 text-sm">
                        No services found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ---------------- PACKAGES TAB ---------------- */}
        {activeTab === 'packages' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs sm:text-sm text-neutral-400">
                Manage official packages, combos, and pricing. Mark a package as a "Special Offer" to highlight savings.
              </p>
              <button
                onClick={() =>
                  setPackageModal({
                    isNew: true,
                    name: '',
                    price_amount: '',
                    regular_price: '',
                    included_items: [''],
                    is_offer: false,
                    is_active: true,
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold-metallic text-dark-950 font-bold text-xs sm:text-sm cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Add Package</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {packages.map((pkg) => {
                const items = Array.isArray(pkg.included_items) ? pkg.included_items : [];
                const savings =
                  pkg.regular_price && pkg.regular_price > pkg.price_amount
                    ? pkg.regular_price - pkg.price_amount
                    : 0;
                return (
                  <div
                    key={pkg.id}
                    className={`rounded-2xl bg-dark-900 border p-5 flex flex-col justify-between gap-4 ${
                      pkg.is_offer ? 'border-gold-500/40' : 'border-neutral-800'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          {pkg.is_offer && (
                            <span className="inline-block px-2 py-0.5 rounded-full bg-gold-500/15 border border-gold-500/35 text-gold-300 text-[10px] font-bold uppercase mb-1.5">
                              Special Offer
                            </span>
                          )}
                          <h3 className="font-serif font-bold text-base sm:text-lg text-white">
                            {pkg.name}
                          </h3>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="font-serif font-black text-xl text-gold-400">
                            {formatINR(pkg.price_amount)}
                          </div>
                          {savings > 0 && (
                            <div className="text-[11px] text-green-400">
                              <span className="text-neutral-500 line-through mr-1">
                                {formatINR(pkg.regular_price)}
                              </span>
                              Save {formatINR(savings)}
                            </div>
                          )}
                        </div>
                      </div>

                      {items.length > 0 && (
                        <ul className="text-xs text-neutral-400 space-y-1 pt-2 border-t border-neutral-800/80">
                          {items.map((it, i) => (
                            <li key={i}>• {it}</li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-neutral-800/80">
                      <Toggle
                        checked={pkg.is_active}
                        disabled={savingId === pkg.id}
                        onChange={(val) => handleTogglePackageActive(pkg, val)}
                      />
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() =>
                            setPackageModal({
                              ...pkg,
                              included_items: items.length ? [...items] : [''],
                              regular_price: pkg.regular_price ?? '',
                              isNew: false,
                            })
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-dark-800 hover:bg-dark-750 text-neutral-200 border border-neutral-700 text-xs cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" /> Edit
                        </button>
                        <button
                          onClick={() => handleDeletePackage(pkg)}
                          className="p-1.5 rounded-lg bg-dark-800 hover:bg-red-950 text-neutral-400 hover:text-red-300 border border-neutral-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ---------------- RETAIL PRODUCTS & ORDERS TAB ---------------- */}
        {activeTab === 'products' && (
          <AdminProductsPanel
            showToast={showToast}
            onCatalogUpdated={onCatalogUpdated}
          />
        )}

        {/* ---------------- THEMES TAB ---------------- */}
        {activeTab === 'themes' && (
          <AdminThemePanel
            showToast={showToast}
            onSettingsUpdated={onCatalogUpdated}
          />
        )}

        {/* ---------------- CAMPAIGNS TAB ---------------- */}
        {activeTab === 'campaigns' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
              <p className="text-xs sm:text-sm text-neutral-400">
                Create upcoming event campaigns like <strong className="text-neutral-200">Kanpeki Day</strong> and toggle them <strong className="text-green-400">ON</strong> or <strong className="text-neutral-300">OFF</strong> anytime.
              </p>
              <button
                onClick={() =>
                  setCampaignModal({
                    isNew: true,
                    slug: '',
                    title: '',
                    subtitle: 'Exclusive One-Day Luxury Event',
                    event_date: '',
                    banner_badge: 'Special Event',
                    banner_text: '',
                    description: '',
                    original_price: '',
                    offer_price: '',
                    inclusions: [{ title: '', worth: '', description: '' }],
                    audience: 'For Men & Women',
                    image_url: '',
                    terms: '',
                    whatsapp_cta: '',
                    is_active: false,
                    show_banner: true,
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold-metallic text-dark-950 font-bold text-xs sm:text-sm cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Add Campaign</span>
              </button>
            </div>

            <div className="space-y-4">
              {campaigns.map((camp) => (
                <div
                  key={camp.id}
                  className={`rounded-2xl bg-dark-900 border p-5 sm:p-6 ${
                    camp.is_active ? 'border-green-500/40' : 'border-neutral-800'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      {camp.image_url && (
                        <img
                          src={camp.image_url}
                          alt={camp.title}
                          className="w-16 h-20 object-cover rounded-lg border border-neutral-700 shrink-0"
                        />
                      )}
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-serif font-bold text-lg sm:text-xl text-white">
                            {camp.title}
                          </h3>
                          <span className="text-[11px] font-mono text-neutral-400 bg-dark-950 border border-neutral-800 px-2 py-0.5 rounded">
                            /campaign/{camp.slug}
                          </span>
                          {camp.event_date && (
                            <span className="text-xs text-gold-300 font-medium">
                              • {camp.event_date}
                            </span>
                          )}
                        </div>
                        {camp.banner_text && (
                          <p className="text-xs text-neutral-300">{camp.banner_text}</p>
                        )}
                        <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-400 pt-1">
                          {camp.offer_price != null && (
                            <span>
                              Offer: <strong className="text-gold-300">{formatINR(camp.offer_price)}</strong>
                            </span>
                          )}
                          {camp.original_price != null && (
                            <span>
                              Worth: <span className="line-through">{formatINR(camp.original_price)}</span>
                            </span>
                          )}
                          <span>{(camp.inclusions || []).length} inclusions</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Toggle
                        label="Campaign"
                        checked={camp.is_active}
                        disabled={savingId === camp.id}
                        onChange={(val) => handleToggleCampaignField(camp, 'is_active', val)}
                      />
                      <Toggle
                        label="Banner"
                        checked={camp.show_banner}
                        disabled={savingId === camp.id}
                        onChange={(val) => handleToggleCampaignField(camp, 'show_banner', val)}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 mt-4 pt-4 border-t border-neutral-800/80">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => copyCampaignLink(camp.slug)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-850 border border-neutral-700 text-xs text-neutral-200 hover:border-gold-500/40 cursor-pointer"
                      >
                        {copiedSlug === camp.slug ? (
                          <Check className="w-3.5 h-3.5 text-green-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-gold-400" />
                        )}
                        <span>Copy Share Link</span>
                      </button>
                      {camp.is_active && (
                        <button
                          onClick={() => onNavigateCampaign(camp.slug)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-850 border border-gold-500/30 text-xs text-gold-300 hover:bg-gold-500/10 cursor-pointer"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Open Live Page</span>
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() =>
                          setCampaignModal({
                            ...camp,
                            original_price: camp.original_price ?? '',
                            offer_price: camp.offer_price ?? '',
                            inclusions:
                              Array.isArray(camp.inclusions) && camp.inclusions.length
                                ? camp.inclusions.map((i) => ({
                                    title: i.title || '',
                                    worth: i.worth || '',
                                    description: i.description || '',
                                  }))
                                : [{ title: '', worth: '', description: '' }],
                            isNew: false,
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-800 hover:bg-dark-750 text-neutral-200 border border-neutral-700 text-xs cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        onClick={() => handleDeleteCampaign(camp)}
                        className="p-1.5 rounded-lg bg-dark-800 hover:bg-red-950 text-neutral-400 hover:text-red-300 border border-neutral-700 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {campaigns.length === 0 && (
                <div className="rounded-2xl bg-dark-900 border border-neutral-800 p-10 text-center text-sm text-neutral-400">
                  No campaigns yet. Click "Add Campaign" to create your first upcoming event.
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* ---------------- SERVICE MODAL ---------------- */}
      {serviceModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-dark-900 border border-gold-500/40 rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-serif font-bold text-white">
                {serviceModal.isNew ? 'Add New Service' : 'Edit Service'}
              </h3>
              <button onClick={() => setServiceModal(null)} className="text-neutral-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveServiceModal} className="space-y-3.5">
              <div>
                <label className="block text-xs text-neutral-300 mb-1">Category *</label>
                <select
                  required
                  value={serviceModal.category_id}
                  onChange={(e) => setServiceModal({ ...serviceModal, category_id: e.target.value })}
                  className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-neutral-300 mb-1">Service Name *</label>
                <input
                  required
                  type="text"
                  value={serviceModal.name}
                  onChange={(e) => setServiceModal({ ...serviceModal, name: e.target.value })}
                  className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Price (₹) *</label>
                  <input
                    required
                    type="number"
                    min="0"
                    value={serviceModal.price_amount}
                    onChange={(e) => setServiceModal({ ...serviceModal, price_amount: e.target.value })}
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Duration</label>
                  <input
                    type="text"
                    value={serviceModal.duration}
                    onChange={(e) => setServiceModal({ ...serviceModal, duration: e.target.value })}
                    placeholder="45 mins"
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                  />
                </div>
              </div>
              <div className="pt-1">
                <Toggle
                  label="Visible on site"
                  checked={serviceModal.is_active !== false}
                  onChange={(val) => setServiceModal({ ...serviceModal, is_active: val })}
                />
              </div>
              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setServiceModal(null)}
                  className="px-4 py-2 rounded-lg bg-dark-800 text-neutral-300 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingId === 'service-modal'}
                  className="px-5 py-2 rounded-lg bg-gold-metallic text-dark-950 text-xs font-bold cursor-pointer"
                >
                  {savingId === 'service-modal' ? 'Saving...' : 'Save Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ---------------- PACKAGE MODAL ---------------- */}
      {packageModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-dark-900 border border-gold-500/40 rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-serif font-bold text-white">
                {packageModal.isNew ? 'Add New Package' : 'Edit Package'}
              </h3>
              <button onClick={() => setPackageModal(null)} className="text-neutral-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSavePackageModal} className="space-y-3.5">
              <div>
                <label className="block text-xs text-neutral-300 mb-1">Package Name *</label>
                <input
                  required
                  type="text"
                  value={packageModal.name}
                  onChange={(e) => setPackageModal({ ...packageModal, name: e.target.value })}
                  className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Package Price (₹) *</label>
                  <input
                    required
                    type="number"
                    min="0"
                    value={packageModal.price_amount}
                    onChange={(e) => setPackageModal({ ...packageModal, price_amount: e.target.value })}
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Regular Value (₹)</label>
                  <input
                    type="number"
                    min="0"
                    value={packageModal.regular_price}
                    onChange={(e) => setPackageModal({ ...packageModal, regular_price: e.target.value })}
                    placeholder="Optional"
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs text-neutral-300">Included Services</label>
                  <button
                    type="button"
                    onClick={() =>
                      setPackageModal({
                        ...packageModal,
                        included_items: [...(packageModal.included_items || []), ''],
                      })
                    }
                    className="text-xs text-gold-400 hover:text-gold-300 font-semibold cursor-pointer"
                  >
                    + Add Item
                  </button>
                </div>
                <div className="space-y-2">
                  {(packageModal.included_items || []).map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={item}
                        onChange={(e) => {
                          const next = [...packageModal.included_items];
                          next[idx] = e.target.value;
                          setPackageModal({ ...packageModal, included_items: next });
                        }}
                        placeholder="e.g. Hair Cut (₹200)"
                        className="flex-1 bg-dark-950 border border-neutral-700 rounded-lg px-3 py-1.5 text-sm text-white outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = packageModal.included_items.filter((_, i) => i !== idx);
                          setPackageModal({ ...packageModal, included_items: next });
                        }}
                        className="p-1.5 text-neutral-400 hover:text-red-300 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Toggle
                  label="Special Offer"
                  checked={Boolean(packageModal.is_offer)}
                  onChange={(val) => setPackageModal({ ...packageModal, is_offer: val })}
                />
                <Toggle
                  label="Visible on site"
                  checked={packageModal.is_active !== false}
                  onChange={(val) => setPackageModal({ ...packageModal, is_active: val })}
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setPackageModal(null)}
                  className="px-4 py-2 rounded-lg bg-dark-800 text-neutral-300 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingId === 'package-modal'}
                  className="px-5 py-2 rounded-lg bg-gold-metallic text-dark-950 text-xs font-bold cursor-pointer"
                >
                  {savingId === 'package-modal' ? 'Saving...' : 'Save Package'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ---------------- CAMPAIGN MODAL ---------------- */}
      {campaignModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-dark-900 border border-gold-500/40 rounded-2xl p-6 max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-serif font-bold text-white">
                {campaignModal.isNew ? 'Add New Campaign' : 'Edit Campaign'}
              </h3>
              <button onClick={() => setCampaignModal(null)} className="text-neutral-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCampaignModal} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Campaign Title *</label>
                  <input
                    required
                    type="text"
                    value={campaignModal.title}
                    onChange={(e) => {
                      const title = e.target.value;
                      setCampaignModal((prev) => ({
                        ...prev,
                        title,
                        slug: prev.isNew && !prev.slugEdited ? slugify(title) : prev.slug,
                      }));
                    }}
                    placeholder="e.g. KANPEKI DAY"
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-neutral-300 mb-1">URL Slug *</label>
                  <input
                    required
                    type="text"
                    value={campaignModal.slug}
                    onChange={(e) =>
                      setCampaignModal({
                        ...campaignModal,
                        slug: slugify(e.target.value),
                        slugEdited: true,
                      })
                    }
                    placeholder="kanpeki-day"
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm font-mono text-gold-300 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Event Date</label>
                  <input
                    type="text"
                    value={campaignModal.event_date}
                    onChange={(e) => setCampaignModal({ ...campaignModal, event_date: e.target.value })}
                    placeholder="e.g. 5th December"
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Offer Price (₹)</label>
                  <input
                    type="number"
                    min="0"
                    value={campaignModal.offer_price}
                    onChange={(e) => setCampaignModal({ ...campaignModal, offer_price: e.target.value })}
                    placeholder="2500"
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Original Worth (₹)</label>
                  <input
                    type="number"
                    min="0"
                    value={campaignModal.original_price}
                    onChange={(e) => setCampaignModal({ ...campaignModal, original_price: e.target.value })}
                    placeholder="5900"
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Subtitle</label>
                  <input
                    type="text"
                    value={campaignModal.subtitle}
                    onChange={(e) => setCampaignModal({ ...campaignModal, subtitle: e.target.value })}
                    placeholder="Exclusive One-Day Luxury Event"
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Audience</label>
                  <input
                    type="text"
                    value={campaignModal.audience}
                    onChange={(e) => setCampaignModal({ ...campaignModal, audience: e.target.value })}
                    placeholder="For Men & Women"
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Top Banner Badge</label>
                  <input
                    type="text"
                    value={campaignModal.banner_badge}
                    onChange={(e) => setCampaignModal({ ...campaignModal, banner_badge: e.target.value })}
                    placeholder="Event • 5th Dec"
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs text-neutral-300 mb-1">Top Banner Message</label>
                  <input
                    type="text"
                    value={campaignModal.banner_text}
                    onChange={(e) => setCampaignModal({ ...campaignModal, banner_text: e.target.value })}
                    placeholder="Total worth ₹5,900/- at just ₹2,500/- only!"
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-neutral-300 mb-1">Description</label>
                <textarea
                  rows="2"
                  value={campaignModal.description}
                  onChange={(e) => setCampaignModal({ ...campaignModal, description: e.target.value })}
                  className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                />
              </div>

              {/* Poster Upload or URL */}
              <div>
                <label className="block text-xs text-neutral-300 mb-1">Campaign Poster Image</label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={campaignModal.image_url}
                    onChange={(e) => setCampaignModal({ ...campaignModal, image_url: e.target.value })}
                    placeholder="Paste image URL or upload →"
                    className="flex-1 bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white outline-none"
                  />
                  <label className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-dark-800 border border-gold-500/30 text-gold-300 text-xs font-semibold hover:bg-dark-750 cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingImage ? 'Uploading...' : 'Upload Poster'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={uploadingImage}
                      onChange={(e) => handleImageUpload(e.target.files?.[0])}
                    />
                  </label>
                </div>
              </div>

              {/* Inclusions Editor */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs text-neutral-300">What's Included</label>
                  <button
                    type="button"
                    onClick={() =>
                      setCampaignModal({
                        ...campaignModal,
                        inclusions: [
                          ...(campaignModal.inclusions || []),
                          { title: '', worth: '', description: '' },
                        ],
                      })
                    }
                    className="text-xs text-gold-400 hover:text-gold-300 font-semibold cursor-pointer"
                  >
                    + Add Inclusion
                  </button>
                </div>
                <div className="space-y-2.5">
                  {(campaignModal.inclusions || []).map((inc, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-dark-950 border border-neutral-800 space-y-2"
                    >
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={inc.title}
                          onChange={(e) => {
                            const next = [...campaignModal.inclusions];
                            next[idx] = { ...next[idx], title: e.target.value };
                            setCampaignModal({ ...campaignModal, inclusions: next });
                          }}
                          placeholder="Inclusion title (e.g. 1 Kanpeki Facial)"
                          className="flex-1 bg-dark-900 border border-neutral-700 rounded-lg px-2.5 py-1.5 text-xs text-white outline-none"
                        />
                        <input
                          type="text"
                          value={inc.worth}
                          onChange={(e) => {
                            const next = [...campaignModal.inclusions];
                            next[idx] = { ...next[idx], worth: e.target.value };
                            setCampaignModal({ ...campaignModal, inclusions: next });
                          }}
                          placeholder="Worth ₹2,499"
                          className="w-28 bg-dark-900 border border-neutral-700 rounded-lg px-2.5 py-1.5 text-xs text-gold-300 outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const next = campaignModal.inclusions.filter((_, i) => i !== idx);
                            setCampaignModal({ ...campaignModal, inclusions: next });
                          }}
                          className="p-1 text-neutral-500 hover:text-red-300 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <input
                        type="text"
                        value={inc.description}
                        onChange={(e) => {
                          const next = [...campaignModal.inclusions];
                          next[idx] = { ...next[idx], description: e.target.value };
                          setCampaignModal({ ...campaignModal, inclusions: next });
                        }}
                        placeholder="Short description (optional)"
                        className="w-full bg-dark-900 border border-neutral-700 rounded-lg px-2.5 py-1.5 text-xs text-neutral-300 outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Terms / Footnote</label>
                  <input
                    type="text"
                    value={campaignModal.terms}
                    onChange={(e) => setCampaignModal({ ...campaignModal, terms: e.target.value })}
                    placeholder="Limited slots, first-booked basis"
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-neutral-300 mb-1">Pre-filled WhatsApp Message</label>
                  <input
                    type="text"
                    value={campaignModal.whatsapp_cta}
                    onChange={(e) => setCampaignModal({ ...campaignModal, whatsapp_cta: e.target.value })}
                    placeholder="Auto-generated if left blank"
                    className="w-full bg-dark-950 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-white outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Toggle
                  label="Campaign Live"
                  checked={Boolean(campaignModal.is_active)}
                  onChange={(val) => setCampaignModal({ ...campaignModal, is_active: val })}
                />
                <Toggle
                  label="Show Top Banner"
                  checked={campaignModal.show_banner !== false}
                  onChange={(val) => setCampaignModal({ ...campaignModal, show_banner: val })}
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setCampaignModal(null)}
                  className="px-4 py-2 rounded-lg bg-dark-800 text-neutral-300 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingId === 'campaign-modal' || uploadingImage}
                  className="px-5 py-2 rounded-lg bg-gold-metallic text-dark-950 text-xs font-bold cursor-pointer"
                >
                  {savingId === 'campaign-modal' ? 'Saving...' : 'Save Campaign'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
