(() => {
  const rootPath = (value) => {
    const base = (value || '').replace(/\/$/, '');
    return (path) => base ? `${base}/${path}` : path;
  };

  document.querySelectorAll('site-header').forEach((mount) => {
    const href = rootPath(mount.dataset.base);
    const page = mount.dataset.page || '';
    mount.outerHTML = `
<header class="site-header"><div class="wrap top"><a class="brand" href="${href('index.html')}"><span class="brand-mark">V</span>THE VOID <span>GUIDES</span></a><nav class="nav" aria-label="Primary"><a href="${href('index.html')}"${page === 'home' ? ' aria-current="page"' : ''}>Home</a><a href="${href('guides/index.html')}"${page === 'guides' ? ' aria-current="page"' : ''}>Guides</a><a href="${href('about/index.html')}"${page === 'sources' ? ' aria-current="page"' : ''}>Sources</a></nav></div></header>`;
  });

  document.querySelectorAll('site-footer').forEach((mount) => {
    const href = rootPath(mount.dataset.base);
    mount.outerHTML = `<footer class="footer"><div class="wrap">The Void Guides · <a href="${href('about/index.html')}">Sources and privacy</a> · <span data-year></span></div></footer>`;
  });

  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
})();