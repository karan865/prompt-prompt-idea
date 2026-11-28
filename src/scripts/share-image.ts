document.addEventListener('click', async (event) => {
  const btn = (event.target as HTMLElement | null)?.closest<HTMLButtonElement>('[data-image-share]');
  if (!btn) return;

  const fileUrl = btn.dataset.shareFile || '';
  const filename = btn.dataset.shareFilename || 'greeting.jpg';
  const text = btn.dataset.shareText || document.title;
  const url = btn.dataset.shareUrl || window.location.href;

  if (fileUrl && navigator.canShare) {
    try {
      const res = await fetch(fileUrl);
      if (res.ok) {
        const blob = await res.blob();
        const file = new File([blob], filename, { type: 'image/jpeg' });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], text });
          return;
        }
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
    }
  }

  window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, '_blank', 'noopener');
});
