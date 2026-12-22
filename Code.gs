// Weekmenu: Google Apps Script. Bewaart alles in het tabblad "data" van deze Google Sheet.
const SHEET_NAME = 'data';
const SEED_ = [
 [
  "balletjes-in-tomatensaus-met-selder",
  "Balletjes in tomatensaus met selder",
  [
   {
    "k": "gehakt",
    "a": 250,
    "m": "gr"
   },
   {
    "k": "patatten voor balletjes in tomatensaus"
   },
   {
    "k": "selder"
   },
   {
    "k": "ajuin"
   },
   {
    "k": "concentraat"
   }
  ]
 ],
 [
  "bulgur-met-rode-saus",
  "Bulgur met rode saus",
  [
   {
    "k": "bulgur"
   },
   {
    "k": "kipfilet"
   },
   {
    "k": "rode paprika"
   },
   {
    "k": "gele paprika"
   },
   {
    "k": "rode saus"
   },
   {
    "k": "ajuin",
    "a": 2
   }
  ]
 ],
 [
  "chili-con-carne",
  "Chili con carne",
  [
   {
    "k": "gehakt",
    "a": 500,
    "m": "gr"
   },
   {
    "k": "ajuin",
    "a": 2
   },
   {
    "k": "tomatenblokjes"
   },
   {
    "k": "concentraat"
   },
   {
    "k": "rode bonen",
    "a": 1,
    "m": "blik"
   },
   {
    "k": "maïs",
    "a": 1,
    "m": "blik"
   },
   {
    "k": "rode paprika"
   },
   {
    "k": "gele paprika"
   }
  ]
 ],
 [
  "couscous",
  "Couscous",
  [
   {
    "k": "ajuin",
    "a": 4
   },
   {
    "k": "courgette",
    "a": 4
   },
   {
    "k": "rode paprika",
    "a": 4
   },
   {
    "k": "tomaat",
    "a": 6
   },
   {
    "k": "kipfilet",
    "a": 2
   },
   {
    "k": "erwten"
   }
  ]
 ],
 [
  "curry",
  "Curry",
  [
   {
    "k": "kipfilet"
   },
   {
    "k": "sugar snaps"
   },
   {
    "k": "rode paprika"
   },
   {
    "k": "ajuin"
   },
   {
    "k": "curry",
    "a": 1,
    "m": "potje"
   },
   {
    "k": "kokosmelk",
    "a": 200,
    "m": "ml"
   }
  ]
 ],
 [
  "erwten-en-wortelen",
  "Erwten en wortelen",
  [
   {
    "k": "erwten"
   },
   {
    "k": "wortelen"
   },
   {
    "k": "ajuin"
   },
   {
    "k": "laurier"
   },
   {
    "k": "patattenbollekes"
   },
   {
    "k": "vleesje",
    "o": "tot x"
   }
  ]
 ],
 [
  "gevulde-paprika-s",
  "Gevulde paprika’s",
  [
   {
    "k": "rode paprika",
    "a": 2
   },
   {
    "k": "gehakt",
    "a": 250,
    "m": "gr"
   },
   {
    "k": "spagheroni"
   },
   {
    "k": "gewone rijst"
   },
   {
    "k": "paneermeel"
   },
   {
    "k": "ei"
   }
  ]
 ],
 [
  "jambalaya",
  "Jambalaya",
  [
   {
    "k": "kipfilet"
   },
   {
    "k": "rode paprika"
   },
   {
    "k": "ajuin"
   },
   {
    "k": "chorizo"
   },
   {
    "k": "selder"
   },
   {
    "k": "passata"
   }
  ]
 ],
 [
  "kalkoenragout",
  "Kalkoenragout",
  [
   {
    "k": "selder"
   },
   {
    "k": "ajuin"
   },
   {
    "k": "wortelen"
   },
   {
    "k": "kalkoenfilet",
    "a": 200,
    "m": "gr"
   },
   {
    "k": "concentraat"
   },
   {
    "k": "gnocchi"
   },
   {
    "k": "rode wijn"
   },
   {
    "k": "rozemarijn"
   },
   {
    "k": "laurier"
   }
  ]
 ],
 [
  "kipgoulash",
  "Kipgoulash",
  [
   {
    "k": "ajuin",
    "a": 2
   },
   {
    "k": "rode paprika"
   },
   {
    "k": "groene paprika"
   },
   {
    "k": "kipfilet"
   }
  ]
 ],
 [
  "kokosrijst-met-kip",
  "Kokosrijst met kip",
  [
   {
    "k": "ajuin"
   },
   {
    "k": "rode paprika"
   },
   {
    "k": "wortelen"
   },
   {
    "k": "kurkuma"
   },
   {
    "k": "kipfilet"
   },
   {
    "k": "kokosmelk",
    "a": 200,
    "m": "ml"
   }
  ]
 ],
 [
  "lasagne",
  "Lasagne",
  [
   {
    "k": "rode paprika"
   },
   {
    "k": "courgette"
   },
   {
    "k": "wortelen"
   },
   {
    "k": "ajuin"
   },
   {
    "k": "passata"
   },
   {
    "k": "concentraat"
   },
   {
    "k": "gehakt",
    "a": 250,
    "m": "gr"
   },
   {
    "k": "melk"
   },
   {
    "k": "lasagnebladeren"
   },
   {
    "k": "bloem"
   }
  ]
 ],
 [
  "nasi-goreng",
  "Nasi Goreng",
  [
   {
    "k": "rode paprika"
   },
   {
    "k": "ajuin"
   },
   {
    "k": "erwten"
   },
   {
    "k": "wortelen"
   },
   {
    "k": "Thaise rijst"
   },
   {
    "k": "kipfilet"
   },
   {
    "k": "ei",
    "a": 4
   }
  ]
 ],
 [
  "orzo-met-shoarma-en-slaatje",
  "Orzo met shoarma en slaatje",
  [
   {
    "k": "sjalot",
    "a": 2
   },
   {
    "k": "rode paprika"
   },
   {
    "k": "komkommer"
   },
   {
    "k": "kipfilet",
    "a": 2
   },
   {
    "k": "griekse pasta"
   },
   {
    "k": "shoarmakruiden"
   }
  ]
 ],
 [
  "pasta-pesto",
  "Pasta pesto",
  [
   {
    "k": "spirelli"
   },
   {
    "k": "rode pesto",
    "a": 1,
    "m": "potje"
   },
   {
    "k": "kipfilet",
    "a": 2
   },
   {
    "k": "kerstomaten"
   },
   {
    "k": "rode paprika"
   },
   {
    "k": "ajuin",
    "a": 2
   }
  ]
 ],
 [
  "patatten-met-slaatje-en-vleesje",
  "Patatten met slaatje en vleesje",
  [
   {
    "k": "vleesje",
    "o": "tot x"
   },
   {
    "k": "patatten voor bij slaatje"
   },
   {
    "k": "komkommer"
   },
   {
    "k": "kerstomaten"
   },
   {
    "k": "rode paprika"
   }
  ]
 ],
 [
  "pizza-s",
  "Pizza’s",
  [
   {
    "k": "pizzabodems"
   },
   {
    "k": "rode paprika"
   },
   {
    "k": "gehakt",
    "a": 250,
    "m": "gr"
   },
   {
    "k": "ajuin"
   },
   {
    "k": "kaas"
   },
   {
    "k": "rode saus"
   }
  ]
 ],
 [
  "puree",
  "Puree",
  [
   {
    "k": "vleesje",
    "o": "tot x"
   },
   {
    "k": "patatten voor puree"
   },
   {
    "k": "ajuin"
   },
   {
    "k": "groenten voor puree"
   }
  ]
 ],
 [
  "rijst-met-kip-en-appelmoes",
  "Rijst met kip en appelmoes",
  [
   {
    "k": "kipfilet",
    "a": 2
   },
   {
    "k": "appelmoes",
    "a": 1,
    "m": "pot"
   },
   {
    "k": "ananas",
    "a": 1,
    "m": "blik"
   }
  ]
 ],
 [
  "spaghetti",
  "Spaghetti",
  [
   {
    "k": "wortelen"
   },
   {
    "k": "ajuin",
    "a": 4
   },
   {
    "k": "courgette",
    "a": 4
   },
   {
    "k": "rode paprika",
    "a": 4
   },
   {
    "k": "gehakt",
    "a": 1000,
    "m": "gr"
   },
   {
    "k": "concentraat",
    "a": 4
   },
   {
    "k": "passata",
    "a": 3
   }
  ]
 ],
 [
  "stoofvlees",
  "Stoofvlees",
  [
   {
    "k": "rundsstoofvlees",
    "a": 1,
    "m": "kg"
   },
   {
    "k": "ajuin",
    "a": 2
   },
   {
    "k": "bruin brood"
   },
   {
    "k": "mosterd"
   },
   {
    "k": "bruin bier"
   },
   {
    "k": "laurier"
   },
   {
    "k": "nootmuskaat"
   },
   {
    "k": "azijn"
   }
  ]
 ],
 [
  "tagliatelle-met-scampi-s-in-tomatensaus",
  "Tagliatelle met scampi’s in tomatensaus",
  [
   {
    "k": "scampi’s"
   },
   {
    "k": "tagliatelle"
   },
   {
    "k": "ajuin"
   },
   {
    "k": "rode paprika"
   },
   {
    "k": "room"
   },
   {
    "k": "witte wijn"
   },
   {
    "k": "concentraat"
   }
  ]
 ],
 [
  "tomatentaartjes-met-bonen-en-zalm",
  "Tomatentaartjes met bonen en zalm",
  [
   {
    "k": "bonen"
   },
   {
    "k": "kerstomaten"
   },
   {
    "k": "zalm"
   },
   {
    "k": "bladerdeeg"
   },
   {
    "k": "sjalot"
   }
  ]
 ],
 [
  "wok",
  "Wok",
  [
   {
    "k": "wokgroenten"
   },
   {
    "k": "kipfilet"
   }
  ]
 ],
 [
  "wraps",
  "Wraps",
  [
   {
    "k": "wraps"
   },
   {
    "k": "komkommer"
   },
   {
    "k": "rode paprika"
   },
   {
    "k": "wortelen"
   },
   {
    "k": "kipfilet",
    "a": 2
   }
  ]
 ],
 [
  "slaatje-met-quinoa",
  "Slaatje met quinoa",
  [
   {
    "k": "quinoa"
   },
   {
    "k": "mango"
   },
   {
    "k": "kerstomaten"
   },
   {
    "k": "sla"
   },
   {
    "k": "walnoten"
   },
   {
    "k": "courgette"
   }
  ]
 ],
 [
  "bbq",
  "BBQ",
  [
   {
    "k": "BBQ-vlees"
   },
   {
    "k": "komkommer"
   },
   {
    "k": "paprika"
   },
   {
    "k": "kerstomaten"
   },
   {
    "k": "lookbrood"
   }
  ]
 ],
 [
  "bestellen",
  "Bestellen",
  []
 ]
];

