(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
const WA = '5519996481602';
const LOGO = 'https://www.academiaelitesports.com.br/wp-content/uploads/2025/09/LOGO-REDONDO.png';
const IMG = 'https://www.academiaelitesports.com.br/wp-content/uploads/2025/09/';
const waLink = (msg, num = WA) => `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
const PAGE = document.body.dataset.page || 'inicio';

/* ================= ícones ================= */
const I = {
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>',
  tel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8V6.3c0-.8.2-1.3 1.4-1.3H17V2h-2.6C11.3 2 10 3.6 10 6.2V8H8v3h2v11h4V11h2.7l.3-3z"/></svg>',
};

/* ================= estrutura comum ================= */
const NAV = [['inicio', 'index.html', 'Início'], ['academia', 'academia.html', 'A academia'], ['piscinas', 'piscinas.html', 'Piscinas'],
  ['modalidades', 'modalidades.html', 'Modalidades'], ['duvidas', 'duvidas.html', 'Dúvidas'], ['contato', 'contato.html', 'Contato']];
document.body.insertAdjacentHTML('afterbegin', `
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<div class="progress" id="progress" aria-hidden="true"></div>
<header class="top" id="top"><div class="wrap top-in">
  <a class="brand" href="index.html" aria-label="Academia Elite Sports, início"><img src="${LOGO}" alt="" width="56" height="56"><span><b>Elite Sports</b><small>Academia desde 1997</small></span></a>
  <nav class="menu" id="menu" aria-label="Principal">${NAV.map(([k, h, t]) => `<a href="${h}"${k === PAGE ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
  <a class="btn btn-orange top-cta" data-wa="Olá! Vim pelo site e quero saber mais sobre a academia." href="https://wa.me/${WA}">${I.wa.replace('<svg', '<svg class="wa-ico"')}<span>WhatsApp</span></a>
  <button class="burger" id="burger" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button>
</div></header>`);
document.body.insertAdjacentHTML('beforeend', `
<footer class="foot2"><div class="wrap">
  <div class="foot2-grid">
    <div class="foot2-brand"><img src="${LOGO}" alt="Academia Elite Sports" width="84" height="84"><p>Fidelizando clientes e amigos desde 1997.</p></div>
    <div><h3>Páginas</h3>${NAV.map(([, h, t]) => `<a href="${h}">${t}</a>`).join('')}</div>
    <div><h3>Visite</h3><p>R. Luiz Razera, 491<br>Jardim Elite, Piracicaba (SP)<br>13417-530</p><p class="foot2-hours">Das 6h às 21h</p></div>
    <div><h3>Fale com a gente</h3><a data-wa="Olá! Vim pelo site da Elite Sports." href="https://wa.me/${WA}">WhatsApp (19) 99648-1602</a><a href="tel:+551934263620">(19) 3426-3620</a><a href="mailto:elitesports@academiaelitesports.com.br">E-mail</a><a href="https://www.instagram.com/academiaelitesports/" target="_blank" rel="noopener">Instagram</a><a href="https://www.facebook.com/AcademiaEliteSportsPiracicaba" target="_blank" rel="noopener">Facebook</a></div>
  </div>
  <div class="foot2-big" aria-hidden="true">Sua saúde merece.</div>
  <p class="foot2-copy">© ${new Date().getFullYear()} Academia Elite Sports, Piracicaba (SP)</p>
</div></footer>
<div class="dock" id="dock">
  <div class="dock-panel" id="dockPanel" role="menu" aria-label="Canais de contato">
    <p class="dock-title">Fale com a Elite<small>Atendimento das 6h às 21h</small></p>
    <a role="menuitem" class="dock-item d-wa" data-wa="Olá! Vim pelo site da Elite Sports." href="https://wa.me/${WA}"><i>${I.wa}</i><span><b>WhatsApp</b>(19) 99648-1602</span></a>
    <a role="menuitem" class="dock-item d-tel" href="tel:+551934263620"><i>${I.tel}</i><span><b>Telefone fixo</b>(19) 3426-3620</span></a>
    <a role="menuitem" class="dock-item d-ig" href="https://www.instagram.com/academiaelitesports/" target="_blank" rel="noopener"><i>${I.ig}</i><span><b>Instagram</b>@academiaelitesports</span></a>
    <a role="menuitem" class="dock-item d-fb" href="https://www.facebook.com/AcademiaEliteSportsPiracicaba" target="_blank" rel="noopener"><i>${I.fb}</i><span><b>Facebook</b>Academia Elite Sports</span></a>
  </div>
  <button class="dock-btn" id="dockBtn" aria-expanded="false" aria-controls="dockPanel"><span class="dock-ico">${I.wa}<span class="dock-x" aria-hidden="true"></span></span><span class="dock-label">Fale conosco</span></button>
</div>`);

/* ================= dados ================= */
const GROUPS = { agua: 'Na piscina', forca: 'Musculação', gin: 'Ginástica', mente: 'Corpo e mente', luta: 'Luta' };
// [nome, grupo, foto, descrição, objetivos]
const MODS = [
  ['Natação infantil e adulto', 'agua', 'ScreenHunter-11881.jpg', 'Aulas de deslocamento na água com braços e pernas, nos quatro estilos: crawl, peito, costas e borboleta. Turmas para crianças e adultos.', ['nadar']],
  ['Hidroginástica', 'agua', 'sddefault.jpg', 'Exercício aeróbico com movimentos na água. Ajuda na queima de calorias e na perda de peso quando combinado com uma alimentação equilibrada.', ['calorias', 'nadar']],
  ['Musculação', 'forca', 'musculacao.jpg', 'Treino de força com pesos, máquinas, elásticos ou o peso do corpo para fortalecer e desenvolver a massa muscular.', ['forca']],
  ['Pilates', 'mente', 'ScreenHunter-11882.jpg', 'Método que fortalece corpo e mente, trabalhando força, flexibilidade, equilíbrio e postura.', ['forca', 'flex']],
  ['Yoga', 'mente', 'vedo_f3ub86200.png', 'Prática milenar que une corpo, mente e respiração com posturas e meditação. Traz equilíbrio e reduz o estresse e a ansiedade.', ['flex', 'relaxar']],
  ['Spinning', 'gin', 'benefits-of-spinning-.jpg', 'Ciclismo indoor no ritmo da música, com mudanças de intensidade e resistência. Queima calorias e fortalece pernas e glúteos.', ['calorias']],
  ['Zumba', 'gin', 'ScreenHunter-11883.jpg', 'Dança com exercícios aeróbicos para melhorar o condicionamento, fortalecer os músculos e queimar calorias.', ['calorias', 'dancar']],
  ['Jump', 'gin', 'bomb-jump.jpg', 'Atividade cardiovascular de baixo impacto em mini trampolim, para condicionar o corpo e queimar calorias.', ['calorias']],
  ['Gap', 'gin', 'gap.jpg', 'Treino localizado para glúteo, abdômen e perna, com fortalecimento e tonificação dessas regiões.', ['forca']],
  ['Localizada', 'gin', 'Quais-os-beneficios-de-exercicios-de-ginastica-localizada-1.jpg', 'Movimentos repetitivos para tonificar e fortalecer grupos musculares específicos, como braços, pernas e abdômen.', ['forca']],
  ['Alongamento', 'gin', 'alongamento.jpg', 'Aumenta ou mantém a flexibilidade, melhora a amplitude de movimento e ajuda a prevenir lesões.', ['flex']],
  ['Muay thai', 'luta', 'ScreenHunter-11879.jpg', 'Arte marcial tailandesa com socos, chutes, cotoveladas e joelhadas. Desenvolve disciplina, autoconfiança e respeito.', ['lutar']],
];
window.ELITE = { MODS, GROUPS, IMG, waLink };

/* ================= raias de modalidades ================= */
const lanes = $('#lanes');
if (lanes) {
  const only = lanes.dataset.only ? lanes.dataset.only.split(',') : null;
  const list = MODS.map((m, i) => [m, i]).filter(([m]) => !only || only.includes(m[1]));
  lanes.innerHTML = list.map(([[name, g, img, txt, goals], i]) => `
  <li class="lane" data-g="${g}" data-goals="${goals.join(' ')}">
    <button class="lane-btn" aria-expanded="false" aria-controls="lane-${i}"><span class="lane-glow" aria-hidden="true"></span>
      <span class="lane-name">${name}</span><span class="lane-where">${GROUPS[g]}</span><span class="lane-plus" aria-hidden="true"></span>
    </button>
    <div class="lane-body" id="lane-${i}"><div><div class="lane-inner">
      <img src="${IMG}${img}" alt="Aula de ${name.toLowerCase()} na Elite Sports" loading="lazy">
      <div><p>${txt}</p>
        <a class="btn btn-orange" href="${waLink(`Olá! Quero saber os horários de ${name}.`)}" target="_blank" rel="noopener">Perguntar horários de ${name.split(' ')[0].toLowerCase()}</a></div>
    </div></div></div>
  </li>`).join('');
  lanes.addEventListener('click', e => {
    const btn = e.target.closest('.lane-btn'); if (!btn) return;
    const li = btn.parentElement, open = !li.classList.contains('open');
    if (!RM) {
      const r = btn.getBoundingClientRect(), d = document.createElement('span'); d.className = 'ripple';
      d.style.left = (e.clientX ? e.clientX - r.left : r.width / 2) + 'px'; d.style.top = (e.clientY ? e.clientY - r.top : r.height / 2) + 'px';
      btn.appendChild(d); d.addEventListener('animationend', () => btn.removeChild(d));
    }
    li.classList.toggle('open', open); btn.setAttribute('aria-expanded', open);
  });
  lanes.addEventListener('pointermove', e => {
    const b = e.target.closest('.lane-btn'); if (!b) return; const r = b.getBoundingClientRect();
    b.style.setProperty('--mx', e.clientX - r.left + 'px'); b.style.setProperty('--my', e.clientY - r.top + 'px');
  });
  const chips = $('#chips');
  if (chips) {
    const count = g => MODS.filter(m => g === 'all' || m[1] === g).length;
    chips.innerHTML = [['all', 'Todas'], ...Object.entries(GROUPS)].map(([k, v]) =>
      `<button type="button" data-f="${k}" aria-pressed="${k === 'all'}">${v}<small>${count(k)}</small></button>`).join('');
    chips.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('#chips button').forEach(x => x.setAttribute('aria-pressed', x === b));
      $$('#goals button').forEach(x => x.setAttribute('aria-pressed', false)); lanes.classList.remove('picking');
      $$('.lane').forEach(l => { l.hidden = b.dataset.f !== 'all' && l.dataset.g !== b.dataset.f; l.classList.remove('match'); });
      const n = $('#goalNote'); if (n) n.textContent = '';
    });
  }
  /* "qual combina com você" */
  const goals = $('#goals');
  if (goals) goals.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const on = b.getAttribute('aria-pressed') !== 'true';
    $$('#goals button').forEach(x => x.setAttribute('aria-pressed', x === b && on));
    $$('#chips button').forEach(x => x.setAttribute('aria-pressed', x.dataset.f === 'all'));
    let n = 0;
    $$('.lane').forEach(l => { l.hidden = false; const m = on && l.dataset.goals.split(' ').includes(b.dataset.goal); l.classList.toggle('match', m); if (m) n++; });
    lanes.classList.toggle('picking', on);
    $('#goalNote').textContent = on ? `${n} ${n === 1 ? 'modalidade combina' : 'modalidades combinam'} com “${b.textContent.trim()}”. Elas estão destacadas abaixo.` : '';
    if (on) { const first = $('.lane.match'); if (first) first.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' }); }
  });
}

