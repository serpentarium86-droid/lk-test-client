// Защита страниц + данные пользователя
document.addEventListener('DOMContentLoaded', () => {
  const raw = localStorage.getItem('lk_user');
  const user = raw ? JSON.parse(raw) : null;

  // Если это страница кабинета и юзера нет — на логин
  if (document.body.dataset.requiresAuth === 'true' && !user) {
    window.location.href = 'index.html';
    return;
  }

  // Показ email в шапке
  document.querySelectorAll('[data-user-email]').forEach(el => {
    el.textContent = user ? user.email : 'Гость';
  });

  // Кнопка выхода
  document.querySelectorAll('[data-logout]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('lk_user');
      window.location.href = 'index.html';
    });
  });
});
