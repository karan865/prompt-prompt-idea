document.addEventListener('click', async (event) => {
  const btn = (event.target as HTMLElement | null)?.closest<HTMLButtonElement>('[data-native-share]');
  if (!btn) return;
  const title = btn.dataset.shareTitle || document.title;
  const url = btn.dataset.shareUrl || window.location.href;

  if (navigator.share) {
    try {
      await navigator.share({ title, url });
      return;
    } catch {
      // User cancelled or share failed; fall back silently
    }
  }
});
