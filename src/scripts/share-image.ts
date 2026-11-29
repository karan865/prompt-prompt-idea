/**
 * Per-image share for wishes cards.
 *
 * Browsers (especially iOS Safari) only allow navigator.share() while the user's tap is
 * still "active". Fetching the image after the click can take too long on slow networks,
 * so we:
 *   1. start downloading the image on pointerdown (before the click fires),
 *   2. share instantly from cache when it is ready,
 *   3. if the browser rejects the share because the tap expired, ask the user to tap again
 *      (the second tap shares instantly from cache),
 *   4. fall back to a WhatsApp text link (opened synchronously where possible).
 */

const fileCache = new Map<string, File>();
const pending = new Map<string, Promise<File | null>>();

function getShareButton(target: EventTarget | null): HTMLButtonElement | null {
  return (target as HTMLElement | null)?.closest<HTMLButtonElement>('[data-image-share]') ?? null;
}

function prefetch(fileUrl: string, filename: string): Promise<File | null> {
  const cached = fileCache.get(fileUrl);
  if (cached) return Promise.resolve(cached);
  const inFlight = pending.get(fileUrl);
  if (inFlight) return inFlight;

  const job = fetch(fileUrl)
    .then((res) => (res.ok ? res.blob() : null))
    .then((blob) => {
      if (!blob) return null;
      const file = new File([blob], filename, { type: blob.type || 'image/jpeg' });
      fileCache.set(fileUrl, file);
      return file;
    })
    .catch(() => null)
    .finally(() => pending.delete(fileUrl));

  pending.set(fileUrl, job);
  return job;
}

function showShareToast(message: string) {
  const toast = document.getElementById('global-toast');
  const live = document.getElementById('copy-live-region');
  if (live) live.textContent = message;
  if (!toast) return;
  const textEl = toast.querySelector('[data-toast-text]');
  if (textEl) textEl.textContent = message;
  toast.dataset.open = 'true';
  window.setTimeout(() => {
    toast.dataset.open = 'false';
  }, 2600);
}

function whatsappHref(text: string, url: string): string {
  return `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;
}

function openWhatsApp(text: string, url: string) {
  const win = window.open(whatsappHref(text, url), '_blank', 'noopener');
  if (!win) window.location.href = whatsappHref(text, url);
}

const canShareFiles = (file: File) =>
  typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] });

// Start downloading as early as possible (finger down / mouse down / keyboard focus).
const warm = (event: Event) => {
  const btn = getShareButton(event.target);
  if (!btn || typeof navigator.share !== 'function') return;
  const fileUrl = btn.dataset.shareFile;
  if (fileUrl) void prefetch(fileUrl, btn.dataset.shareFilename || 'greeting.jpg');
};
document.addEventListener('pointerdown', warm, { passive: true });
document.addEventListener('focusin', warm);

document.addEventListener('click', async (event) => {
  const btn = getShareButton(event.target);
  if (!btn) return;

  const fileUrl = btn.dataset.shareFile || '';
  const filename = btn.dataset.shareFilename || 'greeting.jpg';
  const text = btn.dataset.shareText || document.title;
  const url = btn.dataset.shareUrl || window.location.href;

  // No Web Share support (most desktop browsers): open WhatsApp right away, inside the tap.
  if (!fileUrl || typeof navigator.share !== 'function') {
    openWhatsApp(text, url);
    return;
  }

  // Already downloaded: share immediately while the tap is still active.
  const cached = fileCache.get(fileUrl);
  if (cached && canShareFiles(cached)) {
    try {
      await navigator.share({ files: [cached], text });
    } catch (err) {
      if (!(err instanceof Error && err.name === 'AbortError')) openWhatsApp(text, url);
    }
    return;
  }

  // Not ready yet: wait for the download, then try to share.
  btn.setAttribute('aria-busy', 'true');
  const file = await prefetch(fileUrl, filename);
  btn.removeAttribute('aria-busy');

  if (!file || !canShareFiles(file)) {
    // Browser can't share files: share the text + link instead (still the native sheet).
    try {
      await navigator.share({ text, url });
    } catch (err) {
      if (!(err instanceof Error && err.name === 'AbortError')) openWhatsApp(text, url);
    }
    return;
  }

  try {
    await navigator.share({ files: [file], text });
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') return;
    if (err instanceof Error && err.name === 'NotAllowedError') {
      // The tap "expired" while downloading. The image is cached now, so a second tap works instantly.
      showShareToast('Image ready, tap Share again');
      return;
    }
    openWhatsApp(text, url);
  }
});

export {};
