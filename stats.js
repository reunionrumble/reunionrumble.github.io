/* Counts visits and key steps with GoatCounter. No cookies, nothing about the game's content is sent.
   Open any page with ?me=1 to stop counting this browser, ?me=0 to count it again. */
const tally = (() => {
  const code = CONFIG.stats, here = new URLSearchParams(location.search), once = new Set();
  let off = !code || location.protocol !== 'https:' || navigator.webdriver; try { off = off || self !== top; } catch { off = true; }
  try { if (here.get('me') === '1') localStorage.setItem('me', '1'); if (here.get('me') === '0') localStorage.removeItem('me'); off = off || localStorage.getItem('me') === '1'; } catch { /* storage blocked */ }
  return (name, event = true) => {
    if (once.has(name)) return; once.add(name); (window.COUNTED ??= []).push(name); if (off) return;
    const q = new URLSearchParams({ p: name, t: event ? name : document.title, rnd: Math.random().toString(36).slice(2, 8) });
    if (event) q.set('e', 'true'); else { if (document.referrer && !document.referrer.startsWith(location.origin)) q.set('r', document.referrer); q.set('s', [screen.width, screen.height, devicePixelRatio || 1].join()); const utm = [...here].filter(([k]) => /^utm_/.test(k)); if (utm.length) q.set('q', '?' + new URLSearchParams(utm)); }
    const u = `https://${code}.goatcounter.com/count?${q}`; try { if (!navigator.sendBeacon(u)) new Image().src = u; } catch { new Image().src = u; }
  };
})();
tally(location.pathname.replace(/index\.html$/, ''), false);
document.addEventListener('click', (e) => { const a = e.target.closest?.('a[href*="gumroad.com/l/"]'); if (a) tally('buy-click-' + new URL(a.href).pathname.split('/').pop()); });