// De webapp is nu alleen nog een JSON-API. De pagina zelf staat op GitHub Pages,
// dus Google toont zijn waarschuwingsbalk niet meer.
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o))
    .setMimeType(ContentService.MimeType.JSON);
}

// Sleutel: staat NIET in de code, maar in Apps Script bij
// Projectinstellingen → Scripteigenschappen → SLEUTEL. Zonder sleutel wordt alles geweigerd.
function keyOk_(k) {
  const real = PropertiesService.getScriptProperties().getProperty('SLEUTEL');
  return !!real && String(k || '') === real;
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  try {
    if (!keyOk_(p.key)) return json_({ error: 'ongeldige sleutel' });
    if (p.action === 'dump') return json_(api_dump(p.wk || '', p.v || ''));
    return json_({ ok: true, info: 'Weekmenu API' });
  } catch (err) { return json_({ error: String(err) }); }
}

// De pagina stuurt tekst/plain (geen preflight nodig) met JSON erin.
function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    if (!keyOk_(body.key)) return json_({ error: 'ongeldige sleutel' });
    if (body.action === 'write') return json_(api_write(body.ops || []));
    if (body.action === 'dump') return json_(api_dump(body.wk || '', body.v || ''));
    return json_({ error: 'onbekende actie' });
  } catch (err) { return json_({ error: String(err) }); }
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(SHEET_NAME);
  if (!s) {
    try {
      s = ss.insertSheet(SHEET_NAME);
      s.getRange(1, 1, 1, 2).setValues([['pad', 'json']]);
      s.setFrozenRows(1);
    } catch (e) { s = ss.getSheetByName(SHEET_NAME); }
  }
  return s;
}

