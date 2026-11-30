(() => {
    const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
    const h = $('header'), b = $('.burger'), n = $('.nav');
    const sc = () => h.classList.toggle('sc', scrollY > 30); sc(); addEventListener('scroll', sc, { passive: true });
    b.addEventListener('click', () => { const o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o) });
    $$('.nav a').forEach(a => a.addEventListener('click', () => { n.classList.remove('open'); b.setAttribute('aria-expanded', 'false') }));
    const io = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return; const t = e.target; t.classList.add('in'); io.unobserve(t);
        if (t.dataset.count) { const end = +t.dataset.count, s = performance.now(); const f = x => { const p = Math.min((x - s) / 1600, 1); t.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString('pl-PL') + (t.dataset.suf || ''); p < 1 && requestAnimationFrame(f) }; requestAnimationFrame(f) }
    }), { threshold: .15 });
    $$('[data-r],[data-count]').forEach(el => { if (el.dataset.d) el.style.transitionDelay = el.dataset.d + 'ms'; io.observe(el) });
    const m = $('#demo'), op = () => m.showModal ? m.showModal() : m.setAttribute('open', '');
    $$('[data-demo]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); op() }));
    $$('form').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); op(); f.reset() }));
    $$('[data-close]').forEach(x => x.addEventListener('click', () => m.close ? m.close() : m.removeAttribute('open')));
    m.addEventListener('click', e => { if (e.target === m) m.close() });
    const secs = $$('main section[id]'); if (secs.length > 1 && $('.nav a[href^="#"]')) { const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('.nav a').forEach(a => a.classList.toggle('act', a.getAttribute('href') === '#' + e.target.id)) }), { rootMargin: '-45% 0px -50% 0px' }); secs.forEach(s => so.observe(s)) }
})();