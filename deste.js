// Ana sayfadaki kaydırma denemesi. Hiçbir şey kaydetmez, hiçbir yere istek atmaz.
(() => {
  const d = document.querySelector('.deste'); if (!d) return;
  const alan = d.querySelector('.kartlar'), kartlar = [...d.querySelectorAll('.kart')].reverse();
  const durum = d.querySelector('.durum'), [sil, geri, sakla] = d.querySelectorAll('.k');
  const sonuc = document.createElement('p'); sonuc.className = 'sonuc'; sonuc.hidden = true; alan.prepend(sonuc);
  const gecmis = []; let bas = null;
  const ust = () => kartlar[gecmis.length];
  const cek = (k, x) => { k.style.setProperty('--x', x); k.style.setProperty('--dsil', Math.min(1, Math.max(0, -x / 80))); k.style.setProperty('--dsak', Math.min(1, Math.max(0, x / 80))); };
  const ciz = () => {
    kartlar.forEach((k, i) => k.style.setProperty('--d', Math.min(2, Math.max(0, i - gecmis.length))));
    const bitti = !ust(), s = gecmis.filter(y => y === 'sol').length;
    sonuc.hidden = !bitti; sil.disabled = sakla.disabled = bitti; geri.disabled = !gecmis.length;
    durum.textContent = gecmis.length ? '' : d.dataset.ipucu;
    if (bitti) sonuc.textContent = durum.textContent = d.dataset.bitti.replace('{s}', s).replace('{k}', gecmis.length - s);
    durum.classList.toggle('gizli', bitti);
  };
  const at = yon => { const k = ust(); if (!k) return; cek(k, yon === 'sol' ? -90 : 90); k.classList.add('gitti', yon); gecmis.push(yon); ciz(); };
  sil.onclick = () => at('sol'); sakla.onclick = () => at('sag');
  geri.onclick = () => { if (!gecmis.length) return; const y = gecmis.pop(), k = ust(); k.classList.remove('gitti', y); cek(k, 0); ciz(); };
  alan.addEventListener('pointerdown', e => { const k = ust(); if (!k || !k.contains(e.target) || e.button) return; bas = { k, x: e.clientX, id: e.pointerId }; k.setPointerCapture(e.pointerId); k.classList.add('tut'); });
  alan.addEventListener('pointermove', e => { if (bas && e.pointerId === bas.id) cek(bas.k, e.clientX - bas.x); });
  const birak = e => { if (!bas || e.pointerId !== bas.id) return; const { k, x } = bas, f = e.clientX - x; bas = null; k.classList.remove('tut'); e.type === 'pointerup' && Math.abs(f) > 70 ? at(f < 0 ? 'sol' : 'sag') : cek(k, 0); };
  alan.addEventListener('pointerup', birak); alan.addEventListener('pointercancel', birak);
  d.classList.add('hazir'); ciz();
})();