function rows_(s) {
  const n = s.getLastRow() - 1;
  return n < 1 ? [] : s.getRange(2, 1, n, 2).getValues();
}

function bump_() {
  const v = String(Date.now());
  CacheService.getScriptCache().put('v', v, 21600);
  return v;
}

function merge_(a, b) {
  Object.keys(b).forEach(function (k) {
    const x = b[k];
    if (x && typeof x === 'object' && !Array.isArray(x)) {
      a[k] = merge_(a[k] && typeof a[k] === 'object' && !Array.isArray(a[k]) ? a[k] : {}, x);
    } else { a[k] = x; }
  });
  return a;
}

function hasRecipes_(rows) {
  return rows.some(function (r) { return String(r[0]).indexOf('recipes/') === 0; });
}

function seed_(s) {
  const rows = SEED_.map(function (r) {
    return ['recipes/' + r[0], JSON.stringify({ n: r[1], c: 'Hoofdgerechten', i: r[2], s: [], seed: true })];
  });
  s.getRange(s.getLastRow() + 1, 1, rows.length, 2).setValues(rows);
}

// ---- Winkelroutes ---------------------------------------------------------
// Tabblad "winkels" in deze Google Sheet: één kolom per winkel (kop = naam van de winkel, bv. Kontich).
// Onder elke kop staan alle mogelijke items, één per cel, in de volgorde waarin je ze in die winkel tegenkomt.
// Je kunt de cellen zelf verslepen. Nieuwe items uit de app komen automatisch onderaan elke kolom terecht.
const WINKEL_SHEET = 'winkels';

function winkelSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(WINKEL_SHEET);
  if (!s) {
    try {
      s = ss.insertSheet(WINKEL_SHEET);
      s.getRange(1, 1, 1, 2).setValues([['Kontich', 'Mechelen']]).setFontWeight('bold');
      s.setFrozenRows(1);
      s.setColumnWidths(1, 2, 260);
    } catch (e) { s = ss.getSheetByName(WINKEL_SHEET); }
  }
  return s;
}

function nrm_(t) {
  return String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

function winkels_() {
  const s = winkelSheet_();
  const docs = {};
  let sig = '0';
  if (s && s.getLastRow() >= 1 && s.getLastColumn() >= 1) {
    const vals = s.getRange(1, 1, s.getLastRow(), s.getLastColumn()).getValues();
    sig = String(Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, JSON.stringify(vals)))).replace(/[^A-Za-z0-9]/g, '').slice(0, 10);
    for (let c = 0; c < vals[0].length; c++) {
      const naam = String(vals[0][c]).trim();
      if (!naam) continue;
      const o = [];
      for (let r = 1; r < vals.length; r++) {
        const t = String(vals[r][c]).trim();
        if (t && !/^\[object /i.test(t)) o.push(t);
      }
      docs['winkels/' + naam] = { o: o };
    }
  }
  return { docs: docs, sig: sig };
}

