// Checks that local links and asset paths point to files that exist.
// CI runs it on each pull request (#23, ADR-0008). Run it locally with:
//     node .github/scripts/check-paths.mjs
//
// It reads every file that git tracks:
// - HTML: src, href and poster attributes
// - CSS: url(...)
// - JavaScript: 'images/...', 'sounds/...', 'video/...' and 'fonts/...' strings
//   (the pages are in the repo root, so these paths start at the root)
// - Markdown: [text](path) links, outside code blocks
// It skips web links (http:, https:, //), mailto:, data: and #anchors.
// The weekly workflow checks the web links.

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

// Known broken paths: 'file -> path': 'issue'.
// Remove a line when its issue is fixed.
const KNOWN = {
    'index.html -> video/wall-e.jpg': '#5'
};

// Files with example links that are not real (placeholders).
const SKIP_FILES = ['docs/adr/template.md'];

const PATTERNS = {
    '.html': [/\b(?:src|href|poster)\s*=\s*(["'])(.*?)\1/g],
    '.css': [/url\(\s*(["']?)(.*?)\1\s*\)/g],
    '.js': [/(["'])((?:images|sounds|video|fonts)\/[^"']+)\1/g],
    '.md': [/\]\(()([^)\s]+)(?:\s+"[^"]*")?\)/g]
};

const SKIP = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i;

function blankCode(text) {
    // Keep line numbers, but hide code blocks and inline code in Markdown.
    return text
        .replace(/^```[\s\S]*?^```/gm, (block) => block.replace(/[^\n]/g, ' '))
        .replace(/`[^`\n]*`/g, (code) => ' '.repeat(code.length));
}

function lineOf(text, index) {
    return text.slice(0, index).split('\n').length;
}

const files = execFileSync('git', ['ls-files', '*.html', '*.css', '*.js', '*.md'], { encoding: 'utf8' })
    .split('\n')
    .filter((file) => file && !SKIP_FILES.includes(file));

let broken = 0;
const knownSeen = new Set();

for (const file of files) {
    const ext = path.extname(file);
    let text = readFileSync(file, 'utf8');
    if (ext === '.md') {
        text = blankCode(text);
    }
    for (const pattern of PATTERNS[ext] || []) {
        for (const match of text.matchAll(pattern)) {
            const raw = match[2].trim();
            if (!raw || SKIP.test(raw)) {
                continue;
            }
            const target = decodeURIComponent(raw.split(/[?#]/)[0]);
            if (!target) {
                continue;
            }
            const resolved = ext === '.js' || target.startsWith('/')
                ? path.normalize(target.replace(/^\/+/, ''))
                : path.join(path.dirname(file), target);
            if (existsSync(resolved)) {
                continue;
            }
            const key = file + ' -> ' + raw;
            if (KNOWN[key]) {
                knownSeen.add(key);
                console.log('Known, tracked in ' + KNOWN[key] + ': ' + key);
                continue;
            }
            broken++;
            console.log('::error file=' + file + ',line=' + lineOf(text, match.index) + '::Missing file: ' + raw);
        }
    }
}

for (const key of Object.keys(KNOWN)) {
    if (!knownSeen.has(key)) {
        console.log('::warning::This path works now. Remove it from KNOWN in .github/scripts/check-paths.mjs: ' + key);
    }
}

console.log('Checked ' + files.length + ' files. Broken paths: ' + broken + '.');
process.exit(broken ? 1 : 0);
