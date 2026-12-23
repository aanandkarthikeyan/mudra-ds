/* Mudra behaviours: small, dependency-free, works on any markup that uses mudra.css.
   Theme: set data-mode="light" or "dark" on <html>. */
(() => {
  const on = (type, fn) => document.addEventListener(type, fn);
  const shut = keep => document.querySelectorAll('.pop-wrap.open').forEach(w => {
    if (w !== keep) { w.classList.remove('open'); w.querySelector('[data-pop]')?.setAttribute('aria-expanded', 'false'); }
  });
  const paint = r => { const min = +r.min || 0, max = +r.max || 100; r.style.setProperty('--p', (r.value - min) / (max - min) * 100 + '%'); };

  on('click', e => {
    const hit = s => e.target.closest?.(s);
    let el;
    if ((el = hit('[data-pop]'))) {                                   // menu, select, popover
      const w = el.closest('.pop-wrap'), open = !w.classList.contains('open');
      shut(w); w.classList.toggle('open', open); el.setAttribute('aria-expanded', open);
    } else if (!hit('.pop-wrap')) shut();
    if ((el = hit('.pop-wrap[data-select] .mi')) && !el.disabled) {   // pick an option
      const w = el.closest('.pop-wrap'), out = w.querySelector('[data-val]');
      w.querySelectorAll('.mi').forEach(m => m.classList.toggle('sel', m === el));
      if (out) out.textContent = (el.querySelector('.mt') || el).textContent.trim();
      shut();
      w.dispatchEvent(new CustomEvent('mudra:select', { bubbles: true, detail: { value: el.dataset.value ?? el.textContent.trim() } }));
    }
    if ((el = hit('.tabs button, .seg button')) && !el.disabled) {    // tabs and segmented control
      [...el.parentNode.children].forEach(b => {
        b.classList.toggle('on', b === el);
        if (b.getAttribute('role') === 'tab') {
          b.setAttribute('aria-selected', b === el);
          const panel = document.getElementById(b.getAttribute('aria-controls'));
          if (panel) panel.hidden = b !== el;
        }
      });
    }
    if ((el = hit('.stepper button'))) {                              // number stepper
      const i = el.parentNode.querySelector('input'), step = +i.step || 1;
      const v = (+i.value || 0) + (el.dataset.d === '-' ? -step : step);
      i.value = Math.max(i.min === '' ? -Infinity : +i.min, Math.min(i.max === '' ? Infinity : +i.max, v));
      i.dispatchEvent(new Event('input', { bubbles: true }));
    }
    if ((el = hit('[data-eye]'))) {                                   // show or hide a password
      const i = el.parentNode.querySelector('input'), show = i.type === 'password';
      i.type = show ? 'text' : 'password'; el.setAttribute('aria-pressed', show);
    }
    if ((el = hit('[data-dismiss], .alert .x, .ann .x'))) el.closest('.alert, .ann, .ban, .toast')?.remove();
    if ((el = hit('[data-dialog]'))) document.getElementById(el.dataset.dialog)?.showModal();   // native <dialog>
    if ((el = hit('dialog [data-close]'))) el.closest('dialog').close();
  });

  on('input', e => {
    const t = e.target;
    if (t.matches('.slider input[type=range]')) paint(t);
    if (t.matches('.otp input')) {
      t.value = t.value.replace(/\D/g, '').slice(-1);
      const all = [...t.closest('.otp').querySelectorAll('input')];
      if (t.value) all[all.indexOf(t) + 1]?.focus();
    }
  });
  on('paste', e => {
    const box = e.target.closest?.('.otp'); if (!box) return;
    e.preventDefault();
    const digits = e.clipboardData.getData('text').replace(/\D/g, ''), all = [...box.querySelectorAll('input')];
    all.forEach((i, n) => { i.value = digits[n] || ''; });
    all[Math.min(digits.length, all.length) - 1]?.focus();
  });
  on('keydown', e => {
    if (e.key === 'Escape') shut();
    const t = e.target;
    if (e.key === 'Backspace' && t.matches?.('.otp input') && !t.value) {
      const all = [...t.closest('.otp').querySelectorAll('input')]; all[all.indexOf(t) - 1]?.focus();
    }
  });
  const start = () => document.querySelectorAll('.slider input[type=range]').forEach(paint);
  document.readyState === 'loading' ? on('DOMContentLoaded', start) : start();
})();
