import './assets/css/styles.css'

// Featured projects on the portfolio page: turns the row of links into tabs
const rack = document.querySelector<HTMLElement>('[data-rack]');

if (rack) {
  const tabs = [...rack.querySelectorAll<HTMLAnchorElement>('.pane')];
  const panels = tabs.map((tab) => document.getElementById(tab.hash.slice(1))!);

  const select = (index: number) => {
    tabs.forEach((tab, i) => {
      const open = i === index;
      tab.setAttribute('aria-selected', String(open));
      tab.tabIndex = open ? 0 : -1;
      panels[i].toggleAttribute('data-closed', !open);
    });
  };

  rack.setAttribute('role', 'tablist');
  rack.setAttribute('aria-label', 'Featured projects');

  tabs.forEach((tab, i) => {
    tab.id = `${panels[i].id}-tab`;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[i].id);
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', tab.id);

    tab.addEventListener('click', (event) => {
      event.preventDefault();
      select(i);
    });

    // Wait a moment before switching, so crossing a window on the way to a link doesn't change it
    let timer = 0;
    tab.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') timer = window.setTimeout(() => select(i), 120);
    });
    tab.addEventListener('pointerleave', () => window.clearTimeout(timer));

    tab.addEventListener('keydown', (event) => {
      const last = tabs.length - 1;
      const next: Record<string, number> = {
        ArrowRight: i === last ? 0 : i + 1,
        ArrowDown: i === last ? 0 : i + 1,
        ArrowLeft: i === 0 ? last : i - 1,
        ArrowUp: i === 0 ? last : i - 1,
        Home: 0,
        End: last,
        ' ': i,
      };
      if (!(event.key in next)) return;
      event.preventDefault();
      select(next[event.key]);
      tabs[next[event.key]].focus();
    });
  });

  select(0);
}
