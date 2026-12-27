/* Raja Lebuhraya — Design Pack v2 Interactive Script (js/app.js) */
const GARAGE_ROSTER = [
  {
    id: 'helang250', name: 'Helang 250', cls: 'Street Class • Starter Hero',
    img: 'assets/bikes/helang_250_street.jpg',
    desc: 'Agile 250cc naked streetfighter built for tight Klang Valley lane-splitting and quick lateral counter-kicks.',
    speed: 68, accel: 74, handle: 90, armour: 66
  },
  {
    id: 'kilas155', name: 'Kilas 155', cls: 'Kapcai Class • Underbone Icon',
    img: 'assets/bikes/kilas_155_kapcai.jpg',
    desc: 'Featherweight Malaysian underbone kapcai with razor-sharp Lorong Motosikal cornering and high near-miss nitro gain.',
    speed: 58, accel: 72, handle: 96, armour: 52
  },
  {
    id: 'santan160', name: 'Santan 160', cls: 'Scooter Class • Urban Maxi',
    img: 'assets/bikes/santan_160_scooter.jpg',
    desc: 'Smooth CVT twist-and-go maxi scooter engineered for effortless rain-slick E11 Puchong traffic weaving.',
    speed: 60, accel: 76, handle: 88, armour: 60
  },
  {
    id: 'taufan400', name: 'Taufan 400', cls: 'Sport Class • Full Fairing',
    img: 'assets/bikes/taufan_400_sport.jpg',
    desc: 'Aerodynamic twin-cylinder sportbike linking starter commuters to 220+ km/h expressway duels.',
    speed: 82, accel: 84, handle: 83, armour: 68
  },
  {
    id: 'kopi900', name: 'Kopi 900 Pekat', cls: 'Cafe Racer Class • Heritage Torque',
    img: 'assets/bikes/kopi_900_caferacer.jpg',
    desc: 'Torquey retro twin in matte black and bronze—punches hard out of Melaka & Ipoh corners.',
    speed: 84, accel: 88, handle: 78, armour: 75
  },
  {
    id: 'rimba800', name: 'Rimba 800', cls: 'Adventure Class • All-Weather',
    img: 'assets/bikes/rimba_800_adventure.jpg',
    desc: 'Tall crash-barred dual-sport built for East Coast monsoon splash zones and Pan Borneo roadworks.',
    speed: 80, accel: 79, handle: 82, armour: 90
  },
  {
    id: 'gajah1200', name: 'Gajah 1200', cls: 'Touring Class • Highway Juggernaut',
    img: 'assets/bikes/gajah_1200_touring.jpg',
    desc: 'Heavy interstate sport-tourer with hard panniers—shrugs off rival side-slams on long North-South runs.',
    speed: 86, accel: 77, handle: 72, armour: 96
  },
  {
    id: 'harimau1000', name: 'Harimau 1000', cls: 'Superbike Class • Apex Predator',
    img: 'assets/bikes/harimau_1000_superbike.jpg',
    desc: 'Flagship 1000cc winged superbike built for 280+ km/h Jelajah Malaysia championship sprints.',
    speed: 99, accel: 97, handle: 85, armour: 74
  },
  {
    id: 'rider_hero', name: 'Armoured Highway Rider', cls: 'Player Character • Articulated Combat',
    img: 'assets/bikes/rider_armoured.jpg',
    desc: 'Full-jointed rider rig with real knee-chamber snap kicks (Q / E) and weapon swings (Rotan, Umbrella, Newspaper, Spare Helmet).',
    speed: 85, accel: 85, handle: 92, armour: 88
  },
  {
    id: 'roket_boss', name: 'Roket (Kapcai Kilat Leader)', cls: 'Rival Crew Boss • North & Klang Gate',
    img: 'assets/bikes/boss_roket_kilat.jpg',
    desc: 'Aggressive close-quarters crew leader who fights on both flanks—defeat Roket, Tiara & Raju to unlock new Malaysian states.',
    speed: 88, accel: 91, handle: 90, armour: 84
  }
];

