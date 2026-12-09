import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(root, 'data/projects.json'), 'utf8'));
const checkOnly = process.argv.includes('--check');

const esc = s => String(s)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const stripProto = url => url.replace(/^https?:\/\//, '');

function screenshot(p, cls) {
  const small = p.screenshot.replace(/\.webp$/, '-640.webp');
  const srcset = small !== p.screenshot && existsSync(join(root, small))
    ? ` srcset="${small} 640w, ${p.screenshot} 960w" sizes="(max-width: 768px) 100vw, 360px"`
    : '';
  return `<img src="${p.screenshot}"${srcset} alt="${esc(p.name)} screenshot" class="${cls}" width="960" height="540" loading="lazy" decoding="async">`;
}

function visual(p, cls) {
  if (p.video) {
    const poster = p.video.replace(/\.mp4$/, '-poster.webp');
    return `<video class="${cls} lazy-video" data-src="${p.video}" poster="${poster}" muted loop playsinline preload="none" aria-label="${esc(p.name)} demo"></video>`;
  }
  return p.screenshot ? screenshot(p, cls) : '';
}

function homeLink(url) {
  return url ? `<a href="${url}" class="project-link card-link" target="_blank" rel="noopener">${esc(stripProto(url))} ↗</a>` : '';
}

function projectsLink(url) {
  if (!url) return '<span class="project-link muted">Coming soon</span>';
  return `<a href="${url}" class="project-link card-link" target="_blank" rel="noopener">${esc(stripProto(url))} ↗</a>`;
}

function homeSub(name, body) {
  return `<div class="project-sub"><span class="project-sub-name">${esc(name)}</span>${body}</div>`;
}

function signal(label, value, extra = '') {
  return `<div class="signal"><span class="signal-label">${label}</span><span class="signal-value${extra}">${esc(value)}</span></div>`;
}

function card(visualEl, body, url) {
  return `
      <div class="project-card rv${url ? ' has-link' : ''}">
        ${visualEl}
        <div class="project-body">${body}
        </div>
      </div>`;
}

function homeProfessional(p) {
  const subs = [p.role && homeSub('Role', esc(p.role)), p.impact && homeSub('Impact', esc(p.impact))].filter(Boolean).join('');
  return card(visual(p, 'project-video'), `
          <div class="project-hd">
            <span class="project-name">${esc(p.name)}</span>
            ${homeLink(p.url)}
          </div>
          <p class="project-desc">${esc(p.product)}</p>
          <div class="project-subs">${subs}</div>`, p.url);
}

function homeFeatured(p) {
  const subs = (p.subs || [])
    .map(s => homeSub(s.name, `<a href="${s.url}" target="_blank" rel="noopener">${esc(s.desc)} ↗</a>`))
    .join('');
  return card(visual(p, 'project-video'), `
          <div class="project-hd">
            <span class="project-name">${esc(p.name)}</span>
            ${homeLink(p.url)}
          </div>
          <p class="project-desc">${esc(p.product)}</p>${subs ? `
          <div class="project-subs">${subs}</div>` : ''}`, p.url);
}

function professionalCard(p) {
  const signals = [p.role && signal('Role', p.role), p.impact && signal('Impact', p.impact, ' metric')].filter(Boolean).join('');
  return card(visual(p, 'project-visual'), `
          <div class="project-hd">
            <span class="project-name">${esc(p.name)}</span>${p.date ? `
            <span class="project-date">${esc(p.date)}</span>` : ''}
          </div>
          <p class="project-product">${esc(p.product)}</p>${signals ? `
          <div class="project-signals">${signals}</div>` : ''}
          <div class="project-links">${projectsLink(p.url)}</div>`, p.url);
}

function personalCard(p) {
  const sig = p.partOf ? signal('Part of', p.partOf) : p.role ? signal('Role', p.role) : '';
  return card(visual(p, 'project-visual'), `
          <div class="project-hd">
            <span class="project-name">${esc(p.name)}</span>
          </div>
          <p class="project-product">${esc(p.product)}</p>${sig ? `
          <div class="project-signals">${sig}</div>` : ''}
          <div class="project-links">${projectsLink(p.url)}</div>`, p.url);
}

const visibleProfessional = data.professional.filter(p => !p.hidden);
const HOME_IDS = ['dataspark', 'odola', 'heartbeat'];

const blocks = {
  'index.html': {
    home: [
      ...visibleProfessional.filter(p => HOME_IDS.includes(p.id)).map(homeProfessional),
      ...data.personal.filter(p => p.featured).slice(0, 1).map(homeFeatured),
    ],
  },
  'projects/index.html': {
    professional: visibleProfessional.map(professionalCard),
    personal: data.personal.map(personalCard),
  },
};

let stale = false;
for (const [file, sections] of Object.entries(blocks)) {
  const path = join(root, file);
  const before = readFileSync(path, 'utf8');
  let after = before;
  for (const [name, cards] of Object.entries(sections)) {
    const pattern = new RegExp(`(<!-- projects:${name} -->)[\\s\\S]*?(\\s*<!-- /projects:${name} -->)`);
    if (!pattern.test(after)) throw new Error(`${file}: missing <!-- projects:${name} --> markers`);
    after = after.replace(pattern, (_, open, close) => `${open}${cards.join('')}${close}`);
  }
  if (after === before) continue;
  stale = true;
  if (checkOnly) console.error(`${file} is out of date: run node scripts/render-projects.mjs`);
  else writeFileSync(path, after);
}

if (checkOnly && stale) process.exit(1);
