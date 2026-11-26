const tocLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-toc-link]'));
if (tocLinks.length && 'IntersectionObserver' in window) {
  const headingMap = new Map<string, HTMLAnchorElement[]>();
  for (const link of tocLinks) {
    const id = link.getAttribute('href')?.replace(/^#/, '');
    if (!id) continue;
    const list = headingMap.get(id) ?? [];
    list.push(link);
    headingMap.set(id, list);
  }

  const headings = Array.from(headingMap.keys())
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => Boolean(el));

  let activeId = '';

  const setActive = (id: string) => {
    if (activeId === id) return;
    activeId = id;
    for (const link of tocLinks) {
      link.dataset.active = 'false';
    }
    const matches = headingMap.get(id) ?? [];
    for (const link of matches) {
      link.dataset.active = 'true';
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
          break;
        }
      }
    },
    { rootMargin: '-96px 0px -68% 0px', threshold: 0 },
  );

  for (const h of headings) observer.observe(h);
}
