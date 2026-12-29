(() => {
  const allowed = new Set(['es', 'en']);
  let language = navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en';
  try { if (allowed.has(localStorage.getItem('ramsox-language'))) language = localStorage.getItem('ramsox-language'); } catch {}
  const apply = next => {
    language = next;
    document.documentElement.lang = next;
    document.querySelectorAll('[data-es][data-en]').forEach(el => {
      el.textContent = el.dataset[next];
    });
    document.querySelectorAll('[data-language]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === next)));
    document.dispatchEvent(new CustomEvent('ramsox-language', { detail: next }));
  };
  document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => {
    try { localStorage.setItem('ramsox-language', button.dataset.language); } catch {}
    apply(button.dataset.language);
  }));
  window.ramsox = { get language() { return language; }, t: (es, en) => language === 'es' ? es : en };
  apply(language);
  // Old policy links used the site's root. Keep their section bookmarks working.
  if (location.pathname === '/' && /^#(?:contenido|seccion-[0-9]+|condiciones-del-servicio|cooperativo-online|chat-de-voz|cosmeticos-clasificaciones)$/.test(location.hash)) {
    location.replace('/wraith/privacy/' + location.hash);
  }
})();
