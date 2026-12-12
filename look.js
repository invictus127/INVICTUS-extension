/* Applies the saved look instantly so the page does not flash the wrong theme. */
try {
  const l = JSON.parse(localStorage.getItem('inv_look') || 'null');
  if (l) {
    const r = document.documentElement;
    r.dataset.mode = l.mode === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : l.mode;
    r.dataset.tone = l.tone;
    r.style.setProperty('--zoom', l.size / 100);
  }
} catch (e) {}
