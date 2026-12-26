// Small shared UI helpers.
// ---- language (English / Español) for the packing screens ----
const ES = {
  'Dashboard': 'Panel', 'Scan to Tray': 'A bandeja', 'Trays': 'Bandejas', 'Scan to Box': 'A caja', 'Settings': 'Ajustes', 'Help': 'Ayuda',
  '{0} of {1} scanned': '{0} de {1} escaneados', '{0}/{1} packed': '{0}/{1} empacados',
  'Scan barcode or type item name…': 'Escanea el código o escribe el número…',
  'Scan or type a barcode then press Enter': 'Escanea o escribe el código y pulsa Enter',
  'Scan a sticker to see its tray.': 'Escanea una etiqueta para ver su bandeja.',
  'Not in this show': 'No es de este show', 'Not found': 'No encontrado',
  "This sticker isn't on any order. Check the listing name and number, or that you picked the right show.": 'Esta etiqueta no está en ningún pedido. Revisa el número y que sea el show correcto.',
  'More than one match': 'Más de una coincidencia', 'Could be {0}. Check the packing slip, or scan the barcode instead of typing the number.': 'Puede ser {0}. Revisa la hoja de empaque o escanea el código de barras.',
  'tray {0}': 'bandeja {0}', 'Tray {0}': 'Bandeja {0}', 'Cancelled order': 'Pedido cancelado', 'Cancelled': 'Cancelado',
  'This item was marked as cancelled. Set it aside.': 'Este artículo está cancelado. Apártalo.',
  'Already scanned · goes in': 'Ya escaneado · va en', 'goes in': 'va en', 'Tray complete': 'Bandeja completa',
  'Undo': 'Deshacer', 'Undone': 'Deshecho', 'Back to not scanned': 'Vuelve a sin escanear', 'Nothing to undo yet': 'Nada que deshacer',
  'Over tray {0} — no tray, pack by hand': 'Pasa de la bandeja {0} — sin bandeja, empacar a mano', 'by hand': 'a mano',
  'If this sticker says {0}, it goes in tray {1}.': 'Si la etiqueta dice {0}, va en la bandeja {1}.',
  'Wrong label': 'Etiqueta equivocada', 'This label is for tray {0} · {1}, not tray {2}': 'Esta etiqueta es de la bandeja {0} · {1}, no de la {2}',
  'Wrong label. Tray {0}': 'Etiqueta equivocada. Bandeja {0}', '{0} missing from this box': 'Faltan {0} en esta caja', '{0} missing': 'Faltan {0}',
  'Label verified · box done': 'Etiqueta verificada · caja lista', 'seal it': 'ciérrala', 'Tray {0} done': 'Bandeja {0} lista',
  'Wrong box': 'Caja equivocada', 'Belongs in tray {0}': 'Va en la bandeja {0}', 'Wrong box. Tray {0}': 'Caja equivocada. Bandeja {0}',
  'Already packed': 'Ya empacado', 'Packed': 'Empacado', '{0} left for {1}': 'Faltan {0} de {1}', '{0} left': 'Faltan {0}',
  'Box complete': 'Caja completa', 'Scan the postage label to finish': 'Escanea la etiqueta de envío para terminar', 'Tap Finish box': 'Toca Terminar caja',
  'Tray {0} complete': 'Bandeja {0} completa', 'Box finished': 'Caja terminada', 'No box open': 'Ninguna caja abierta', 'Packing tray {0}': 'Empacando bandeja {0}',
  'Finish box': 'Terminar caja', 'Mark all packed': 'Marcar todo empacado', 'Close box': 'Cerrar caja', 'Tap again to confirm': 'Toca otra vez para confirmar',
  'Open the box first: scan its postage label or pick the tray, then scan the item.': 'Abre la caja primero: escanea su etiqueta de envío o elige la bandeja, y luego el artículo.',
  'Offline — keep scanning. Scans are saved on this device and sent when the internet is back.': 'Sin internet — sigue escaneando. Se guardan en este teléfono y se envían cuando vuelva el internet.',
  'Language': 'Idioma',
  'Select a Show': 'Elige un show', 'Pick a show to scan into': 'Elige el show que vas a escanear', 'Items': 'Artículos', 'No shows yet.': 'Todavía no hay shows.',
  'Ready to sort': 'Listo para ordenar', 'Sorting': 'Ordenando', 'Completed': 'Completado', 'Recent scans': 'Escaneos recientes', 'Success': 'Correcto',
  'No scans yet on this show.': 'Todavía no hay escaneos en este show.', 'Your packing speed': 'Tu velocidad', 'items an hour': 'artículos por hora',
  'items scanned on this show': 'artículos escaneados en este show', 'Your speed appears after 30 scans': 'Tu velocidad aparece después de 30 escaneos',
  'Packing team': 'Equipo de empaque', 'this show': 'este show', 'into trays': 'a bandejas', 'into boxes': 'a cajas', 'Show analytics': 'Análisis del show',
  'Scan speed and who did what': 'Velocidad y quién hizo qué', 'Overview': 'Resumen', 'Summary': 'Vista general', 'Sort into trays': 'Ordenar en bandejas',
  'Pack & ship': 'Empacar y enviar', 'Labels': 'Etiquetas', 'Pack boxes': 'Empacar cajas', 'Hand over': 'Entregar',
  'Duplicate': 'Duplicado', 'Ambiguous': 'Más de una coincidencia', 'Label verified': 'Etiqueta verificada', 'Label mismatch': 'Etiqueta equivocada', 'Box not complete': 'Caja incompleta', 'Scanned': 'Escaneado', 'Type a number': 'Escribir un número',
  'Scanner detected — scanner mode is now on for this phone.': 'Escáner detectado: el modo escáner está activado en este teléfono.',
  'This number is on {0} items in this show. Check the packing slip, then tap the right tray.': 'Este número está en {0} artículos de este show. Revisa la hoja de empaque y toca la bandeja correcta.',
};
let LANG = 'en';
export function setLang(l) { LANG = l === 'es' ? 'es' : 'en'; try { document.documentElement.lang = LANG; } catch (e) { /* ignore */ } }
export const lang = () => LANG;
// T('Tray {0}', 12): the English text is the key; untranslated text falls back to English.
export const T = (s, ...a) => { let x = (LANG === 'es' && ES[s]) || s; a.forEach((v, i) => { x = x.split('{' + i + '}').join(String(v)); }); return x; };
export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const view = () => $('#view');
export const at = b => '@' + String(b || '').replace(/^@/, '');

