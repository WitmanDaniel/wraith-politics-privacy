(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const scene = document.querySelector('[data-menu-background]');
  const mark = document.querySelector('[data-studio-mark]');
  const scenes = new Image();
  const logo = new Image();
  let sceneReady = false, logoReady = false;
  let onScreen = true, timer;
  const context = scene?.getContext('2d', { alpha: false });
  const ink = mark?.getContext('2d');
  function render() {
    const tick = reduced.matches ? 0 : Math.floor(performance.now() / 270);
    if (context && sceneReady) {
      context.imageSmoothingEnabled = false;
      context.fillStyle = "#000";
      context.fillRect(0, 0, 480, 270);
      const frame = tick % 24;
      context.drawImage(scenes, (frame % 6) * 480, Math.floor(frame / 6) * 270, 480, 270, 0, 0, 480, 270);
    }
    if (!ink || !logoReady) return;
    ink.imageSmoothingEnabled = false;
    ink.clearRect(0, 0, 344, 64);
    ink.drawImage(logo, 0, 0);
    if (reduced.matches) return;
    ink.clearRect(34, 18, 96, 28);
    ink.clearRect(194, 18, 112, 28);
    for (const [start, count] of [[36, 6], [196, 7]]) {
      for (let i = 0; i < count; i++) {
        const dy = Math.round(Math.sin(tick * 1.4 + i * 2.45 + start) * .9);
        ink.drawImage(logo, start + i * 16 - 1, 18, 16, 28, start + i * 16 - 1, 18 + dy, 16, 28);
      }
    }
    if (tick % 24 === 10 || tick % 24 === 11) {
      ink.fillStyle = '#000';
      ink.fillRect(7, 22, 25, 20);
      ink.fillRect(312, 22, 25, 20);
      ink.strokeStyle = '#fff';
      ink.lineWidth = 1;
      for (const x of [19, 324]) {
        ink.beginPath();
        ink.moveTo(x - 10, 33);
        ink.lineTo(x - 5, 37);
        ink.lineTo(x + 5, 37);
        ink.lineTo(x + 10, 33);
        ink.stroke();
      }
    }
  }
  function resume() {
    clearTimeout(timer);
    render();
    if (reduced.matches || document.hidden || !onScreen) return;
    timer = setTimeout(resume, 270);
  }
  if (scene) {
    scenes.onload = () => { sceneReady = true; resume(); };
    scenes.src = '/assets/menu-frames.png';
  }
  if (mark) {
    logo.onload = () => {
      logoReady = true;
      mark.hidden = false;
      const fallback = mark.previousElementSibling;
      if (fallback) fallback.hidden = true;
      resume();
    };
    logo.src = '/assets/studio.png';
  }
  if ('IntersectionObserver' in window && (scene || mark)) {
    new IntersectionObserver(entries => {
      onScreen = entries.some(entry => entry.isIntersecting);
      resume();
    }).observe(document.querySelector('.studio-hero, .game-hero'));
  }
  document.addEventListener('visibilitychange', resume);
  reduced.addEventListener('change', resume);
})();
