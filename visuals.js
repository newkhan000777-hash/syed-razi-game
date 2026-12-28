// Syed Razi — 3D Emerald/Cyan Neon Background + All 14 Math Ch & Tenses Diagrams
(function () {
  const canvas = document.getElementById('bg3d');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let w = 0, h = 0, gridOffset = 0, boltTimer = 140;
  let bolt = null;
  const stars = [];
  const sparks = [];

  function resize() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initStars() {
    stars.length = 0;
    for (let i = 0; i < 65; i++) {
      stars.push({
        x: (Math.random() - 0.5) * 1600,
        y: (Math.random() - 0.5) * 900,
        z: Math.random() * 900 + 80,
        c: ['#00f59b', '#00f2ff', '#ffd43b', '#ffffff'][i % 4]
      });
    }
  }

  function spawnBolt() {
    const startX = Math.random() * w;
    const pts = [{ x: startX, y: 0 }];
    let cx = startX, cy = 0;
    while (cy < h * 0.54) {
      cx += (Math.random() - 0.5) * 60;
      cy += 24 + Math.random() * 34;
      pts.push({ x: cx, y: cy });
    }
    bolt = { pts, life: 16, color: Math.random() > 0.5 ? '#00f59b' : '#00f2ff' };
  }

  function burst(color) {
    const colors = [color || '#00f59b', '#00f2ff', '#ffd43b', '#38bdf8', '#ffffff'];
    const ox = w * 0.5, oy = h * 0.38;
    for (let i = 0; i < 44; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2.5 + Math.random() * 7.5;
      sparks.push({
        x: ox + (Math.random() - 0.5) * 120,
        y: oy + (Math.random() - 0.5) * 40,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 2.6,
        r: 2.4 + Math.random() * 3.4,
        life: 55 + Math.random() * 30,
        c: colors[i % colors.length]
      });
    }
  }

  function loop() {
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);

    const horizon = h * 0.62;
    const grad = ctx.createRadialGradient(w / 2, horizon, 10, w / 2, horizon, w * 0.65);
    grad.addColorStop(0, 'rgba(0,245,155,0.20)');
    grad.addColorStop(0.45, 'rgba(0,242,255,0.12)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    for (const s of stars) {
      s.z -= 2.1;
      if (s.z <= 20) {
        s.z = 920;
        s.x = (Math.random() - 0.5) * 1600;
        s.y = (Math.random() - 0.5) * 900;
      }
      const k = 280 / s.z;
      const sx = w / 2 + s.x * k;
      const sy = h * 0.42 + s.y * k;
      if (sx < 0 || sx > w || sy < 0 || sy > h) continue;
      const r = Math.max(0.7, (1 - s.z / 950) * 2.8);
      ctx.fillStyle = s.c;
      ctx.globalAlpha = Math.min(0.95, 1.1 - s.z / 950);
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 3D Perspective Neon Floor Grid
    ctx.strokeStyle = 'rgba(0,245,155,0.22)';
    ctx.lineWidth = 1.2;
    const vpX = w / 2;
    for (let i = -8; i <= 8; i++) {
      ctx.beginPath();
      ctx.moveTo(vpX + i * 28, horizon);
      ctx.lineTo(vpX + i * 155, h);
      ctx.stroke();
    }
    gridOffset = (gridOffset + 0.011) % 1;
    for (let j = 0; j < 11; j++) {
      const t = (j + gridOffset) / 11;
      const y = horizon + Math.pow(t, 2.15) * (h - horizon);
      ctx.strokeStyle = `rgba(0,242,255,${0.08 + t * 0.28})`;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    boltTimer--;
    if (boltTimer <= 0 && !bolt) {
      spawnBolt();
      boltTimer = 190 + Math.random() * 210;
    }
    if (bolt) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, bolt.life / 16);
      ctx.strokeStyle = bolt.color;
      ctx.lineWidth = 2.6;
      ctx.shadowBlur = 18;
      ctx.shadowColor = bolt.color;
      ctx.beginPath();
      bolt.pts.forEach((p, idx) => (idx ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.stroke();
      ctx.restore();
      bolt.life--;
      if (bolt.life <= 0) bolt = null;
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14;
      p.life--;
      if (p.life <= 0) { sparks.splice(i, 1); continue; }
      ctx.globalAlpha = Math.max(0, p.life / 60);
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  }

  resize();
  initStars();
  window.addEventListener('resize', resize);
  requestAnimationFrame(loop);

  function ratioBar(m) {
    const a = (m && m.a) || 2;
    const b = (m && m.b) || 3;
    const total = a + b;
    const bw = 280, x0 = 40, unit = bw / total;
    let out = '';
    for (let i = 0; i < total; i++) {
      out += `<rect x="${x0 + i * unit}" y="66" width="${unit - 3}" height="46" rx="7"
        fill="${i < a ? '#00f59b' : '#00b4d8'}" stroke="#ffd43b" stroke-width="2"/>`;
    }
    return `<svg viewBox="0 0 360 160">
      <text x="180" y="34" text-anchor="middle" fill="#ffd43b" font-size="16" font-weight="900">${(m && m.label) || ('Ratio ' + a + ' : ' + b)}</text>
      ${out}
      <text x="180" y="138" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">Green: ${a}  •  Blue: ${b}  (Total ${total} parts)</text>
    </svg>`;
  }

  function percentBar(m) {
    const pct = Math.max(0, Math.min(100, (m && m.pct) || 50));
    const fillW = (280 * pct) / 100;
    return `<svg viewBox="0 0 360 160">
      <text x="180" y="36" text-anchor="middle" fill="#00f2ff" font-size="18" font-weight="900">${(m && m.label) || (pct + '%')}</text>
      <rect x="40" y="64" width="280" height="44" rx="12" fill="#0d294a" stroke="#ffd43b" stroke-width="2.5"/>
      <rect x="42" y="66" width="${Math.max(0, fillW - 4)}" height="40" rx="10" fill="#00f59b"/>
      <text x="40" y="132" fill="#b7d2f5" font-size="11" font-weight="700">0%</text>
      <text x="180" y="132" text-anchor="middle" fill="#ffd43b" font-size="12" font-weight="800">${pct}% of 100%</text>
      <text x="320" y="132" text-anchor="end" fill="#b7d2f5" font-size="11" font-weight="700">100%</text>
    </svg>`;
  }

  const SVGS = {
    'venn-set': (m) => `<svg viewBox="0 0 360 165">
      <rect x="18" y="16" width="324" height="134" rx="14" fill="rgba(0,180,216,0.10)" stroke="#00f2ff" stroke-width="2"/>
      <circle cx="145" cy="84" r="46" fill="rgba(0,245,155,0.28)" stroke="#00f59b" stroke-width="3"/>
      <circle cx="215" cy="84" r="46" fill="rgba(255,212,59,0.26)" stroke="#ffd43b" stroke-width="3"/>
      <text x="118" y="88" text-anchor="middle" fill="#fff" font-size="13" font-weight="900">${(m && m.left) || 'A'}</text>
      <text x="180" y="88" text-anchor="middle" fill="#00f2ff" font-size="12" font-weight="900">${(m && m.mid) || 'A∩B'}</text>
      <text x="242" y="88" text-anchor="middle" fill="#fff" font-size="13" font-weight="900">${(m && m.right) || 'B'}</text>
      <text x="180" y="34" text-anchor="middle" fill="#ffd43b" font-size="12" font-weight="800">${(m && m.label) || 'VENN DIAGRAM — Sets'}</text>
      <text x="180" y="142" text-anchor="middle" fill="#b7d2f5" font-size="10.5" font-weight="700">∪ Union (All)  •  ∩ Intersection (Common)</text>
    </svg>`,

    'integers': (m) => `<svg viewBox="0 0 360 160">
      <text x="180" y="32" text-anchor="middle" fill="#00f59b" font-size="15" font-weight="900">${(m && m.label) || 'INTEGERS NUMBER LINE'}</text>
      <line x1="22" y1="86" x2="338" y2="86" stroke="#00f2ff" stroke-width="4"/>
      ${[-5,-4,-3,-2,-1,0,1,2,3,4,5].map((n, i) => {
        const x = 35 + i * 29;
        return `<line x1="${x}" y1="76" x2="${x}" y2="96" stroke="${n===0?'#ffd43b':'#fff'}" stroke-width="${n===0?3.5:2}"/>
          <text x="${x}" y="118" text-anchor="middle" fill="${n<0?'#ff8fa3':n===0?'#ffd43b':'#00f59b'}" font-size="12" font-weight="800">${n}</text>`;
      }).join('')}
      <text x="86" y="144" text-anchor="middle" fill="#ff8fa3" font-size="10.5" font-weight="700">⬅ Negative (Smaller)</text>
      <text x="274" y="144" text-anchor="middle" fill="#00f59b" font-size="10.5" font-weight="700">Positive (Bigger) ➜</text>
    </svg>`,

    'factors': (m) => `<svg viewBox="0 0 360 160">
      <rect x="24" y="38" width="312" height="90" rx="16" fill="#08284d" stroke="#00f59b" stroke-width="2.5"/>
      <text x="180" y="72" text-anchor="middle" fill="#ffd43b" font-size="22" font-weight="900">${(m && m.label) || 'Factors &amp; Primes'}</text>
      <text x="180" y="106" text-anchor="middle" fill="#00f2ff" font-size="12" font-weight="700">Prime: 2, 3, 5, 7, 11, 13, 17, 19, 23...</text>
      <text x="180" y="150" text-anchor="middle" fill="#b7d2f5" font-size="10.5" font-weight="700">2 is the ONLY even Prime number!</text>
    </svg>`,

    'hcf-lcm': (m) => `<svg viewBox="0 0 360 165">
      <circle cx="180" cy="34" r="22" fill="#ffd43b"/><text x="180" y="40" text-anchor="middle" fill="#051733" font-size="14" font-weight="900">${(m && m.top) || '24'}</text>
      <line x1="166" y1="52" x2="120" y2="82" stroke="#00f2ff" stroke-width="3"/>
      <line x1="194" y1="52" x2="240" y2="82" stroke="#00f2ff" stroke-width="3"/>
      <circle cx="114" cy="92" r="20" fill="#00f59b"/><text x="114" y="98" text-anchor="middle" fill="#051733" font-size="13" font-weight="900">${(m && m.l) || '2'}</text>
      <circle cx="246" cy="92" r="20" fill="#00b4d8"/><text x="246" y="98" text-anchor="middle" fill="#fff" font-size="13" font-weight="900">${(m && m.r) || '12'}</text>
      <text x="180" y="142" text-anchor="middle" fill="#ffd43b" font-size="13" font-weight="800">${(m && m.label) || 'Prime Factorisation • HCF &amp; LCM'}</text>
    </svg>`,

    'ratio-bar': ratioBar,
    'percent-bar': percentBar,

    'algebra': (m) => `<svg viewBox="0 0 360 160">
      <rect x="26" y="40" width="308" height="78" rx="16" fill="#092b52" stroke="#00f2ff" stroke-width="3"/>
      <text x="180" y="88" text-anchor="middle" fill="#ffd43b" font-size="25" font-weight="900">${(m && m.label) || '3x + 5'}</text>
      <text x="180" y="25" text-anchor="middle" fill="#00f59b" font-size="12" font-weight="800">ALGEBRAIC EXPRESSION / SEQUENCE</text>
      <text x="180" y="144" text-anchor="middle" fill="#b7d2f5" font-size="11" font-weight="700">Variable (x)  •  Coefficient (3)  •  Constant (5)</text>
    </svg>`,

    'equation': (m) => `<svg viewBox="0 0 360 165">
      <line x1="62" y1="90" x2="298" y2="90" stroke="#ffd43b" stroke-width="5"/>
      <polygon points="180,90 156,136 204,136" fill="#00f59b"/>
      <rect x="44" y="46" width="106" height="38" rx="10" fill="#00b4d8"/><text x="97" y="70" text-anchor="middle" fill="#fff" font-size="15" font-weight="900">${(m && m.lhs) || 'x + 4'}</text>
      <rect x="210" y="46" width="106" height="38" rx="10" fill="#00f59b"/><text x="263" y="70" text-anchor="middle" fill="#051733" font-size="15" font-weight="900">${(m && m.rhs) || '10'}</text>
      <text x="180" y="25" text-anchor="middle" fill="#00f2ff" font-size="12" font-weight="800">${(m && m.label) || 'Balance Both Sides: LHS = RHS'}</text>
    </svg>`,

    'angles': (m) => `<svg viewBox="0 0 360 165">
      <line x1="65" y1="126" x2="295" y2="126" stroke="#00f2ff" stroke-width="4"/>
      <line x1="125" y1="126" x2="255" y2="38" stroke="#00f59b" stroke-width="4"/>
      <path d="M168,126 A43,43 0 0,0 158,100" fill="none" stroke="#ffd43b" stroke-width="3.5"/>
      <text x="196" y="114" fill="#ffd43b" font-size="13" font-weight="900">θ</text>
      <text x="180" y="24" text-anchor="middle" fill="#ffd43b" font-size="14" font-weight="900">${(m && m.label) || 'Lines &amp; Angles'}</text>
      <text x="180" y="152" text-anchor="middle" fill="#b7d2f5" font-size="10.5" font-weight="700">Acute &lt;90° • Right 90° • Obtuse &gt;90° • Straight 180°</text>
    </svg>`,

    'triangle': (m) => `<svg viewBox="0 0 360 165">
      <polygon points="90,128 180,32 270,128" fill="rgba(0,245,155,0.18)" stroke="#00f59b" stroke-width="4"/>
      <text x="180" y="22" text-anchor="middle" fill="#ffd43b" font-size="13" font-weight="900">${(m && m.label) || 'Sum of Angles = 180°'}</text>
      <text x="180" y="96" text-anchor="middle" fill="#00f2ff" font-size="14" font-weight="800">▲ Triangle</text>
      <text x="180" y="152" text-anchor="middle" fill="#b7d2f5" font-size="10.5" font-weight="700">Equilateral • Isosceles • Scalene</text>
    </svg>`,

    'area': (m) => `<svg viewBox="0 0 360 165">
      <rect x="78" y="42" width="204" height="86" rx="6" fill="rgba(0,242,255,0.2)" stroke="#00f59b" stroke-width="4"/>
      <text x="180" y="34" text-anchor="middle" fill="#ffd43b" font-size="13" font-weight="900">${(m && m.top) || 'Length (L)'}</text>
      <text x="58" y="88" text-anchor="middle" fill="#00f2ff" font-size="12" font-weight="900">${(m && m.side) || 'W'}</text>
      <text x="180" y="90" text-anchor="middle" fill="#fff" font-size="15" font-weight="900">${(m && m.label) || 'Area = L × W'}</text>
      <text x="180" y="150" text-anchor="middle" fill="#b7d2f5" font-size="10.5" font-weight="700">Perimeter = 2(L + W)  •  Area = L × W</text>
    </svg>`,

    'volume3d': (m) => `<svg viewBox="0 0 360 165">
      <polygon points="118,58 214,58 214,126 118,126" fill="rgba(0,242,255,0.28)" stroke="#00f2ff" stroke-width="3"/>
      <polygon points="118,58 158,28 254,28 214,58" fill="rgba(0,245,155,0.34)" stroke="#00f59b" stroke-width="3"/>
      <polygon points="214,58 254,28 254,96 214,126" fill="rgba(255,212,59,0.28)" stroke="#ffd43b" stroke-width="3"/>
      <text x="166" y="148" text-anchor="middle" fill="#ffd43b" font-size="13" font-weight="900">${(m && m.label) || 'Volume = L × W × H'}</text>
    </svg>`,

    'data-bar': (m) => `<svg viewBox="0 0 360 165">
      <line x1="56" y1="128" x2="310" y2="128" stroke="#fff" stroke-width="2.5"/>
      <line x1="56" y1="36" x2="56" y2="128" stroke="#fff" stroke-width="2.5"/>
      <rect x="82" y="78" width="38" height="50" rx="5" fill="#00f2ff"/>
      <rect x="138" y="48" width="38" height="80" rx="5" fill="#00f59b"/>
      <rect x="194" y="64" width="38" height="64" rx="5" fill="#ffd43b"/>
      <rect x="250" y="90" width="38" height="38" rx="5" fill="#ff5ca8"/>
      <text x="180" y="24" text-anchor="middle" fill="#ffd43b" font-size="13" font-weight="900">${(m && m.label) || 'DATA HANDLING — Mean • Median • Mode'}</text>
      <text x="180" y="150" text-anchor="middle" fill="#b7d2f5" font-size="10.5" font-weight="700">Bar Graph • Average (Mean) • Middle (Median)</text>
    </svg>`,

    'data-pie': (m) => `<svg viewBox="0 0 360 160">
      <circle cx="110" cy="82" r="54" fill="#00b4d8" stroke="#fff" stroke-width="2.5"/>
      <path d="M110,82 L110,28 A54,54 0 0,1 164,82 Z" fill="#00f59b"/>
      <path d="M110,82 L164,82 A54,54 0 0,1 110,136 Z" fill="#ffd43b"/>
      <text x="254" y="58" text-anchor="middle" fill="#ffd43b" font-size="13" font-weight="900">${(m && m.label) || 'Pie Chart &amp; Probability'}</text>
      <text x="254" y="88" text-anchor="middle" fill="#00f59b" font-size="11.5" font-weight="700">Pie Total = 360°</text>
      <text x="254" y="114" text-anchor="middle" fill="#00f2ff" font-size="11" font-weight="700">P(E) = Favourable ÷ Total</text>
    </svg>`,

    'tense-present': (m) => `<svg viewBox="0 0 360 160">
      <line x1="30" y1="84" x2="330" y2="84" stroke="#475569" stroke-width="5"/>
      <circle cx="180" cy="84" r="22" fill="#00f59b" stroke="#fff" stroke-width="3"/>
      <text x="72" y="120" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">PAST</text>
      <text x="180" y="124" text-anchor="middle" fill="#00f59b" font-size="13" font-weight="900">PRESENT (NOW)</text>
      <text x="288" y="120" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">FUTURE</text>
      <text x="180" y="34" text-anchor="middle" fill="#ffd43b" font-size="14" font-weight="900">${(m && m.label) || 'PRESENT TENSE'}</text>
    </svg>`,

    'tense-past': (m) => `<svg viewBox="0 0 360 160">
      <line x1="30" y1="84" x2="330" y2="84" stroke="#475569" stroke-width="5"/>
      <circle cx="82" cy="84" r="22" fill="#ff9a3c" stroke="#fff" stroke-width="3"/>
      <text x="82" y="124" text-anchor="middle" fill="#ff9a3c" font-size="13" font-weight="900">PAST (DONE)</text>
      <text x="180" y="120" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">NOW</text>
      <text x="288" y="120" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">FUTURE</text>
      <text x="180" y="34" text-anchor="middle" fill="#ffd43b" font-size="14" font-weight="900">${(m && m.label) || 'PAST TENSE'}</text>
    </svg>`,

    'tense-future': (m) => `<svg viewBox="0 0 360 160">
      <line x1="30" y1="84" x2="330" y2="84" stroke="#475569" stroke-width="5"/>
      <circle cx="278" cy="84" r="22" fill="#00f2ff" stroke="#fff" stroke-width="3"/>
      <text x="72" y="120" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">PAST</text>
      <text x="180" y="120" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">NOW</text>
      <text x="278" y="124" text-anchor="middle" fill="#00f2ff" font-size="13" font-weight="900">FUTURE</text>
      <text x="180" y="34" text-anchor="middle" fill="#ffd43b" font-size="14" font-weight="900">${(m && m.label) || 'FUTURE TENSE'}</text>
    </svg>`,

    'tense-mix': (m) => `<svg viewBox="0 0 360 160">
      <line x1="30" y1="84" x2="330" y2="84" stroke="#ffd43b" stroke-width="5"/>
      <circle cx="76" cy="84" r="18" fill="#ff9a3c"/><circle cx="180" cy="84" r="18" fill="#00f59b"/><circle cx="284" cy="84" r="18" fill="#00f2ff"/>
      <text x="76" y="122" text-anchor="middle" fill="#ff9a3c" font-size="12" font-weight="800">PAST</text>
      <text x="180" y="122" text-anchor="middle" fill="#00f59b" font-size="12" font-weight="800">PRESENT</text>
      <text x="284" y="122" text-anchor="middle" fill="#00f2ff" font-size="12" font-weight="800">FUTURE</text>
      <text x="180" y="34" text-anchor="middle" fill="#ffd43b" font-size="14" font-weight="900">${(m && m.label) || 'ALL 12 TENSES MASTER'}</text>
    </svg>`
  };

  window.GameVisuals = {
    burst,
    render(type, meta) {
      const fn = SVGS[type];
      if (fn) return fn(meta || {});
      const emoji = (meta && meta.emoji) || '⚡';
      const label = (meta && meta.label) || 'Syed Razi Arena';
      return `<svg viewBox="0 0 360 150">
        <text x="180" y="76" text-anchor="middle" font-size="52">${emoji}</text>
        <text x="180" y="122" text-anchor="middle" fill="#ffd43b" font-size="15" font-weight="800">${label}</text>
      </svg>`;
    }
  };
})();
