// Apresentação (topbar behavior; interface support): hides the top bar while scrolling down and reveals it while scrolling up.
(() => {
  const topbar = document.querySelector('.topbar');
  const menuButton = document.querySelector('.sidebar-toggle');
  const sidebar = document.querySelector('.sidebar');
  const sidebarOverlay = document.querySelector('.sidebar-overlay');

  if (menuButton && sidebar && sidebarOverlay) {
    const mobileSidebar = window.matchMedia('(max-width: 620px)');
    const closeSidebar = () => {
      document.body.classList.remove('sidebar-open');
      menuButton.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menu');
      sidebar.inert = mobileSidebar.matches;
      sidebar.setAttribute('aria-hidden', String(mobileSidebar.matches));
    };

    menuButton.addEventListener('click', () => {
      const isOpen = document.body.classList.toggle('sidebar-open');
      menuButton.classList.toggle('is-open', isOpen);
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
      sidebar.inert = !isOpen && mobileSidebar.matches;
      sidebar.setAttribute('aria-hidden', String(!isOpen && mobileSidebar.matches));
    });

    sidebarOverlay.addEventListener('click', () => {
      closeSidebar();
      menuButton.focus();
    });
    sidebar.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeSidebar));
    menuButton.addEventListener('click', () => {
      if (document.body.classList.contains('sidebar-open')) {
        sidebar.querySelector('a')?.focus();
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && document.body.classList.contains('sidebar-open')) {
        closeSidebar();
        menuButton.focus();
      }
    });
    mobileSidebar.addEventListener('change', closeSidebar);
    closeSidebar();
  }

  if (!topbar) return;

  let previousY = window.scrollY;
  let lastDirection = 0;
  let directionDistance = 0;

  window.addEventListener('scroll', () => {
    const currentY = window.scrollY;
    const delta = currentY - previousY;
    previousY = currentY;

    if (currentY < 72) {
      topbar.classList.remove('is-hidden');
      lastDirection = 0;
      directionDistance = 0;
      return;
    }

    const direction = Math.sign(delta);
    if (direction === 0) return;
    if (direction === lastDirection) directionDistance += Math.abs(delta);
    else {
      lastDirection = direction;
      directionDistance = Math.abs(delta);
    }

    if (directionDistance >= 8) {
      topbar.classList.toggle('is-hidden', direction > 0);
      directionDistance = 0;
    }
  }, { passive: true });
})();