const LOCKED_REGIONS = {
  north: {
    badge: 'NORTHERN CORRIDOR • 9 ROADS',
    title: 'North: Perak, Penang, Kedah & Perlis',
    roads: 'Menora Tunnel & Ipoh Karst Cliffs • Penang Bridge 1 & 2 • Alor Setar Paddy Plateau • Wang Kelian Limestone Climb • Langkawi Ferry',
    crew: 'Kapcai Kilat Crew Championship'
  },
  pahang: {
    badge: 'HIGHLAND RIDGE • 5 ROADS',
    title: 'Pahang: Genting, Cameron & East Coast Spine',
    roads: 'Genting Highlands Hairpin Ascent • Cameron Highlands Tea Ridge • E8 Karak Full Pass • Highland Fog & Landslide Zones',
    crew: 'Kabus Riders Highland Boss'
  },
  south: {
    badge: 'SOUTHERN EXPRESS • 6 ROADS',
    title: 'South: Negeri Sembilan, Melaka & Johor',
    roads: 'Seremban – Port Dickson Coast • Seri Menanti Royal Pass • Melaka A Famosa Heritage Streets • Southern Heavy-Lorry Corridor • Senai–Desaru',
    crew: 'Selatan Steel Heavy Crew'
  },
  eastcoast: {
    badge: 'MONSOON COAST • 4 ROADS',
    title: 'East Coast: Terengganu & Kelantan',
    roads: 'Coastal Casuarina Highway • Kuala Terengganu Drawbridge & Crystal Mosque • Kota Bharu – Pantai Cahaya Bulan • Monsoon Flood Endurance',
    crew: 'Ombak Crew Storm Riders'
  },
  borneo: {
    badge: 'EAST MALAYSIA • 7 ROADS + FINAL',
    title: 'Sabah, Sarawak, Labuan & Jelajah Final',
    roads: 'Kota Kinabalu – Kundasang Mount Kinabalu Climb • Kuching Rainforest Run • Pan Borneo Roadworks • Labuan Island Loop',
    crew: 'Rimba Riders & National Championship'
  }
};

const I18N = {
  en: {
    badge_hero: 'Made in Malaysia • 60 FPS Highway Combat',
    hero_h1: 'Thread Monsoon Traffic. <span class="accent">Kick Rivals.</span> Rule All 16 States.',
    hero_lead: 'Play the <strong>Klang Valley 8-Highway Demo</strong> free in your browser—featuring Selangor, Kuala Lumpur &amp; Putrajaya. Join our Google Play Closed Beta or unlock the full <strong>Jelajah Malaysia</strong> campaign across 39 real highways and 57 motorcycles!',
    cta_play: '▶ Play Klang Valley Demo',
    cta_beta: '🚀 Join Google Group Beta',
    cta_fund: '❤ Fund via DuitNow QR',
    demo_title: 'Browser Demo — Klang Valley Region Unlocked (8 of 39 Roads)',
    demo_sub: 'Selangor, Kuala Lumpur, and Putrajaya are unlocked free in this web demo. Click any locked Malaysian region below to preview what unlocks in the Android game!',
    garage_title: 'Bengkel Garage — 57 Motorcycles Across 12 Classes',
    garage_sub: 'Preview flagship bikes, armoured rider gear, and regional crew leaders. Upgrade engines, tyres, brakes, and liveries with zero stamina timers.',
    beta_title: 'Become an Official Android Beta Tester',
    fund_title: 'Fund Raja Lebuhraya',
    iap_title: 'Fair Indie In-App Passes (Zero Pay-to-Win Energy Timers)'
  },
  bm: {
    badge_hero: 'Buatan Malaysia • Tempur Lebuhraya 60 FPS',
    hero_h1: 'Celah Trafik Monsun. <span class="accent">Tendang Lawan.</span> Takluk 16 Negeri.',
    hero_lead: 'Main <strong>Demo Web Lembah Klang (8 Lebuhraya)</strong> secara percuma terus di pelayar anda—merangkumi Selangor, Kuala Lumpur &amp; Putrajaya. Sertai Beta Tertutup Google Play untuk membuka kempen penuh <strong>Jelajah Malaysia</strong> dengan 39 lebuhraya dan 57 motosikal!',
    cta_play: '▶ Main Demo Lembah Klang',
    cta_beta: '🚀 Sertai Penguji Google Group',
    cta_fund: '❤ Sokong Melalui QR DuitNow',
    demo_title: 'Demo Pelayar — Lembah Klang Dibuka Percuma (8 daripada 39 Jalan)',
    demo_sub: 'Selangor, Kuala Lumpur dan Putrajaya dibuka percuma dalam demo ini. Klik mana-mana wilayah berkunci di bawah untuk melihat laluan dalam versi penuh Android!',
    garage_title: 'Bengkel Garaj — 57 Motosikal Merentasi 12 Kelas',
    garage_sub: 'Lihat barisan motosikal utama, sut penunggang berperisai dan ketua kru lawan. Naik taraf enjin, tayar dan brek tanpa had tenaga.',
    beta_title: 'Jadi Penguji Rasmi Beta Android',
    fund_title: 'Tabung Pembangunan Raja Lebuhraya',
    iap_title: 'Pas Dalam Aplikasi Mesra Pemain (Tiada Bar Stamina)'
  }
};

