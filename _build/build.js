// Ensambla index.html a partir de la plantilla, incrustando SVG inline.
const fs = require('fs'), path = require('path');
const ROOT = '/home/user/sogesa-web';
const tpl = fs.readFileSync(path.join(__dirname, 'index.template.html'), 'utf8');
const WA = 'https://wa.me/50425440999';
const missing = new Set();
let uid = 0;

const ICONS = {
  wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path fill="currentColor" stroke="none" d="M9.2 7.9c.3-.3.8-.2 1 .2l.8 1.6c.1.3.1.6-.2.9l-.6.6c.6 1.3 1.6 2.3 2.9 2.9l.6-.6c.3-.3.6-.3.9-.2l1.6.8c.4.2.5.7.2 1l-.8.8c-.6.6-1.7.8-2.6.4a10 10 0 0 1-4.9-4.9c-.4-.9-.2-2 .4-2.6z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 3.5h3.2l1.6 4.3-2.2 1.4a11.5 11.5 0 0 0 7.2 7.2l1.4-2.2 4.3 1.6V19a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3 5.5a2 2 0 0 1 2-2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5 12 13l8.5-6.5"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M13.5 21v-7.5H16l.4-3H13.5V8.7c0-.9.3-1.5 1.5-1.5h1.6V4.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.1H8v3h2.5V21z"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>',
};

function inlineSvg(name) {
  const f = path.join(ROOT, 'assets/svg', name + '.svg');
  if (!fs.existsSync(f)) { missing.add(name); return `<!-- svg pendiente: ${name} -->`; }
  let s = fs.readFileSync(f, 'utf8');
  s = s.replace(/<\?xml[\s\S]*?\?>/g, '').replace(/<!DOCTYPE[\s\S]*?>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
  s = s.replace(/<title[\s\S]*?<\/title>/gi, '').replace(/<desc[\s\S]*?<\/desc>/gi, '');
  // ids únicos por instancia
  const n = ++uid;
  const ids = [...s.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  ids.forEach(id => {
    const nid = `${id}-${n}`;
    s = s.split(`id="${id}"`).join(`id="${nid}"`).split(`#${id})`).join(`#${nid})`).split(`"#${id}"`).join(`"#${nid}"`);
  });
  s = s.replace(/<svg\b([^>]*)>/, (m, attrs) => {
    attrs = attrs.replace(/\s(role|aria-labelledby|aria-hidden|focusable|width|height|class)="[^"]*"/g, '');
    return `<svg${attrs} class="svg-${name}" aria-hidden="true" focusable="false">`;
  });
  return s.trim().replace(/\n\s*/g, '\n');
}

let out = tpl
  .replace(/\{\{svg:([\w-]+)\}\}/g, (_, n) => inlineSvg(n))
  .replace(/\{\{icon:(\w+)\}\}/g, (_, n) => ICONS[n])
  .replace(/\{\{wa:([^}]+)\}\}/g, (_, prod) => WA + '?text=' + encodeURIComponent(`Hola SOGESA, quiero cotizar ${prod}. Mi obra/empresa es: ___ . Cantidad aproximada: ___ .`))
  .replace(/\{\{wa\}\}/g, WA);

fs.writeFileSync(path.join(ROOT, 'index.html'), out);
console.log('OK index.html', out.length, 'bytes', missing.size ? 'FALTAN: ' + [...missing].join(', ') : 'todas las SVG incrustadas');