// Voegt nieuwe items onderaan elke winkelkolom toe (alleen wat daar nog niet staat).
function winkelAdd_(names) {
  const s = winkelSheet_();
  const lastCol = s.getLastColumn(), lastRow = Math.max(s.getLastRow(), 1);
  if (lastCol < 1) return;
  const vals = s.getRange(1, 1, lastRow, lastCol).getValues();
  for (let c = 0; c < lastCol; c++) {
    if (!String(vals[0][c]).trim()) continue;
    const have = {};
    let last = 1;
    for (let r = 1; r < vals.length; r++) {
      const t = String(vals[r][c]).trim();
      if (t) { have[nrm_(t)] = true; last = r + 1; }
    }
    const add = [];
    names.forEach(function (n) {
      if (typeof n !== 'string') return;
      const t = String(n).trim(), k = nrm_(t);
      if (t && !/^\[object /i.test(t) && !have[k]) { have[k] = true; add.push([t]); }
    });
    if (add.length) s.getRange(last + 1, c + 1, add.length, 1).setValues(add);
  }
}

// Zet de volgorde van één winkelkolom (naam = kop). Verwijdert nooit iets:
// items uit de nieuwe volgorde die niet (meer) in de sheet staan worden genegeerd,
// items die wel in de sheet staan maar ontbreken in de nieuwe volgorde komen achteraan.
// Hernoemt items in alle winkelkolommen en behoudt hun plaats in de volgorde.
// pairs: [[oudeNaam, nieuweNaam], ...]. Staat de nieuwe naam al in een kolom, dan verdwijnt alleen de oude cel.
function winkelRename_(pairs) {
  const s = winkelSheet_();
  const lastCol = s.getLastColumn(), lastRow = s.getLastRow();
  if (lastCol < 1 || lastRow < 2) return;
  const heads = s.getRange(1, 1, 1, lastCol).getValues()[0];
  for (let c = 0; c < lastCol; c++) {
    if (!String(heads[c]).trim()) continue;
    const col = s.getRange(2, c + 1, lastRow - 1, 1).getValues().map(function (r) { return String(r[0]).trim(); });
    let changed = false;
    pairs.forEach(function (p) {
      const a = nrm_(p[0]), b = String(p[1]).trim(), nb = nrm_(b);
      if (!a || !nb || a === nb) return;
      let hasB = col.some(function (t) { return t && nrm_(t) === nb; });
      for (let r = 0; r < col.length; r++) {
        if (col[r] && nrm_(col[r]) === a) {
          if (hasB) col[r] = ''; else { col[r] = b; hasB = true; }
          changed = true;
        }
      }
    });
    if (!changed) continue;
    const out = col.filter(Boolean);
    while (out.length < col.length) out.push('');
    s.getRange(2, c + 1, out.length, 1).setValues(out.map(function (t) { return [t]; }));
  }
}

function winkelSet_(naam, order) {
  const s = winkelSheet_();
  const lastCol = s.getLastColumn();
  if (lastCol < 1) return;
  const heads = s.getRange(1, 1, 1, lastCol).getValues()[0];
  let c = -1;
  heads.forEach(function (h, i) { if (c < 0 && String(h).trim() === naam) c = i + 1; });
  if (c < 0) return;
  const lastRow = s.getLastRow();
  const cur = lastRow > 1
    ? s.getRange(2, c, lastRow - 1, 1).getValues().map(function (r) { return String(r[0]).trim(); }).filter(Boolean)
    : [];
  const have = {};
  cur.forEach(function (t) { have[t] = (have[t] || 0) + 1; });
  const out = [];
  order.forEach(function (t) {
    t = String(t).trim();
    if (t && have[t] > 0) { have[t]--; out.push(t); }
  });
  cur.forEach(function (t) { if (have[t] > 0) { have[t]--; out.push(t); } });
  if (out.length !== cur.length) return; // veiligheidscheck
  if (!out.length) return;
  s.getRange(2, c, out.length, 1).setValues(out.map(function (t) { return [t]; }));
}

// De pagina vraagt dit bij het openen en via de sync-knop. Zonder wijziging komt er bijna niets terug.
// Een wijziging in het tabblad "winkels" telt ook mee voor de versie.
// De winkelkolommen worden 30 seconden onthouden, zodat de vele "is er iets nieuws?"-aanvragen de Sheet niet telkens inlezen.
// Wijzigingen via de app wissen dit meteen; rechtstreeks in de Sheet aangepast duurt hooguit 30 seconden.
function winkelsCached_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('w');
  if (hit) { try { return JSON.parse(hit); } catch (e) {} }
  const w = winkels_();
  try { cache.put('w', JSON.stringify(w), 30); } catch (e) {}
  return w;
}
function winkelsWis_() { CacheService.getScriptCache().remove('w'); }