function setLanguage(lang) {
  const dict = I18N[lang] || I18N.en;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.innerHTML = dict[key];
  });
  document.getElementById('btnLangEN').classList.toggle('active', lang === 'en');
  document.getElementById('btnLangBM').classList.toggle('active', lang === 'bm');
  try { localStorage.setItem('rl_lang', lang); } catch (_) {}
}

// Native Gameplay Trailer Player (Supports real muxed AAC gameplay audio inside trailer.mp4)
function initTrailer() {
  const vid = document.getElementById('trailerVid');
  if (!vid) return;
  window.playGameplayTrailer = () => {
    vid.muted = false;
    if (vid.ended || vid.currentTime > vid.duration - 0.5) vid.currentTime = 0;
    vid.play().catch(() => {});
  };
}

// Bengkel Garage Tabs
function initGarage() {
  const tabsEl = document.getElementById('bikeTabs');
  if (!tabsEl) return;
  GARAGE_ROSTER.forEach((b, idx) => {
    const btn = document.createElement('button');
    btn.className = 'bike-tab' + (idx === 0 ? ' active' : '');
    btn.innerHTML = `<div><div>${b.name}</div><span class="cls">${b.cls.split('•')[0]}</span></div><span>&rsaquo;</span>`;
    btn.onclick = () => selectBike(idx);
    tabsEl.appendChild(btn);
  });
  selectBike(0);
}

function selectBike(index) {
  const b = GARAGE_ROSTER[index];
  document.querySelectorAll('.bike-tab').forEach((el, i) => el.classList.toggle('active', i === index));
  document.getElementById('garageImg').src = b.img;
  document.getElementById('garageImg').alt = b.name;
  document.getElementById('garageClass').textContent = b.cls;
  document.getElementById('garageName').textContent = b.name;
  document.getElementById('garageDesc').textContent = b.desc;
  document.getElementById('barSpeed').style.width = b.speed + '%';
  document.getElementById('valSpeed').textContent = b.speed + '/100';
  document.getElementById('barAccel').style.width = b.accel + '%';
  document.getElementById('valAccel').textContent = b.accel + '/100';
  document.getElementById('barHandle').style.width = b.handle + '%';
  document.getElementById('valHandle').textContent = b.handle + '/100';
  document.getElementById('barArmour').style.width = b.armour + '%';
  document.getElementById('valArmour').textContent = b.armour + '/100';
}

// Locked Region Preview Modal & Lightbox
window.openRegionModal = function(key) {
  const info = LOCKED_REGIONS[key];
  if (!info) return;
  document.getElementById('regBadge').textContent = info.badge;
  document.getElementById('regTitle').textContent = info.title;
  document.getElementById('regRoads').textContent = info.roads;
  document.getElementById('regCrew').textContent = 'Rival Boss: ' + info.crew;
  document.getElementById('regionModal').classList.add('open');
};
window.closeModals = function() {
  document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('open'));
};
window.openLightbox = function(src) {
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxModal').classList.add('open');
};

// Copy helper + QR Download helper for Mobile Banking Gallery Scan
window.copyGroupLink = function() {
  const url = 'https://groups.google.com/g/raja-lebuhraya-testers';
  navigator.clipboard.writeText(url).then(() => {
    const b = document.getElementById('copyGroupBtn');
    b.textContent = '✓ Copied Group Link!';
    setTimeout(() => { b.textContent = 'Copy Group URL'; }, 2200);
  });
};

// Currency Switcher (MYR / USD)
window.setCurrency = function(cur) {
  document.querySelectorAll('[data-myr]').forEach(el => {
    el.textContent = cur === 'USD' ? el.getAttribute('data-usd') : el.getAttribute('data-myr');
  });
  document.getElementById('curMYR').classList.toggle('active', cur === 'MYR');
  document.getElementById('curUSD').classList.toggle('active', cur === 'USD');
};

// Demo Viewport: Auto-detect ./webgl/index.html on GitHub Pages + Bulletproof Desktop/Mobile Fullscreen
let unityLoaded = false;
let fsIdleTimer = null;
let fsNoAnswer = null;

