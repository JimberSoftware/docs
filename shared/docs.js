// The multilingual build supplies localized labels and a separate base path per language.
const docsBase = window.$docsify.basePath;

/** @param {string} text */
function docsLabel(text) {
    return window.$docsify.labels?.[text] ?? text;
}

/** @param {HTMLButtonElement} trigger */
function showGuides(trigger) {
    const dialog = document.querySelector('#guides');
    const list = dialog.querySelector('nav');
    const prefixes = trigger.dataset.guides.split(' ');
    dialog.querySelector('h2').textContent = trigger.textContent.trim();
    list.replaceChildren();
    // Use the same routes as the sidebar, including pages added after the home page was built.
    for (const page of document.querySelectorAll('.sidebar-nav a.page-link')) {
        const path = page.hash.replace(/^#\/(\.\/)?/, '');
        if (prefixes.some(prefix => path.startsWith(prefix))) {
            const link = document.createElement('a');
            link.href = page.href;
            link.textContent = page.textContent.trim();
            list.append(link);
        }
    }
    dialog.showModal();
    dialog.scrollTop = 0;
}

function setupNavigation() {
    // Docsify's default skip target is inside the article, which is hidden on the landing page.
    document.querySelector('#skip-to-content').addEventListener(
        'click',
        event => {
            const search = document.querySelector('#home-search input');
            if (!search) return;
            event.stopImmediatePropagation();
            search.focus();
        },
        true
    );
    const menu = document.querySelector('.docs-header .menu');
    const links = document.querySelector('#jd-links');
    function toggleMenu(open) {
        links.hidden = !open;
        menu.setAttribute('aria-expanded', String(open));
    }
    menu.onclick = () => toggleMenu(links.hidden);
    links.onclick = () => toggleMenu(false);
    document.querySelectorAll('[data-guides]').forEach(button => {
        button.onclick = () => showGuides(button);
    });
    const dialog = document.querySelector('#guides');
    dialog.onclick = event => {
        if (event.target === dialog || event.target.closest('a')) dialog.close();
    };
    document.addEventListener('click', event => {
        if (!event.target.closest('.search') || event.target.closest('.matching-post')) {
            document.querySelector('.search .clear-button')?.click();
        }
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            toggleMenu(false);
            document.querySelector('.search .clear-button')?.click();
        }
    });
}

/** @param {HTMLElement} status */
async function shareArticle(status) {
    const url = location.href;
    status.replaceChildren();
    if (navigator.share) {
        try {
            await navigator.share({ title: document.title, url });
            return;
        } catch (error) {
            if (error.name === 'AbortError') return;
        }
    }
    try {
        await navigator.clipboard.writeText(url);
        if (location.href === url) status.textContent = docsLabel('Link copied');
    } catch {
        if (location.href !== url) return;
        const field = document.createElement('input');
        field.setAttribute('aria-label', docsLabel('Article link'));
        field.readOnly = true;
        field.value = url;
        status.append(docsLabel('Copy link') + ' ', field);
        field.select();
    }
}

// The Markdown image names are part of existing Docsify heading URLs. Swap the artwork
// after rendering so saved links and the search index remain valid.
const policyIcons = {
    [docsLabel('Firewall Policies').toLowerCase()]: 'firewall',
    [docsLabel('Posture Policies').toLowerCase()]: 'desktop-security',
    [docsLabel('Agentless Policies').toLowerCase()]: 'networks',
};
const menuIcons = {
    company: 'building-office-3',
    customers: 'building-office',
    users: 'user',
    groups: 'user-group',
    location: 'location',
    domains: 'at-symbol',
    integrations: 'share',
    notifications: 'bell-alert',
    configuration: 'tools',
    devices: 'computer-with-phone',
    userdevices: 'computer-with-phone',
    servers: 'server-stack',
    niacs: 'server',
    networkcontrollers: 'server-signal',
    nativedevices: 'server-cog',
    nativenetworks: 'native-networks',
    networkinterfaces: 'network-interface',
    virtualinterfaces: 'virtual-interface',
    wanloadbalance: 'balance',
    dhcpserver: 'dhcp',
    webfiltering: 'funnel-cog',
    security: 'shield-check',
    dashboard: 'rectangle-group',
    scripts: 'command-line',
    groupconfig: 'user-group-cog',
    packetinspection: 'search',
    portforwarding: 'server-with-arrows',
    policies: 'shield-check',
    services: 'window',
    edr: 'desktop-security',
    monitoring: 'rect-trend',
    settings: 'cog-6-tooth',
    grouptraffic: 'user-group-arrows',
    attributeservices: 'window',
    allowcustomports: 'server-with-arrows',
};

