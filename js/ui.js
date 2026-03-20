KOF.UI = {
  menuIndex: 0,
  p1CharIndex: 0,
  p2CharIndex: 2,
  p1Confirmed: false,
  p2Confirmed: false,
  charKeys: ['ken', 'swift', 'titan'],

  introTimer: 0,
  introText: '',
  roundEndTimer: 0,
  roundEndText: '',
  matchResultTimer: 0,

  comboDisplay: [
    { count: 0, timer: 0, x: 0, y: 0 },
    { count: 0, timer: 0, x: 0, y: 0 }
  ],

  selectDelay: 0,

  resetSelect() {
    this.p1Confirmed = false;
    this.p2Confirmed = false;
    this.p1CharIndex = 0;
    this.p2CharIndex = 2;
    this.selectDelay = 10; // ignore input for a few frames after entering
  },

  // ===== TITLE SCREEN =====
  updateTitle() {
    const inp = KOF.Input;
    if (inp.justPressed('ArrowUp') || inp.justPressed('KeyW')) {
      this.menuIndex = (this.menuIndex + 1) % 2;
      KOF.Audio.playMenuMove();
    }
    if (inp.justPressed('ArrowDown') || inp.justPressed('KeyS')) {
      this.menuIndex = (this.menuIndex + 1) % 2;
      KOF.Audio.playMenuMove();
    }
    if (inp.justPressed('Enter') || inp.justPressed('KeyJ') || inp.justPressed('Numpad1')) {
      KOF.Audio.init();
      KOF.Audio.playMenuSelect();
      KOF.gameMode = this.menuIndex === 0 ? KOF.MODE.PVP : KOF.MODE.PVE;
      this.resetSelect();
      return KOF.STATE.CHARACTER_SELECT;
    }
    return KOF.STATE.TITLE;
  },

  drawTitle(ctx) {
    ctx.fillStyle = '#0a0a1a';
    ctx.fillRect(0, 0, KOF.CANVAS_W, KOF.CANVAS_H);

    // Title
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ff4444';
    ctx.font = 'bold 56px Courier New';
    ctx.fillText('STICK FIGHTER', KOF.CANVAS_W / 2, 140);
    ctx.fillStyle = '#ffaa00';
    ctx.font = 'bold 36px Courier New';
    ctx.fillText('K.O.F', KOF.CANVAS_W / 2, 190);

    // Menu options
    const options = ['VS PLAYER', 'VS COMPUTER'];
    for (let i = 0; i < options.length; i++) {
      const y = 300 + i * 50;
      if (i === this.menuIndex) {
        ctx.fillStyle = '#ffcc00';
        ctx.font = 'bold 28px Courier New';
        ctx.fillText('> ' + options[i] + ' <', KOF.CANVAS_W / 2, y);
      } else {
        ctx.fillStyle = '#888';
        ctx.font = '24px Courier New';
        ctx.fillText(options[i], KOF.CANVAS_W / 2, y);
      }
    }

    // Instructions
    ctx.fillStyle = '#555';
    ctx.font = '16px Courier New';
    ctx.fillText('PRESS ENTER TO START', KOF.CANVAS_W / 2, 440);

    // Draw 3 stick figures posing
    this.drawTitleFighters(ctx);
  },

  drawTitleFighters(ctx) {
    const keys = ['ken', 'swift', 'titan'];
    const xs = [300, 480, 660];
    for (let i = 0; i < 3; i++) {
      const key = keys[i];
      const clr = KOF.COLORS[key];
      const build = KOF.Renderer.bodyBuilds[key];
      ctx.save();
      ctx.translate(xs[i], 490);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Shadow
      ctx.save();
      ctx.globalAlpha = 0.2;
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.ellipse(0, 2, 14, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Legs
      ctx.lineWidth = build.legW;
      ctx.strokeStyle = clr.outline;
      ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(-10, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(10, 0); ctx.stroke();
      ctx.fillStyle = clr.outline;
      ctx.beginPath(); ctx.ellipse(-7, 0, 4, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(13, 0, 4, 2.5, 0, 0, Math.PI * 2); ctx.fill();

      // Torso
      ctx.lineWidth = build.bodyW * 0.8;
      ctx.strokeStyle = clr.body;
      ctx.fillStyle = clr.body + '33';
      ctx.beginPath();
      ctx.moveTo(-build.shoulderW * 0.8, -42);
      ctx.lineTo(build.shoulderW * 0.8, -42);
      ctx.lineTo(build.chestW * 0.25, -20);
      ctx.lineTo(-build.chestW * 0.25, -20);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Arms
      ctx.lineWidth = build.armW;
      ctx.strokeStyle = clr.body;
      if (i === 0) {
        ctx.beginPath(); ctx.moveTo(-build.shoulderW * 0.8, -42); ctx.lineTo(-15, -35); ctx.lineTo(-12, -45); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(build.shoulderW * 0.8, -42); ctx.lineTo(15, -35); ctx.lineTo(12, -45); ctx.stroke();
        ctx.fillStyle = clr.body;
        ctx.beginPath(); ctx.arc(-12, -45, build.handR, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(12, -45, build.handR, 0, Math.PI * 2); ctx.fill();
      } else if (i === 1) {
        ctx.beginPath(); ctx.moveTo(-build.shoulderW * 0.8, -42); ctx.lineTo(-18, -36); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(build.shoulderW * 0.8, -42); ctx.lineTo(20, -38); ctx.stroke();
        ctx.fillStyle = clr.body;
        ctx.beginPath(); ctx.arc(-18, -36, build.handR, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(20, -38, build.handR, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.beginPath(); ctx.moveTo(-build.shoulderW * 0.8, -42); ctx.lineTo(-18, -46); ctx.lineTo(-20, -36); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(build.shoulderW * 0.8, -42); ctx.lineTo(18, -46); ctx.lineTo(20, -36); ctx.stroke();
        ctx.fillStyle = clr.body;
        ctx.beginPath(); ctx.arc(-20, -36, build.handR, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(20, -36, build.handR, 0, Math.PI * 2); ctx.fill();
      }

      // Head
      ctx.lineWidth = 2;
      ctx.strokeStyle = clr.body;
      ctx.fillStyle = '#1a1a2e';
      ctx.beginPath();
      ctx.arc(0, -55, build.headR * 0.9, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Eyes
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(-2, -56, 1.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(3, -56, 1.2, 0, Math.PI * 2); ctx.fill();

      // Character detail
      if (key === 'ken') {
        ctx.strokeStyle = '#ff4444'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(0, -55, build.headR * 0.9 + 1, -Math.PI * 0.8, -Math.PI * 0.2); ctx.stroke();
      } else if (key === 'swift') {
        ctx.strokeStyle = clr.body; ctx.lineWidth = 1;
        for (let s = 0; s < 3; s++) {
          const a = -Math.PI * 0.7 + s * 0.3;
          const hr = build.headR * 0.9;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * hr, -55 + Math.sin(a) * hr);
          ctx.lineTo(Math.cos(a) * (hr + 4), -55 + Math.sin(a) * (hr + 4) - 2);
          ctx.stroke();
        }
      } else {
        ctx.strokeStyle = clr.outline; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(3, -52); ctx.lineTo(6, -49); ctx.stroke();
      }

      ctx.restore();
    }
  },

  // ===== CHARACTER SELECT =====
  updateCharSelect() {
    if (this.selectDelay > 0) {
      this.selectDelay--;
      return KOF.STATE.CHARACTER_SELECT;
    }

    const inp = KOF.Input;
    const charCount = this.charKeys.length;

    // P1 controls
    if (!this.p1Confirmed) {
      if (inp.justPressed('KeyA')) {
        this.p1CharIndex = (this.p1CharIndex - 1 + charCount) % charCount;
        KOF.Audio.playMenuMove();
      }
      if (inp.justPressed('KeyD')) {
        this.p1CharIndex = (this.p1CharIndex + 1) % charCount;
        KOF.Audio.playMenuMove();
      }
      if (inp.justPressed('KeyW') || inp.justPressed('KeyJ')) {
        this.p1Confirmed = true;
        KOF.Audio.playMenuSelect();
      }
    }

    // P2 controls (or auto-confirm in PvE)
    if (KOF.gameMode === KOF.MODE.PVE) {
      if (!this.p2Confirmed && this.p1Confirmed) {
        this.p2CharIndex = Math.floor(Math.random() * charCount);
        this.p2Confirmed = true;
      }
    } else {
      if (!this.p2Confirmed) {
        if (inp.justPressed('ArrowLeft')) {
          this.p2CharIndex = (this.p2CharIndex - 1 + charCount) % charCount;
          KOF.Audio.playMenuMove();
        }
        if (inp.justPressed('ArrowRight')) {
          this.p2CharIndex = (this.p2CharIndex + 1) % charCount;
          KOF.Audio.playMenuMove();
        }
        if (inp.justPressed('ArrowUp') || inp.justPressed('Numpad1')) {
          this.p2Confirmed = true;
          KOF.Audio.playMenuSelect();
        }
      }
    }

    if (this.p1Confirmed && this.p2Confirmed) {
      return 'start_battle';
    }

    return KOF.STATE.CHARACTER_SELECT;
  },

  drawCharSelect(ctx) {
    ctx.fillStyle = '#0a0a1a';
    ctx.fillRect(0, 0, KOF.CANVAS_W, KOF.CANVAS_H);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 32px Courier New';
    ctx.fillText('SELECT YOUR FIGHTER', KOF.CANVAS_W / 2, 50);

    // Character boxes
    const boxW = 180;
    const boxH = 240;
    const startX = (KOF.CANVAS_W - boxW * 3 - 40) / 2;
    const boxY = 80;

    for (let i = 0; i < this.charKeys.length; i++) {
      const key = this.charKeys[i];
      const config = KOF.Characters[key];
      const colors = KOF.COLORS[key];
      const bx = startX + i * (boxW + 20);

      // Box background
      const isP1 = this.p1CharIndex === i;
      const isP2 = this.p2CharIndex === i;

      ctx.fillStyle = '#1a1a2e';
      ctx.fillRect(bx, boxY, boxW, boxH);

      // Selection borders
      if (isP1) {
        ctx.strokeStyle = this.p1Confirmed ? '#ffcc00' : '#4488ff';
        ctx.lineWidth = 3;
        ctx.strokeRect(bx - 2, boxY - 2, boxW + 4, boxH + 4);
        ctx.fillStyle = this.p1Confirmed ? '#ffcc00' : '#4488ff';
        ctx.font = 'bold 14px Courier New';
        ctx.textAlign = 'left';
        ctx.fillText('P1' + (this.p1Confirmed ? ' OK' : ''), bx + 5, boxY + 16);
      }
      if (isP2) {
        ctx.strokeStyle = this.p2Confirmed ? '#ffcc00' : '#ff4444';
        ctx.lineWidth = 3;
        ctx.strokeRect(bx - 2, boxY - 2, boxW + 4, boxH + 4);
        ctx.fillStyle = this.p2Confirmed ? '#ffcc00' : '#ff4444';
        ctx.font = 'bold 14px Courier New';
        ctx.textAlign = 'right';
        ctx.fillText('P2' + (this.p2Confirmed ? ' OK' : ''), bx + boxW - 5, boxY + 16);
      }

      // Character preview (detailed stick figure)
      ctx.save();
      ctx.translate(bx + boxW / 2, boxY + 160);
      const build = KOF.Renderer.bodyBuilds[key] || KOF.Renderer.bodyBuilds.ken;
      ctx.strokeStyle = colors.body;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Shadow
      ctx.save();
      ctx.globalAlpha = 0.2;
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.ellipse(0, 2, 16, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Legs
      ctx.lineWidth = build.legW;
      ctx.strokeStyle = colors.outline;
      ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(-12, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(12, 0); ctx.stroke();
      // Feet
      ctx.fillStyle = colors.outline;
      ctx.beginPath(); ctx.ellipse(-12 + 3, 0, 5, 3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(12 + 3, 0, 5, 3, 0, 0, Math.PI * 2); ctx.fill();

      // Torso
      ctx.lineWidth = build.bodyW;
      ctx.strokeStyle = colors.body;
      ctx.fillStyle = colors.body + '33';
      ctx.beginPath();
      ctx.moveTo(-build.shoulderW, -42);
      ctx.lineTo(build.shoulderW, -42);
      ctx.lineTo(build.chestW * 0.3, -20);
      ctx.lineTo(-build.chestW * 0.3, -20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Arms
      ctx.lineWidth = build.armW;
      ctx.strokeStyle = colors.body;
      if (key === 'ken') {
        ctx.beginPath(); ctx.moveTo(-build.shoulderW, -42); ctx.lineTo(-15, -35); ctx.lineTo(-12, -45); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(build.shoulderW, -42); ctx.lineTo(15, -35); ctx.lineTo(12, -45); ctx.stroke();
      } else if (key === 'swift') {
        ctx.beginPath(); ctx.moveTo(-build.shoulderW, -42); ctx.lineTo(-18, -36); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(build.shoulderW, -42); ctx.lineTo(20, -38); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.moveTo(-build.shoulderW, -42); ctx.lineTo(-18, -46); ctx.lineTo(-22, -36); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(build.shoulderW, -42); ctx.lineTo(18, -46); ctx.lineTo(22, -36); ctx.stroke();
      }
      // Fists
      ctx.fillStyle = colors.body;
      if (key === 'ken') {
        ctx.beginPath(); ctx.arc(-12, -45, build.handR, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(12, -45, build.handR, 0, Math.PI * 2); ctx.fill();
      } else if (key === 'swift') {
        ctx.beginPath(); ctx.arc(-18, -36, build.handR, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(20, -38, build.handR, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(-22, -36, build.handR, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(22, -36, build.handR, 0, Math.PI * 2); ctx.fill();
      }

      // Head
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = colors.body;
      ctx.fillStyle = '#1a1a2e';
      ctx.beginPath();
      ctx.arc(0, -55, build.headR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Eyes
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(-2, -56, 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(4, -56, 1.5, 0, Math.PI * 2); ctx.fill();

      // Character-specific head detail
      if (key === 'ken') {
        ctx.strokeStyle = '#ff4444'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, -55, build.headR + 1, -Math.PI * 0.8, -Math.PI * 0.2); ctx.stroke();
      } else if (key === 'swift') {
        ctx.strokeStyle = colors.body; ctx.lineWidth = 1.5;
        for (let s = 0; s < 3; s++) {
          const a = -Math.PI * 0.7 + s * 0.3;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * build.headR, -55 + Math.sin(a) * build.headR);
          ctx.lineTo(Math.cos(a) * (build.headR + 5), -55 + Math.sin(a) * (build.headR + 5) - 3);
          ctx.stroke();
        }
      } else {
        ctx.strokeStyle = colors.outline; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(4, -52); ctx.lineTo(7, -49); ctx.stroke();
      }

      ctx.restore();

      // Name
      ctx.textAlign = 'center';
      ctx.fillStyle = colors.body;
      ctx.font = 'bold 22px Courier New';
      ctx.fillText(config.name, bx + boxW / 2, boxY + 200);

      // Stats
      ctx.font = '12px Courier New';
      ctx.fillStyle = '#aaa';
      const hp = Math.round(config.maxHealth / 1200 * 10);
      const spd = Math.round(config.walkSpeed / 6 * 10);
      ctx.textAlign = 'left';
      ctx.fillText('HP  ' + this.statBar(hp), bx + 10, boxY + 222);
      ctx.fillText('SPD ' + this.statBar(spd), bx + 10, boxY + 234);
    }

    // Move list for selected character (P1 side)
    const p1Key = this.charKeys[this.p1CharIndex];
    const p1Char = KOF.Characters[p1Key];
    const moveList = this.getMoveList(p1Key);

    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(30, 340, 900, 180);
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;
    ctx.strokeRect(30, 340, 900, 180);

    // Character name & description
    ctx.textAlign = 'left';
    ctx.fillStyle = KOF.COLORS[p1Key].body;
    ctx.font = 'bold 16px Courier New';
    ctx.fillText(p1Char.name + ' - ' + p1Char.description, 50, 362);

    // Move list columns
    ctx.fillStyle = '#ffcc00';
    ctx.font = 'bold 13px Courier New';
    ctx.fillText('MOVE', 50, 385);
    ctx.fillText('INPUT', 280, 385);
    ctx.fillText('DMG', 480, 385);
    ctx.fillText('NOTE', 580, 385);

    ctx.fillStyle = '#ccc';
    ctx.font = '12px Courier New';
    for (let m = 0; m < moveList.length; m++) {
      const mv = moveList[m];
      const y = 402 + m * 16;
      ctx.fillStyle = mv.color || '#aaa';
      ctx.fillText(mv.name, 50, y);
      ctx.fillStyle = '#ddd';
      ctx.fillText(mv.input, 280, y);
      ctx.fillStyle = '#ff8866';
      ctx.fillText(mv.damage, 480, y);
      ctx.fillStyle = '#888';
      ctx.fillText(mv.note || '', 580, y);
    }

    // Controls hint at bottom
    ctx.textAlign = 'center';
    ctx.fillStyle = '#555';
    ctx.font = '13px Courier New';
    ctx.fillText('P1: A/D select, W/J confirm    |    P2: \u2190/\u2192 select, \u2191/Num1 confirm', KOF.CANVAS_W / 2, 530);
  },

  getMoveList(charKey) {
    const p1 = 'P1: ';
    const moves = [
      { name: 'Punch',        input: 'J',              damage: '',   note: '' },
      { name: 'Kick',         input: 'K',              damage: '',   note: '' },
      { name: 'Crouch Punch', input: '\u2193+J',       damage: '',   note: '' },
      { name: 'Crouch Kick',  input: '\u2193+K',       damage: '',   note: '' },
      { name: 'Jump Attack',  input: 'Jump+J/K',       damage: '',   note: '' },
      { name: 'Block',        input: 'Hold \u2190 (back)', damage: '--', note: 'Reduce damage' },
    ];

    const specials = {
      ken: [
        { name: 'Fireball',         input: 'L',           damage: '60',  note: 'Projectile', color: '#4488ff' },
        { name: 'Rising Uppercut',  input: '\u2193+L',    damage: '80',  note: 'Anti-air, invincible', color: '#4488ff' },
        { name: 'Vacuum Fireball',  input: 'J+K (50 PWR)', damage: '120', note: 'Big projectile', color: '#ffcc00' },
      ],
      swift: [
        { name: 'Dash Strike',      input: 'L',           damage: '50',  note: 'Forward rush', color: '#44dd66' },
        { name: 'Multi-Kick',       input: '\u2193+L',    damage: '75',  note: '5 rapid hits', color: '#44dd66' },
        { name: 'Shadow Step',      input: 'J+K (50 PWR)', damage: '90',  note: 'Teleport behind', color: '#ffcc00' },
      ],
      titan: [
        { name: 'Heavy Smash',      input: 'L',           damage: '100', note: 'Knockdown, slow', color: '#dd4444' },
        { name: 'Ground Pound',     input: '\u2193+L',    damage: '70',  note: 'Wide shockwave', color: '#dd4444' },
        { name: 'Armor Charge',     input: 'J+K (50 PWR)', damage: '130', note: 'Super armor rush', color: '#ffcc00' },
      ],
    };

    return [...moves, ...specials[charKey]];
  },

  statBar(value) {
    const filled = Math.max(0, Math.min(10, Math.round(value)));
    return '\u2588'.repeat(filled) + '\u2591'.repeat(10 - filled);
  },

  // ===== BATTLE HUD =====
  drawHUD(ctx, fighters, timer, p1Wins, p2Wins) {
    const f1 = fighters[0];
    const f2 = fighters[1];

    // Health bar background
    const barW = 350;
    const barH = 24;
    const barY = 20;

    // P1 health (left side, depletes from right)
    const p1x = KOF.CANVAS_W / 2 - barW - 30;
    ctx.fillStyle = '#333';
    ctx.fillRect(p1x, barY, barW, barH);
    const p1hpW = (f1.health / f1.maxHealth) * barW;
    const p1hpColor = f1.health > f1.maxHealth * 0.5 ? '#44cc44' :
                      f1.health > f1.maxHealth * 0.25 ? '#cccc44' : '#cc4444';
    ctx.fillStyle = p1hpColor;
    ctx.fillRect(p1x + barW - p1hpW, barY, p1hpW, barH);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.strokeRect(p1x, barY, barW, barH);

    // P2 health (right side, depletes from left)
    const p2x = KOF.CANVAS_W / 2 + 30;
    ctx.fillStyle = '#333';
    ctx.fillRect(p2x, barY, barW, barH);
    const p2hpW = (f2.health / f2.maxHealth) * barW;
    const p2hpColor = f2.health > f2.maxHealth * 0.5 ? '#44cc44' :
                      f2.health > f2.maxHealth * 0.25 ? '#cccc44' : '#cc4444';
    ctx.fillStyle = p2hpColor;
    ctx.fillRect(p2x, barY, p2hpW, barH);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.strokeRect(p2x, barY, barW, barH);

    // Guard gauges (thin bar below health)
    const guardH = 6;
    const guardY = barY + barH + 4;
    // P1
    ctx.fillStyle = '#333';
    ctx.fillRect(p1x, guardY, barW, guardH);
    ctx.fillStyle = '#44cccc';
    ctx.fillRect(p1x + barW - (f1.guardGauge / 100) * barW, guardY, (f1.guardGauge / 100) * barW, guardH);
    // P2
    ctx.fillStyle = '#333';
    ctx.fillRect(p2x, guardY, barW, guardH);
    ctx.fillStyle = '#44cccc';
    ctx.fillRect(p2x, guardY, (f2.guardGauge / 100) * barW, guardH);

    // Character names / portraits
    const c1 = KOF.COLORS[f1.colorKey];
    const c2 = KOF.COLORS[f2.colorKey];
    ctx.textAlign = 'left';
    ctx.fillStyle = c1.body;
    ctx.font = 'bold 16px Courier New';
    ctx.fillText(f1.name, p1x, barY - 4);
    ctx.textAlign = 'right';
    ctx.fillStyle = c2.body;
    ctx.fillText(f2.name, p2x + barW, barY - 4);

    // Mini portraits
    this.drawMiniPortrait(ctx, f1, p1x - 4, barY - 2, false);
    this.drawMiniPortrait(ctx, f2, p2x + barW + 4, barY - 2, true);

    // Timer
    ctx.textAlign = 'center';
    const timeLeft = Math.ceil(timer);
    ctx.fillStyle = timeLeft <= 10 ? '#ff4444' : '#fff';
    ctx.font = 'bold 36px Courier New';
    ctx.fillText(String(timeLeft).padStart(2, '0'), KOF.CANVAS_W / 2, 48);

    // Round win indicators
    const dotR = 5;
    const dotY = 58;
    const dotGap = 14;
    for (let i = 0; i < KOF.ROUNDS_TO_WIN; i++) {
      // P1 wins (left of timer)
      const p1dx = KOF.CANVAS_W / 2 - 30 - i * dotGap;
      ctx.beginPath();
      ctx.arc(p1dx, dotY, dotR, 0, Math.PI * 2);
      ctx.fillStyle = i < (p1Wins || 0) ? '#ffcc00' : '#333';
      ctx.fill();
      ctx.strokeStyle = '#888';
      ctx.lineWidth = 1;
      ctx.stroke();
      // P2 wins (right of timer)
      const p2dx = KOF.CANVAS_W / 2 + 30 + i * dotGap;
      ctx.beginPath();
      ctx.arc(p2dx, dotY, dotR, 0, Math.PI * 2);
      ctx.fillStyle = i < (p2Wins || 0) ? '#ffcc00' : '#333';
      ctx.fill();
      ctx.stroke();
    }

    // Power meters (bottom)
    const meterW = 200;
    const meterH = 14;
    const meterY = KOF.CANVAS_H - 40;

    // P1 power
    ctx.fillStyle = '#333';
    ctx.fillRect(40, meterY, meterW, meterH);
    const p1mColor = f1.powerMeter >= 50 ? '#ffcc00' : '#886600';
    ctx.fillStyle = p1mColor;
    ctx.fillRect(40, meterY, (f1.powerMeter / 100) * meterW, meterH);
    ctx.strokeStyle = '#888';
    ctx.lineWidth = 1;
    ctx.strokeRect(40, meterY, meterW, meterH);
    // Half-way marker
    ctx.beginPath();
    ctx.moveTo(40 + meterW / 2, meterY);
    ctx.lineTo(40 + meterW / 2, meterY + meterH);
    ctx.stroke();
    ctx.fillStyle = '#aaa';
    ctx.textAlign = 'left';
    ctx.font = '11px Courier New';
    ctx.fillText('POWER', 40, meterY - 4);
    if (f1.powerMeter >= 100) {
      ctx.fillStyle = '#ffcc00';
      ctx.fillText('MAX!', 40 + meterW + 8, meterY + 12);
    }

    // P2 power
    const p2mX = KOF.CANVAS_W - 40 - meterW;
    ctx.fillStyle = '#333';
    ctx.fillRect(p2mX, meterY, meterW, meterH);
    const p2mColor = f2.powerMeter >= 50 ? '#ffcc00' : '#886600';
    ctx.fillStyle = p2mColor;
    ctx.fillRect(p2mX + meterW - (f2.powerMeter / 100) * meterW, meterY, (f2.powerMeter / 100) * meterW, meterH);
    ctx.strokeStyle = '#888';
    ctx.strokeRect(p2mX, meterY, meterW, meterH);
    ctx.beginPath();
    ctx.moveTo(p2mX + meterW / 2, meterY);
    ctx.lineTo(p2mX + meterW / 2, meterY + meterH);
    ctx.stroke();
    ctx.textAlign = 'right';
    ctx.fillStyle = '#aaa';
    ctx.font = '11px Courier New';
    ctx.fillText('POWER', p2mX + meterW, meterY - 4);
    if (f2.powerMeter >= 100) {
      ctx.fillStyle = '#ffcc00';
      ctx.fillText('MAX!', p2mX - 8, meterY + 12);
    }

    // Move hints
    ctx.font = '10px Courier New';
    ctx.fillStyle = '#555';
    ctx.textAlign = 'left';
    ctx.fillText('J:Punch  K:Kick  L:Special  \u2193+L:Special2  J+K:Super(50PWR)  \u2190:Block', 40, KOF.CANVAS_H - 8);

    // Combo counters
    for (let i = 0; i < 2; i++) {
      const cd = this.comboDisplay[i];
      if (cd.count > 1 && cd.timer > 0) {
        ctx.save();
        const cx = i === 0 ? 120 : KOF.CANVAS_W - 120;
        const bounce = Math.sin(cd.timer * 0.3) * 3;
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffcc00';
        ctx.font = 'bold 24px Courier New';
        ctx.fillText(cd.count + ' HIT', cx, 100 + bounce);
        ctx.fillStyle = '#ff8800';
        ctx.font = 'bold 16px Courier New';
        ctx.fillText('COMBO!', cx, 120 + bounce);
        cd.timer--;
        ctx.restore();
      }
    }
  },

  drawMiniPortrait(ctx, fighter, x, y, flip) {
    ctx.save();
    const colors = KOF.COLORS[fighter.colorKey];
    ctx.translate(x, y + 14);
    if (flip) ctx.scale(-1, 1);
    ctx.strokeStyle = colors.body;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    // Head
    ctx.beginPath();
    ctx.arc(- 16, -4, 6, 0, Math.PI * 2);
    ctx.stroke();
    // Body hint
    ctx.beginPath();
    ctx.moveTo(-16, 2);
    ctx.lineTo(-16, 12);
    ctx.stroke();
    ctx.restore();
  },

  showCombo(playerIndex, count) {
    this.comboDisplay[playerIndex].count = count;
    this.comboDisplay[playerIndex].timer = 60;
  },

  // ===== BATTLE INTRO =====
  drawBattleIntro(ctx, timer, round) {
    const t = timer;
    ctx.save();
    ctx.textAlign = 'center';
    if (t > 60) {
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 48px Courier New';
      const scale = Math.min(1, (120 - t) / 15);
      ctx.globalAlpha = scale;
      ctx.fillText('ROUND ' + (round || 1), KOF.CANVAS_W / 2, KOF.CANVAS_H / 2);
    } else {
      // "FIGHT!"
      ctx.fillStyle = '#ff4444';
      ctx.font = 'bold 64px Courier New';
      const scale = Math.min(1, (60 - t) / 10);
      ctx.globalAlpha = Math.max(0, 1 - (60 - t) / 60);
      if (t > 30) ctx.globalAlpha = 1;
      ctx.fillText('FIGHT!', KOF.CANVAS_W / 2, KOF.CANVAS_H / 2);
    }
    ctx.restore();
  },

  // ===== ROUND END =====
  drawRoundEnd(ctx, text, timer) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ff4444';
    ctx.font = 'bold 56px Courier New';
    const alpha = Math.min(1, timer / 15);
    ctx.globalAlpha = alpha;
    ctx.fillText(text, KOF.CANVAS_W / 2, KOF.CANVAS_H / 2 - 20);
    ctx.restore();
  },

  // ===== MATCH RESULT =====
  drawMatchResult(ctx, winnerName, p1Wins, p2Wins) {
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, KOF.CANVAS_W, KOF.CANVAS_H);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffcc00';
    ctx.font = 'bold 48px Courier New';
    ctx.fillText(winnerName + ' WINS!', KOF.CANVAS_W / 2, KOF.CANVAS_H / 2 - 40);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 28px Courier New';
    ctx.fillText((p1Wins || 0) + ' - ' + (p2Wins || 0), KOF.CANVAS_W / 2, KOF.CANVAS_H / 2 + 5);
    ctx.fillStyle = '#888';
    ctx.font = '22px Courier New';
    ctx.fillText('PRESS ENTER TO CONTINUE', KOF.CANVAS_W / 2, KOF.CANVAS_H / 2 + 45);
    ctx.restore();
  }
};
