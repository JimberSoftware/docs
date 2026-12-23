// The docs are served as static files. Only load the PDF renderer when a reader requests it.
/** @param {string} path @param {string} integrity */
function loadScript(path, integrity) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/' + path;
        script.integrity = 'sha384-' + integrity;
        script.crossOrigin = 'anonymous';
        script.nonce = document.querySelector('meta[property="csp-nonce"]').content;
        script.onload = resolve;
        script.onerror = reject;
        document.head.append(script);
    });
}

/** @type {Promise<unknown> | undefined} */
let libraries;
async function loadLibraries() {
    libraries ??= Promise.all([
        loadScript(
            'pdfmake@0.3.16/build/pdfmake.min.js',
            'anj6SamiSsw6vdc+YIetN+6p4izvnuhC9LxwXb7C41yeIR2Rn3i3jJCeZ7yWNwCB'
        ).then(() =>
            loadScript(
                'pdfmake@0.3.16/build/vfs_fonts.js',
                '9S7Ilxk6Bury0z1E97Cu5/6L5cbtrw+G107/510IFVp+yr3HL03mhYwvDqMVryit'
            )
        ),
        loadScript(
            'html-to-pdfmake@3.0.0/browser.js',
            '4BQfGtjt6nFYiFwo+Z9OPa+ZfO2/aW1mk//V997VimMksn6KAJMxgDzR0hAmnHa1'
        ),
    ]).catch(error => {
        libraries = undefined;
        throw error;
    });
    return libraries;
}

const maxIconWidth = 32; // CSS pixels

/** @param {HTMLImageElement} image */
async function embedScreenshot(image) {
    if (new URL(image.src).origin !== location.origin) {
        image.replaceWith(image.alt);
        return;
    }
    try {
        image.loading = 'eager';
        await image.decode();
        const canvas = document.createElement('canvas');
        const scale = Math.min(1, 1500 / image.naturalWidth, 1900 / image.naturalHeight);
        canvas.width = image.naturalWidth * scale;
        canvas.height = image.naturalHeight * scale;
        const context = canvas.getContext('2d');
        context.fillStyle = 'white';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        const width = Number(image.getAttribute('width'));
        image.width = Math.min(width > 0 ? width : Infinity, canvas.width, 440, (590 * canvas.width) / canvas.height);
        image.src = canvas.toDataURL('image/jpeg', 0.92);
    } catch {
        image.replaceWith(image.alt);
    }
}

/** @param {HTMLElement} article */
async function prepareArticle(article) {
    article
        .querySelectorAll('.article-tools, .docsify-copy-code-button, .menu-icon, svg, script, style')
        .forEach(element => element.remove());
    article.querySelectorAll('.docsify-tabs__tab').forEach(button => {
        const heading = document.createElement('h2');
        heading.textContent = button.textContent.trim();
        button.replaceWith(heading);
    });
    article.querySelectorAll('a.anchor').forEach(anchor => anchor.replaceWith(...anchor.childNodes));
    article.querySelectorAll('a[href]').forEach(link => {
        // Preserve Docsify links outside the browser without exposing arbitrary URL schemes.
        if (['https:', 'http:', 'mailto:', 'tel:'].includes(link.protocol)) link.setAttribute('href', link.href);
        else link.removeAttribute('href');
    });
    // Do not pass styles or renderer directives from article HTML through to pdfmake.
    for (const element of article.querySelectorAll('*')) {
        for (const name of element.getAttributeNames()) {
            if (element instanceof HTMLImageElement && name === 'width') continue;
            if (!['href', 'src', 'alt', 'rowspan', 'colspan', 'start'].includes(name)) element.removeAttribute(name);
        }
    }
    for (const image of article.querySelectorAll('img')) {
        await embedScreenshot(image);
        // Group the icons so the surrounding text is converted as a single run.
        if (image.width <= maxIconWidth && image.parentElement?.matches('p, li')) image.parentElement.append(image);
    }
    for (const table of article.querySelectorAll('table')) {
        table.dataset.pdfmake = JSON.stringify({ widths: Array(table.rows[0].cells.length).fill('*') });
    }
    return article.innerHTML;
}

