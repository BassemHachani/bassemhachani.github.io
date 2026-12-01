// Fills the empty JS containers of index.html with the English content, so search engines
// and link previews see it. app.js still re-renders everything on load (language switching unchanged).
import fs from 'node:fs'; import vm from 'node:vm';
const dir = process.argv[2];
const ctx = { window: {} }; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['i18n.js', 'data.js']) vm.runInContext(fs.readFileSync(`${dir}/assets/js/${f}`, 'utf8').replace(/^const /gm, 'var '), ctx);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const UI = ctx.UI; const T = k => { const v = UI[k]; return Array.isArray(v) ? v[0] : v; };
const fill = {
  aboutP: T('aboutP').map(p => `<p>${esc(p)}</p>`).join(''),
  caps: T('caps').map(x => `<li>${esc(x)}</li>`).join(''),
  channels: T('channels').map(x => `<li>${esc(x)}</li>`).join(''),
  brands: ctx.BRANDS.map(x => `<li>${esc(x)}</li>`).join(''),
  tl: ctx.CAREER_BASE.map((c, i) => { const [r, t, li] = ctx.CAREER_TXT[0][i];
    return `<li><div class="yr">${esc(c.y.replace('{now}', T('now')))}</div><h3>${esc(t)}</h3><div class="role">${esc(r)}</div><ul>${li.map(x => `<li>${esc(x)}</li>`).join('')}</ul></li>`; }).join(''),
};
let html = fs.readFileSync(`${dir}/index.html`, 'utf8');
for (const [id, inner] of Object.entries(fill)) {
  const re = new RegExp(`(<(\\w+)[^>]*\\bid="${id}"[^>]*>)([\\s\\S]*?)(</\\2>)`);
  if (!re.test(html)) throw new Error('no container ' + id);
  html = html.replace(re, (m, open, tag, _old, close) => open + inner + close);
}
fs.writeFileSync(`${dir}/index.html`, html);
console.log('filled', Object.keys(fill).join(', '));
