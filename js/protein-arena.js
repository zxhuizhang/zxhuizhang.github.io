'use strict';
(() => {
  document.querySelectorAll('[data-arena]').forEach(arena => {
    const toggle = arena.querySelector('[data-arena-toggle]');
    const reset = arena.querySelector('[data-arena-reset]');
    function setRunning(running) {
      arena.classList.toggle('is-running', running);
      toggle.setAttribute('aria-pressed', String(running));
      toggle.textContent = running ? toggle.dataset.pause : toggle.dataset.play;
    }
    toggle.addEventListener('click', () => setRunning(!arena.classList.contains('is-running')));
    reset.addEventListener('click', () => {
      arena.classList.add('is-resetting');
      void arena.offsetWidth;
      arena.classList.remove('is-resetting');
      setRunning(true);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) setRunning(false);
    });
    // Start paused for everyone, including reduced-motion users.
    setRunning(false);
  });
})();
