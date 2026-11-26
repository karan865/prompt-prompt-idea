document.addEventListener('click', (event) => {
  const btn = (event.target as HTMLElement | null)?.closest<HTMLButtonElement>('[data-rail-nav]');
  if (!btn) return;
  const railId = btn.dataset.railTarget;
  const dir = btn.dataset.railNav === 'prev' ? -1 : 1;
  if (!railId) return;
  const track = document.getElementById(railId);
  if (!track) return;
  const step = Math.max(280, Math.round(track.clientWidth * 0.72));
  track.scrollBy({ left: dir * step, behavior: 'smooth' });
});