// Het volledige antwoord van api_dump wordt per versie onthouden: een tweede toestel krijgt het zonder de Sheet te lezen.
// Alles wordt als ASCII bewaard (\uXXXX), zodat knippen in stukken van 90.000 tekens nooit een teken doormidden snijdt.
function dumpCacheGet_(key) {
  const cache = CacheService.getScriptCache();
  const n = Number(cache.get(key + ':n'));
  if (!n) return null;
  const keys = [];
  for (let i = 0; i < n; i++) keys.push(key + ':' + i);
  const got = cache.getAll(keys);
  let s = '';
  for (let i = 0; i < n; i++) {
    const part = got[key + ':' + i];
    if (part == null) return null;
    s += part;
  }
  try { return JSON.parse(s); } catch (e) { return null; }
}
function dumpCachePut_(key, obj) {
  try {
    const s = JSON.stringify(obj).replace(/[\u007f-\uffff]/g, function (c) { return '\\u' + ('0000' + c.charCodeAt(0).toString(16)).slice(-4); });
    const put = {};
    let n = 0;
    for (let i = 0; i < s.length; i += 90000) { put[key + ':' + n] = s.slice(i, i + 90000); n++; }
    if (n > 12) return; // te groot om te onthouden
    put[key + ':n'] = String(n);
    CacheService.getScriptCache().putAll(put, 21600);
  } catch (e) {}
}

function api_dump(wk, clientV) {
  const cache = CacheService.getScriptCache();
  let v = cache.get('v');
  const w = winkelsCached_();
  if (v && clientV && (v + '.' + w.sig) === clientV) return { same: true, v: clientV };
  const ckey = v ? 'd:' + v + ':' + wk + ':' + w.sig : null;
  if (ckey) { const hit = dumpCacheGet_(ckey); if (hit) return hit; }
  const s = sheet_();
  let rows = rows_(s);
  if (!hasRecipes_(rows)) {
    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      rows = rows_(s);
      if (!hasRecipes_(rows)) { seed_(s); rows = rows_(s); }
      v = bump_();
    } finally { lock.releaseLock(); }
  }
  if (!v) v = bump_();
  const docs = {};
  const pre = 'weeks/' + wk;
  rows.forEach(function (r) {
    const p = String(r[0]);
    if (p.indexOf('recipes/') === 0 || p === pre || p.indexOf(pre + '/') === 0) {
      try { docs[p] = JSON.parse(r[1]); } catch (e) {}
    }
  });
  Object.keys(w.docs).forEach(function (k) { docs[k] = w.docs[k]; });
  const result = { same: false, v: v + '.' + w.sig, docs: docs };
  dumpCachePut_('d:' + v + ':' + wk + ':' + w.sig, result);
  return result;
}