/** Keep the same vector heading icon as the platform, even when the PDF is enlarged.
 * @param {HTMLElement} article
 */
async function titleIcon(article) {
    const icon = article.querySelector('h1 .menu-icon');
    if (!icon || !icon.src.startsWith(location.origin + window.$docsify.basePath + 'images/')) return;
    const response = await fetch(icon.src);
    if (!response.ok || !response.headers.get('content-type')?.includes('image/svg+xml')) return;
    return (await response.text()).replaceAll('currentColor', '#111279');
}

/** @param {HTMLElement} article */
export async function downloadArticle(article) {
    const title = article.querySelector('h1,h2,h3,h4,h5,h6')?.textContent.trim() || 'Jimber guide';
    const [svg, html] = await Promise.all([
        titleIcon(article).catch(() => undefined),
        prepareArticle(article),
        loadLibraries(),
    ]);
    const navy = '#111279';
    const content = window.htmlToPdfmake(html, {
        removeExtraBlanks: true,
        // pdfmake treats images as blocks. Put small action icons beside their instruction
        // so the words on either side of the icon stay in one readable sentence.
        customTag({ ret }) {
            if (!ret.stack || !['P', 'LI'].includes(ret.nodeName)) return ret;
            const icons = ret.stack.filter(part => part.image && part.width <= (maxIconWidth * 72) / 96);
            const text = ret.stack.filter(part => part.text !== undefined);
            if (!icons.length || !text.length || icons.length + text.length !== ret.stack.length) return ret;
            // A list marker is positioned relative to the first line of text.
            const listItem = ret.nodeName === 'LI';
            const instruction = { text, width: 'auto' };
            return {
                nodeName: ret.nodeName,
                columns: listItem ? [instruction, ...icons] : [...icons, instruction],
                columnGap: 5,
                margin: listItem ? 0 : [0, 5, 0, 10],
            };
        },
        replaceText(value, parents) {
            // Drop separators left behind by a group of icons or a parenthesized icon.
            if (parents.at(-1)?.querySelector(':scope > img')) {
                value = value
                    .replace(/:\s*(,\s*)+\.$/, ':')
                    .replace(/\s*\(\):/, ':')
                    .replace(/\s+:/, ':');
            }
            // The bundled PDF font lacks the decorative button symbols in the guides.
            return value.replace(/[➢📄]\s*/gu, '').replaceAll('→', '->');
        },
        defaultStyles: {
            h1: { fontSize: 23, color: navy },
            h2: { fontSize: 18, color: navy, marginTop: 10 },
            h3: { fontSize: 15, color: navy, marginTop: 8 },
            h4: { fontSize: 13, color: navy, marginTop: 6 },
            h5: { fontSize: 12, color: navy },
            h6: { fontSize: 11, color: navy },
            a: { color: '#116e76' },
            pre: { fontSize: 9, background: '#f3f5fa' },
            th: { color: navy, fillColor: '#def3f3' },
        },
    });
    if (svg && content[0]?.nodeName === 'H1') {
        content[0] = { columns: [{ svg, width: 21, margin: [0, 3, 0, 0] }, content[0]], columnGap: 9 };
    }
    const pdf = window.pdfMake.createPdf({
        info: { title, author: 'Jimber' },
        pageSize: 'A4',
        pageMargins: [44, 60, 44, 52],
        defaultStyle: { fontSize: 10.5, lineHeight: 1.22, color: '#293453' },
        header: { text: 'JIMBER   /   Docs', margin: [44, 24], color: navy, bold: true, fontSize: 10 },
        footer: (page, count) => ({ text: page + ' / ' + count, alignment: 'right', margin: [44, 15], fontSize: 9 }),
        content,
    });
    const name = title
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, '-')
        .replace(/^-|-$/g, '');
    await pdf.download((name || 'jimber-guide') + '.pdf');
}
