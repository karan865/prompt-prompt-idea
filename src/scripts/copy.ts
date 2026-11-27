let toastTimer: number | undefined;

function showToast(message: string) {
  const toast = document.getElementById('global-toast');
  const live = document.getElementById('copy-live-region');
  if (live) {
    live.textContent = message;
  }
  if (!toast) return;
  const textEl = toast.querySelector('[data-toast-text]');
  if (textEl) textEl.textContent = message;
  toast.dataset.open = 'true';
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.dataset.open = 'false';
  }, 2200);
}

async function copyString(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

document.addEventListener('click', async (event) => {
  const target = event.target as HTMLElement | null;
  const btn = target?.closest<HTMLButtonElement>('[data-copy-btn]');
  if (!btn) return;

  let text = btn.dataset.copyText ?? '';
  if (!text && btn.dataset.copyUrl !== undefined) {
    text = window.location.href;
  }
  if (!text && btn.dataset.copyTarget) {
    const el = document.getElementById(btn.dataset.copyTarget);
    const raw =
      el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement
        ? el.value
        : el?.textContent;
    text = raw?.trim() ?? '';
  }
  if (!text) return;

  const ok = await copyString(text);
  if (!ok) return;

  const defaultLabel = btn.dataset.defaultLabel ?? 'Copy prompt';
  const copiedLabel = btn.dataset.copiedLabel ?? 'Copied!';
  const labelEl = btn.querySelector<HTMLElement>('[data-copy-label]');

  btn.dataset.copied = 'true';
  if (labelEl) labelEl.textContent = copiedLabel;
  showToast(btn.dataset.toastMessage ?? 'Copied to clipboard');

  const prevTimer = Number(btn.dataset.timerId || 0);
  if (prevTimer) window.clearTimeout(prevTimer);

  const timerId = window.setTimeout(() => {
    btn.dataset.copied = 'false';
    if (labelEl) labelEl.textContent = defaultLabel;
  }, 2000);
  btn.dataset.timerId = String(timerId);
});
