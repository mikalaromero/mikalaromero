/* ═══════════════════════════════════════════
   ✿ Mikala's Corner — Pixel Sprite Engine ✿
   Hand-drawn, frame-animated pixel art (GIF-style).
   Each sprite is drawn from little text "maps" below.

   Usage in HTML:
     <span class="px" data-sprite="butterfly" data-scale="3"></span>
   ═══════════════════════════════════════════ */

(() => {
  /* ─── PALETTE ─── */
  const PALETTE = {
    K: '#5a3474', // outline (dark plum)
    M: '#754494', // plum
    P: '#F3A9C8', // bubblegum
    p: '#FFD6E8', // light pink
    R: '#E8608A', // rose
    L: '#C9B6EC', // lavender
    l: '#E6DDF5', // light lavender
    W: '#FFFFFF', // white
    Y: '#FFE066', // yellow
    y: '#F2B33D', // gold
    O: '#FF9A3C', // orange
    B: '#8EC5FF', // sky blue
    G: '#8FD694', // green
    g: '#4E9A55', // dark green
    D: '#2b1a3a'  // near-black
  };

  /* ─── SPRITE MAPS ─── */
  const SPRITES = {
    butterfly: {
      fps: 5,
      frames: [
        [
          '.....K.K.....',
          '.KKK..M..KKK.',
          'KPPPK.M.KPPPK',
          'KPWPPKMKPPWPK',
          'KPPPPKMKPPPPK',
          '.KPPPKMKPPPK.',
          '..KKLKMKLKK..',
          '.KLLLKMKLLLK.',
          '.KLLK.M.KLLK.',
          '..KK..K..KK..'
        ],
        [
          '.....K.K.....',
          '......M......',
          '....KKMKK....',
          '...KPKMKPK...',
          '...KPKMKPK...',
          '...KPKMKPK...',
          '....KKMKK....',
          '...KLKMKLK...',
          '....K.M.K....',
          '......K......'
        ]
      ]
    },

    star: {
      fps: 3,
      frames: [
        [
          '....K....',
          '...KYK...',
          'KKKKYKKKK',
          'KYYYYYYYK',
          '.KYYWYYK.',
          '..KYYYK..',
          '.KYYKYYK.',
          '.KYK.KYK.',
          '.KK...KK.'
        ],
        [
          '....K....',
          '...KYK...',
          'KKKKYKKKK',
          'KYYYWYYYK',
          '.KYWWWYK.',
          '..KYWYK..',
          '.KYYKYYK.',
          '.KYK.KYK.',
          '.KK...KK.'
        ]
      ]
    },

    sparkle: {
      fps: 8,
      seq: [0, 1, 2, 3, 2, 1, 0, 0, 0, 0],
      frames: [
        [
          '.......',
          '.......',
          '.......',
          '...P...',
          '.......',
          '.......',
          '.......'
        ],
        [
          '.......',
          '.......',
          '...P...',
          '..PWP..',
          '...P...',
          '.......',
          '.......'
        ],
        [
          '.......',
          '...M...',
          '...P...',
          '.MPWPM.',
          '...P...',
          '...M...',
          '.......'
        ],
        [
          '...M...',
          '...P...',
          '..PPP..',
          'MPPWPPM',
          '..PPP..',
          '...P...',
          '...M...'
        ]
      ]
    },

    smiley: {
      fps: 4,
      seq: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 2, 2, 2, 0],
      frames: [
        [
          '...KKKKKK...',
          '..KYYYYYYK..',
          '.KYYYYYYYYK.',
          'KYYKYYYYKYYK',
          'KYYKYYYYKYYK',
          'KYYYYYYYYYYK',
          'KYPYYYYYYPYK',
          'KYYKYYYYKYYK',
          'KYYYKKKKYYYK',
          '.KYYYYYYYYK.',
          '..KYYYYYYK..',
          '...KKKKKK...'
        ],
        [ // blink
          '...KKKKKK...',
          '..KYYYYYYK..',
          '.KYYYYYYYYK.',
          'KYYYYYYYYYYK',
          'KYKKYYYYKKYK',
          'KYYYYYYYYYYK',
          'KYPYYYYYYPYK',
          'KYYKYYYYKYYK',
          'KYYYKKKKYYYK',
          '.KYYYYYYYYK.',
          '..KYYYYYYK..',
          '...KKKKKK...'
        ],
        [ // wink + big grin
          '...KKKKKK...',
          '..KYYYYYYK..',
          '.KYYYYYYYYK.',
          'KYYKYYYYYYYK',
          'KYYKYYYYKKYK',
          'KYYYYYYYYYYK',
          'KYPYYYYYYPYK',
          'KYKKKKKKKKYK',
          'KYYKRRRRKYYK',
          '.KYYKKKKYYK.',
          '..KYYYYYYK..',
          '...KKKKKK...'
        ]
      ]
    },

    heart: {
      fps: 3,
      seq: [0, 1, 0, 0],
      frames: [
        [
          '.........',
          '.KK...KK.',
          'KPPK.KPPK',
          'KPWPKPPPK',
          'KPPPPPPPK',
          '.KPPPPPK.',
          '..KPPPK..',
          '...KPK...',
          '....K....'
        ],
        [
          '.KK...KK.',
          'KRRK.KRRK',
          'KRWRKRRRK',
          'KRRRRRRRK',
          'KRRRRRRRK',
          '.KRRRRRK.',
          '..KRRRK..',
          '...KRK...',
          '....K....'
        ]
      ]
    },

    flower: {
      fps: 2,
      frames: [
        [
          '...KKK...',
          '..KPPPK..',
          '.KKPPPKK.',
          'KPPKYKPPK',
          'KPPYYYPPK',
          'KPPKYKPPK',
          '.KKPPPKK.',
          '..KPPPK..',
          '...KKK...',
          '....g....',
          '.gg.g....',
          '..ggg....',
          '....g.gg.',
          '....ggg..',
          '....g....'
        ],
        [
          '...KKK...',
          '..KPPPK..',
          '.KKPPPKK.',
          'KPPKYKPPK',
          'KPPYWYPPK',
          'KPPKYKPPK',
          '.KKPPPKK.',
          '..KPPPK..',
          '...KKK...',
          '....g....',
          '....g.gg.',
          '....ggg..',
          '.gg.g....',
          '..ggg....',
          '....g....'
        ]
      ]
    },

    envelope: {
      fps: 3,
      seq: [0, 0, 0, 1, 2, 1],
      frames: [
        [
          '.............',
          '.............',
          'KKKKKKKKKKKKK',
          'KKWWWWWWWWWKK',
          'KWKWWWWWWWKWK',
          'KWWKWWWWWKWWK',
          'KWWWKWRWKWWWK',
          'KWWWWKKKWWWWK',
          'KWWWWWWWWWWWK',
          'KKKKKKKKKKKKK'
        ],
        [
          '......R......',
          '.............',
          'KKKKKKKKKKKKK',
          'KKWWWWWWWWWKK',
          'KWKWWWWWWWKWK',
          'KWWKWWWWWKWWK',
          'KWWWKWWWKWWWK',
          'KWWWWKKKWWWWK',
          'KWWWWWWWWWWWK',
          'KKKKKKKKKKKKK'
        ],
        [
          '.....R.R.....',
          '......R......',
          'KKKKKKKKKKKKK',
          'KKWWWWWWWWWKK',
          'KWKWWWWWWWKWK',
          'KWWKWWWWWKWWK',
          'KWWWKWWWKWWWK',
          'KWWWWKKKWWWWK',
          'KWWWWWWWWWWWK',
          'KKKKKKKKKKKKK'
        ]
      ]
    },

    computer: {
      fps: 4,
      seq: [0, 1, 2, 3, 3, 4, 3, 4, 0],
      frames: [] // built below
    },

    barrier: {
      fps: 3,
      frames: [
        [
          '..KKK.....KKK..',
          '.KOOOK...KyyyK.',
          '..KKK.....KKK..',
          'KKKKKKKKKKKKKKK',
          'KYYMMYYMMYYMMYK',
          'KYMMYYMMYYMMYYK',
          'KMMYYMMYYMMYYMK',
          'KKKKKKKKKKKKKKK',
          '..KK.......KK..',
          '..KK.......KK..',
          '.KKKK.....KKKK.'
        ],
        [
          '..KKK.....KKK..',
          '.KyyyK...KOOOK.',
          '..KKK.....KKK..',
          'KKKKKKKKKKKKKKK',
          'KYYMMYYMMYYMMYK',
          'KYMMYYMMYYMMYYK',
          'KMMYYMMYYMMYYMK',
          'KKKKKKKKKKKKKKK',
          '..KK.......KK..',
          '..KK.......KK..',
          '.KKKK.....KKKK.'
        ]
      ]
    }
  };

  /* Retro computer with text "typing" on screen */
  const pcFrame = (line1, line2) => [
    '.KKKKKKKKKKKK.',
    '.KllllllllllK.',
    '.KlKKKKKKKKlK.',
    `.KlK${line1}KlK.`,
    `.KlK${line2}KlK.`,
    '.KlKBBBBBBKlK.',
    '.KlKKKKKKKKlK.',
    '.KllllllllPlK.',
    '.KKKKKKKKKKKK.',
    '....KllllK....',
    '..KKKKKKKKKK..',
    '.KlKlKlKlKlKK.',
    '.KKKKKKKKKKKK.'
  ];
  SPRITES.computer.frames = [
    pcFrame('WBBBBB', 'BBBBBB'),
    pcFrame('WWBBBB', 'BBBBBB'),
    pcFrame('WWWWBB', 'BBBBBB'),
    pcFrame('WWWWBB', 'WWBBBB'),
    pcFrame('WWWWBB', 'WWBPBB')
  ];

  /* ─── COLOR VARIANTS ─── */
  const recolor = (def, map) => ({
    ...def,
    frames: def.frames.map(f =>
      f.map(row => row.replace(/./g, ch => map[ch] || ch))
    )
  });

  SPRITES['butterfly-lav']  = recolor(SPRITES.butterfly, { P: 'L', L: 'P' });
  SPRITES['butterfly-blue'] = recolor(SPRITES.butterfly, { P: 'B', L: 'l' });
  SPRITES['flower-lav']     = recolor(SPRITES.flower, { P: 'L' });
  SPRITES['sparkle-gold']   = recolor(SPRITES.sparkle, { P: 'Y', M: 'y' });
  SPRITES['star-pink']      = recolor(SPRITES.star, { Y: 'P' });

  /* ─── RENDERER ─── */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const live = [];

  function renderFrame(rows) {
    const c = document.createElement('canvas');
    c.width = rows[0].length;
    c.height = rows.length;
    const ctx = c.getContext('2d');
    rows.forEach((row, y) => {
      [...row].forEach((ch, x) => {
        const color = PALETTE[ch];
        if (color) {
          ctx.fillStyle = color;
          ctx.fillRect(x, y, 1, 1);
        }
      });
    });
    return c;
  }

  // Cache pre-rendered frames per sprite
  const cache = {};
  function getFrames(name) {
    if (!cache[name]) cache[name] = SPRITES[name].frames.map(renderFrame);
    return cache[name];
  }

  function mount(el) {
    const name = el.dataset.sprite;
    const def = SPRITES[name];
    if (!def || el.dataset.mounted) return;
    el.dataset.mounted = 'true';

    const frames = getFrames(name);
    const scale = parseFloat(el.dataset.scale) || 3;
    const canvas = document.createElement('canvas');
    canvas.width = frames[0].width;
    canvas.height = frames[0].height;
    canvas.style.width = `${canvas.width * scale}px`;
    canvas.style.height = `${canvas.height * scale}px`;
    canvas.setAttribute('aria-hidden', 'true');
    el.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const seq = def.seq || frames.map((_, i) => i);
    const sprite = {
      ctx, frames, seq,
      interval: 1000 / (parseFloat(el.dataset.fps) || def.fps || 4),
      // Random start so sprites don't all animate in sync
      step: Math.floor(Math.random() * seq.length),
      last: 0
    };
    draw(sprite);
    if (!reduceMotion && frames.length > 1) live.push(sprite);
  }

  function draw(s) {
    const f = s.frames[s.seq[s.step % s.seq.length]];
    s.ctx.clearRect(0, 0, f.width, f.height);
    s.ctx.drawImage(f, 0, 0);
  }

  function tick(now) {
    for (const s of live) {
      if (now - s.last >= s.interval) {
        s.last = now;
        s.step = (s.step + 1) % s.seq.length;
        draw(s);
      }
    }
    requestAnimationFrame(tick);
  }

  /* ─── EXTRA DECORATIONS ─── */

  // Little pixel butterflies fluttering across the header
  function addFlyers() {
    const header = document.querySelector('header');
    if (!header || reduceMotion) return;
    const flyers = [
      { sprite: 'butterfly',      top: 18, duration: 22, delay: 0 },
      { sprite: 'butterfly-lav',  top: 55, duration: 28, delay: 9 },
      { sprite: 'butterfly-blue', top: 80, duration: 25, delay: 16 }
    ];
    flyers.forEach(f => {
      const outer = document.createElement('div');
      outer.className = 'flyer';
      outer.style.top = `${f.top}%`;
      outer.style.animationDuration = `${f.duration}s`;
      outer.style.animationDelay = `-${f.delay}s`;
      outer.innerHTML = `<div class="flyer-bob"><span class="px" data-sprite="${f.sprite}" data-scale="2.5" data-fps="7"></span></div>`;
      header.appendChild(outer);
    });
  }

  // Twinkling sparkles & stars in the page margins (wide screens only)
  function addBackgroundSparkles() {
    const layer = document.createElement('div');
    layer.className = 'bg-sparkles';
    layer.setAttribute('aria-hidden', 'true');
    const kinds = ['sparkle', 'sparkle-gold', 'sparkle', 'star', 'sparkle', 'star-pink'];
    for (let i = 0; i < 14; i++) {
      const side = i % 2 === 0;
      const left = side ? 1 + Math.random() * 10 : 89 + Math.random() * 9;
      const top = 4 + Math.random() * 90;
      const kind = kinds[i % kinds.length];
      const scale = kind.startsWith('star') ? 2 : 3;
      const span = document.createElement('span');
      span.className = 'px bg-sparkle';
      span.dataset.sprite = kind;
      span.dataset.scale = scale;
      span.style.left = `${left}%`;
      span.style.top = `${top}%`;
      layer.appendChild(span);
    }
    document.body.appendChild(layer);
  }

  document.addEventListener('DOMContentLoaded', () => {
    addFlyers();
    addBackgroundSparkles();
    document.querySelectorAll('.px[data-sprite]').forEach(mount);
    requestAnimationFrame(tick);
  });
})();
