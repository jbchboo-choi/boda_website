(() => {
    const file = location.pathname.split('/').pop() || 'index.html';
    const isEnglish = /(^|\/)en\//.test(location.pathname);
    const switcher = document.createElement('nav');
    switcher.className = 'language-switcher';
    switcher.setAttribute('aria-label', 'Language');
    const koreanHref = isEnglish ? `../${file}` : `./${file}`;
    const englishHref = isEnglish ? `./${file}` : `./en/${file}`;
    switcher.innerHTML = `<a href="${koreanHref}"${isEnglish ? '' : ' aria-current="page"'}>KR</a><i>/</i><a href="${englishHref}"${isEnglish ? ' aria-current="page"' : ''}>EN</a>`;
    document.body.appendChild(switcher);
})();
