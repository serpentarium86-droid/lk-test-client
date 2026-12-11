// Загружает config.json и применяет к странице
(async function () {
  try {
    const res = await fetch('config.json');
    const cfg = await res.json();
    window.LK_CONFIG = cfg;

    // Название бренда
    document.querySelectorAll('[data-brand-name]').forEach(el => el.textContent = cfg.brand.name);
    document.querySelectorAll('[data-brand-tagline]').forEach(el => el.textContent = cfg.brand.tagline);

    // Логотип
    document.querySelectorAll('[data-brand-logo]').forEach(el => el.src = cfg.brand.logo);

    // Цвета -> CSS-переменные
    document.documentElement.style.setProperty('--primary', cfg.brand.primaryColor);
    document.documentElement.style.setProperty('--accent', cfg.brand.accentColor);

    // Ссылки
    document.querySelectorAll('[data-link="support"]').forEach(el => el.href = cfg.links.support);
    document.querySelectorAll('[data-link="telegram"]').forEach(el => el.href = cfg.links.telegram);

    // Плейсхолдеры
    const emailInput = document.getElementById('email');
    if (emailInput) emailInput.placeholder = cfg.auth.loginPlaceholder;
    const passInput = document.getElementById('password');
    if (passInput) passInput.placeholder = cfg.auth.passwordPlaceholder;

    // Бейдж демо-режима
    if (cfg.auth.demoMode) {
      document.querySelectorAll('[data-demo-badge]').forEach(el => {
        el.textContent = 'DEMO — данные не отправляются на сервер';
      });
    }
  } catch (e) {
    console.warn('config.json не загружен', e);
  }
})();