/* ================= depoimentos ================= */
const q = $('#quotes');
if (q) {
  const qs = $$('#quotes .q'), dots = $('#qDots'), off = i => qs[i].offsetLeft - qs[0].offsetLeft;
  const step = () => (q.querySelector('.q:not(.q-big)')?.offsetWidth || 400) + 18;
  $('#qPrev').onclick = () => q.scrollBy({ left: -step(), behavior: 'smooth' });
  $('#qNext').onclick = () => q.scrollBy({ left: step(), behavior: 'smooth' });
  dots.innerHTML = qs.map((_, i) => `<button role="tab" aria-label="Depoimento ${i + 1}" aria-current="${i === 0}"></button>`).join('');
  const dbs = $$('#qDots button');
  dbs.forEach((d, i) => d.onclick = () => q.scrollTo({ left: off(i), behavior: 'smooth' }));
  q.addEventListener('scroll', () => {
    let best = 0; qs.forEach((_, i) => { if (Math.abs(off(i) - q.scrollLeft) < Math.abs(off(best) - q.scrollLeft)) best = i; });
    if (q.scrollLeft + q.clientWidth >= q.scrollWidth - 4) best = qs.length - 1;
    dbs.forEach((d, i) => d.setAttribute('aria-current', i === best));
  }, { passive: true });
}

