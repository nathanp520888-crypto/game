KOF.Renderer = {
  // Stick figure joint positions for each pose
  poses: {
    idle: [
      { head: {x:0,y:-70}, neck: {x:0,y:-58}, lHand: {x:-18,y:-40}, rHand: {x:18,y:-40}, hip: {x:0,y:-30}, lFoot: {x:-12,y:0}, rFoot: {x:12,y:0}, lElbow: {x:-12,y:-48}, rElbow: {x:12,y:-48}, lKnee: {x:-10,y:-15}, rKnee: {x:10,y:-15} },
      { head: {x:0,y:-69}, neck: {x:0,y:-57}, lHand: {x:-18,y:-39}, rHand: {x:18,y:-39}, hip: {x:0,y:-29}, lFoot: {x:-12,y:0}, rFoot: {x:12,y:0}, lElbow: {x:-12,y:-47}, rElbow: {x:12,y:-47}, lKnee: {x:-10,y:-14}, rKnee: {x:10,y:-14} },
    ],
    walk: [
      { head: {x:0,y:-70}, neck: {x:0,y:-58}, lHand: {x:-20,y:-42}, rHand: {x:20,y:-38}, hip: {x:0,y:-30}, lFoot: {x:-18,y:0}, rFoot: {x:8,y:0}, lElbow: {x:-14,y:-50}, rElbow: {x:14,y:-46}, lKnee: {x:-14,y:-15}, rKnee: {x:6,y:-12} },
      { head: {x:0,y:-70}, neck: {x:0,y:-58}, lHand: {x:-16,y:-38}, rHand: {x:22,y:-42}, hip: {x:0,y:-30}, lFoot: {x:8,y:0}, rFoot: {x:-18,y:0}, lElbow: {x:-10,y:-46}, rElbow: {x:16,y:-50}, lKnee: {x:6,y:-12}, rKnee: {x:-14,y:-15} },
    ],
    jump: [
      { head: {x:0,y:-72}, neck: {x:0,y:-60}, lHand: {x:-22,y:-52}, rHand: {x:22,y:-52}, hip: {x:0,y:-32}, lFoot: {x:-10,y:-8}, rFoot: {x:10,y:-8}, lElbow: {x:-16,y:-58}, rElbow: {x:16,y:-58}, lKnee: {x:-8,y:-20}, rKnee: {x:8,y:-20} },
    ],
    crouch: [
      { head: {x:0,y:-48}, neck: {x:0,y:-38}, lHand: {x:-20,y:-28}, rHand: {x:20,y:-28}, hip: {x:0,y:-18}, lFoot: {x:-14,y:0}, rFoot: {x:14,y:0}, lElbow: {x:-14,y:-34}, rElbow: {x:14,y:-34}, lKnee: {x:-16,y:-8}, rKnee: {x:16,y:-8} },
    ],
    punch: [
      // Windup
      { head: {x:0,y:-70}, neck: {x:0,y:-58}, lHand: {x:-14,y:-48}, rHand: {x:8,y:-50}, hip: {x:0,y:-30}, lFoot: {x:-12,y:0}, rFoot: {x:12,y:0}, lElbow: {x:-12,y:-50}, rElbow: {x:6,y:-54}, lKnee: {x:-10,y:-15}, rKnee: {x:10,y:-15} },
      // Extend
      { head: {x:0,y:-70}, neck: {x:0,y:-58}, lHand: {x:-16,y:-44}, rHand: {x:45,y:-48}, hip: {x:0,y:-30}, lFoot: {x:-12,y:0}, rFoot: {x:14,y:0}, lElbow: {x:-14,y:-48}, rElbow: {x:24,y:-50}, lKnee: {x:-10,y:-15}, rKnee: {x:12,y:-15} },
      // Recover
      { head: {x:0,y:-70}, neck: {x:0,y:-58}, lHand: {x:-18,y:-40}, rHand: {x:20,y:-44}, hip: {x:0,y:-30}, lFoot: {x:-12,y:0}, rFoot: {x:12,y:0}, lElbow: {x:-12,y:-48}, rElbow: {x:14,y:-48}, lKnee: {x:-10,y:-15}, rKnee: {x:10,y:-15} },
    ],
    kick: [
      // Windup
      { head: {x:0,y:-70}, neck: {x:0,y:-58}, lHand: {x:-20,y:-42}, rHand: {x:16,y:-42}, hip: {x:0,y:-30}, lFoot: {x:-14,y:0}, rFoot: {x:8,y:-10}, lElbow: {x:-14,y:-50}, rElbow: {x:10,y:-48}, lKnee: {x:-12,y:-15}, rKnee: {x:10,y:-20} },
      // Extend
      { head: {x:0,y:-70}, neck: {x:0,y:-58}, lHand: {x:-22,y:-44}, rHand: {x:14,y:-44}, hip: {x:0,y:-30}, lFoot: {x:-14,y:0}, rFoot: {x:42,y:-18}, lElbow: {x:-16,y:-50}, rElbow: {x:8,y:-48}, lKnee: {x:-12,y:-15}, rKnee: {x:22,y:-22} },
      // Recover
      { head: {x:0,y:-70}, neck: {x:0,y:-58}, lHand: {x:-18,y:-40}, rHand: {x:18,y:-40}, hip: {x:0,y:-30}, lFoot: {x:-12,y:0}, rFoot: {x:14,y:-4}, lElbow: {x:-12,y:-48}, rElbow: {x:12,y:-46}, lKnee: {x:-10,y:-15}, rKnee: {x:12,y:-14} },
    ],
    hitstun: [
      { head: {x:4,y:-66}, neck: {x:2,y:-56}, lHand: {x:-22,y:-36}, rHand: {x:14,y:-36}, hip: {x:2,y:-28}, lFoot: {x:-8,y:0}, rFoot: {x:16,y:0}, lElbow: {x:-16,y:-44}, rElbow: {x:10,y:-44}, lKnee: {x:-6,y:-14}, rKnee: {x:14,y:-12} },
    ],
    blockstun: [
      { head: {x:-2,y:-68}, neck: {x:-1,y:-57}, lHand: {x:-8,y:-52}, rHand: {x:8,y:-52}, hip: {x:0,y:-30}, lFoot: {x:-14,y:0}, rFoot: {x:10,y:0}, lElbow: {x:-10,y:-54}, rElbow: {x:6,y:-54}, lKnee: {x:-12,y:-15}, rKnee: {x:8,y:-15} },
    ],
    knockdown: [
      { head: {x:0,y:-60}, neck: {x:0,y:-50}, lHand: {x:-24,y:-30}, rHand: {x:24,y:-30}, hip: {x:0,y:-24}, lFoot: {x:-10,y:0}, rFoot: {x:10,y:0}, lElbow: {x:-16,y:-40}, rElbow: {x:16,y:-40}, lKnee: {x:-8,y:-12}, rKnee: {x:8,y:-12} },
      // On ground
      { head: {x:-30,y:-8}, neck: {x:-18,y:-8}, lHand: {x:-36,y:-14}, rHand: {x:6,y:-14}, hip: {x:6,y:-8}, lFoot: {x:28,y:-4}, rFoot: {x:36,y:-10}, lElbow: {x:-28,y:-14}, rElbow: {x:-4,y:-14}, lKnee: {x:18,y:-6}, rKnee: {x:24,y:-10} },
    ],
    guardBreak: [
      { head: {x:6,y:-64}, neck: {x:4,y:-54}, lHand: {x:-26,y:-34}, rHand: {x:26,y:-34}, hip: {x:2,y:-26}, lFoot: {x:-14,y:0}, rFoot: {x:18,y:0}, lElbow: {x:-18,y:-42}, rElbow: {x:18,y:-42}, lKnee: {x:-10,y:-13}, rKnee: {x:14,y:-11} },
    ],
    special: [
      // Generic special pose (overridden by character-specific poses)
      { head: {x:0,y:-70}, neck: {x:0,y:-58}, lHand: {x:-10,y:-48}, rHand: {x:30,y:-48}, hip: {x:0,y:-30}, lFoot: {x:-14,y:0}, rFoot: {x:14,y:0}, lElbow: {x:-8,y:-52}, rElbow: {x:18,y:-52}, lKnee: {x:-12,y:-15}, rKnee: {x:12,y:-15} },
    ]
  },

  getPose(fighter) {
    let stateKey = fighter.state;
    if (stateKey === KOF.FIGHTER_STATE.ATTACK) {
      // Use attack-specific pose
      if (fighter.currentAttack) {
        const atkName = fighter.currentAttack.animKey || 'punch';
        stateKey = atkName;
      }
    }
    if (stateKey === KOF.FIGHTER_STATE.SPECIAL) {
      const atk = fighter.currentAttack;
      if (atk && atk.animKey && this.poses[atk.animKey]) {
        stateKey = atk.animKey;
      } else {
        stateKey = 'special';
      }
    }

    const poses = this.poses[stateKey] || this.poses.idle;
    const frameIndex = Math.floor(fighter.animTimer / 8) % poses.length;
    return poses[frameIndex];
  },

  // Character body builds
  bodyBuilds: {
    ken:   { headR: 9, bodyW: 3.5, armW: 3, legW: 3.5, handR: 3, shoulderW: 12, chestW: 10 },
    swift: { headR: 8, bodyW: 2.5, armW: 2.5, legW: 3, handR: 2.5, shoulderW: 10, chestW: 8 },
    titan: { headR: 10, bodyW: 5, armW: 4, legW: 4.5, handR: 4, shoulderW: 16, chestW: 14 }
  },

  drawFighter(ctx, fighter) {
    const pose = this.getPose(fighter);
    const colors = KOF.COLORS[fighter.colorKey];
    const f = fighter.facing;
    const build = this.bodyBuilds[fighter.colorKey] || this.bodyBuilds.ken;

    ctx.save();
    ctx.translate(fighter.x, fighter.y);

    // Shadow under feet
    ctx.save();
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.ellipse(0, 0, 18 * (build.bodyW / 3.5), 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Glow when meter full
    if (fighter.powerMeter >= 100) {
      ctx.shadowColor = colors.body;
      ctx.shadowBlur = 15 + Math.sin(fighter.animTimer * 0.2) * 5;
    }

    ctx.strokeStyle = colors.body;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Helper to flip X by facing
    const fx = (p) => ({ x: p.x * f, y: p.y });

    const head = fx(pose.head);
    const neck = fx(pose.neck);
    const lHand = fx(pose.lHand);
    const rHand = fx(pose.rHand);
    const lElbow = fx(pose.lElbow);
    const rElbow = fx(pose.rElbow);
    const hip = fx(pose.hip);
    const lKnee = fx(pose.lKnee);
    const rKnee = fx(pose.rKnee);
    const lFoot = fx(pose.lFoot);
    const rFoot = fx(pose.rFoot);

    // Shoulders (wider connection)
    const lShoulder = { x: neck.x - build.shoulderW * f, y: neck.y + 2 };
    const rShoulder = { x: neck.x + build.shoulderW * f, y: neck.y + 2 };

    // --- LEGS (draw first, behind body) ---
    ctx.lineWidth = build.legW;
    ctx.strokeStyle = colors.outline;
    this.drawLine(ctx, hip, lKnee);
    this.drawLine(ctx, lKnee, lFoot);
    this.drawLine(ctx, hip, rKnee);
    this.drawLine(ctx, rKnee, rFoot);
    // Feet (small ovals)
    ctx.fillStyle = colors.outline;
    ctx.beginPath();
    ctx.ellipse(lFoot.x + f * 3, lFoot.y, 5, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(rFoot.x + f * 3, rFoot.y, 5, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    // --- TORSO ---
    // Body outline (trapezoid shape: shoulders to hips)
    ctx.lineWidth = build.bodyW;
    ctx.strokeStyle = colors.body;
    ctx.fillStyle = colors.body + '33';
    ctx.beginPath();
    ctx.moveTo(lShoulder.x, lShoulder.y);
    ctx.lineTo(rShoulder.x, rShoulder.y);
    ctx.lineTo(hip.x + build.chestW / 2 * f * 0.6, hip.y);
    ctx.lineTo(hip.x - build.chestW / 2 * f * 0.6, hip.y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Spine center line
    ctx.lineWidth = 1;
    ctx.strokeStyle = colors.outline + '44';
    this.drawLine(ctx, neck, hip);

    // --- ARMS ---
    ctx.lineWidth = build.armW;
    ctx.strokeStyle = colors.body;
    // Left arm
    this.drawLine(ctx, lShoulder, lElbow);
    this.drawLine(ctx, lElbow, lHand);
    // Right arm
    this.drawLine(ctx, rShoulder, rElbow);
    this.drawLine(ctx, rElbow, rHand);

    // Hands (fists)
    ctx.fillStyle = colors.body;
    ctx.beginPath();
    ctx.arc(lHand.x, lHand.y, build.handR, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(rHand.x, rHand.y, build.handR, 0, Math.PI * 2);
    ctx.fill();

    // --- HEAD ---
    // Head circle with fill
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = colors.body;
    ctx.fillStyle = '#1a1a2e';
    ctx.beginPath();
    ctx.arc(head.x, head.y, build.headR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Eyes (simple dots, facing direction)
    ctx.fillStyle = '#fff';
    const eyeOffX = f * 3;
    const eyeY = head.y - 1;
    ctx.beginPath();
    ctx.arc(head.x + eyeOffX - f * 2, eyeY, 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(head.x + eyeOffX + f * 2, eyeY, 1.5, 0, Math.PI * 2);
    ctx.fill();

    // Character-specific head detail
    if (fighter.colorKey === 'ken') {
      // Headband
      ctx.strokeStyle = '#ff4444';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(head.x, head.y, build.headR + 1, -Math.PI * 0.8, -Math.PI * 0.2);
      ctx.stroke();
    } else if (fighter.colorKey === 'swift') {
      // Spiky hair
      ctx.strokeStyle = colors.body;
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 3; i++) {
        const angle = -Math.PI * 0.7 + i * 0.3;
        ctx.beginPath();
        ctx.moveTo(head.x + Math.cos(angle) * build.headR, head.y + Math.sin(angle) * build.headR);
        ctx.lineTo(head.x + Math.cos(angle) * (build.headR + 5), head.y + Math.sin(angle) * (build.headR + 5) - 3);
        ctx.stroke();
      }
    } else if (fighter.colorKey === 'titan') {
      // Scar or jaw line
      ctx.strokeStyle = colors.outline;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(head.x + f * 4, head.y + 3);
      ctx.lineTo(head.x + f * 7, head.y + 6);
      ctx.stroke();
      // Thicker neck
      ctx.lineWidth = 4;
      ctx.strokeStyle = colors.body;
      this.drawLine(ctx, { x: head.x, y: head.y + build.headR }, neck);
    }

    // Hitstun flash
    if (fighter.state === KOF.FIGHTER_STATE.HITSTUN && fighter.hitstun % 4 < 2) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.3;
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(head.x, head.y, build.headR + 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
  },

  drawLine(ctx, from, to) {
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
  },

  // Super flash effect
  superFlash: { active: false, timer: 0, color: '#fff', x: 0, y: 0 },

  triggerSuperFlash(x, y, color) {
    this.superFlash = { active: true, timer: 30, color: color || '#fff', x: x, y: y };
    // Burst of energy particles
    for (let i = 0; i < 24; i++) {
      const angle = (Math.PI * 2 / 24) * i;
      const speed = 4 + Math.random() * 6;
      this.particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        life: 20 + Math.floor(Math.random() * 10),
        color: color || '#ffcc00',
        size: 4 + Math.random() * 5,
        type: 'super'
      });
    }
    // Additional sparkle ring
    for (let i = 0; i < 16; i++) {
      const angle = (Math.PI * 2 / 16) * i + 0.2;
      const speed = 2 + Math.random() * 3;
      this.particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 15 + Math.floor(Math.random() * 8),
        color: '#ffffff',
        size: 2 + Math.random() * 3,
        type: 'super'
      });
    }
  },

  drawSuperFlash(ctx) {
    const sf = this.superFlash;
    if (!sf.active) return;
    const t = sf.timer;
    ctx.save();
    if (t > 22) {
      // White flash
      ctx.fillStyle = 'rgba(255, 255, 255, ' + ((t - 22) / 8 * 0.6) + ')';
      ctx.fillRect(0, 0, KOF.CANVAS_W, KOF.CANVAS_H);
    } else if (t > 10) {
      // Dark background with radial glow
      ctx.fillStyle = 'rgba(0, 0, 0, ' + (0.4 * (t - 10) / 12) + ')';
      ctx.fillRect(0, 0, KOF.CANVAS_W, KOF.CANVAS_H);
      // Radial energy
      const grad = ctx.createRadialGradient(sf.x, sf.y, 0, sf.x, sf.y, 150 + (20 - t) * 8);
      grad.addColorStop(0, sf.color + '44');
      grad.addColorStop(0.5, sf.color + '11');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, KOF.CANVAS_W, KOF.CANVAS_H);
    }
    sf.timer--;
    if (sf.timer <= 0) sf.active = false;
    ctx.restore();
  },

  // Aura effect for fighter performing super
  drawSuperAura(ctx, fighter) {
    if (!fighter.isPerformingSuper) return;
    const colors = KOF.COLORS[fighter.colorKey];
    ctx.save();
    ctx.translate(fighter.x, fighter.y);
    const t = fighter.animTimer;
    // Flickering aura lines
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI * 2 / 6) * i + t * 0.15;
      const r = 30 + Math.sin(t * 0.3 + i) * 10;
      ctx.strokeStyle = colors.body;
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.3 + Math.sin(t * 0.2 + i * 1.5) * 0.2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * 10, -35 + Math.sin(angle) * 10);
      ctx.lineTo(Math.cos(angle) * r, -35 + Math.sin(angle) * r);
      ctx.stroke();
    }
    // Rising energy wisps
    for (let i = 0; i < 3; i++) {
      const wx = Math.sin(t * 0.2 + i * 2) * 15;
      const wy = -20 - ((t * 2 + i * 20) % 50);
      ctx.globalAlpha = 0.4;
      ctx.fillStyle = colors.body;
      ctx.beginPath();
      ctx.arc(wx, wy, 2 + Math.sin(t * 0.3 + i) * 1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  },

  // Effects
  particles: [],

  spawnHitSpark(x, y, color) {
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI * 2 / 8) * i + Math.random() * 0.5;
      const speed = 2 + Math.random() * 4;
      this.particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 12 + Math.floor(Math.random() * 6),
        color: color || '#ffff44',
        size: 3 + Math.random() * 3
      });
    }
  },

  spawnBlockSpark(x, y) {
    for (let i = 0; i < 5; i++) {
      const angle = (Math.PI * 2 / 5) * i + Math.random() * 0.4;
      const speed = 1.5 + Math.random() * 2.5;
      this.particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 8 + Math.floor(Math.random() * 4),
        color: '#88ccff',
        size: 2 + Math.random() * 2
      });
    }
  },

  updateParticles() {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.15;
      p.life--;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  },

  drawParticles(ctx) {
    for (const p of this.particles) {
      ctx.save();
      const lifeRatio = p.life / (p.type === 'super' ? 30 : 18);
      ctx.globalAlpha = Math.min(1, lifeRatio);
      if (p.type === 'super') {
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
      }
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * Math.min(1, lifeRatio), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
};
