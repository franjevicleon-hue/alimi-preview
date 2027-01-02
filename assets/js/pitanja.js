/* Owner's questions, used only on the preview. Answers stay in this browser until the owner sends them. */
(() => {
  'use strict';
  const KEY = 'alimi-pitanja-2';
  const form = document.getElementById('ask');
  const status = document.getElementById('ask-status');
  const store = {
    get() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } },
    set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* private mode: answers just aren't remembered */ } }
  };
  const saved = store.get();
  for (const el of form.elements) {
    if (!el.name || !(el.name in saved)) continue;
    if (el.type === 'radio') el.checked = el.value === saved[el.name];
    else el.value = saved[el.name];
  }
  form.addEventListener('input', () => store.set(Object.fromEntries(new FormData(form))));

  function answers() {
    const lines = [];
    form.querySelectorAll('.ask-q').forEach((box, i) => {
      const pick = box.querySelector('input[type="radio"]:checked');
      const note = box.querySelector('input[type="text"]').value.trim();
      const a = [pick && pick.value, note].filter(Boolean).join('. ');
      if (a) lines.push((i + 1) + '. ' + box.dataset.q + '\n' + a);
    });
    return lines;
  }
  function text() {
    const a = answers();
    if (!a.length) { status.className = 'form-status bad'; status.textContent = 'Još nema odgovora. Dodirni barem jedan.'; return ''; }
    status.className = 'form-status'; status.textContent = '';
    return 'Odgovori za stranicu:\n\n' + a.join('\n\n');
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const s = text();
    if (s) window.open('https://wa.me/?text=' + encodeURIComponent(s), '_blank', 'noopener');
  });
  document.getElementById('ask-copy').addEventListener('click', async () => {
    const s = text();
    if (!s) return;
    try { await navigator.clipboard.writeText(s); status.className = 'form-status ok'; status.textContent = 'Kopirano. Zalijepi u poruku.'; }
    catch (e) { status.className = 'form-status bad'; status.textContent = 'Kopiranje nije uspjelo. Pošalji WhatsAppom.'; }
  });
})();
