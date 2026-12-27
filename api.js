// Pengganti google.script.run untuk GitHub Pages
const API_URL = 'https://script.google.com/macros/s/AKfycbwEFyzfBnQIuctX0N8IrOwuJep4FMPKmPe2ei3RWdV5x1gDvO3-EPWH7UXge_IGmG2g0A/exec';

async function panggilApi(fn, args) {
  let pin = localStorage.getItem('pin');
  if (!pin) {
    pin = prompt('Masukkan PIN kasir') || '';
    localStorage.setItem('pin', pin);
  }
  const res = await fetch(API_URL, { method: 'POST', body: JSON.stringify({ pin, fn, args }) });
  const out = await res.json();
  if (out.error) {
    if (out.error === 'PIN salah') localStorage.removeItem('pin');
    alert(out.error);
    throw new Error(out.error);
  }
  return out.data;
}

window.google = { script: { run: {
  withSuccessHandler: ok => ({
    withFailureHandler: gagal => new Proxy({}, {
      get: (_, fn) => (...args) => panggilApi(fn, args).then(ok, gagal)
    })
  })
} } };

document.head.insertAdjacentHTML('beforeend', `<style>
/* Ringan: blur dan cahaya latar mati, animasi lain tetap hidup */
.blob { display: none !important; }
body { background: linear-gradient(160deg, #06202e, #0a3a4f 48%, #0c5a6c) !important; }
.dglass, .glass, .toast, .overlay { -webkit-backdrop-filter: none !important; backdrop-filter: none !important; }

.card { transform: translateY(0); will-change: auto !important; transition: transform .25s, box-shadow .25s !important; }
.card:hover { transform: translateY(-4px); }

/* Kartu seragam */
.card { container-type: inline-size; display: flex; flex-direction: column; }
.thumb > span:not(.cbadge) { white-space: nowrap; max-width: calc(100% - 16px); overflow: hidden; text-overflow: ellipsis; }
.thumb > span.right-2:not(.cbadge) { top: auto !important; right: auto !important; bottom: 8px; left: 8px; }
.card h3 + div { gap: 8px; }
.card h3 + div > span:first-child { white-space: nowrap; min-width: 0; font-size: clamp(11px, 7.5cqw, 17px); }
.clay-plus { flex: 0 0 36px !important; width: 36px !important; height: 36px !important; }
</style>`);
