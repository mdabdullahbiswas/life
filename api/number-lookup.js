// MyHayat -> numberlookup.top, using the site's own documented Developer API.
// Docs (https://www.numberlookup.top/international/bangladesh):
//   1. GET /api/client-token
//   2. POST /api/lookup-international  Authorization: Bearer <token>
//      {"dialCode":"880","countryIso":"BD","number":"1732989079"}
// The previous version posted {number:"017..."} to /api/lookup and
// {e164:"+..."} for international numbers, which does not match the
// documented request shape.
const API = 'https://www.numberlookup.top';
let tok = null, exp = 0;
const cache = new Map();

// Dial code -> ISO, for the countries lookup.html already recognises.
// Shared codes (+1 US/CA, +7 RU/KZ) are left without an ISO on purpose:
// sending a guessed countryIso would be worse than omitting it.
const ISO = {
  '880': 'BD', '91': 'IN', '92': 'PK', '94': 'LK', '977': 'NP',
  '971': 'AE', '966': 'SA', '974': 'QA', '965': 'KW', '968': 'OM',
  '973': 'BH', '60': 'MY', '65': 'SG', '44': 'GB', '49': 'DE',
  '33': 'FR', '39': 'IT', '34': 'ES', '61': 'AU', '81': 'JP',
  '82': 'KR', '86': 'CN', '55': 'BR', '27': 'ZA', '20': 'EG',
  '90': 'TR', '62': 'ID', '63': 'PH', '66': 'TH', '84': 'VN',
  '95': 'MM', '960': 'MV', '975': 'BT', '93': 'AF', '98': 'IR',
  '964': 'IQ', '967': 'YE'
};

function payloadFor(raw) {
  if (/^01[3-9]\d{8}$/.test(raw)) {
    // 017xxxxxxxx -> subscriber 17xxxxxxxx, as documented.
    return { dialCode: '880', countryIso: 'BD', number: raw.slice(1) };
  }
  if (!/^\+\d{7,15}$/.test(raw)) return null;
  const digits = raw.replace(/\D/g, '');
  for (let len = 3; len >= 1; len--) {
    const code = digits.slice(0, len);
    if (ISO[code] || code === '1' || code === '7') {
      const p = { dialCode: code, number: digits.slice(len) };
      if (ISO[code]) p.countryIso = ISO[code];
      return p;
    }
  }
  return null;
}

async function token() {
  if (tok && exp > Date.now() + 30000) return tok;
  const r = await fetch(API + '/api/client-token', {
    headers: { 'User-Agent': 'MyHayat/1.0 (+https://myhayat.vercel.app)', 'Accept': 'application/json' }
  });
  if (!r.ok) throw new Error('token ' + r.status);
  const j = await r.json();
  const t = j.token || (j.data && j.data.token);
  if (!t) throw new Error('no token');
  tok = t;
  exp = Date.now() + (((j.expiresIn || (j.data && j.data.expiresIn) || 600)) * 1000);
  return tok;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  const raw = String((req.query && req.query.number) || '').replace(/[\s\-()]/g, '');
  const payload = payloadFor(raw);
  if (!payload || !payload.number) {
    return res.status(400).json({ ok: false, error: 'invalid number' });
  }
  if (cache.has(raw)) return res.status(200).json(cache.get(raw));
  try {
    const t = await token();
    const r = await fetch(API + '/api/lookup-international', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + t,
        'Content-Type': 'application/json',
        'User-Agent': 'MyHayat/1.0 (+https://myhayat.vercel.app)',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    if (!r.ok) throw new Error('upstream ' + r.status);
    const j = await r.json();
    const d = (j && (j.data || j.result)) || j;
    const pick = {};
    ['name', 'caller_name', 'callerName', 'carrier', 'operator', 'carrier_code',
     'country', 'country_name', 'countryIso', 'region', 'location', 'city',
     'type', 'number_type', 'line_type', 'international_format', 'e164',
     'formatted', 'national_format', 'valid']
      .forEach(k => { if (d && d[k] != null) pick[k] = d[k]; });
    const out = { ok: true, source: 'numberlookup.top', data: pick };
    cache.set(raw, out);
    return res.status(200).json(out);
  } catch (e) {
    return res.status(502).json({ ok: false, error: String(e.message || e) });
  }
};

// Exported for a local shape check; Vercel only uses the default handler.
module.exports.payloadFor = payloadFor;
