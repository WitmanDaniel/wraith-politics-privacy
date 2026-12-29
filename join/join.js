const el = id => document.getElementById(id);
const es = navigator.language.toLowerCase().startsWith('es');
document.documentElement.lang = es ? 'es' : 'en';
const t = (a,b) => es ? a : b;
el('play').textContent = t('Ver en Google Play','View on Google Play');
const code = location.hash.slice(1).toUpperCase();
if (/^[A-HJ-NP-Z2-9]{8}$/.test(code)) {
  el('label').textContent = t('Código de sala','Room code');
  el('code').textContent = code;
  el('launch').textContent = t('Abrir WRAITH','Open WRAITH');
  el('launch').href = 'wraith://join/' + code;
  el('note').textContent = t('Confirma en el juego para entrar. Si no se abre, copia el código y pégalo en Jugar online › Internet › Unirse.', 'Confirm in the game to join. If it doesn’t open, copy the code into Play online › Internet › Join.');
  el('copy').textContent = t('Copiar código','Copy code');
  el('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(code);
      el('copy').textContent = t('Código copiado','Code copied');
    } catch {
      el('copy').textContent = t('Mantén pulsado el código para copiarlo','Press and hold the code to copy it');
    }
  };
  el('room').hidden = false;
} else {
  el('note').textContent = t('Abre el enlace completo que compartió tu compañero para entrar a su sala.', 'Open the full invitation link from your teammate to join their room.');
}
