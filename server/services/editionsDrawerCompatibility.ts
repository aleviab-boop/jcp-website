/** Preserve the original viewer while repairing a race between its scene and
 * drawer close timers: a visible drawer can lose `is-open` and its active pane.
 */
export const editionsDrawerCompatibility = `(function () {
  function install() {
    var wrap = document.querySelector('.model-drawer-wrap');
    if (!wrap || wrap.dataset.restorationGuard === 'true') return;
    wrap.dataset.restorationGuard = 'true';
    var requestedModel = null;
    var pending = false;
    function synchronize() {
      pending = false;
      if (wrap.getAttribute('aria-hidden') === 'true') return;
      if (!wrap.classList.contains('is-visible') && !wrap.classList.contains('is-open')) return;
      var highlighted = document.querySelector('.hud-nav [data-section].highlighted');
      var model = requestedModel || (highlighted && (highlighted.getAttribute('data-model-target') || highlighted.getAttribute('data-section')));
      var panels = Array.from(wrap.querySelectorAll('.modal-wrapper'));
      var matching = panels.find(function (panel) { return panel.getAttribute('data-model') === model; });
      if (!matching) matching = panels.find(function (panel) { return panel.classList.contains('is-active'); });
      if (!matching) return;
      if (wrap.classList.contains('is-closing')) wrap.classList.remove('is-closing');
      if (!wrap.classList.contains('is-open')) wrap.classList.add('is-open');
      panels.forEach(function (panel) {
        var shouldBeActive = panel === matching;
        if (panel.classList.contains('is-active') !== shouldBeActive) panel.classList.toggle('is-active', shouldBeActive);
      });
    }
    function queue() {
      if (pending) return;
      pending = true;
      requestAnimationFrame(synchronize);
    }
    document.addEventListener('click', function (event) {
      var control = event.target.closest('[data-section], .mobile-point');
      if (control) requestedModel = control.getAttribute('data-model-target') || control.getAttribute('data-section') || control.getAttribute('data-model');
      if (event.target.closest('.close-btn-link, #backBtn')) requestedModel = null;
    }, true);
    new MutationObserver(queue).observe(wrap, { attributes: true, attributeFilter: ['class', 'aria-hidden'] });
    queue();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, { once: true });
  else install();
})();`;
