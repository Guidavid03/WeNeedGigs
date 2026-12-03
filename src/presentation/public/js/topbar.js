// Apresentação (topbar behavior; interface support): hides the top bar while scrolling down and reveals it while scrolling up.
(() => {
  const topbar = document.querySelector('.topbar');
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