function patchSameOriginUnityIframe(ifr) {
  try {
    const doc = ifr.contentDocument || (ifr.contentWindow && ifr.contentWindow.document);
    if (!doc || !doc.head) return;
    if (!doc.rlEscape) {
      doc.rlEscape = true;
      // While the game has the focus, its page gets the keys, not this one.
      doc.addEventListener('keydown', e => {
        const wrap = document.getElementById('demoCanvasWrap');
        if (e.key === 'Escape' && wrap && wrap.classList.contains('pseudo-fullscreen')) setPseudoFullscreen(false);
      }, true);
    }
    if (!doc.getElementById('rl-fluid-webgl-style')) {
      const st = doc.createElement('style');
      st.id = 'rl-fluid-webgl-style';
      st.textContent = `
        html, body {
          margin: 0 !important; padding: 0 !important;
          width: 100% !important; height: 100% !important;
          overflow: hidden !important; background: #000 !important;
        }
        #unity-container, .webgl-content {
          position: fixed !important; inset: 0 !important;
          width: 100% !important; height: 100% !important;
          transform: none !important; left: 0 !important; top: 0 !important;
        }
        #unity-canvas, canvas {
          position: fixed !important; inset: 0 !important;
          width: 100% !important; height: 100% !important;
          max-width: none !important; max-height: none !important;
          display: block !important;
        }
        #unity-footer, .footer { display: none !important; }
      `;
      doc.head.appendChild(st);
    }
    if (ifr.contentWindow) {
      ifr.contentWindow.dispatchEvent(new Event('resize'));
    }
  } catch (_) {
    // Cross-origin fallback (not needed on same-origin GitHub Pages)
  }
}

function focusActiveGame() {
  const ifr = document.getElementById('unityIframe');
  const cv = document.getElementById('arcadeCanvas');
  if (unityLoaded && ifr) {
    patchSameOriginUnityIframe(ifr);
    ifr.focus();
    try {
      ifr.contentWindow.focus();
      const game = ifr.contentDocument.getElementById('unity-canvas');
      if (game) game.focus();
    } catch (_) {}
  } else if (cv) {
    cv.focus();
  }
}

