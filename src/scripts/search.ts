interface PagefindResultData {
  url: string;
  meta?: { title?: string; image?: string };
  excerpt?: string;
}

interface PagefindModule {
  init?: () => Promise<void>;
  search: (query: string) => Promise<{
    results: Array<{ data: () => Promise<PagefindResultData> }>;
  }>;
}

const modal = document.getElementById('search-modal') as HTMLDialogElement | null;
const input = document.getElementById('search-modal-input') as HTMLInputElement | null;
const resultsContainer = document.getElementById('search-modal-results') as HTMLElement | null;
const statusEl = document.getElementById('search-modal-status') as HTMLElement | null;
const closeBtn = modal?.querySelector<HTMLButtonElement>('[data-search-close]');

let pagefind: PagefindModule | null = null;
let loadAttempted = false;
let debounceId: number | undefined;
let lastFocused: HTMLElement | null = null;

async function ensurePagefind(): Promise<PagefindModule | null> {
  if (pagefind) return pagefind;
  if (loadAttempted) return null;
  loadAttempted = true;
  try {
    const pfPath = '/pagefind/pagefind.js';
    const mod = (await import(/* @vite-ignore */ pfPath)) as PagefindModule;
    if (mod.init) await mod.init();
    pagefind = mod;
    return pagefind;
  } catch {
    return null;
  }
}

function escapeHtml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

async function runSearch(query: string) {
  if (!resultsContainer || !statusEl) return;
  const trimmed = query.trim();
  if (!trimmed) {
    statusEl.textContent = 'Type a keyword like "couple", "good morning", "maternity", or "passport".';
    resultsContainer.innerHTML = '';
    return;
  }

  const pf = await ensurePagefind();
  if (!pf) {
    statusEl.textContent = 'Search index is generated on production builds (npm run build). Try browsing hubs below or open /search/.';
    resultsContainer.innerHTML = '';
    return;
  }

  statusEl.textContent = 'Searching...';
  const search = await pf.search(trimmed);
  const top = search.results.slice(0, 8);

  if (!top.length) {
    statusEl.textContent = `No matches found for "${trimmed}".`;
    resultsContainer.innerHTML = '';
    return;
  }

  const items = await Promise.all(top.map((r) => r.data()));
  statusEl.textContent = `${search.results.length} result${search.results.length === 1 ? '' : 's'}`;

  resultsContainer.innerHTML = items
    .map(
      (item) => `
      <a href="${escapeHtml(item.url)}" class="group block rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-3.5 transition hover:border-brand-500">
        <div class="font-display text-base font-semibold text-[var(--text)] group-hover:text-[var(--link)]">
          ${escapeHtml(item.meta?.title || item.url)}
        </div>
        ${item.excerpt ? `<p class="mt-1 line-clamp-2 text-sm text-[var(--text-muted)]">${item.excerpt}</p>` : ''}
      </a>
    `,
    )
    .join('');
}

function openSearchModal(prefill = '') {
  if (!modal) return;
  lastFocused = document.activeElement as HTMLElement | null;
  if (!modal.open) modal.showModal();
  if (input) {
    if (prefill) input.value = prefill;
    input.focus();
    input.select();
    if (input.value) void runSearch(input.value);
  }
  void ensurePagefind();
}

document.addEventListener('click', (event) => {
  const trigger = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-open-search]');
  if (!trigger) return;
  event.preventDefault();
  openSearchModal(trigger.dataset.searchQuery || '');
});

closeBtn?.addEventListener('click', () => modal?.close());
modal?.addEventListener('click', (event) => {
  if (event.target === modal) modal.close();
});
modal?.addEventListener('close', () => {
  lastFocused?.focus();
  lastFocused = null;
});

input?.addEventListener('input', () => {
  window.clearTimeout(debounceId);
  debounceId = window.setTimeout(() => {
    void runSearch(input.value);
  }, 160);
});

document.addEventListener('keydown', (event) => {
  const target = event.target as HTMLElement | null;
  const isTyping =
    target?.tagName === 'INPUT' ||
    target?.tagName === 'TEXTAREA' ||
    target?.isContentEditable;

  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    openSearchModal();
    return;
  }

  if (event.key === '/' && !isTyping && !modal?.open) {
    event.preventDefault();
    openSearchModal();
  }
});
