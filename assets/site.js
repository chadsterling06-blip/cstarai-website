/* CSTAR AI site behavior. Motion values come from DESIGN.md §7. Content never depends on this file. */
(function () {
  var root = document.documentElement;
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(pointer: fine)').matches;
  if (reduced) root.classList.add('rm');

  var hasG = typeof window.gsap !== 'undefined';
  if (!hasG) { root.classList.add('rm'); }
  var gsap = window.gsap;

  // ---------- loader ----------
  function loaded() { root.classList.add('is-loaded'); }
  if (reduced) loaded(); else setTimeout(loaded, 900);

  // ---------- duplicate marquee for a seamless loop ----------
  var row = document.querySelector('.marquee__row');
  if (row && !reduced) {
    Array.prototype.slice.call(row.children).forEach(function (c) {
      var d = c.cloneNode(true); d.setAttribute('aria-hidden', 'true');
      var img = d.querySelector('img'); if (img) img.alt = '';
      row.appendChild(d);
    });
  }

  // ---------- smooth scroll ----------
  var lenis = null;
  if (!reduced && window.Lenis && hasG) {
    lenis = new window.Lenis({ lerp: 0.11, wheelMultiplier: 1, smoothWheel: true });
    if (window.ScrollTrigger) lenis.on('scroll', window.ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (id.length < 2) return;
        var el = document.querySelector(id);
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el, { offset: -64, duration: 1.2 });
      });
    });
  }

  // ---------- reveals and hero ----------
  if (hasG && !reduced && window.ScrollTrigger) {
    gsap.registerPlugin(window.ScrollTrigger);
    gsap.from('.hero__h1 .ln > span', { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.09, delay: 0.95 });
    gsap.from('.hero__side > *', { opacity: 0, y: 14, duration: 0.5, delay: 1.3, stagger: 0.08, ease: 'power2.out' });

    window.ScrollTrigger.batch('[data-rise]', {
      start: 'top 82%', once: true,
      onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 0.72, ease: 'power3.out', stagger: 0.07 }); }
    });

    var line = document.querySelector('.days__line span');
    if (line) gsap.to(line, { scaleX: 1, duration: 1.1, ease: 'power2.inOut', scrollTrigger: { trigger: '.days__track', start: 'top 80%', once: true } });
    gsap.from('.days__steps li', { opacity: 0, y: 16, duration: 0.5, stagger: 0.12, ease: 'power2.out', scrollTrigger: { trigger: '.days__track', start: 'top 80%', once: true } });

    // parallax photos
    gsap.utils.toArray('.pain__photo img, .btw__c img, .contact__bg img').forEach(function (img) {
      gsap.fromTo(img, { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: 'none', scrollTrigger: { trigger: img.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    // marquee speeds up with scroll velocity
    if (row) {
      window.ScrollTrigger.create({ trigger: '.people', start: 'top bottom', end: 'bottom top', onUpdate: function (s) {
        var v = Math.min(4, 1 + Math.abs(s.getVelocity()) / 800);
        row.style.animationDuration = (60 / v) + 's';
      } });
    }

    // word-by-word light-up
    var big = document.querySelector('[data-split]');
    if (big) {
      var walk = function (node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (n) {
          if (n.nodeType === 3) {
            var frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(function (w) {
              if (!w.trim()) { frag.appendChild(document.createTextNode(w)); return; }
              var s = document.createElement('span'); s.className = 'w'; s.textContent = w; frag.appendChild(s);
            });
            node.replaceChild(frag, n);
          } else if (n.nodeType === 1) walk(n);
        });
      };
      walk(big);
      var words = big.querySelectorAll('.w');
      window.ScrollTrigger.create({ trigger: big, start: 'top 85%', end: 'bottom 45%', scrub: true, onUpdate: function (s) {
        var n = Math.round(s.progress * words.length);
        for (var i = 0; i < words.length; i++) words[i].classList.toggle('on', i < n);
      } });
    }
  }

  // ---------- breaker panel card: flip breakers in sequence on hover ----------
  document.querySelectorAll('.brk i').forEach(function (b, i) { b.style.setProperty('--i', i); });

  // ---------- 3D tilt + glare ----------
  if (fine && !reduced) {
    document.querySelectorAll('[data-tilt]').forEach(function (el) {
      var glare = document.createElement('span'); glare.className = 'tilt__glare'; el.appendChild(glare);
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      var rx = 0, ry = 0, tx = 0, ty = 0, raf = 0;
      function loop() {
        rx += (tx - rx) * 0.12; ry += (ty - ry) * 0.12;
        el.style.transform = 'perspective(1000px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
        if (Math.abs(tx - rx) > 0.01 || Math.abs(ty - ry) > 0.01) raf = requestAnimationFrame(loop); else raf = 0;
      }
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        ty = (px - 0.5) * 10; tx = (0.5 - py) * 8;
        el.style.setProperty('--gx', px * 100 + '%'); el.style.setProperty('--gy', py * 100 + '%');
        if (!raf) raf = requestAnimationFrame(loop);
      });
      el.addEventListener('pointerleave', function () { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(loop); });
    });

    // magnetic buttons
    document.querySelectorAll('[data-magnet]').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.25).toFixed(1) + 'px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  // ---------- cursor layer ----------
  var cur = document.querySelector('.cur');
  if (cur && fine && !reduced) {
    var dot = cur.querySelector('.cur__dot'), ring = cur.querySelector('.cur__ring');
    var mx = -100, my = -100, rx2 = -100, ry2 = -100;
    window.addEventListener('pointermove', function (e) {
      mx = e.clientX; my = e.clientY; cur.classList.add('on');
      dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
      var t = e.target.closest && e.target.closest('a,button,label,[data-tilt]');
      cur.classList.toggle('hover', !!t);
    }, { passive: true });
    window.addEventListener('keydown', function (e) { if (e.key === 'Tab') cur.classList.remove('on'); });
    document.addEventListener('pointerleave', function () { cur.classList.remove('on'); });
    (function loop() {
      rx2 += (mx - rx2) * 0.18; ry2 += (my - ry2) * 0.18;
      ring.style.transform = 'translate(' + rx2.toFixed(1) + 'px,' + ry2.toFixed(1) + 'px)';
      requestAnimationFrame(loop);
    })();
  }

  // ---------- deploy board ----------
  var JOBS = {
    hvac: { name: 'HVAC', trade: 'HVAC shop', jobs: [
      ['AC replacement', 'AC out? Call a Baldwin County HVAC shop today.', 'AC Replacement in Baldwin County'],
      ['Heat pump install', 'Thinking heat pump? Talk to a local HVAC shop first.', 'Heat Pump Installs in Baldwin County'],
      ['Emergency AC repair', 'AC quit in July? Call a local HVAC shop now.', 'Emergency AC Repair in Baldwin County']] },
    plumbing: { name: 'Plumbing', trade: 'plumber', jobs: [
      ['Water heater replacement', 'No hot water? Call a Baldwin County plumber.', 'Water Heater Replacement in Baldwin County'],
      ['Drain & sewer line', 'Slow drains again? Call a local plumber.', 'Drain & Sewer Line Service in Baldwin County'],
      ['Leak repair', 'Found a leak? Call a Baldwin County plumber today.', 'Leak Repair in Baldwin County']] },
    electrical: { name: 'Electrical', trade: 'electrician', jobs: [
      ['Panel upgrade', 'Old panel? Talk to a licensed Baldwin County electrician.', 'Panel Upgrades in Baldwin County'],
      ['Generator install', 'Storm season coming? Ask a local electrician about a generator.', 'Generator Installs in Baldwin County'],
      ['EV charger install', 'New EV? Get a charger put in by a local electrician.', 'EV Charger Installs in Baldwin County']] }
  };
  var form = document.getElementById('boardForm');
  var rig = document.getElementById('rig');
  var svg = document.getElementById('wires');
  var say = document.getElementById('boardSay');
  if (!form || !rig || !svg) return;
  var month = new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' });
  var nodes = ['ad', 'site', 'line', 'phone', 'readout'].map(function (k) { return rig.querySelector('[data-node="' + k + '"]'); });
  var NS = 'http://www.w3.org/2000/svg';
  var paths = [];

  function drawWires() {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    paths = [];
    var box = rig.getBoundingClientRect();
    var wide = window.innerWidth >= 960;
    for (var i = 0; i < nodes.length - 1; i++) {
      var a = nodes[i].getBoundingClientRect(), b = nodes[i + 1].getBoundingClientRect(), d;
      if (wide && i < 3) {
        var y = a.top + a.height / 2 - box.top;
        d = 'M' + (a.right - box.left) + ' ' + y + ' L' + (b.left - box.left) + ' ' + y;
      } else if (wide) {
        var x1 = a.left + a.width / 2 - box.left, y1 = a.bottom - box.top, y2 = b.top - box.top, xm = b.left + b.width / 2 - box.left;
        d = 'M' + x1 + ' ' + y1 + ' C' + x1 + ' ' + (y1 + 30) + ' ' + xm + ' ' + (y2 - 30) + ' ' + xm + ' ' + y2;
      } else {
        var x = 28, ya = a.bottom - box.top, yb = b.top - box.top;
        d = 'M' + x + ' ' + ya + ' L' + x + ' ' + yb;
      }
      var base = document.createElementNS(NS, 'path'); base.setAttribute('d', d); base.setAttribute('class', 'w-base'); svg.appendChild(base);
      var lit = document.createElementNS(NS, 'path'); lit.setAttribute('d', d); lit.setAttribute('class', 'w-lit'); svg.appendChild(lit);
      var len = lit.getTotalLength();
      lit.style.strokeDasharray = len; lit.style.strokeDashoffset = reduced ? 0 : len;
      paths.push(lit);
    }
  }

  function setText(el, txt) { if (el) el.textContent = txt; }
  function update(animate) {
    var trade = form.trade.value;
    var T = JOBS[trade];
    var labels = form.querySelectorAll('#jobSeg span');
    T.jobs.forEach(function (j, i) { labels[i].textContent = j[0]; });
    var job = T.jobs[+form.job.value];
    var swap = function () {
      setText(rig.querySelector('[data-f="campaign"]'), 'CSTAR: ' + T.name + ' Sprint ' + month);
      setText(rig.querySelector('[data-f="adline"]'), job[1]);
      setText(rig.querySelector('[data-f="page"]'), job[2]);
      setText(rig.querySelector('[data-f="tag"]'), 'Source + job logged: ' + job[0]);
      setText(say, T.name + ', ' + job[0] + ': ad, site, tracked line, your phone, day-21 readout.');
    };
    if (!animate || reduced || !hasG) { swap(); nodes.forEach(function (n) { n.classList.add('lit'); }); paths.forEach(function (p) { p.style.strokeDashoffset = 0; }); return; }
    var tl = gsap.timeline();
    tl.to(nodes, { opacity: 0.35, duration: 0.16, onComplete: swap });
    tl.add(function () { nodes.forEach(function (n) { n.classList.remove('lit'); }); paths.forEach(function (p) { p.style.strokeDashoffset = p.getTotalLength(); }); });
    tl.to(nodes, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', stagger: 0.04, startAt: { y: 8 } });
    tl.add(function () { nodes[0].classList.add('lit'); });
    paths.forEach(function (p, i) {
      tl.to(p, { strokeDashoffset: 0, duration: 0.7, ease: 'power3.inOut' }, '>-0.14');
      tl.add(function () { nodes[i + 1].classList.add('lit'); });
    });
  }

  drawWires();
  update(false);
  form.addEventListener('change', function () { update(true); });
  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { drawWires(); update(false); }, 150); });

  // first wire-up when the board scrolls into view
  if (hasG && !reduced && window.ScrollTrigger) {
    nodes.forEach(function (n) { n.classList.remove('lit'); });
    paths.forEach(function (p) { p.style.strokeDashoffset = p.getTotalLength(); });
    window.ScrollTrigger.create({ trigger: rig, start: 'top 70%', once: true, onEnter: function () { update(true); } });

    // ambient current: an amber pulse runs the whole path every 3.2s
    setInterval(function () {
      if (document.hidden) return;
      paths.forEach(function (p, i) {
        var len = p.getTotalLength();
        var pulse = p.cloneNode(); pulse.setAttribute('class', 'w-pulse');
        pulse.style.strokeDasharray = '18 ' + len; pulse.style.strokeDashoffset = 18;
        svg.appendChild(pulse);
        gsap.to(pulse, { strokeDashoffset: -len, duration: 0.7, delay: i * 0.7, ease: 'none', onComplete: function () { pulse.remove(); } });
      });
    }, 3200);
  }
})();