// The licence of some 3D models does not cover the EU, the UK and South Korea: visitors there get the small preview.
function demoNotLicensedHere() {
  const zone = (Intl.DateTimeFormat().resolvedOptions().timeZone || '');
  return /^(Asia\/Seoul|ROK|GB|Eire|Portugal|Poland|CET|EET|MET|WET|Asia\/(Nicosia|Famagusta)|Atlantic\/(Canary|Madeira|Azores)|Africa\/Ceuta|Indian\/(Reunion|Mayotte)|America\/(Guadeloupe|Martinique|Cayenne|Marigot))$/.test(zone)
    || (/^Europe\//.test(zone) && !/^Europe\/(Istanbul|Moscow|Kiev|Kyiv|Minsk|Chisinau|Belgrade|Sarajevo|Skopje|Podgorica|Tirane|Zurich|Oslo|Samara|Volgograd|Kaliningrad|Saratov|Ulyanovsk|Astrakhan|Kirov|Simferopol|Uzhgorod|Zaporozhye|Tiraspol)$/.test(zone));
}

window.tryAutoLoadUnity = function(manualClick) {
  if (demoNotLicensedHere()) {
    document.getElementById('demoSub').textContent = 'The full 3D demo is not available in your country. You can try the small preview below and watch the trailer.';
    return;
  }
  fetch('webgl/index.html', { method: 'HEAD' }).then(r => {
    if (r.ok) {
      unityLoaded = true;
      document.querySelector('.touch-bar').style.display = 'none'; // the 3D demo has its own touch controls
      document.getElementById('arcadeCanvas').style.display = 'none';
      const ifr = document.getElementById('unityIframe');
      const fullTabBtn = document.getElementById('btnFullTab');
      if (fullTabBtn && !window.matchMedia('(pointer: coarse)').matches) fullTabBtn.style.display = 'inline-flex';
      ifr.style.display = 'block';
      ifr.onload = () => {
        patchSameOriginUnityIframe(ifr);
        setTimeout(() => patchSameOriginUnityIframe(ifr), 800);
        setTimeout(() => patchSameOriginUnityIframe(ifr), 2500);
      };
      if (!ifr.src || !ifr.src.includes('webgl/index.html')) {
        ifr.src = 'webgl/index.html';
      } else {
        patchSameOriginUnityIframe(ifr);
      }
      document.getElementById('demoModeBadge').textContent = '3D UNITY WEBGL DEMO';
    } else if (manualClick) {
      alert('Instant 2D Arcade Preview is active! Place Unity WebGL inside ./webgl/index.html to load 3D mode.');
    }
  }).catch(() => {});
};

function isNativeFullscreen() {
  return Boolean(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement);
}

// A phone that is held upright, or that cannot turn the page itself (iPhone), gets the game turned on its side.
function fitDemoToPhone() {
  const wrap = document.getElementById('demoCanvasWrap');
  if (!wrap) return;
  const full = isNativeFullscreen() || wrap.classList.contains('pseudo-fullscreen');
  const upright = window.matchMedia('(pointer: coarse)').matches && window.innerHeight > window.innerWidth;
  wrap.classList.toggle('turned', full && unityLoaded && upright);
}
window.addEventListener('resize', fitDemoToPhone);
document.addEventListener('fullscreenchange', () => {
  if (isNativeFullscreen()) { clearTimeout(fsNoAnswer); setPseudoFullscreen(false); }
  fitDemoToPhone();
});
document.addEventListener('webkitfullscreenchange', fitDemoToPhone);

// The game calls this at the first touch on a phone.
window.enterDemoFullscreen = function() {
  const wrap = document.getElementById('demoCanvasWrap');
  if (!isNativeFullscreen() && !wrap.classList.contains('pseudo-fullscreen')) window.toggleDemoFullscreen();
};

function setPseudoFullscreen(enable) {
  const wrap = document.getElementById('demoCanvasWrap');
  if (!wrap) return;
  wrap.classList.toggle('pseudo-fullscreen', enable);
  document.body.classList.toggle('body-fs-lock', enable);
  fitDemoToPhone();
  setTimeout(focusActiveGame, 60);
}

window.exitAnyFullscreen = function() {
  clearTimeout(fsNoAnswer);
  if (isNativeFullscreen()) {
    const exitFn = document.exitFullscreen || document.webkitExitFullscreen || document.mozCancelFullScreen;
    if (exitFn) exitFn.call(document).catch(() => {});
  }
  setPseudoFullscreen(false);
};

window.toggleDemoFullscreen = function() {
  const wrap = document.getElementById('demoCanvasWrap');
  if (!wrap) return;

  if (isNativeFullscreen() || wrap.classList.contains('pseudo-fullscreen')) {
    window.exitAnyFullscreen();
    return;
  }

  const reqFn = wrap.requestFullscreen || wrap.webkitRequestFullscreen || wrap.mozRequestFullScreen || wrap.msRequestFullscreen;
  if (reqFn) {
    try {
      const p = reqFn.call(wrap, { navigationUI: 'hide' });
      // Browsers inside other apps may never answer. The game then fills the page instead.
      fsNoAnswer = setTimeout(() => { if (!isNativeFullscreen()) setPseudoFullscreen(true); }, 900);
      if (p && typeof p.then === 'function') {
        p.then(() => {
          if (screen.orientation && screen.orientation.lock) {
            screen.orientation.lock('landscape').catch(() => {});
          }
          setTimeout(focusActiveGame, 80);
        }).catch(() => {
          // Fallback for iOS Safari / embedded WebViews / restricted iframes
          setPseudoFullscreen(true);
        });
      } else {
        setTimeout(focusActiveGame, 80);
      }
    } catch (_) {
      setPseudoFullscreen(true);
    }
  } else {
    setPseudoFullscreen(true);
  }
};

document.addEventListener('fullscreenchange', () => setTimeout(focusActiveGame, 60));
document.addEventListener('webkitfullscreenchange', () => setTimeout(focusActiveGame, 60));
window.addEventListener('keydown', e => {
  const wrap = document.getElementById('demoCanvasWrap');
  if (e.key === 'Escape' && wrap && wrap.classList.contains('pseudo-fullscreen')) {
    setPseudoFullscreen(false);
  }
});

// Auto-dim the floating Exit button during active play so it doesn't distract
document.addEventListener('mousemove', () => {
  const btn = document.getElementById('btnExitFs');
  if (!btn) return;
  btn.classList.remove('idle-dim');
  clearTimeout(fsIdleTimer);
  fsIdleTimer = setTimeout(() => btn.classList.add('idle-dim'), 2400);
});

// Built-in 60 FPS Klang Valley Mini-Demo with Keyboard + Mobile Touch Pad Controls
function initMiniDemo() {
  const canvas = document.getElementById('arcadeCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const keys = {};

  window.addEventListener('keydown', e => {
    if (unityLoaded) return;
    const k = e.key.toLowerCase();
    keys[k] = true;
    if (['arrowleft', 'arrowright', 'arrowup', 'arrowdown', ' '].includes(k)) e.preventDefault();
  });
  window.addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });

  // Wire Mobile On-Screen Touch Buttons
  document.querySelectorAll('[data-touch-key]').forEach(btn => {
    const k = btn.getAttribute('data-touch-key');
    const press = e => { e.preventDefault(); keys[k] = true; if (k === 'e') triggerKick(1); };
    const release = e => { e.preventDefault(); keys[k] = false; };
    btn.addEventListener('pointerdown', press);
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointerleave', release);
    btn.addEventListener('pointercancel', release);
  });

  const routes = [
    'E5 Shah Alam – Subang (Klang Valley Demo)',
    'Federal Highway KL (Klang Valley Demo)',
    'E11 Petaling Jaya – Puchong Rain (Klang Valley Demo)',
    'E33 Sentul – Gombak Night (Klang Valley Demo)'
  ];

  let st = {};
  function triggerKick(dir) {
    if (st.kickTimer <= 0) { st.kickTimer = 16; st.kickDir = dir; }
  }

  window.resetDemo = function() {
    if (unityLoaded) {
      const ifr = document.getElementById('unityIframe');
      ifr.src = 'webgl/index.html';
      return;
    }
    st = {
      x: 0, speed: 170, nitro: 70, score: 0, combo: 1, dist: 0, routeIdx: 0,
      kickTimer: 0, kickDir: 1,
      msg: 'THREAD TRAFFIC FOR NEAR-MISS NITRO • PRESS Q / E / SPACE TO KICK!', msgT: 190,
      traffic: [], rivals: [], scroll: 0
    };
    for (let i = 0; i < 6; i++) {
      st.traffic.push({
        lane: [-1.08, -0.36, 0.36, 1.08][i % 4],
        z: 180 + i * 150,
        spd: 86 + (i % 3) * 16,
        col: ['#eef3fa', '#2878e8', '#f2ad24'][i % 3],
        near: false
      });
    }
    st.rivals.push({ lane: 0.42, z: 240, name: 'Roket (Kapcai Kilat)' });
  };
  window.resetDemo();

  function step() {
    if (!unityLoaded) {
      const boosting = (keys['shift'] || keys['w'] || keys['arrowup']) && st.nitro > 1;
      const braking = keys['s'] || keys['arrowdown'];
      const targetSpd = braking ? 105 : (boosting ? 246 : 176);
      if (boosting) st.nitro = Math.max(0, st.nitro - 0.34);
      st.speed += (targetSpd - st.speed) * 0.065;

      if (keys['a'] || keys['arrowleft']) st.x -= 0.027;
      if (keys['d'] || keys['arrowright']) st.x += 0.027;
      st.x = Math.max(-1.32, Math.min(1.32, st.x));

      if (keys['q']) triggerKick(-1);
      if (keys['e'] || keys[' ']) triggerKick(1);
      if (st.kickTimer > 0) st.kickTimer--;

      const dz = st.speed * 0.095;
      st.scroll = (st.scroll + dz) % 80;
      st.dist += dz * 0.01;
      st.routeIdx = Math.floor(st.dist / 26) % routes.length;

      st.traffic.forEach(c => {
        c.z -= (st.speed - c.spd) * 0.085;
        if (c.z < 36 && c.z > 8) {
          const dx = Math.abs(st.x - c.lane);
          if (dx < 0.22) {
            st.speed = 88; st.combo = 1;
            st.msg = 'COLLISION! Thread the open highway lane gap!'; st.msgT = 90; c.z = 930;
          } else if (dx < 0.43 && !c.near) {
            c.near = true; st.nitro = Math.min(100, st.nitro + 15);
            st.combo++; st.score += 150 * st.combo;
            st.msg = 'NEAR MISS! +NITRO  (COMBO x' + st.combo + ')'; st.msgT = 75;
          }
        }
        if (c.z <= 4) {
          c.z = 880 + Math.random() * 220;
          c.lane = [-1.08, -0.36, 0.36, 1.08][Math.floor(Math.random() * 4)];
          c.near = false;
        }
      });

      st.rivals.forEach(r => {
        r.z += (108 - r.z) * 0.022;
        r.lane += (st.x + 0.34 - r.lane) * 0.026;
        if (st.kickTimer === 10 && Math.abs(r.z - 108) < 58 && Math.abs(st.x - r.lane) < 0.6) {
          st.score += 650 * st.combo;
          st.nitro = Math.min(100, st.nitro + 26);
          st.msg = 'COUNTER KICK TAKEDOWN ON ' + r.name.toUpperCase() + '! +650';
          st.msgT = 110;
          r.z = 790; r.lane = Math.random() > 0.5 ? -0.82 : 0.82;
        }
      });
      if (st.msgT > 0) st.msgT--;
      draw(ctx, routes, keys, st);
    }
    requestAnimationFrame(step);
  }

  function draw(ctx, routes, keys, st) {
    const g = ctx.createLinearGradient(0, 0, 0, 310);
    g.addColorStop(0, '#091326'); g.addColorStop(1, '#1a3154');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 310);

    // KL Twin-Spire Horizon
    ctx.fillStyle = '#111f36';
    for (let i = 0; i < 18; i++) ctx.fillRect(70 + i * 66, 195 + (i * 29) % 75, 44, 120);
    ctx.fillStyle = '#2a4d7d';
    ctx.fillRect(592, 122, 22, 188); ctx.fillRect(646, 122, 22, 188);
    ctx.fillRect(614, 196, 32, 8);
    ctx.beginPath(); ctx.moveTo(603, 84); ctx.lineTo(595, 122); ctx.lineTo(611, 122); ctx.fill();
    ctx.beginPath(); ctx.moveTo(657, 84); ctx.lineTo(649, 122); ctx.lineTo(665, 122); ctx.fill();

    // LLM Green Overhead Highway Gantry
    ctx.fillStyle = '#2a3444';
    ctx.fillRect(210, 150, 10, 160); ctx.fillRect(1060, 150, 10, 160);
    ctx.fillRect(210, 155, 860, 10);
    ctx.fillStyle = '#007a4d';
    ctx.fillRect(390, 138, 500, 44);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
    ctx.strokeRect(394, 142, 492, 36);
    ctx.fillStyle = '#ffb01f'; ctx.font = 'bold 15px sans-serif';
    ctx.fillText('E5 / E11', 412, 165);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('KUALA LUMPUR  •  SHAH ALAM  •  PUTRAJAYA', 495, 165);

    // Wet Asphalt Road
    ctx.fillStyle = '#121720'; ctx.fillRect(0, 310, 1280, 410);
    ctx.fillStyle = '#1d2533';
    ctx.beginPath(); ctx.moveTo(505, 310); ctx.lineTo(775, 310); ctx.lineTo(1225, 720); ctx.lineTo(55, 720); ctx.fill();

    ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 4;
    [-0.72, 0, 0.72].forEach(lx => {
      for (let s = 0; s < 8; s++) {
        const p0 = ((s * 80 + st.scroll) % 640) / 640;
        const p1 = Math.min(1, p0 + 0.06);
        const y0 = 310 + p0 * p0 * 410, y1 = 310 + p1 * p1 * 410;
        const x0 = 640 + lx * (120 + p0 * p0 * 420), x1 = 640 + lx * (120 + p1 * p1 * 420);
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      }
    });

    const objs = [
      ...st.traffic.map(t => ({ ...t, kind: 'car' })),
      ...st.rivals.map(r => ({ ...r, kind: 'rival' }))
    ].sort((a, b) => b.z - a.z);

    objs.forEach(o => {
      if (o.z < 10 || o.z > 900) return;
      const p = 1 - Math.min(1, o.z / 850);
      const scale = 0.22 + p * p * 1.15;
      const sx = 640 + (o.lane - st.x * 0.45) * (135 + p * p * 450);
      const sy = 312 + p * p * 365;
      if (o.kind === 'car') {
        const cw = 132 * scale, ch = 104 * scale;
        ctx.fillStyle = 'rgba(0,0,0,0.48)';
        ctx.beginPath(); ctx.ellipse(sx, sy + 6 * scale, cw * 0.52, 12 * scale, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = o.col; ctx.fillRect(sx - cw / 2, sy - ch, cw, ch);
        ctx.fillStyle = '#17202e'; ctx.fillRect(sx - cw * 0.4, sy - ch * 0.88, cw * 0.8, ch * 0.34);
        ctx.fillStyle = '#ff2a3c';
        ctx.fillRect(sx - cw * 0.46, sy - ch * 0.46, cw * 0.18, ch * 0.14);
        ctx.fillRect(sx + cw * 0.28, sy - ch * 0.46, cw * 0.18, ch * 0.14);
        ctx.fillStyle = '#090b10';
        ctx.fillRect(sx - cw * 0.18, sy - ch * 0.28, cw * 0.36, ch * 0.13);
      } else {
        const rw = 48 * scale, rh = 96 * scale;
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.beginPath(); ctx.ellipse(sx, sy + 5 * scale, rw * 0.48, 9 * scale, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#d9383a'; ctx.fillRect(sx - rw * 0.35, sy - rh * 0.85, rw * 0.7, rh * 0.5);
        ctx.fillStyle = '#222'; ctx.fillRect(sx - rw * 0.2, sy - rh * 0.45, rw * 0.4, rh * 0.45);
        ctx.fillStyle = '#ffb01f'; ctx.font = 'bold 13px sans-serif';
        ctx.fillText('ROKET', sx - 22, sy - rh - 8);
      }
    });

    // Player Bike + Articulated Knee-to-Boot Kick
    const px = 640 + st.x * 210, py = 655;
    ctx.fillStyle = 'rgba(0,0,0,0.58)';
    ctx.beginPath(); ctx.ellipse(px, py + 12, 35, 11, 0, 0, Math.PI * 2); ctx.fill();
    if (st.kickTimer > 0) {
      ctx.strokeStyle = '#1e3a5f'; ctx.lineWidth = 13;
      ctx.beginPath();
      ctx.moveTo(px + st.kickDir * 10, py - 56);
      ctx.lineTo(px + st.kickDir * 34, py - 66);
      ctx.lineTo(px + st.kickDir * 68, py - 46);
      ctx.stroke();
      ctx.fillStyle = '#ffb01f';
      ctx.beginPath(); ctx.arc(px + st.kickDir * 72, py - 46, 10, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#1c2026'; ctx.fillRect(px - 11, py - 46, 22, 52);
    ctx.fillStyle = '#1c7c4d'; ctx.fillRect(px - 22, py - 92, 44, 46);
    ctx.fillStyle = '#e08e26'; ctx.fillRect(px - 24, py - 96, 48, 40);
    ctx.fillStyle = '#ff7b24'; ctx.beginPath(); ctx.arc(px, py - 112, 15, 0, Math.PI * 2); ctx.fill();
    if ((keys['shift'] || keys['w'] || keys['arrowup']) && st.nitro > 1) {
      ctx.fillStyle = '#24d2ff';
      ctx.beginPath(); ctx.arc(px, py - 12, 11 + Math.random() * 5, 0, Math.PI * 2); ctx.fill();
    }

    // HUD
    ctx.fillStyle = 'rgba(9, 13, 21, 0.85)';
    ctx.fillRect(20, 18, 445, 82); ctx.fillRect(1045, 18, 215, 82);
    ctx.fillStyle = '#ffb01f'; ctx.font = 'bold 16px sans-serif';
    ctx.fillText(routes[st.routeIdx], 34, 44);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 15px sans-serif';
    ctx.fillText('SCORE: ' + st.score + '   •   NITRO:', 34, 76);
    ctx.fillStyle = '#243247'; ctx.fillRect(255, 63, 180, 15);
    ctx.fillStyle = '#24d2ff'; ctx.fillRect(255, 63, 1.8 * st.nitro, 15);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 34px sans-serif';
    ctx.fillText(Math.round(st.speed) + ' km/h', 1068, 62);
    ctx.fillStyle = '#14b87a'; ctx.font = 'bold 13px sans-serif';
    ctx.fillText('60 FPS • KLANG VALLEY', 1068, 86);

    if (st.msgT > 0) {
      ctx.fillStyle = 'rgba(9, 13, 21, 0.88)'; ctx.fillRect(310, 102, 660, 34);
      ctx.fillStyle = '#ffb01f'; ctx.font = 'bold 15px sans-serif';
      ctx.textAlign = 'center'; ctx.fillText(st.msg, 640, 124); ctx.textAlign = 'left';
    }
  }
  requestAnimationFrame(step);
}

document.addEventListener('DOMContentLoaded', () => {
  initTrailer();
  initGarage();
  initMiniDemo();
  tryAutoLoadUnity(false);
  try {
    const saved = localStorage.getItem('rl_lang');
    if (saved === 'bm') setLanguage('bm');
  } catch (_) {}
});