/* ================= dúvidas: busca ================= */
const fq = $('#faqSearch');
if (fq) {
  const items = $$('.faq-list details'), cats = $$('#faqCats button'), empty = $('#faqEmpty');
  let cat = 'all';
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const apply = () => {
    const t = norm(fq.value.trim()); let n = 0;
    items.forEach(d => { const ok = (cat === 'all' || d.dataset.cat === cat) && (!t || norm(d.textContent).includes(t)); d.hidden = !ok; if (ok) n++; if (t && ok) d.open = true; });
    empty.hidden = n > 0;
  };
  fq.addEventListener('input', apply);
  cats.forEach(b => b.onclick = () => { cat = b.dataset.cat; cats.forEach(x => x.setAttribute('aria-pressed', x === b)); apply(); });
}

/* ================= contato: mensagem pronta ================= */
const cf = $('#waForm');
if (cf) {
  const sel = $('#cfMod');
  sel.innerHTML = '<option value="">Ainda não sei</option>' + MODS.map(m => `<option>${m[0]}</option>`).join('');
  const pre = new URLSearchParams(location.search).get('modalidade'); if (pre) sel.value = pre;
  const build = () => {
    const nome = $('#cfNome').value.trim(), mod = sel.value, per = cf.querySelector('input[name=periodo]:checked')?.value, msg = $('#cfMsg').value.trim();
    let t = `Olá! ${nome ? `Meu nome é ${nome}. ` : ''}`;
    t += mod ? `Tenho interesse em ${mod}` : 'Quero conhecer a academia';
    t += per ? `, de preferência no período da ${per}.` : '.';
    if (msg) t += ` ${msg}`;
    $('#cfPreview').textContent = t; return t;
  };
  cf.addEventListener('input', build); build();
  cf.addEventListener('submit', e => { e.preventDefault(); window.open(waLink(build()), '_blank', 'noopener'); });
}

