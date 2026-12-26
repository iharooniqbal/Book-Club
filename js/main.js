document.addEventListener('DOMContentLoaded', () => {
  BC.router.register('dashboard', el => BC.modules.dashboard.render(el));
  BC.router.register('items', el => BC.modules.items.render(el));
  BC.router.register('logs', el => BC.modules.logs.render(el));
  BC.router.register('settings', el => BC.modules.settings.render(el));
  BC.app.init();
});
