interface LightboxItem {
  src: string;
  alt: string;
  title: string;
  prompt: string;
  model: string;
  download: string;
  filename: string;
}

const dialog = document.getElementById('gallery-lightbox') as HTMLDialogElement | null;

if (dialog) {
  const imgEl = dialog.querySelector<HTMLImageElement>('[data-lb-img]');
  const titleEl = dialog.querySelector<HTMLElement>('[data-lb-title]');
  const promptWrap = dialog.querySelector<HTMLElement>('[data-lb-prompt-wrap]');
  const promptEl = dialog.querySelector<HTMLElement>('[data-lb-prompt]');
  const modelEl = dialog.querySelector<HTMLElement>('[data-lb-model]');
  const counterEl = dialog.querySelector<HTMLElement>('[data-lb-counter]');
  const copyBtn = dialog.querySelector<HTMLButtonElement>('[data-lb-copy]');
  const downloadEl = dialog.querySelector<HTMLAnchorElement>('[data-lb-download]');
  const prevBtn = dialog.querySelector<HTMLButtonElement>('[data-lb-prev]');
  const nextBtn = dialog.querySelector<HTMLButtonElement>('[data-lb-next]');
  const closeBtn = dialog.querySelector<HTMLButtonElement>('[data-lb-close]');

  let items: LightboxItem[] = [];
  let currentIndex = 0;
  let lastTrigger: HTMLElement | null = null;
  let pointerStartX = 0;

  function collectItems() {
    const triggers = Array.from(document.querySelectorAll<HTMLElement>('[data-lightbox-trigger]'));
    items = triggers.map((el) => ({
      src: el.dataset.lbSrc || '',
      alt: el.dataset.lbAlt || '',
      title: el.dataset.lbTitle || '',
      prompt: el.dataset.lbPrompt || '',
      model: el.dataset.lbModel || '',
      download: el.dataset.lbDownload || '',
      filename: el.dataset.lbFilename || 'photo-prompt-ideas.jpg',
    }));
    return triggers;
  }

  function render(index: number) {
    if (!items.length) return;
    currentIndex = (index + items.length) % items.length;
    const item = items[currentIndex];

    if (imgEl) {
      imgEl.src = item.src;
      imgEl.alt = item.alt;
    }
    if (titleEl) {
      titleEl.textContent = item.title || item.alt;
    }
    if (counterEl) {
      counterEl.textContent = `${currentIndex + 1} / ${items.length}`;
    }
    if (modelEl) {
      modelEl.textContent = item.model ? item.model.toUpperCase() : '';
      modelEl.hidden = !item.model;
    }
    if (promptWrap && promptEl && copyBtn) {
      if (item.prompt) {
        promptWrap.hidden = false;
        promptEl.textContent = item.prompt;
        copyBtn.hidden = false;
        copyBtn.dataset.copyText = item.prompt;
        copyBtn.dataset.copied = 'false';
        const label = copyBtn.querySelector<HTMLElement>('[data-copy-label]');
        if (label) label.textContent = 'Copy prompt';
      } else {
        promptWrap.hidden = true;
        copyBtn.hidden = true;
      }
    }
    if (downloadEl) {
      if (item.download) {
        downloadEl.hidden = false;
        downloadEl.href = item.download;
        downloadEl.setAttribute('download', item.filename);
      } else {
        downloadEl.hidden = true;
      }
    }
  }

  document.addEventListener('click', (event) => {
    const trigger = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-lightbox-trigger]');
    if (!trigger) return;
    event.preventDefault();
    const triggers = collectItems();
    const idx = triggers.indexOf(trigger);
    lastTrigger = trigger;
    render(idx >= 0 ? idx : 0);
    if (!dialog.open) dialog.showModal();
  });

  prevBtn?.addEventListener('click', () => render(currentIndex - 1));
  nextBtn?.addEventListener('click', () => render(currentIndex + 1));
  closeBtn?.addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      render(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      render(currentIndex + 1);
    }
  });

  dialog.addEventListener('pointerdown', (event) => {
    pointerStartX = event.clientX;
  });

  dialog.addEventListener('pointerup', (event) => {
    const deltaX = event.clientX - pointerStartX;
    if (Math.abs(deltaX) > 48) {
      if (deltaX > 0) render(currentIndex - 1);
      else render(currentIndex + 1);
    }
  });

  dialog.addEventListener('close', () => {
    lastTrigger?.focus();
    lastTrigger = null;
  });
}
