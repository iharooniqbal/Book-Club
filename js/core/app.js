const BC = window.BC || {};
BC.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    BC.router.init();
  },
  applyTheme() {
    let t = BC.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = BC.storage.getSettings(); s.theme = theme; BC.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    BC.storage.saveItems([
      { id: 'i1', name: 'Sample Item 1', category: 'demo', notes: 'Demo for BookClub' },
      { id: 'i2', name: 'Sample Item 2', category: 'demo', notes: '' }
    ]);
    BC.storage.saveLogs([
      { id: 'l1', title: 'Sample log', date: new Date().toISOString().slice(0,10), notes: 'Sample entry' }
    ]);
    BC.utils.toast('Sample data loaded', 'success');
    BC.router.navigate('dashboard');
  }
};
window.BC = BC;
