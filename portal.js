/* portal.js | JS minimal. Semua halaman tetap terbaca tanpa skrip,
   skrip hanya menambah: drawer menu, toggle favorit, tab, dialog hapus, galat form. */
(() => {
  'use strict';

  /* 0. Tema terang/gelap. Awal: pilihan tersimpan, atau pengaturan sistem. Tombol: [data-tema] dengan aria-pressed. */
  const akar = document.documentElement;
  const mqGelap = matchMedia('(prefers-color-scheme: dark)');
  const gelap = () => (akar.dataset.theme || (mqGelap.matches ? 'dark' : 'light')) === 'dark';
  const sinkron = () => document.querySelectorAll('[data-tema]').forEach(b => b.setAttribute('aria-pressed', String(gelap())));
  document.querySelectorAll('[data-tema]').forEach(b => b.addEventListener('click', () => {
    const baru = gelap() ? 'light' : 'dark';
    akar.dataset.theme = baru;
    try { localStorage.setItem('portal-tema', baru); } catch (_) {}
    sinkron();
  }));
  mqGelap.addEventListener('change', sinkron);
  sinkron();

  /* 1. Drawer menu HP. Isi dikloning dari <nav data-nav>. Memakai <dialog> modal. */
  const navSumber = document.querySelector('[data-nav]');
  const pembuka = document.querySelectorAll('[data-drawer-open]');
  if (navSumber && pembuka.length) {
    const dlg = document.createElement('dialog');
    dlg.className = 'drawer';
    dlg.setAttribute('aria-label', 'Menu utama');
    dlg.innerHTML = '<div class="drawer-sheet"><button type="button" class="hamburger drawer-tutup" aria-label="Tutup menu" autofocus>' +
      '<svg class="ikon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>';
    const sheet = dlg.firstElementChild;
    const salinan = navSumber.cloneNode(true);
    salinan.removeAttribute('data-nav');
    salinan.classList.remove('nav-links', 'sidebar');
    salinan.querySelectorAll('.nav-links').forEach(u => u.classList.remove('nav-links'));   // daftar tampil di drawer
    salinan.style.display = 'block';
    sheet.append(salinan);
    document.body.append(dlg);
    const tutup = () => dlg.close();
    pembuka.forEach(b => {
      b.setAttribute('aria-controls', 'drawer-menu');
      b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', () => { dlg.showModal(); b.setAttribute('aria-expanded', 'true'); });
    });
    dlg.id = 'drawer-menu';
    dlg.addEventListener('close', () => pembuka.forEach(b => b.setAttribute('aria-expanded', 'false')));
    sheet.querySelector('.drawer-tutup').addEventListener('click', tutup);
    dlg.addEventListener('click', e => { if (e.target === dlg) tutup(); });   // klik area gelap
    // Layar dilebarkan: drawer tidak perlu lagi
    matchMedia('(min-width: 900px)').addEventListener('change', e => { if (e.matches && dlg.open) tutup(); });
  }

  /* 2. Toggle favorit (aria-pressed). Di aplikasi nyata ini mengirim POST lalu mengubah state. */
  document.addEventListener('click', e => {
    const f = e.target.closest('.fav');
    if (!f) return;
    const on = f.getAttribute('aria-pressed') !== 'true';
    f.setAttribute('aria-pressed', String(on));
    const t = f.querySelector('[data-teks]');
    if (t) t.textContent = on ? 'Tersimpan' : 'Simpan';
  });

  /* 3. Tab. Pilihan mengikuti fokus, panah kiri/kanan, Home/End. */
  document.querySelectorAll('[data-tabs]').forEach(grup => {
    const tabs = [...grup.querySelectorAll('[role="tab"]')];
    const panel = t => document.getElementById(t.dataset.panel);
    const pilih = (tab, fokus) => {
      tabs.forEach(t => {
        const aktif = t === tab;
        t.setAttribute('aria-selected', String(aktif));
        t.tabIndex = aktif ? 0 : -1;
        const p = panel(t);
        if (p) { p.hidden = !aktif; }
      });
      if (fokus) tab.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => pilih(t));
      t.addEventListener('keydown', e => {
        const k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (k === undefined) return;
        e.preventDefault();
        pilih(tabs[(k + tabs.length) % tabs.length], true);
      });
    });
  });

  /* 4. Dialog konfirmasi hapus: tombol [data-dialog="id"] membuka dialog modal. */
  document.querySelectorAll('[data-dialog]').forEach(b => {
    b.addEventListener('click', () => {
      const d = document.getElementById(b.dataset.dialog);
      if (!d) return;
      const sasaran = d.querySelector('[data-sasaran]');
      if (sasaran && b.dataset.nama) sasaran.textContent = b.dataset.nama;
      d.showModal();
    });
  });
  document.querySelectorAll('dialog.dialog').forEach(d => {
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
  });

  /* 5. Galat form: aria-invalid selaras dengan :user-invalid, satu live region sopan. */
  const live = document.createElement('div');
  live.setAttribute('role', 'status');
  live.className = 'sr-only';
  document.body.append(live);
  document.querySelectorAll('form[data-validasi]').forEach(form => {
    form.noValidate = true;
    const campur = (el, pesan) => {
      const id = el.dataset.error;
      const invalid = el.matches(':user-invalid');
      el.setAttribute('aria-invalid', String(invalid));
      if (id) {
        const lama = (el.getAttribute('aria-describedby') || '').split(' ').filter(x => x && x !== id);
        if (invalid) lama.push(id);
        lama.length ? el.setAttribute('aria-describedby', lama.join(' ')) : el.removeAttribute('aria-describedby');
      }
      if (invalid && pesan) setTimeout(() => { live.textContent = pesan; }, 300);
    };
    const pesanDari = el => { const e = document.getElementById(el.dataset.error); return e ? e.textContent.trim() : ''; };
    form.querySelectorAll('input, select, textarea').forEach(el => {
      el.setAttribute('aria-invalid', 'false');
      ['blur', 'change', 'input', 'invalid'].forEach(ev => el.addEventListener(ev, () => campur(el, ev === 'blur' ? pesanDari(el) : '')));
    });
    form.addEventListener('submit', e => {
      if (form.checkValidity()) return;
      e.preventDefault();
      form.querySelectorAll(':invalid').forEach(el => { el.dispatchEvent(new Event('blur')); });
      // Setelah submit gagal, :user-invalid belum tentu aktif; tandai manual
      const pertama = form.querySelector(':invalid');
      form.querySelectorAll(':invalid').forEach(el => {
        el.setAttribute('aria-invalid', 'true');
        el.classList.add('sudah-dicoba');
        const id = el.dataset.error; if (id) el.setAttribute('aria-describedby', id);
      });
      pertama && pertama.focus();
    });
  });
})();