/* ================= galeria com ampliação ================= */
const gal = $('#gallery');
if (gal) {
  const figs = $$('#gallery button'), box = $('#lightbox'), img = $('#lbImg'), cap = $('#lbCap');
  let cur = 0;
  const show = i => { cur = (i + figs.length) % figs.length; const f = figs[cur]; img.src = f.dataset.full; img.alt = f.querySelector('img').alt; cap.textContent = `${cur + 1} de ${figs.length}`; };
  figs.forEach((f, i) => f.onclick = () => { show(i); box.showModal(); });
  $('#lbPrev').onclick = () => show(cur - 1); $('#lbNext').onclick = () => show(cur + 1); $('#lbClose').onclick = () => box.close();
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
  box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
}

/* ================= WhatsApp com mensagem pronta ================= */
$$('[data-wa]').forEach(a => { a.href = waLink(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });
$$('[data-wa-num]').forEach(a => { a.href = waLink('Olá! Vim pelo site da Elite Sports.', a.dataset.waNum); a.target = '_blank'; a.rel = 'noopener'; });

/* ================= cabeçalho, progresso, menu ================= */
const top = $('#top'), burger = $('#burger'), menu = $('#menu'), prog = $('#progress');
const onScroll = () => {
  top.classList.toggle('solid', scrollY > 40 || menu.classList.contains('open'));
  prog.style.setProperty('--p', Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)));
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();
burger.addEventListener('click', () => {
  const o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o);
  burger.setAttribute('aria-label', o ? 'Fechar menu' : 'Abrir menu'); onScroll();
});

/* números contando */
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const el = e.target, end = +el.dataset.count; if (RM) return;
  const t0 = performance.now(), dur = 1400;
  const tick = t => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
  el.textContent = 0; requestAnimationFrame(tick);
}), { threshold: .6 });
$$('[data-count]').forEach(el => cio.observe(el));

/* botões magnéticos */
if (FINE && !RM) $$('.magnet').forEach(b => {
  b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect();
    b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
  b.addEventListener('pointerleave', () => { b.style.transform = ''; });
});

/* menu flutuante de contato */
const dock = $('#dock'), dockBtn = $('#dockBtn');
const setDock = o => { dock.classList.toggle('open', o); dockBtn.setAttribute('aria-expanded', o); };
dockBtn.addEventListener('click', () => { const o = !dock.classList.contains('open'); setDock(o); if (o) $('#dockPanel a').focus({ preventScroll: true }); });
document.addEventListener('click', e => { if (!dock.contains(e.target)) setDock(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && dock.classList.contains('open')) { setDock(false); dockBtn.focus(); } });
})();
