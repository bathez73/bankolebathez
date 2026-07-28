/**
 * PAGE TRANSITIONS — Novenetech Portfolio
 * Transitions cinématiques GSAP entre toutes les pages
 */
(function () {
  const overlay = document.createElement('div');
  overlay.id = 'pt-overlay';
  overlay.innerHTML = `
    <div id="pt-logo">
      <img src="/novenetech fond transparent.png" alt="" style="height:70px;filter:drop-shadow(0 0 24px #64c8ff);">
    </div>
    <div id="pt-bars"></div>
  `;
  Object.assign(overlay.style, {
    position: 'fixed', top: '0', left: '0',
    width: '100%', height: '100%',
    zIndex: '999999',
    pointerEvents: 'none',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    overflow: 'hidden'
  });

  // 5 bandes horizontales
  const barsEl = overlay.querySelector('#pt-bars');
  Object.assign(barsEl.style, {
    position: 'absolute', top: '0', left: '0',
    width: '100%', height: '100%',
    display: 'flex', flexDirection: 'column'
  });
  for (let i = 0; i < 5; i++) {
    const bar = document.createElement('div');
    Object.assign(bar.style, {
      flex: '1',
      background: '#050d1a',
      transform: 'scaleX(0)',
      transformOrigin: i % 2 === 0 ? 'left' : 'right',
      transition: `transform 0.5s cubic-bezier(0.7,0,0.3,1) ${i * 0.06}s`
    });
    bar.classList.add('pt-bar');
    barsEl.appendChild(bar);
  }

  const logoEl = overlay.querySelector('#pt-logo');
  Object.assign(logoEl.style, {
    position: 'relative', zIndex: '2',
    opacity: '0',
    transform: 'scale(0.6)',
    transition: 'opacity 0.3s ease, transform 0.3s ease'
  });

  document.body.appendChild(overlay);

  function showBars() {
    overlay.style.pointerEvents = 'all';
    document.querySelectorAll('.pt-bar').forEach(b => {
      b.style.transform = 'scaleX(1)';
    });
    setTimeout(() => {
      logoEl.style.opacity = '1';
      logoEl.style.transform = 'scale(1)';
    }, 300);
  }

  function hideBars() {
    // Reverse direction
    document.querySelectorAll('.pt-bar').forEach((b, i) => {
      b.style.transformOrigin = i % 2 === 0 ? 'right' : 'left';
      b.style.transform = 'scaleX(0)';
    });
    logoEl.style.opacity = '0';
    logoEl.style.transform = 'scale(0.6)';
    setTimeout(() => { overlay.style.pointerEvents = 'none'; }, 600);
  }

  function navigateTo(href) {
    showBars();
    setTimeout(() => { window.location.href = href; }, 700);
  }

  // Intercepter tous les liens internes
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (
      !href ||
      href.startsWith('#') ||
      href.startsWith('http') ||
      href.startsWith('https') ||
      href.startsWith('mailto') ||
      href.startsWith('tel') ||
      href.startsWith('javascript') ||
      link.target === '_blank' ||
      link.hasAttribute('data-no-transition')
    ) return;
    e.preventDefault();
    navigateTo(href);
  });

  // Entrée sur la page
  window.addEventListener('load', () => {
    // Prepare bars in closed state
    document.querySelectorAll('.pt-bar').forEach(b => {
      b.style.transition = 'none';
      b.style.transform = 'scaleX(1)';
    });
    logoEl.style.transition = 'none';
    logoEl.style.opacity = '1';
    logoEl.style.transform = 'scale(1)';
    overlay.style.pointerEvents = 'all';

    requestAnimationFrame(() => {
      setTimeout(() => {
        document.querySelectorAll('.pt-bar').forEach((b, i) => {
          b.style.transition = `transform 0.55s cubic-bezier(0.7,0,0.3,1) ${i * 0.07}s`;
          b.style.transformOrigin = i % 2 === 0 ? 'right' : 'left';
          b.style.transform = 'scaleX(0)';
        });
        logoEl.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        logoEl.style.opacity = '0';
        logoEl.style.transform = 'scale(0.6)';
        setTimeout(() => { overlay.style.pointerEvents = 'none'; }, 700);
      }, 80);
    });
  });

  window.addEventListener('pageshow', e => {
    if (e.persisted) hideBars();
  });
})();