/** @param {HTMLElement} article */
function usePlatformIcons(article) {
    for (const icon of article.querySelectorAll('img[src*="/images/menu/"]')) {
        const name = icon.src
            .split('/')
            .pop()
            .replace(/^menu_/, '')
            .replace(/\.png$/, '');
        const tab = icon.closest('[data-tab]')?.dataset.tab;
        const source = policyIcons[tab] || menuIcons[name];
        if (!source) continue;
        icon.src = docsBase + 'images/' + (source === 'search' ? 'home/search.svg' : 'signal/' + source + '.svg');
        icon.classList.add('menu-icon');
        icon.alt = '';
    }
}

/** @param {string} path */
function renderBreadcrumbs(path) {
    const nav = document.querySelector('.breadcrumbs');
    const page = [...document.querySelectorAll('.sidebar-nav a.page-link')].find(
        link => articleFile(link.hash) === articleFile(path)
    );
    // Docsify's sidebar uses both #/./path and #/path. Keep the current row on direct links too.
    page?.closest('li')?.setAttribute('aria-current', 'page');
    const group = page?.closest('details');
    if (group) group.open = true;
    const home = document.createElement('a');
    home.href = '#/';
    home.textContent = 'Docs';
    const current = document.createElement('span');
    current.setAttribute('aria-current', 'page');
    current.textContent = (page || document.querySelector('#main h1'))?.textContent.trim() || 'Article';
    nav.replaceChildren(home, current);
    let parent = page?.closest('li')?.parentElement.closest('li');
    while (parent) {
        const category = parent.querySelector(':scope > a, :scope > p > a');
        if (category) {
            const link = document.createElement('a');
            link.textContent = category.textContent.trim().toLowerCase();
            link.href = category.href;
            home.after(link);
        }
        parent = parent.parentElement.closest('li');
    }
    const overview = group?.querySelector('summary a');
    if (overview && overview !== page) {
        const link = document.createElement('a');
        link.textContent = overview.textContent.trim().toLowerCase();
        link.href = overview.href;
        home.after(link);
    }
}

// The deployment writes this file from Git history. Standalone previews without it
// still have working article tools and a curated selection on the home page.
const articleDates = fetch(docsBase + 'last-updated.json', { cache: 'no-cache' })
    .then(response => (response.ok ? response.json() : {}))
    .catch(() => ({}));

/** @param {string} route */
function articleFile(route) {
    const path = route.replace(/^#?\/(\.\/)?/, '').replace(/\.md$/, '');
    return !path || path.endsWith('/') ? path + 'README.md' : path + '.md';
}

async function updateRecentGuides() {
    const dates = await articleDates;
    const entries = [...document.querySelectorAll('.sidebar-nav li a.page-link')]
        .map(link => ({ link, date: dates[articleFile(link.hash)] }))
        .filter(entry => entry.date)
        .sort((a, b) => b.date.localeCompare(a.date));
    const rows = document.querySelectorAll('#recent-guides a');
    if (entries.length < rows.length) return;
    rows.forEach((row, i) => {
        const { link } = entries[i];
        row.href = link.href;
        row.querySelector('span').textContent = link.textContent.trim();
    });
}

/** @param {HTMLTimeElement} element @param {string} route */
async function showArticleDate(element, route) {
    const dates = await articleDates;
    const date = dates[articleFile(route)];
    if (!date) return;
    element.dateTime = date;
    element.textContent =
        docsLabel('Last updated') +
        ' ' +
        new Date(date).toLocaleDateString(document.documentElement.lang, {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            timeZone: 'UTC',
        });
    element.hidden = false;
}

/** @param {HTMLElement} article @param {string} route */
function addArticleTools(article, route) {
    const tools = document.querySelector('#article-tools').content.firstElementChild.cloneNode(true);
    showArticleDate(tools.querySelector('time'), route);
    const status = tools.querySelector('[role=status]');
    const download = tools.querySelector('.download');
    tools.querySelector('.share').onclick = () => shareArticle(status);
    download.onclick = async () => {
        download.disabled = true;
        status.textContent = docsLabel('Preparing PDF…');
        // Docsify reuses the article element on navigation. Export a snapshot of this page.
        const snapshot = article.cloneNode(true);
        try {
            const { downloadArticle } = await import('./article-pdf.js');
            await downloadArticle(snapshot);
            status.textContent = '';
        } catch (error) {
            console.error('Article export failed', error);
            status.textContent = docsLabel('Could not download the PDF. Please try again.');
        } finally {
            download.disabled = false;
        }
    };
    if (article.firstElementChild?.matches('h1,h2,h3,h4,h5,h6')) {
        article.firstElementChild.after(tools);
    } else {
        article.prepend(tools);
    }
}

/** @param {HTMLElement} article */
function buildArticleIndex(article) {
    const nav = document.createElement('nav');
    nav.className = 'article-index';
    nav.setAttribute('aria-label', docsLabel('In this article'));
    const title = document.createElement('h2');
    title.textContent = docsLabel('In this article');
    const root = document.createElement('ul');
    const toggle = document.createElement('button');
    toggle.className = 'index-toggle';
    toggle.textContent = title.textContent;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'article-sections');
    toggle.onclick = () =>
        toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
    root.id = 'article-sections';
    root.onclick = () => toggle.setAttribute('aria-expanded', 'false');
    nav.append(title, toggle, root);

    // Tabs replace their Markdown headings. Keep them as parents of the sections they contain.
    const headings = [{ level: 0, list: root }];
    let tabHeadings = headings;
    for (const entry of article.querySelectorAll('a.anchor, .docsify-tabs__tab')) {
        const tab = entry.matches('button');
        const level = tab ? Infinity : Number(entry.parentElement.tagName.slice(1));
        const parents = entry.closest('.docsify-tabs__content') ? tabHeadings : headings;
        const label = entry.textContent.trim();
        if (!label || !level) continue;
        while (parents.at(-1).level >= level) parents.pop();
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.textContent = label;
        if (tab) {
            entry.id = 'tab-' + window.Docsify.slugify(label);
            link.className = 'tab-link';
            link.href = location.hash.split('?')[0] + '?id=' + entry.id;
            entry.onclick = event => {
                // Keep section deep links intact when showCurrentSection activates their tab.
                if (event.isTrusted) location.hash = link.hash;
            };
        } else {
            link.href = entry.href;
        }
        const children = document.createElement('ul');
        item.append(link, children);
        parents.at(-1).list.append(item);
        if (tab) tabHeadings = [{ level: 0, list: children }];
        else parents.push({ level, list: children });
    }
    nav.querySelectorAll('ul:empty').forEach(list => list.remove());
    if (root.childElementCount) article.after(nav);
}

