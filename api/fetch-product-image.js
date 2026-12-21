// Serverless endpoint: search public cosmetic/product image candidates
// Uses Open Beauty Facts & Wikimedia Commons (no API keys required)

function cleanQuery(q) {
  return String(q || '')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed', images: [] });
  }

  const rawQuery = req.query?.q || '';
  const query = cleanQuery(rawQuery);
  if (!query || query.length < 2) {
    return res.status(400).json({ error: 'Query parameter q is required', images: [] });
  }

  const results = [];
  const seen = new Set();

  const pushUnique = (item) => {
    if (!item?.url || !/^https?:\/\//i.test(item.url) || seen.has(item.url)) return;
    seen.add(item.url);
    results.push(item);
  };

  // 1. Open Beauty Facts public product catalog
  try {
    const obfUrl = `https://world.openbeautyfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(
      query
    )}&search_simple=1&action=process&json=1&page_size=8&fields=product_name,brands,image_front_url,image_url`;
    const obfRes = await fetch(obfUrl, {
      headers: { 'User-Agent': 'BeleziaSalonWebsite/1.0 (+https://beleziasalon.in)' },
    });
    if (obfRes.ok) {
      const data = await obfRes.json();
      for (const p of data?.products || []) {
        const img = p.image_front_url || p.image_url;
        if (img) {
          pushUnique({
            url: img,
            title: [p.brands, p.product_name].filter(Boolean).join(' — ') || query,
            source: 'Open Beauty Facts',
          });
        }
      }
    }
  } catch {
    // continue to fallback source
  }

  // 2. Wikimedia Commons fallback
  if (results.length < 6) {
    try {
      const wikiUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
        query
      )}&gsrlimit=6&prop=imageinfo&iiprop=url|mime&iiurlwidth=600&format=json`;
      const wikiRes = await fetch(wikiUrl, {
        headers: { 'User-Agent': 'BeleziaSalonWebsite/1.0 (+https://beleziasalon.in)' },
      });
      if (wikiRes.ok) {
        const wikiData = await wikiRes.json();
        const pages = Object.values(wikiData?.query?.pages || {});
        for (const page of pages) {
          const info = page?.imageinfo?.[0];
          if (info?.mime?.startsWith('image/') && !info.mime.includes('svg')) {
            pushUnique({
              url: info.thumburl || info.url,
              title: String(page.title || query).replace(/^File:/i, ''),
              source: 'Wikimedia Commons',
            });
          }
        }
      }
    } catch {
      // ignore fallback error
    }
  }

  return res.status(200).json({
    query,
    images: results.slice(0, 8),
  });
}
