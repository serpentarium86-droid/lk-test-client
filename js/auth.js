// Заглушка входа: сохраняет email в localStorage и редиректит на dashboard
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('login-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const pass = document.getElementById('password').value;
    if (!email || !pass) {
      alert('Заполните email и пароль');
      return;
    }
    // В реальном проекте здесь был бы запрос к API.
    localStorage.setItem('lk_user', JSON.stringify({ email, loggedAt: Date.now() }));
    window.location.href = 'dashboard.html';
  });
});
