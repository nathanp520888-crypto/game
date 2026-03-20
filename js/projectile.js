KOF.Projectile = class {
  constructor(x, y, vx, damage, owner, size, color, isSuper) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = 0;
    this.damage = damage;
    this.owner = owner;
    this.size = size || 20;
    this.color = color || '#ffaa00';
    this.isSuper = isSuper || false;
    this.alive = true;
    this.timer = 0;
    this.chipDamage = Math.floor(damage * 0.15);
    this.hitstun = 20;
    this.blockstun = 12;
    this.knockback = { x: 4, y: 0 };
    this.guardDamage = 8;
    this.meterGain = 15;
  }

  update() {
    this.x += this.vx;
    this.timer++;
    if (this.x < -50 || this.x > KOF.CANVAS_W + 50) {
      this.alive = false;
    }
  }

  draw(ctx) {
    ctx.save();
    const glow = this.isSuper ? 25 : 15;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = glow + Math.sin(this.timer * 0.5) * 5;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size / 2, 0, Math.PI * 2);
    ctx.fill();
    // Inner core
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size / 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
};

KOF.projectiles = [];
