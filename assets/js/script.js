/* ETIF Résidence CI — interactions */
(function () {
  'use strict';

  /* Année dans le pied de page */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* Menu mobile */
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));

  /* Apparitions au scroll */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('visible'));
  }

  /* Galerie + lightbox */
  const shots = Array.from(document.querySelectorAll('.shot'));
  const sources = shots.map(btn => btn.dataset.src);
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  let current = 0;

  function show(index) {
    current = (index + sources.length) % sources.length;
    lightboxImg.src = sources[current];
    lightboxImg.alt = 'Photo ' + (current + 1) + ' sur ' + sources.length + ' d’ETIF Résidence CI';
  }
  shots.forEach((btn, i) => btn.addEventListener('click', () => {
    show(i);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }));
  function close() {
    lightbox.hidden = true;
    lightboxImg.src = '';
    document.body.style.overflow = '';
  }
  document.getElementById('lightboxClose').addEventListener('click', close);
  document.getElementById('lightboxPrev').addEventListener('click', () => show(current - 1));
  document.getElementById('lightboxNext').addEventListener('click', () => show(current + 1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  /* Copie du numéro */
  const number = '+2250702276674';
  const toast = document.getElementById('toast');
  document.getElementById('copyNumber').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(number);
    } catch (_) {
      const input = document.createElement('textarea');
      input.value = number;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      input.remove();
    }
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  });

  /* Moteur de recherche façon HomeVista */
  const tabs = document.querySelectorAll('.search-tab');
  let searchType = tabs[0]?.dataset.label || 'Réserver';
  tabs.forEach(tab => tab.addEventListener('click', () => {
    tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    searchType = tab.dataset.label;
  }));
  const form = document.getElementById('staySearch');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const where = document.getElementById('searchWhere').value.trim();
    const when = document.getElementById('searchWhen').value.trim();
    const duration = document.getElementById('searchDuration').value;
    const message = `Bonjour ETIF Résidence CI, je souhaite ${searchType.toLowerCase()} à ${where || 'Abidjan'}${when ? ' pour le ' + when : ''} (${duration}).`;
    window.open('https://wa.me/2250702276674?text=' + encodeURIComponent(message), '_blank', 'noopener');
  });

  /* Barre de progression du scroll */
  const progressBar = document.getElementById('scrollProgress');
  function updateProgress() {
    const h = document.documentElement;
    const scrolled = (h.scrollTop || document.body.scrollTop);
    const height = (h.scrollHeight - h.clientHeight) || 1;
    const pct = Math.min(100, Math.max(0, (scrolled / height) * 100));
    if (progressBar) progressBar.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* Parallax léger sur le hero */
  const heroBackdrop = document.querySelector('.hero-backdrop');
  const heroCouple = document.querySelector('.hero-couple');
  let ticking = false;
  function onScrollParallax() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY || 0;
      if (heroBackdrop) heroBackdrop.style.transform = 'translate3d(0,' + (y * 0.18) + 'px,0) scale(1.08)';
      if (heroCouple) heroCouple.style.transform = 'translate3d(0,' + (y * -0.08) + 'px,0)';
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScrollParallax, { passive: true });

  /* Formulaire de demande client → WhatsApp */
  const reservationForm = document.getElementById('reservationForm');
  reservationForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = reservationForm;
    const btn = f.querySelector('.form-submit');
    btn?.classList.add('loading');
    const data = new FormData(f);
    const lines = [
      'Bonjour ETIF Résidence CI, voici ma demande :',
      '',
      'Nom : ' + (data.get('name') || ''),
      'Téléphone/WhatsApp : ' + (data.get('phone') || ''),
      'Email : ' + (data.get('email') || '—'),
      'Type de séjour : ' + (data.get('stayType') || ''),
      'Date d’arrivée : ' + (data.get('arrival') || '—'),
      'Nombre de nuits : ' + (data.get('nights') || ''),
      'Nombre de personnes : ' + (data.get('guests') || ''),
      '',
      'Besoin : ' + (data.get('need') || ''),
    ];
    const msg = lines.join('\\n');
    setTimeout(() => {
      window.open('https://wa.me/2250702276674?text=' + encodeURIComponent(msg), '_blank', 'noopener');
      btn?.classList.remove('loading');
    }, 400);
  });

  /* Micro-interaction : ripple sur les boutons */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
})();