function showCurrentSection() {
    document.querySelector('.article-tools:has(.download:enabled) [role=status]')?.replaceChildren();
    const id = new URLSearchParams(location.hash.split('?')[1]).get('id');
    document.querySelectorAll('.article-index a').forEach(link => {
        const section = new URLSearchParams(link.hash.split('?')[1]).get('id');
        if (id && section === id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
    });
    if (!id) return;
    const target = document.getElementById(id);
    // Search indexes the original tab heading, which can include a leading Markdown icon.
    const tab =
        target?.closest('.docsify-tabs__content')?.previousElementSibling ??
        [...document.querySelectorAll('#main .docsify-tabs__tab')].find(button => {
            const slug = button.id.slice(4);
            return button === target || (!target && slug && (id === slug || id.endsWith('-' + slug)));
        });
    if (tab && !tab.classList.contains('docsify-tabs__tab--active')) tab.click();
    if (tab && (!target || target === tab)) tab.scrollIntoView({ block: 'start' });
}

// Expose the collapsible groups' overview pages as ordinary links before search indexes the sidebar.
window.$docsify.plugins.unshift(function (hook) {
    hook.doneEach(() => {
        for (const summary of document.querySelectorAll('.sidebar-nav summary')) {
            const group = summary.closest('details');
            const title = summary.textContent.trim();
            group.name = 'guides';
            group.open = sessionStorage.getItem('openRubriek') === title;
            if (summary.dataset.page) {
                const link = document.createElement('a');
                link.href = summary.dataset.page;
                link.className = 'page-link';
                link.textContent = title;
                summary.replaceChildren(link);
            }
            summary.onclick = () => {
                sessionStorage.setItem('openRubriek', title);
            };
        }
    });
});

window.$docsify.plugins.push(function (hook, vm) {
    const home = document.querySelector('#docs-home');
    hook.mounted(() => {
        setupNavigation();
        vm.config.keyBindings.focusSearch.callback = () => document.querySelector('.search input').focus();
        window.addEventListener('hashchange', showCurrentSection);
    });
    hook.afterEach(html => {
        home.hidden = vm.route.path !== '/';
        // Search still indexes README.md. Only the visible footer should own its section IDs.
        for (const section of home.querySelectorAll('[data-section]')) {
            if (home.hidden) section.removeAttribute('id');
            else section.id = docsLabel(section.dataset.section);
        }
        return home.hidden ? html : '';
    });
    hook.doneEach(() => {
        const sidebar = document.querySelector('.sidebar');
        const search = document.querySelector('.search');
        const article = document.querySelector('#main');
        document.querySelector('.article-index')?.remove();
        const destination = document.querySelector(home.hidden ? '#article-search' : '#home-search');
        if (destination !== search.parentElement) destination.prepend(search);
        if (!vm.route.query.s) search.querySelector('.clear-button').click();
        if (home.hidden) {
            renderBreadcrumbs(vm.route.path);
            usePlatformIcons(article);
            addArticleTools(article, vm.route.path);
            buildArticleIndex(article);
            showCurrentSection();
            sidebar.scrollTop = 0;
        } else {
            updateRecentGuides();
        }
    });
});
