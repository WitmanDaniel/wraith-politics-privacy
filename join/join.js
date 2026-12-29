(() => {
  const el = id => document.getElementById(id);
  const valid = code => /^[A-HJ-NP-Z2-9]{8}$/.test(code);
  let code = '';
  function update() {
    const raw = location.hash.slice(1).toUpperCase();
    code = valid(raw) ? raw : '';
    el('room').hidden = !code;
    el('code-form').hidden = Boolean(code);
    el('code').textContent = code;
    el('entry-error').textContent = raw && !code ? window.ramsox.t('Este enlace no contiene un código válido. Pide una invitación nueva.', 'This link has an invalid code. Ask for a new invitation.') : '';
    el('status').textContent = '';
    if (code) el('launch').href = 'wraith://join/' + code;
    else el('launch').removeAttribute('href');
  }
  el('code-form').addEventListener('submit', event => {
    event.preventDefault();
    const candidate = el('entry').value.trim().toUpperCase();
    if (valid(candidate)) location.hash = candidate;
  });
  el('copy').addEventListener('click', async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      el('status').textContent = window.ramsox.t('Código copiado. Nos vemos abajo.', 'Code copied. See you down there.');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(el('code'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      el('status').textContent = window.ramsox.t('Mantén pulsado el código para copiarlo.', 'Press and hold the code to copy it.');
    }
  });
  window.addEventListener('hashchange', update);
  document.addEventListener('ramsox-language', update);
  update();
})();
