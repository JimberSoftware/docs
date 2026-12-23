// Loaded only by the multilingual build, before Docsify initializes.
(() => {
    const { languages, labels } = JSON.parse(document.getElementById('docs-locales').textContent);
    const language = document.documentElement.lang;
    const config = window.$docsify;
    const base = config.basePath;
    const root = base.slice(0, -language.length - 1);
    const label = text => labels[text] ?? text;
    // Remove the temporary position before Docsify builds links for the destination.
    const position = new URLSearchParams(location.hash.split('?')[1]).get('section');
    if (position) history.replaceState(history.state, '', location.hash.split('?')[0]);

    // Translate the fixed interface, including the toolbar template, never the article.
    function translate(root) {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
            const node = walker.currentNode;
            const key = node.data.trim();
            if (labels[key]) node.data = node.data.replace(key, labels[key]);
        }
        for (const element of root.querySelectorAll('[aria-label], [title]')) {
            for (const attr of ['aria-label', 'title']) {
                if (element.hasAttribute(attr)) element.setAttribute(attr, label(element.getAttribute(attr)));
            }
        }
    }

    config.labels = labels;
    document.title = label(document.title);
    for (const element of document.querySelectorAll('.docs-header, #docs-home, #guides')) translate(element);
    translate(document.getElementById('article-tools').content);
    const selector = document.getElementById('docs-language');
    for (const [code, name] of Object.entries(languages)) {
        const option = new Option(name, code, false, code === language);
        option.lang = code;
        selector.add(option);
    }
    selector.hidden = false;
    selector.onchange = () => {
        // The translated headings have different slugs. Carry the position in the
        // article index across the language switch, then restore a shareable URL.
        const links = [...document.querySelectorAll('.article-index a')];
        const index = links.findIndex(link => link.hasAttribute('aria-current'));
        const path = location.hash.split('?')[0];
        const section = index < 0 ? '' : '?section=' + index + '-' + links.length;
        location.assign(root + selector.value + '/' + path + section);
    };

    config.search.namespace += '-' + language;
    config.search.placeholder = label('Search documentation');
    config.search.noData = label('No results');
    config.skipLink = label('Skip to main content');
    if (language === 'fr') {
        config.copyCode = { buttonText: 'Copier', successText: 'Copié', errorText: 'Échec de la copie' };
        Object.assign(config['flexible-alerts'], {
            note: { label: 'Remarque' },
            tip: { label: 'Conseil' },
            warning: { label: 'Avertissement' },
            caution: { label: 'Attention' },
            important: { label: 'Important' },
        });
    }

    // Some guides still link to downloads on the old documentation host.
    function localizedUrl(url) {
        url = url.replace(/^https:\/\/docs\.jimber\.io\//, '/').replace(/^\/\.\//, '/');
        if (!url.startsWith('/') || url.startsWith('//') || (root !== '/' && url.startsWith(root))) return url;
        return Object.hasOwn(languages, url.split('/')[1]) ? root + url.slice(1) : base + url.slice(1);
    }

    config.plugins.push(hook => {
        hook.afterEach(html =>
            html.replace(/\b(href|src)="([^"]+)"/g, (_, attr, url) => attr + '="' + localizedUrl(url) + '"')
        );
        hook.ready(() => {
            if (position) {
                const [index, count] = position.split('-').map(Number);
                const links = document.querySelectorAll('.article-index a');
                if (count === links.length && links[index]) {
                    const target = links[index].hash;
                    const id = new URLSearchParams(target.split('?')[1]).get('id');
                    window.addEventListener('hashchange', () => document.getElementById(id)?.scrollIntoView(), {
                        once: true,
                    });
                    location.replace(target);
                }
            }
            if (language !== 'fr') return;
            const clear = document.querySelector('.search .clear-button');
            clear.title = label('Clear search');
            clear.setAttribute('aria-label', clear.title);
            const status = document.querySelector('.search .results-status');
            const toggle = document.querySelector('.sidebar-toggle');
            toggle.title = 'Afficher ou masquer la navigation';
            const button = toggle.querySelector('.sidebar-toggle-button');
            const sidebar = document.querySelector('.sidebar');
            const describeSidebar = () => {
                const expanded = sidebar.classList.contains('show');
                const text = expanded ? 'Masquer la navigation' : 'Afficher la navigation';
                toggle.setAttribute('aria-label', text);
                button.setAttribute('aria-label', text);
            };
            describeSidebar();
            new MutationObserver(describeSidebar).observe(button, { attributeFilter: ['aria-expanded'] });
            // Docsify hardcodes the result count in English.
            new MutationObserver(() => {
                const count = status.textContent.match(/^Found (\d+) results$/)?.[1];
                if (count) status.textContent = count + (count === '1' ? ' résultat' : ' résultats');
            }).observe(status, { childList: true });
        });
    });
})();
