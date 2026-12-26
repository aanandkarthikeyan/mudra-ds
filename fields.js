/* Password strength: live score, rules that tick themselves off, plain words. Works on any [data-pwm]. */
{
const RULES = { len: v => v.length >= 12, num: v => /\d/.test(v), sym: v => /[^A-Za-z0-9\s]/.test(v), mix: v => /[a-z]/.test(v) && /[A-Z]/.test(v) };
const WORDS = ['Start typing', 'Too easy to guess', 'Getting there', 'Good', 'Strong'];
const read = root => {
  const input = root.querySelector('input'), v = input.value, on = Object.keys(RULES).filter(k => RULES[k](v));
  const score = !v ? 0 : v.length < 8 ? 1 : Math.max(1, on.length);
  root.dataset.score = score;
  root.querySelectorAll('[data-rule]').forEach(r => r.classList.toggle('on', on.includes(r.dataset.rule)));
  root.querySelectorAll('[data-pw-word]').forEach(w => { w.textContent = WORDS[score]; });
};
window.MudraFields = { mount: (el = document) => el.querySelectorAll('[data-pwm]').forEach(read) };
document.addEventListener('input', e => { const root = e.target.closest && e.target.closest('[data-pwm]'); if (root) read(root); });
}
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', () => MudraFields.mount()) : MudraFields.mount();
