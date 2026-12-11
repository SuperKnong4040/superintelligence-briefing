/* Interactive reading filter & progress tracker for Superintelligence Insider Briefing */
(function () {
  const filterButtons = Array.from(document.querySelectorAll('[data-filter-mode]'));
  const issueGrids = Array.from(document.querySelectorAll('.issue-grid'));
  const statusEl = document.getElementById('filter-status');
  const progressFill = document.getElementById('progress-fill');
  const stickyBar = document.querySelector('.sticky-cta-bar');
  const footerCard = document.querySelector('.footer-cta-card');
  let footerVisible = false;

  const LABELS = {
    all: 'กำลังแสดงทั้งข้อกังวลและแนวทางป้องกันครบทั้ง 7 ประเด็น',
    concern: 'กำลังโฟกัสเฉพาะข้อกังวลจากมุมมองคนวงใน (7 ประเด็น)',
    safeguard: 'กำลังโฟกัสเฉพาะแนวทางป้องกันและรับมือ (7 ประเด็น)'
  };

  function applyFilter(mode) {
    filterButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.filterMode === mode));
    });

    issueGrids.forEach((grid) => {
      const concern = grid.querySelector('[data-panel="concern"]');
      const safeguard = grid.querySelector('[data-panel="safeguard"]');
      if (concern) concern.hidden = mode === 'safeguard';
      if (safeguard) safeguard.hidden = mode === 'concern';
      grid.dataset.singleColumn = mode === 'all' ? 'false' : 'true';
    });

    if (statusEl) {
      statusEl.textContent = LABELS[mode] || LABELS.all;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filterMode || 'all'));
  });

  function updateReadingProgress() {
    if (progressFill) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
      progressFill.style.inlineSize = pct.toFixed(1) + '%';
    }
    if (stickyBar) {
      stickyBar.classList.toggle('is-visible', window.scrollY > 480 && !footerVisible);
    }
  }

  if (footerCard && 'IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      footerVisible = entries.some((entry) => entry.isIntersecting);
      updateReadingProgress();
    }, { threshold: 0.1 }).observe(footerCard);
  }

  window.addEventListener('scroll', updateReadingProgress, { passive: true });
  updateReadingProgress();

  const printBtn = document.getElementById('print-briefing-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }
})();
