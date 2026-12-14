(function () {
  document.documentElement.classList.add('js');

  /* ---------- Scenery (original artwork drawn with SVG) ---------- */
  // Small seeded random so the forest looks the same on every visit
  var seed = 7;
  function rnd(a, b) { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); }

  function trunk(x, w, colour, lean) {
    var top = x + lean;
    return '<path fill="' + colour + '" d="M' + (x - w) + ' 900 C' + (x - w * 0.4) + ' 620 ' + (top - w * 0.7) + ' 340 ' + (top - w * 0.45) + ' -20 L' +
      (top + w * 0.45) + ' -20 C' + (top + w * 0.6) + ' 340 ' + (x + w * 0.45) + ' 620 ' + (x + w * 1.1) + ' 900 Z"/>' +
      '<path fill="none" stroke="' + colour + '" stroke-width="' + w * 0.28 + '" stroke-linecap="round" d="M' + top + ' ' + rnd(160, 330) + ' q' + rnd(-190, 190) + ' -40 ' + rnd(-260, 260) + ' -150"/>';
  }
  function canopy(colour) {
    var s = '';
    for (var i = 0; i < 26; i++) s += '<circle cx="' + rnd(0, 1600) + '" cy="' + rnd(-70, 60) + '" r="' + rnd(60, 150) + '" fill="' + colour + '"/>';
    return s;
  }
  function mushroom(x, y, k) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><circle r="58" cy="-44" fill="url(#halo)"/>' +
      '<path d="M-9 0 Q-4 -26 -7 -44 H9 Q5 -22 11 0Z" fill="#cdb98a"/><path d="M-42 -40 Q-30 -82 2 -82 Q34 -80 44 -40 Q0 -54 -42 -40Z" fill="#d9a441"/>' +
      '<circle cx="-12" cy="-64" r="5" fill="#ffe9a8"/><circle cx="16" cy="-60" r="4" fill="#ffe9a8"/></g>';
  }
  function lantern(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 -' + y + ' V-30" stroke="#120b06" stroke-width="3"/><circle r="66" fill="url(#halo)"/>' +
      '<path d="M-17 -22 H17 L22 24 H-22Z" fill="#ffbe55"/><path d="M-22 -22 L0 -40 L22 -22Z M-25 24 H25 V32 H-25Z M-2 -22 H2 V24 H-2Z" fill="#1c1009"/></g>';
  }

  function scene(page) {
    seed = { home: 7, about: 23, education: 41, faq: 59, contact: 77 }[page] || 7;
    var s = '<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs>' +
      '<radialGradient id="sky" cx=".5" cy=".34" r=".75"><stop offset="0" style="stop-color:var(--glow)"/><stop offset=".22" style="stop-color:var(--sky1)"/><stop offset="1" style="stop-color:var(--sky2)"/></radialGradient>' +
      '<radialGradient id="halo"><stop offset="0" stop-color="#ffd66b" stop-opacity=".55"/><stop offset="1" stop-color="#ffd66b" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="1600" height="900" fill="url(#sky)"/>';
    var i;
    for (i = 0; i < 15; i++) s += trunk(i * 115 + rnd(-40, 40), rnd(12, 24), 'var(--far)', rnd(-50, 50));
    if (page === 'about') for (i = 0; i < 4; i++) s += '<path d="M' + (500 + i * 170) + ' -20 l60 0 l-330 940 l-150 0z" fill="#fff" opacity=".045"/>';
    [90, 300, 1310, 1520].forEach(function (x) { s += trunk(x + rnd(-30, 30), rnd(46, 80), 'var(--mid)', rnd(-70, 70)); });
    s += canopy('var(--mid)');
    s += '<path fill="var(--near)" d="M0 760 C260 690 440 800 700 790 S1180 690 1600 750 V900 H0Z"/>';

    if (page === 'contact') {
      // Stone archway with a glowing portal
      s += '<circle cx="800" cy="500" r="330" fill="url(#halo)"/>' +
        '<path d="M520 830 V430 C520 240 650 140 800 140 S1080 240 1080 430 V830 H990 V440 C990 310 910 230 800 230 S610 310 610 440 V830Z" fill="#4a4a3c" stroke="#23241c" stroke-width="10"/>' +
        '<path d="M520 560h90M520 690h90M990 560h90M990 690h90M560 280l80 60M1040 280l-80 60M800 140v90" stroke="#23241c" stroke-width="6" fill="none"/>';
      s += lantern(470, 560) + lantern(1130, 560);
    } else if (page === 'education' || page === 'faq') {
      // Library: lanterns and shelves of books
      [130, 290, 1310, 1470].forEach(function (x) { s += lantern(x, rnd(190, 390)); });
      [40, 1180].forEach(function (x) {
        for (var row = 0; row < 3; row++) {
          var y = 500 + row * 120;
          for (var bx = x; bx < x + 370; bx += 26) {
            var h = rnd(52, 92);
            s += '<rect x="' + bx + '" y="' + (y - h) + '" width="22" height="' + h + '" rx="3" fill="hsl(' + rnd(8, 45) + ' ' + rnd(35, 60) + '% ' + rnd(18, 36) + '%)"/>';
          }
          s += '<rect x="' + (x - 14) + '" y="' + y + '" width="410" height="14" fill="#241308"/>';
        }
      });
    } else {
      s += '<path d="M640 900 C690 830 900 830 860 790 S760 750 800 735" fill="none" stroke="var(--glow)" stroke-width="30" opacity=".22" stroke-linecap="round"/>';
      for (i = 0; i < 17; i++) {
        var x = i < 9 ? rnd(30, 560) : rnd(1040, 1570);
        s += mushroom(x, rnd(760, 880), rnd(0.45, 1.35));
      }
    }
    return s + '</svg>';
  }

  var backdrop = document.getElementById('backdrop');
  function paint(page) {
    backdrop.innerHTML = scene(page);
    backdrop.style.backgroundImage = '';
    // Optional: put your own picture in assets/<page>.jpg and it replaces the drawing
    var picture = new Image();
    picture.onload = function () {
      if (document.body.dataset.page !== page) return;
      backdrop.innerHTML = '';
      backdrop.style.backgroundImage = 'url(assets/' + page + '.jpg)';
    };
    picture.src = 'assets/' + page + '.jpg';
  }

  var flies = document.getElementById('flies');
  for (var f = 0; f < 34; f++) {
    var dot = document.createElement('i');
    dot.style.cssText = 'left:' + Math.random() * 100 + '%;top:' + Math.random() * 100 + '%;animation-delay:-' + Math.random() * 9 + 's';
    flies.appendChild(dot);
  }

  /* ---------- Pages ---------- */
  var pages = document.querySelectorAll('.page');
  var observer = 'IntersectionObserver' in window && new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('shown'); observer.unobserve(e.target); } });
  });
  function show() {
    var id = location.hash.slice(1);
    var target = document.getElementById(id);
    if (!target || !target.classList.contains('page')) id = 'home';
    pages.forEach(function (p) { p.classList.toggle('active', p.id === id); });
    document.body.dataset.page = id;
    paint(id);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  window.addEventListener('hashchange', show);
  show();
  document.querySelectorAll('.reveal').forEach(function (el) {
    if (observer) observer.observe(el); else el.classList.add('shown');
  });

  /* ---------- Sky mood ---------- */
  var moods = ['forest', 'moon', 'ember'];
  function setMood(name) {
    document.documentElement.dataset.mood = name;
    try { localStorage.setItem('mood', name); } catch (e) { /* storage blocked */ }
  }
  try { var saved = localStorage.getItem('mood'); if (moods.indexOf(saved) > -1) setMood(saved); } catch (e) { /* storage blocked */ }

  var speech = document.getElementById('speech');
  function swish() {
    var w = document.getElementById('wizard');
    w.classList.remove('casting');
    void w.offsetWidth; // restart the animation
    w.classList.add('casting');
  }
  document.getElementById('mood').addEventListener('click', function () {
    setMood(moods[(moods.indexOf(document.documentElement.dataset.mood) + 1) % moods.length]);
    speech.textContent = 'Abracadabra! A new sky.';
    swish();
  });

  var lines = ['I build with React.js and Node.js.', 'MongoDB and BigQuery hold my data.', 'Try the charms around me!', 'My favourite spell? Fixing bugs.'];
  var next = 0;
  document.getElementById('wizard').addEventListener('click', function () {
    speech.textContent = lines[next++ % lines.length];
    swish();
  });

  /* ---------- Forest sounds (generated, off by default) ---------- */
  var audio, timer;
  function chime() {
    var notes = [523.25, 587.33, 659.25, 783.99, 880];
    var o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
    o.frequency.value = notes[Math.floor(Math.random() * notes.length)];
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.05, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
    o.connect(g); g.connect(audio.destination);
    o.start(t); o.stop(t + 2.5);
  }
  var sound = document.getElementById('sound');
  sound.addEventListener('click', function () {
    var on = sound.getAttribute('aria-pressed') !== 'true';
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    sound.setAttribute('aria-pressed', String(on));
    clearInterval(timer);
    if (on) { audio = audio || new Ctx(); audio.resume(); chime(); timer = setInterval(chime, 900); }
  });

  /* ---------- Contact form: opens the visitor's email app ---------- */
  document.getElementById('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(e.target);
    var body = d.get('message') + '\n\nFrom: ' + d.get('name') + ' (' + d.get('email') + ')';
    location.href = 'mailto:kalaivanig12mk@gmail.com?subject=' + encodeURIComponent('Portfolio message from ' + d.get('name')) + '&body=' + encodeURIComponent(body);
    document.getElementById('note').textContent = 'Your email app should open. Press send there to deliver the message.';
  });
})();