// Schrijft een rij wijzigingen in één keer. ops: [{op:'set'|'update'|'delete', path, data}]
function api_write(ops) {
  const wops = ops.filter(function (o) { return String(o.path || '').indexOf('winkels/') === 0; });
  ops = ops.filter(function (o) { return String(o.path || '').indexOf('winkels/') !== 0; });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    wops.forEach(function (o) {
      if (o.data && Array.isArray(o.data.n)) winkelAdd_(o.data.n);
      else if (o.data && Array.isArray(o.data.r) && o.op === 'set') winkelRename_(o.data.r);
      else if (o.data && Array.isArray(o.data.o) && o.op === 'set') winkelSet_(String(o.path).slice(8), o.data.o);
    });
    if (wops.length) winkelsWis_();
    const s = sheet_();
    const rows = rows_(s);
    const idx = {};
    rows.forEach(function (r, i) { idx[String(r[0])] = i; });
    const cur = {};
    const get = function (p) {
      if (p in cur) return cur[p];
      return p in idx ? JSON.parse(rows[idx[p]][1]) : null;
    };
    ops.forEach(function (o) {
      if (o.op === 'delete') cur[o.path] = null;
      else if (o.op === 'set') cur[o.path] = o.data;
      else if (o.op === 'update') cur[o.path] = merge_(get(o.path) || {}, o.data);
    });
    const del = {};
    const add = [];
    const upd = {};
    Object.keys(cur).forEach(function (p) {
      if (cur[p] === null) { if (p in idx) del[idx[p] + 2] = true; }
      else {
        const js = JSON.stringify(cur[p]);
        if (p in idx) upd[idx[p]] = js;
        else add.push([p, js]);
      }
    });
    // één schrijfactie voor alle gewijzigde rijen (voorheen één per recept); bij 1-2 rijen blijft het per cel
    const updKeys = Object.keys(upd);
    if (updKeys.length <= 2) {
      updKeys.forEach(function (i) { s.getRange(Number(i) + 2, 2).setValue(upd[i]); });
    } else {
      const col = rows.map(function (r) { return [r[1]]; });
      updKeys.forEach(function (i) { col[Number(i)][0] = upd[i]; });
      s.getRange(2, 2, col.length, 1).setValues(col);
    }
    // weken ouder dan 10 weken opruimen
    const cut = new Date(Date.now() - 70 * 86400000).toISOString().slice(0, 10);
    rows.forEach(function (r, i) {
      const m = /^weeks\/(\d{4}-\d{2}-\d{2})(\/|$)/.exec(String(r[0]));
      if (m && m[1] < cut) del[i + 2] = true;
    });
    Object.keys(del).map(Number).sort(function (a, b) { return b - a; })
      .forEach(function (r) { s.deleteRow(r); });
    if (add.length) s.getRange(s.getLastRow() + 1, 1, add.length, 2).setValues(add);
    bump_();
    return { ok: true };
  } finally { lock.releaseLock(); }
}


// ---- Eenmalig opruimen van dubbele ingrediënten, buiten de app om ----------------------------
// Gebruik in de Apps Script-editor (kies de functie bovenaan en klik op Uitvoeren):
//   1. ingredientenControle      -> wijzigt niets; zet in het uitvoerlogboek welke ingrediënten mogelijk hetzelfde zijn
//   2. Pas hieronder SAMENVOEGEN aan: [[oud, nieuw], ...]; "oud" wordt overal "nieuw"
//   3. ingredientenSamenvoegen   -> voert de lijst uit in recepten, catalogus, wekelijkse items en winkelvolgorde
const SAMENVOEGEN = [
  // ['wortel', 'wortelen'],
];

