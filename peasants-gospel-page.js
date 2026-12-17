/* Outrages Press: banner, language switch, forms and scroll effect for /japanese. Loaded from Big Cartel > Design > Code > Body. */
(function () {
var PAGE = '/japanese';
var path = location.pathname.replace(/\/+$/, '');
if (path === PAGE) { japanesePage(); } else { banner(); if (path === '/contact') contactPage(); }

function isJa() {
var lang = (navigator.languages && navigator.languages[0]) || navigator.language || '';
return /^ja\b/i.test(lang);
}

function banner() {
var KEY = 'op-ja-banner-closed';
var test = location.hash === '#ja' || location.hash === '#en';
var ja = location.hash === '#ja' || (location.hash !== '#en' && isJa());
try { if (!test && localStorage.getItem(KEY)) return; } catch (e) {}
var atTop = window.pageYOffset < 5;
var bar = document.createElement('div');
bar.lang = 'ja';
bar.style.cssText = 'position:relative;flex:0 0 auto;width:100%;box-sizing:border-box;padding:10px 42px;background:#c9cac4;color:#2f3a2d;text-align:center;overflow:hidden';
var link = document.createElement('a');
link.href = PAGE;
if (!ja) link.title = 'The Peasants\u2019 Gospel: Japanese\u2013English edition, in preparation';
link.style.cssText = 'display:block;color:#2f3a2d;text-decoration:none;font-weight:800;line-height:1.3;white-space:nowrap';
var lines = (ja ? ['日本語のご案内はこちら', '『農民の福音』日英対訳版'] : ['『農民の福音』', '日英対訳版 準備中']).map(function (t) {
var s = document.createElement('span');
s.textContent = t;
link.appendChild(s);
return s;
});
function fit() {
var room = bar.clientWidth - 84;
if (room < 100) return;
var two = bar.clientWidth < 760;
lines.forEach(function (s, i) {
s.style.cssText = 'display:inline-block;font-size:100px;margin:0';
});
var w = lines.map(function (s) { return s.getBoundingClientRect().width; });
lines.forEach(function (s, i) {
var size = two ? 100 * room / w[i] : 100 * room / (w[0] + w[1] + 60);
s.style.cssText = 'display:' + (two ? 'table;margin:0 auto' : 'inline-block;margin:0 ' + (i ? 0 : .6) + 'em 0 0') + ';font-size:' + Math.floor(Math.min(size, two ? 60 : 64) * 10) / 10 + 'px';
});
}
var close = document.createElement('button');
close.type = 'button';
close.textContent = '×';
close.setAttribute('aria-label', ja ? '閉じる' : 'Close');
close.style.cssText = 'position:absolute;right:1px;top:50%;transform:translateY(-50%);background:none;border:0;color:#2f3a2d;font-size:28px;font-weight:700;line-height:1;padding:8px;cursor:pointer';
close.onclick = function () {
bar.remove();
window.removeEventListener('resize', fit);
try { localStorage.setItem(KEY, '1'); } catch (e) {}
};
bar.appendChild(link);
bar.appendChild(close);
document.body.insertBefore(bar, document.body.firstChild);
fit();
window.addEventListener('resize', fit);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
if (atTop) requestAnimationFrame(function () { window.scrollTo(0, 0); });
}

function english(box, h1) {
var c = box.children;
var G = 'https://outragespress.github.io/media/';
function sec(el) { return el.firstElementChild; }
function p(t) { return '<p style="margin:0 0 10px;line-height:1.75">' + t + '</p>'; }
box.lang = 'en';
document.documentElement.lang = 'en';
document.title = 'The Peasants\u2019 Gospel | Outrages Press';
var loop = c[0].querySelector('img');
loop.src = G + 'peasants-gospel-loop-en-wide.webp';
loop.alt = 'Animation: rows of circles in the 1929 reprint give way to the uncensored 1910 text';
c[0].querySelector('p').textContent = 'From the censored 1929 reprint to the 1910 original';
h1.textContent = 'The Peasants\u2019 Gospel';
h1.style.letterSpacing = '.02em';
c[2].querySelector('h2').textContent = 'Japanese\u2013English edition, in preparation';
['Planned for autumn 2027', 'Japanese and English', 'Stitched by hand'].forEach(function (t, i) { c[2].querySelectorAll('span')[i].textContent = t; });
c[3].innerHTML = p('<em>The Peasants\u2019 Gospel</em> was published in 1910 by the Meiji anarchist Akabane Hajime (pen name Ganketsu). I\u2019m preparing a Japanese\u2013English edition at Outrages Press, my small press and bindery in Sheffield, England.') +
p('As far as I can confirm, it\u2019s the first complete English translation. Preorders aren\u2019t open yet.');
var about = sec(c[4]);
about.querySelector('h3').textContent = 'About The Peasants\u2019 Gospel';
about.querySelector('img').alt = 'Cover of the 1929 reprint, with a portrait of Akabane Hajime, arms folded';
about.querySelector('div p').innerHTML = 'Cover of the 1929 reprint (source: <a href="https://dl.ndl.go.jp/pid/1138216">National Diet Library</a>)';
var ap = about.querySelectorAll(':scope > p');
ap[0].textContent = 'It\u2019s a pamphlet written for farmers in plain, spoken language. Akabane was arrested over its publication and died in Chiba Prison in 1912.';
ap[1].textContent = 'The 1929 reprint had many censored and deleted passages. This edition is based on the 1910 first edition and restores what was lost.';
var book = sec(c[5]);
book.querySelector('h3').textContent = 'What\u2019s in the book';
['Modern Japanese and English side by side', 'Three letters Akabane sent from prison, in Japanese and English', 'An introduction to the background and what it means today, in English', 'Japanese stab binding with folded pages, each copy stitched by hand'].forEach(function (t, i) { book.querySelectorAll('li')[i].textContent = t; });
book.querySelector(':scope > p').innerHTML = 'The translation is still being checked and reviewed.';
var shops = sec(c[6]);
shops.querySelector('h3').textContent = 'For bookshops and reading groups';
var sp = shops.querySelectorAll(':scope > p');
sp[0].textContent = 'If you\u2019d like to stock it in your shop or use it in a reading group, please get in touch, in English or Japanese.';
sp[1].innerHTML = 'Email: <a href="mailto:info@outragespress.uk">info@outragespress.uk</a>';
for (var i = c.length - 1; i > 6; i--) box.removeChild(c[i]);
}

function forms(box, ja) {
var css = 'display:block;width:100%;box-sizing:border-box;margin:4px 0 0;padding:11px 12px;border:1px solid #c9cac4;border-radius:3px;background:#dad8cc;color:#222;font:inherit;font-size:16px';
function field(name, label, type, need, wide) {
var tag = type === 'area' ? '<textarea rows="4" ' : '<input type="' + type + '" ' + (name === 'email' ? 'autocomplete="email" ' : name === 'name' ? 'autocomplete="name" ' : '');
return '<label style="flex:1 1 ' + (wide ? '100%' : '240px') + ';min-width:0;font-size:15px;line-height:1.5">' + label + tag + 'name="' + name + '" maxlength="' + (type === 'area' ? 1500 : 150) + '"' + (need ? ' required' : '') + ' style="' + css + '">' + (type === 'area' ? '</textarea>' : '') + '</label>';
}
function build(kind, fields, note) {
var f = document.createElement('form');
f.style.cssText = 'display:flex;flex-wrap:wrap;gap:14px 16px;margin:18px 0 0';
f.innerHTML = fields + '<p style="flex:1 1 100%;margin:0;font-size:14px;line-height:1.6">' + note + '</p><button type="submit" style="margin:0 auto;padding:12px 30px;background:#e3b04b;color:#2f3a2d;border:0;border-radius:3px;font:inherit;font-weight:700;cursor:pointer">' + (ja ? '内容を確認する' : 'Next: check and send') + '</button>';
f.onsubmit = function () {
function v(n) { return f.elements[n] ? f.elements[n].value.trim() : ''; }
var msg = kind === 'preorder' ? 'Please email me when preorders open for The Peasants\u2019 Gospel.' : 'I\u2019d like to stock The Peasants\u2019 Gospel.\n\nShop or group: ' + v('shop') + '\nTown and country: ' + v('place') + (v('note') ? '\n\n' + v('note') : '');
msg += '\n\nReply in: ' + (ja ? 'Japanese' : 'English');
try { sessionStorage.setItem('op-form', JSON.stringify({ ja: ja, name: v('name'), email: v('email'), subject: 'Peasants\u2019 Gospel: ' + (kind === 'preorder' ? 'preorder notice' : 'stockist enquiry'), message: msg })); } catch (e) {
location.href = 'mailto:info@outragespress.uk?subject=' + encodeURIComponent('Peasants\u2019 Gospel') + '&body=' + encodeURIComponent(v('name') + '\n' + v('email') + '\n\n' + msg);
return false;
}
location.href = '/contact';
return false;
};
return f;
}
var shops = box.children[6];
var pre = box.children[5].cloneNode(false);
var inner = box.children[5].firstElementChild.cloneNode(false);
var tile = box.children[5].querySelector('span').cloneNode(true);
tile.textContent = '予';
var h = box.children[5].querySelector('h3').cloneNode(true);
h.textContent = ja ? '予約開始のお知らせ' : 'Hear when preorders open';
var p = document.createElement('p');
p.style.cssText = 'margin:0;line-height:1.85';
p.textContent = ja ? '予約の受付が始まりましたら、メールでお知らせします。' : 'Leave your details and I\u2019ll email you when preorders open.';
var need = ja ? '（必須）' : '';
var opt = ja ? '（任意）' : ' (optional)';
inner.appendChild(tile);
inner.appendChild(h);
inner.appendChild(p);
inner.appendChild(build('preorder', field('name', (ja ? 'お名前' : 'Name') + need, 'text', true) + field('email', (ja ? 'メールアドレス' : 'Email') + need, 'email', true), ja ? 'いただいた情報は、予約開始のお知らせにのみ使用します。' : 'I\u2019ll only use your details to tell you about preorders for this book.'));
pre.appendChild(inner);
box.insertBefore(pre, shops);
shops.firstElementChild.appendChild(build('stockist', field('shop', (ja ? '店名・団体名' : 'Shop or group') + need, 'text', true) + field('place', (ja ? '所在地（市区町村・国）' : 'Town and country') + need, 'text', true) + field('name', (ja ? 'ご担当者名' : 'Your name') + need, 'text', true) + field('email', (ja ? 'メールアドレス' : 'Email') + need, 'email', true) + field('note', (ja ? 'ご質問・ご要望' : 'Questions') + opt, 'area', false, true), ja ? 'いただいた情報は、お取り扱いについてのご連絡にのみ使用します。' : 'I\u2019ll only use your details to reply about stocking this book.'));
}

function contactPage() {
var d;
Array.prototype.forEach.call(document.querySelectorAll('main form input, main form textarea'), function (x) {
x.style.setProperty('color', '#222', 'important');
x.style.setProperty('-webkit-text-fill-color', '#222', 'important');
x.style.setProperty('caret-color', '#222', 'important');
});
try { d = JSON.parse(sessionStorage.getItem('op-form')); sessionStorage.removeItem('op-form'); } catch (e) {}
var form = document.querySelector('main form');
if (!d || !form) return;
var ja = { name: 'お名前', email: 'メールアドレス', subject: '件名', message: 'メッセージ' };
Array.prototype.forEach.call(form.querySelectorAll('label'), function (l) {
var k = l.textContent.trim().toLowerCase();
if (!ja[k]) return;
var el = l.control || document.getElementById(l.htmlFor);
if (!el) return;
el.value = d[k];
el.dispatchEvent(new Event('input', { bubbles: true }));
if (d.ja && !l.querySelector('input,textarea')) l.textContent = ja[k];
});
var tip = document.createElement('p');
tip.lang = d.ja ? 'ja' : 'en';
tip.textContent = d.ja ? 'まだ送信されていません。内容をご確認のうえ、下の「送信する」を押してください。' : 'Not sent yet. Check the details below, then press \u201cSend message\u201d.';
tip.style.cssText = 'margin:0 0 22px;padding:14px 18px;background:#c9cac4;color:#2f3a2d;border-radius:3px;font-weight:700;text-align:center;line-height:1.6';
form.insertBefore(tip, form.firstChild);
var b = form.querySelector('button[type=submit],input[type=submit],button:not([type])');
if (d.ja && b) { if (b.tagName === 'INPUT') b.value = '送信する'; else b.textContent = '送信する'; }
}

function japanesePage() {
document.documentElement.lang = 'ja';
var box = document.querySelector('main div[lang="ja"]');
if (!box) return;
var h1 = document.querySelector('main h1');
if (h1 && box.children[1]) {
h1.style.cssText = 'margin:26px 0 0;text-align:center;letter-spacing:.12em';
box.insertBefore(h1, box.children[1]);
}
var ja = location.hash === '#ja' || (location.hash !== '#en' && isJa());
if (!ja) { try { english(box, h1); } catch (e) {} }
try { forms(box, ja); } catch (e) {}
if (box.children[3]) Array.prototype.forEach.call(box.children[3].querySelectorAll('p'), function (x) {
[['text-align', 'center'], ['font-size', '16px'], ['max-width', 'none'], ['margin', '0 0 12px']].forEach(function (r) { x.style.setProperty(r[0], r[1], 'important'); });
});
var sw = document.createElement('p');
sw.style.cssText = 'margin:8px 0 0;text-align:center;font-size:15px';
sw.innerHTML = ja ? '<a href="#en" lang="en">Read in English</a>' : '<a href="#ja" lang="ja">日本語で読む</a>';
sw.firstChild.onclick = function () { location.hash = ja ? '#en' : '#ja'; window.scrollTo(0, 0); location.reload(); return false; };
if (box.children[2]) box.children[2].appendChild(sw);
if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
var items = [];
function add(el, delay, pop) {
el.style.opacity = '0';
el.style.transform = pop ? 'scale(.3)' : 'translateY(56px)';
el.style.transition = 'opacity .8s ease ' + delay + 'ms, transform .8s ' + (pop ? 'cubic-bezier(.3,1.7,.5,1)' : 'ease-out') + ' ' + delay + 'ms';
items.push(el);
}
Array.prototype.forEach.call(box.children, function (sec, i) {
if (i === 0) return;
var inner = sec.firstElementChild;
var parts = sec.style.borderTopWidth && inner ? inner.children : null;
if (!parts) { add(sec, 0); return; }
Array.prototype.forEach.call(parts, function (p, n) { add(p, Math.min(n, 3) * 130, p.tagName === 'SPAN'); });
});
var seen = new IntersectionObserver(function (list) {
list.forEach(function (e) { if (e.isIntersecting) show(e.target); });
}, { rootMargin: '0px 0px -12% 0px' });
function show(el) {
el.style.opacity = '1';
el.style.transform = 'none';
seen.unobserve(el);
}
items.forEach(function (el) { seen.observe(el); });
window.addEventListener('scroll', function () {
if (window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 60) items.forEach(show);
}, { passive: true });
}
})();
