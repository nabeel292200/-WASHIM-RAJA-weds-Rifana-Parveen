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
  video.addEventListener('ended', () => setTimeout(finishOpening, 2000));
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

  /* ---------------- Music button ---------------- */
  musicFab.classList.add('needs-tap');
  musicFab.addEventListener('click', () => {
    if (music.paused) music.play().catch(() => {});
    else music.pause();
  });

});
