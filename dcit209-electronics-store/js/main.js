(function () {
  const navToggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-primary-nav]');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  const searchToggle = document.querySelector('[data-search-toggle]');
  const searchPanel = document.querySelector('[data-search-panel]');
  if (searchToggle && searchPanel) {
    searchToggle.addEventListener('click', () => {
      const hidden = searchPanel.hasAttribute('hidden');
      if (hidden) {
        searchPanel.removeAttribute('hidden');
        searchPanel.querySelector('input')?.focus();
      } else {
        searchPanel.setAttribute('hidden', '');
      }
      searchToggle.setAttribute('aria-expanded', String(hidden));
    });
  }

  const contrastToggle = document.querySelector('[data-contrast-toggle]');
  const savedContrast = localStorage.getItem('ino-electronics-contrast');
  if (savedContrast === 'on') document.body.classList.add('high-contrast');
  if (contrastToggle) {
    contrastToggle.addEventListener('click', () => {
      document.body.classList.toggle('high-contrast');
      localStorage.setItem('ino-electronics-contrast', document.body.classList.contains('high-contrast') ? 'on' : 'off');
    });
  }

  const productSearch = document.querySelector('[data-product-search]');
  const productCards = Array.from(document.querySelectorAll('[data-product-card]'));
  if (productSearch && productCards.length) {
    productSearch.addEventListener('input', () => {
      const query = productSearch.value.toLowerCase().trim();
      productCards.forEach((card) => {
        const text = card.textContent.toLowerCase();
        card.hidden = query && !text.includes(query);
      });
    });
  }

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
  // Helps muted background videos start in browsers that delay autoplay until scripts run.
  document.querySelectorAll('video[autoplay]').forEach((video) => {
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => { /* Browser may block autoplay; poster image remains visible. */ });
    }
  });

})();