export function toast(msg, kind = 'info') {
  const t = document.createElement('div');
  t.className = 'toast ' + kind;
  t.textContent = msg;
  $('#toasts').appendChild(t);
  setTimeout(() => t.remove(), 4000);
}
export function fmtTime(ts) { return ts ? new Date(ts).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }) : ''; }
export function fmtDay(ts) { return ts ? new Date(ts).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : ''; }
export function fmtDateStr(d) { if (!d) return ''; const [y, m, dd] = d.split('-').map(Number); return new Date(y, m - 1, dd).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }); }
export function fmtDeadline(ts) { return ts ? new Date(ts).toLocaleString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : ''; }
// "2 days 4 hrs left" / "5 hrs late"
export function dueIn(ts, now = Date.now()) {
  if (!ts) return '';
  const ms = ts - now, a = Math.abs(ms), h = Math.floor(a / 3600000), d = Math.floor(h / 24);
  const span = d ? `${d} day${d === 1 ? '' : 's'}${h % 24 ? ' ' + (h % 24) + ' hr' + (h % 24 === 1 ? '' : 's') : ''}` : h ? `${h} hr${h === 1 ? '' : 's'}` : `${Math.max(1, Math.round(a / 60000))} min`;
  return ms >= 0 ? `${span} left` : `${span} late`;
}
// Item name without the sticker number repeated in it ("Mystery Squishy #271" -> "Mystery Squishy")
export function itemName(it) {
  const t = String(it?.title || '').trim();
  if (it?.num == null) return t;
  const c = t.replace(new RegExp('\\s*#\\s*0*' + it.num + '(?!\\d)', 'g'), '').replace(/\s{2,}/g, ' ').trim();
  return c || t;
}
export function fmtWhen(ts) { return ts ? new Date(ts).toLocaleString(undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : ''; }
export function ago(ts) {
  if (!ts) return '—';
  const s = (Date.now() - ts) / 1000;
  if (s < 60) return 'just now';
  if (s < 3600) return Math.floor(s / 60) + 'm ago';
  if (s < 86400) return Math.floor(s / 3600) + 'h ago';
  return Math.floor(s / 86400) + 'd ago';
}
export function dur(ms) { const m = Math.round(ms / 60000); return m < 60 ? m + 'm' : Math.floor(m / 60) + 'h ' + (m % 60) + 'm'; }
export const money = (n, hide) => (hide ? '••••' : 'US$' + (n || 0).toFixed(2));
export const nf = n => (n || 0).toLocaleString();

export function modal(html, cls = '') {
  const wrap = document.createElement('div');
  wrap.className = 'modal-back ' + cls;
  wrap.innerHTML = `<div class="modal" role="dialog">${html}</div>`;
  document.body.appendChild(wrap);
  const close = () => { wrap.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  wrap.addEventListener('click', e => { if (e.target === wrap || e.target.closest('[data-close]')) close(); });
  wrap.close = close;
  return wrap;
}
// "Tap again to confirm" for anything that can't be undone
export function confirmTap(btn, label, fn) {
  btn.onclick = async () => {
    if (btn.dataset.armed !== '1') { btn.dataset.armed = '1'; const old = btn.textContent; btn.textContent = label; setTimeout(() => { btn.dataset.armed = ''; btn.textContent = old; }, 4000); return; }
    btn.dataset.armed = '';
    await fn();
  };
}

const native = () => window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform();
async function saveNative(bytes, filename) {
  const { Filesystem, Share } = window.Capacitor.Plugins;
  const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
  const res = await Filesystem.writeFile({ path: filename, data: btoa(s), directory: 'CACHE' });
  await Share.share({ title: filename, url: res.uri, dialogTitle: 'Save or print ' + filename });
}
export function saveFile(bytes, filename, mime = 'application/pdf') {
  if (native()) { saveNative(bytes, filename).catch(err => toast('Could not save the file: ' + err.message, 'error')); return; }
  const url = URL.createObjectURL(new Blob([bytes], { type: mime }));
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
// Open a PDF in a new tab (to print), or share it on the Android app.
export function printPdf(bytes, filename) {
  if (native()) return saveFile(bytes, filename);
  const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
  const w = window.open(url, '_blank');
  if (!w) saveFile(bytes, filename);
}
export function readFile(file) {
  return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsArrayBuffer(file); });
}
export function readText(file) {
  return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsText(file); });
}
export const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'show';
export const isPhone = () => window.matchMedia('(max-width: 860px)').matches;
