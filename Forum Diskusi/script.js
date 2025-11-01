// --- Efek Scroll Navbar ---
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.padding = '10px 60px';
    navbar.style.background = '#142f42';
  } else {
    navbar.style.padding = '20px 60px';
    navbar.style.background = '#1c3d54';
  }
});

// --- Animasi Tombol "Mulai Sekarang" ---
const btn = document.querySelector('.btn-primary');
if (btn) {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    btn.textContent = 'Sedang menuju...';
    btn.style.background = '#0b2e1c';
    btn.style.transform = 'scale(0.95)';
    setTimeout(() => {
      btn.textContent = 'Mulai Sekarang';
      btn.style.background = '#1b1e1c';
      btn.style.transform = 'scale(1)';
    }, 1500);
  });
}

// --- Mode Gelap (Dark Mode Toggle) ---
const darkToggle = document.createElement('button');
darkToggle.textContent = '🌙';
darkToggle.className = 'btn-login';
darkToggle.style.marginLeft = '10px';
document.querySelector('.nav-links').appendChild(darkToggle);

darkToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  if (document.body.classList.contains('dark-mode')) {
    darkToggle.textContent = '☀️';
  } else {
    darkToggle.textContent = '🌙';
  }
});
