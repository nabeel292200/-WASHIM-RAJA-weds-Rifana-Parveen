/* ============================================================
   Washim & Rifana — site script
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Lenis smooth scroll ---------------- */
  if (!reducedMotion && window.Lenis){
    const lenis = new Lenis({ lerp:0.1, smoothWheel:true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time)=>{ lenis.raf(time*1000); });
    gsap.ticker.lagSmoothing(0);
  }

  /* ---------------- Opening sequence ----------------
     tap → envelope video plays, the card rises out with the details → page */
  const openingEl = document.getElementById('opening');
  const video = document.getElementById('opening-video');
  const skipBtn = document.getElementById('skip-btn');
  const openBtn = document.getElementById('open-invitation-btn');
  const music = document.getElementById('bg-music');
  const musicFab = document.getElementById('music-fab');

  let started = false, openingDone = false;

  function setPlaying(on){
    musicFab.classList.toggle('playing', on);
    musicFab.classList.toggle('needs-tap', !on);
  }
  music.addEventListener('playing', () => setPlaying(true));
  music.addEventListener('pause', () => setPlaying(false));

  function startExperience() {
    if (started) return;
    started = true;
    openingEl.classList.add('started');

    music.volume = 0.55;
    music.play().catch(() => {});

    video.play().catch(finishOpening);
    setTimeout(finishOpening, 20000); // in case the video stalls on a slow network
  }

  function finishOpening(){
    if (openingDone) return;
    openingDone = true;
    gsap.to(openingEl, {
      opacity:0, duration:.9, ease:'power2.inOut',
      onComplete: () => {
        openingEl.style.display = 'none';
        document.body.style.overflow = '';
        introReveal();
        ScrollTrigger.refresh();
      }
    });
  }

  document.body.style.overflow = 'hidden';
  gsap.set('#hero .reveal', { opacity:0 });
  gsap.set('#hero .write', { clipPath:'inset(-20% 100% -20% 0)' });

  openBtn.addEventListener('click', startExperience);
  // hold on the finished card so guests can read it
  video.addEventListener('ended', () => setTimeout(finishOpening, 800));
  video.addEventListener('error', () => { if (started) finishOpening(); });
  skipBtn.addEventListener('click', finishOpening);

  function introReveal(){
    gsap.fromTo('#hero .reveal',
      { opacity:0, y:40, filter:'blur(6px)' },
      { opacity:1, y:0, filter:'blur(0px)', duration:1.2, stagger:.25, ease:'power3.out' }
    );
    // the names appear as if being written, left to right
    gsap.to('#hero .write', { clipPath:'inset(-20% 0% -20% 0)', duration:1.8, stagger:.9, delay:.5, ease:'power1.inOut', clearProps:'clipPath' });
  }

  /* ---------------- Scroll reveals ---------------- */
  gsap.utils.toArray('.reveal').forEach(el => {
    if (el.closest('#hero')) return; // handled by intro
    gsap.fromTo(el, { opacity:0, y:36, filter:'blur(4px)' }, {
      opacity:1, y:0, filter:'blur(0px)', duration:1.1, ease:'power3.out',
      scrollTrigger:{ trigger: el, start:'top 92%' }
    });
  });

  gsap.utils.toArray('.stagger-group').forEach(group => {
    gsap.fromTo(group.children, { opacity:0, y:50 }, {
      opacity:1, y:0, duration:.9, stagger:.2, ease:'power3.out',
      scrollTrigger:{ trigger: group, start:'top 92%' }
    });
  });

  /* ---------------- Falling petals (every page) + sparkles ---------------- */
  const rand = (min, max) => min + Math.random()*(max-min);
  if (!reducedMotion){
    const petalWrap = document.querySelector('.petals');
    for (let i=0;i<16;i++){
      const p = document.createElement('span');
      p.className = 'petal' + ['', ' blush', '', ' gold'][i%4];
      const size = i%4 === 3 ? rand(5,8) : rand(10,18);
      p.style.width = p.style.height = size+'px';
      p.style.left = rand(0,95)+'%';
      p.style.animationDuration = rand(8,15)+'s';
      p.style.animationDelay = -rand(0,15)+'s';
      petalWrap.appendChild(p);
    }
    document.querySelectorAll('.bg-section').forEach(section => {
      const wrap = document.createElement('div');
      wrap.className = 'sparkles';
      for (let i=0;i<14;i++){
        const s = document.createElement('span');
        s.className = 'sparkle';
        s.style.width = s.style.height = rand(5,11)+'px';
        s.style.left = rand(3,95)+'%';
        s.style.top = rand(3,95)+'%';
        s.style.animationDuration = rand(2,5)+'s';
        s.style.animationDelay = -rand(0,5)+'s';
        wrap.appendChild(s);
      }
      section.appendChild(wrap);
    });
  }

  /* ---------------- Countdown ---------------- */
  const weddingDate = new Date('2027-01-24T11:00:00+05:30').getTime();
  const dEl=document.getElementById('cd-days'), hEl=document.getElementById('cd-hours'),
        mEl=document.getElementById('cd-mins'), sEl=document.getElementById('cd-secs');
  function tick(){
    const diff = Math.max(0, weddingDate - Date.now());
    const pad = (n) => String(n).padStart(2,'0');
    dEl.textContent = pad(Math.floor(diff/86400000));
    hEl.textContent = pad(Math.floor((diff%86400000)/3600000));
    mEl.textContent = pad(Math.floor((diff%3600000)/60000));
    sEl.textContent = pad(Math.floor((diff%60000)/1000));
  }
  tick(); setInterval(tick,1000);

  /* ---------------- Scratch card: reveal the wedding date ---------------- */
  (function scratchCard(){
    const wrap = document.getElementById('date-scratch');
    const cv = wrap && wrap.querySelector('canvas.scratch');
    const cal = wrap && wrap.closest('.calendar');
    if (!cv || !cal) return;
    const ctx = cv.getContext('2d', { willReadFrequently:true });
    let W = 0, H = 0, started = false, drawing = false, last = null, done = false, lastCheck = 0;

    function paintFoil(){
      W = cv.offsetWidth; H = cv.offsetHeight; if (!W || !H) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      cv.width = W*dpr; cv.height = H*dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, '#b8862a'); g.addColorStop(.28, '#f7dc8f'); g.addColorStop(.5, '#d6a43f'); g.addColorStop(.75, '#fbe8a8'); g.addColorStop(1, '#a87620');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      for (let i=0;i<W*H/25;i++){
        ctx.fillStyle = Math.random() < .5 ? 'rgba(255,248,215,.75)' : 'rgba(120,80,15,.35)';
        ctx.fillRect(Math.random()*W, Math.random()*H, 1.3, 1.3);
      }
      ctx.fillStyle = 'rgba(122,18,40,.85)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = '700 15px Cinzel, serif'; ctx.fillText('SCRATCH TO REVEAL', W/2, H/2 - 14);
      ctx.fillText('THE DATE', W/2, H/2 + 8);
      ctx.font = '700 22px serif'; ctx.fillText('\u2726', W/2, H/2 + 36);
    }
    paintFoil();
    window.addEventListener('load', () => { if (!started && !done) paintFoil(); });
    window.addEventListener('resize', () => { if (!started && !done) paintFoil(); });

    const pos = (e) => { const r = cv.getBoundingClientRect(); return { x:(e.clientX - r.left) * W / r.width, y:(e.clientY - r.top) * H / r.height }; };
    function scratchTo(p){
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = ctx.lineJoin = 'round'; ctx.lineWidth = 26;
      ctx.beginPath(); ctx.moveTo((last||p).x, (last||p).y); ctx.lineTo(p.x, p.y); ctx.stroke();
      last = p;
    }
    function cleared(){
      const d = ctx.getImageData(0, 0, cv.width, cv.height).data; let n = 0, t = 0;
      for (let i=3;i<d.length;i+=64){ t++; if (d[i] < 128) n++; }
      return n / t;
    }
    function reveal(){
      if (done) return; done = true;
      cal.classList.add('revealed');
      const hint = document.getElementById('scratch-hint');
      if (hint) gsap.to(hint, { opacity:0, y:-8, duration:.5, onComplete: () => { hint.style.display = 'none'; } });
      if (navigator.vibrate) navigator.vibrate(40);
    }
    cv.addEventListener('pointerdown', (e) => { if (done) return; started = drawing = true; last = null; cv.setPointerCapture(e.pointerId); scratchTo(pos(e)); e.preventDefault(); });
    cv.addEventListener('pointermove', (e) => {
      if (!drawing || done) return;
      scratchTo(pos(e));
      const now = performance.now();
      if (now - lastCheck > 90){ lastCheck = now; if (cleared() > .5) reveal(); }
    });
    const stop = () => { if (!drawing) return; drawing = false; last = null; if (!done && cleared() > .5) reveal(); };
    cv.addEventListener('pointerup', stop); cv.addEventListener('pointercancel', stop);
  })();

  /* ---------------- Music button ---------------- */
  musicFab.classList.add('needs-tap');
  musicFab.addEventListener('click', () => {
    if (music.paused) music.play().catch(() => {});
    else music.pause();
  });

});
