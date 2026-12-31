// Shared HTML, added to each page by the plugin in vite.config.js.
// Pages use them as comments: <!-- @header about -->

const pages = [
  ['portfolio', '/portfolio'],
  ['about', '/about'],
  ['resume', '/resume'],
  ['linkedin', 'https://linkedin.com/in/likens'],
  ['github', 'https://github.com/likens'],
];

const navLinks = (current) =>
  pages
    .filter(([name]) => name !== current)
    .map(([name, href]) => `<li><a class="fill-link nav-link" href="${href}"><span>${name}</span></a></li>`)
    .join('\n');

const arrow = () =>
  '<svg class="h-[1.1em] w-[1.1em] flex-none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';

// The logo links home and the current page follows it: calebLIKENS // Portfolio.
// The resume's main heading is the name in the resume itself, so its page name isn't one.
const header = (current) => {
  const tag = current === 'resume' ? 'p' : 'h1';
  return `
<a class="skip-link" href="#main">Skip to main content</a>
<header class="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 px-gutter pt-10 print:hidden">
  <div class="flex flex-wrap items-baseline gap-x-[.3em] text-[clamp(1.5rem,1rem+2.4vw,2rem)] font-bold leading-none tracking-tightest">
    <a class="inline-flex min-h-11 items-baseline" href="/"><span>caleb</span> <span class="text-[1.25em] leading-[.95]">LIKENS</span></a>
    <${tag} class="flex gap-x-[.24em]"><span aria-hidden="true">//</span>${current}</${tag}>
  </div>
  <nav aria-label="Main">
    <ul class="-mx-1 flex flex-wrap gap-x-[clamp(.125rem,1.95vw,1.75rem)] text-[1.375rem] tracking-[-.06em]">
${navLinks(current)}
    </ul>
  </nav>
</header>`;
};

const footer = (current) => `
<footer class="flex flex-wrap items-center justify-between gap-6 px-gutter pb-16 pt-14 text-[1.375rem] tracking-[-.06em] print:hidden">
  <a class="fill-link nav-link -mx-1" href="/"><span>caleb LIKENS</span></a>
  <nav aria-label="Footer">
    <ul class="-mx-1 flex flex-wrap gap-x-[clamp(.125rem,1.95vw,1.75rem)]">
${navLinks(current)}
    </ul>
  </nav>
</footer>`;

const title = (text) =>
  `<h2 class="section-title"><span><span aria-hidden="true">// </span>${text}</span></h2>`;

// One slash per website. The zero-width spaces let the row wrap.
const slashes = (count) =>
  `<p class="min-w-0 text-[1.625rem] font-bold leading-[.95] tracking-[.02em]" aria-hidden="true">${'/&#8203;'.repeat(Number(count))}</p>`;

// Tags for link previews. The description comes from the page itself.
// Each page has its own 1200 x 630 image in public/img/share.
const share = (name, html) => {
  const url = `https://likens.dev/${name === 'home' ? '' : name}`;
  const image = `https://likens.dev/img/share/${name}.png`;
  const [, description] = html.match(/<meta name="description" content="([^"]+)">/);
  const [, title] = html.match(/<title>([^<]+)<\/title>/);
  return `<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Caleb Likens">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${name === 'home' ? 'calebLIKENS' : name} in large type across two white slashes">
<meta name="twitter:card" content="summary_large_image">`;
};

const partials = { arrow, header, footer, title, slashes, share };

export const htmlPartials = () => ({
  name: 'html-partials',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) =>
      html.replace(/<!-- @(\w+)(?: (.+?))? -->/g, (_, name, value = '') => {
        if (!partials[name]) throw new Error(`Unknown partial: ${name}`);
        return partials[name](value, html);
      }),
  },
});
