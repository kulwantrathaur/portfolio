(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  root.classList.add('js');

  /* ---------- footer ---------- */
  $('#y').textContent = new Date().getFullYear();
  $('#gen').textContent = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const clock = $('#clock');
  const tick = () => clock.textContent = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' });
  tick(); setInterval(tick, 20000);

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---------- the test run ---------- */
  const tests = $$('.t');
  const suites = $$('.suite');
  const total = tests.length;
  const ring = $('#ring'), C = 2 * Math.PI * 52;
  ring.style.strokeDasharray = C;
  $('#totalCount').textContent = total;
  $('#chipAll').textContent = total;

  const pill = $('#runPill'), pillText = $('span', pill), verdict = $('#verdict');
  const setCount = n => {
    $('#passCount').textContent = n;
    $('#legendPass').textContent = n;
    $('#chipPass').textContent = n;
    ring.style.strokeDashoffset = C * (1 - n / total);
  };
  const updateSuites = () => suites.forEach(s => {
    const ts = $$('.t', s), done = ts.filter(t => t.classList.contains('pass')).length;
    const el = $('.s-count', s);
    el.textContent = done === ts.length ? `✓ ${done} passed` : `${done}/${ts.length}`;
    el.classList.toggle('done', done === ts.length);
  });

  let runId = 0;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function run() {
    const id = ++runId;
    tests.forEach(t => t.classList.remove('pass', 'running'));
    pill.classList.remove('pass'); pillText.textContent = 'Running';
    verdict.classList.remove('on');
    setCount(0); updateSuites();
    if (reduce) {
      tests.forEach(t => t.classList.add('pass'));
      setCount(total); updateSuites(); finish(); return;
    }
    await wait(500);
    for (let i = 0; i < tests.length; i++) {
      if (id !== runId) return;
      const t = tests[i];
      t.classList.add('running');
      await wait(110 + Math.random() * 90);
      if (id !== runId) return;
      t.classList.remove('running'); t.classList.add('pass');
      setCount(i + 1); updateSuites();
    }
    await wait(250);
    if (id === runId) finish();
  }
  function finish() {
    pill.classList.add('pass'); pillText.textContent = 'Passed';
    verdict.classList.add('on');
  }
  $('#rerun').addEventListener('click', () => { $('#checks').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); run(); });

  const start = () => run();
  document.fonts ? document.fonts.ready.then(start) : start();
})();