function ingStem_(n) {
  const AL = { eieren: 'ei', ajuinen: 'ajuin', tomaten: 'tomaat', courgettes: 'courgette', sjalotten: 'sjalot', wortels: 'wortelen', uien: 'ui' };
  let t = nrm_(n).replace(/[’']s$/, '');
  t = AL[t] || t;
  if (/en$/.test(t) && t.length > 5) t = t.slice(0, -2);
  else if (/s$/.test(t) && t.length > 4 && !/ss$/.test(t)) t = t.slice(0, -1);
  else if (/n$/.test(t) && t.length > 5) t = t.slice(0, -1);
  return t;
}

function lev1_(a, b) {
  if (a === b || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1);
  return a.length < b.length ? a.slice(i) === b.slice(i + 1) : a.slice(i + 1) === b.slice(i);
}

// Leest alle recepten en geeft { aantal per ingrediëntnaam } terug.
function ingredientGebruik_() {
  const use = {};
  rows_(sheet_()).forEach(function (r) {
    const p = String(r[0]);
    if (p.indexOf('recipes/') !== 0 || p.charAt(8) === '_') return;
    let d; try { d = JSON.parse(r[1]); } catch (e) { return; }
    (d.i || []).forEach(function (l) {
      const k = String((l && l.k) || '').toLowerCase().trim();
      if (k) use[k] = (use[k] || 0) + 1;
    });
  });
  return use;
}

function ingredientenControle() {
  const use = ingredientGebruik_();
  const names = Object.keys(use).sort();
  const pairs = [];
  for (let i = 0; i < names.length; i++) {
    for (let j = i + 1; j < names.length; j++) {
      const a = names[i], b = names[j], x = ingStem_(a), y = ingStem_(b);
      const same = x === y && x.length >= 2;
      const typo = x.length >= 5 && y.length >= 5 && x.slice(0, 2) === y.slice(0, 2) && lev1_(x, y);
      if (!same && !typo) continue;
      const keep = use[b] > use[a] ? b : a, old = keep === a ? b : a;
      pairs.push([old, keep]);
      Logger.log('Mogelijk hetzelfde: "' + old + '" (' + use[old] + '×) en "' + keep + '" (' + use[keep] + '×)  ->  ' + JSON.stringify([old, keep]));
    }
  }
  Logger.log(pairs.length
    ? 'Kopieer wat je wilt samenvoegen naar SAMENVOEGEN: ' + JSON.stringify(pairs)
    : 'Geen mogelijke dubbels gevonden onder ' + names.length + ' ingrediënten.');
}

function ingredientenSamenvoegen() {
  const pairs = SAMENVOEGEN.map(function (p) { return [String(p[0]).toLowerCase().trim(), String(p[1]).toLowerCase().trim()]; })
    .filter(function (p) { return p[0] && p[1] && p[0] !== p[1]; });
  if (!pairs.length) { Logger.log('SAMENVOEGEN is leeg: er is niets gedaan.'); return; }
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const s = sheet_();
    const rows = rows_(s);
    let changed = 0;
    const lc = function (x) { return String(x == null ? '' : x).toLowerCase().trim(); };
    const map = function (name) {
      for (let i = 0; i < pairs.length; i++) if (lc(name) === pairs[i][0]) return pairs[i][1];
      return null;
    };
    rows.forEach(function (r, idx) {
      const p = String(r[0]);
      let d; try { d = JSON.parse(r[1]); } catch (e) { return; }
      let dirty = false;
      if (p === 'recipes/_ing' && d && d.k) {
        pairs.forEach(function (pr) {
          const key = Object.keys(d.k).filter(function (k) { return lc(k) === pr[0]; })[0];
          if (key === undefined) return;
          const has = Object.keys(d.k).some(function (k) { return lc(k) === pr[1]; });
          if (!has) { const c = JSON.parse(JSON.stringify(d.k[key])); delete c.p; d.k[pr[1]] = c; }
          delete d.k[key]; dirty = true;
        });
      } else if (p === 'recipes/_lijst' && Array.isArray(d.xl)) {
        d.xl.forEach(function (o) { const n = map(o.t); if (n && !/[\d:]/.test(o.t)) { o.t = n; dirty = true; } });
      } else if (p.indexOf('recipes/') === 0 && p.charAt(8) !== '_' && Array.isArray(d.i)) {
        d.i.forEach(function (l) { if (l && typeof l === 'object') { const n = map(l.k); if (n) { l.k = n; dirty = true; } } });
      }
      if (dirty) { s.getRange(idx + 2, 2).setValue(JSON.stringify(d)); changed++; }
    });
    winkelRename_(pairs);
    winkelsWis_();
    bump_();
    Logger.log('Klaar: ' + changed + ' rijen in "data" aangepast en de winkelvolgorde bijgewerkt. Open de app en tik op de sync-knop.');
  } finally { lock.releaseLock(); }
}
