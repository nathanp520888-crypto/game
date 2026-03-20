KOF.Stage = {
  draw(ctx) {
    // Sky gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, KOF.GROUND_Y);
    skyGrad.addColorStop(0, '#1a0a2e');
    skyGrad.addColorStop(0.4, '#2d1b69');
    skyGrad.addColorStop(1, '#4a2c8a');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, KOF.CANVAS_W, KOF.GROUND_Y);

    // City silhouette
    ctx.fillStyle = '#1a0a2e';
    const buildings = [
      {x: 20, w: 60, h: 120},
      {x: 90, w: 40, h: 80},
      {x: 140, w: 70, h: 150},
      {x: 220, w: 50, h: 100},
      {x: 280, w: 80, h: 130},
      {x: 380, w: 45, h: 90},
      {x: 440, w: 65, h: 140},
      {x: 520, w: 55, h: 110},
      {x: 590, w: 70, h: 160},
      {x: 670, w: 50, h: 95},
      {x: 730, w: 80, h: 135},
      {x: 820, w: 60, h: 105},
      {x: 890, w: 50, h: 125},
    ];
    for (const b of buildings) {
      ctx.fillRect(b.x, KOF.GROUND_Y - b.h, b.w, b.h);
      // Windows
      ctx.fillStyle = '#ffee88';
      for (let wy = KOF.GROUND_Y - b.h + 10; wy < KOF.GROUND_Y - 10; wy += 18) {
        for (let wx = b.x + 8; wx < b.x + b.w - 8; wx += 14) {
          if (Math.random() > 0.3) {
            ctx.fillRect(wx, wy, 6, 8);
          }
        }
      }
      ctx.fillStyle = '#1a0a2e';
    }

    // Ground
    const groundGrad = ctx.createLinearGradient(0, KOF.GROUND_Y, 0, KOF.CANVAS_H);
    groundGrad.addColorStop(0, '#333');
    groundGrad.addColorStop(1, '#222');
    ctx.fillStyle = groundGrad;
    ctx.fillRect(0, KOF.GROUND_Y, KOF.CANVAS_W, KOF.CANVAS_H - KOF.GROUND_Y);

    // Ground line
    ctx.strokeStyle = '#555';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, KOF.GROUND_Y);
    ctx.lineTo(KOF.CANVAS_W, KOF.GROUND_Y);
    ctx.stroke();

    // Ground markings
    ctx.strokeStyle = '#444';
    ctx.lineWidth = 1;
    for (let x = 0; x < KOF.CANVAS_W; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, KOF.GROUND_Y + 5);
      ctx.lineTo(x + 20, KOF.GROUND_Y + 5);
      ctx.stroke();
    }
  },

  // Cache for static background to avoid redrawing each frame
  _cache: null,
  drawCached(ctx) {
    if (!this._cache) {
      this._cache = document.createElement('canvas');
      this._cache.width = KOF.CANVAS_W;
      this._cache.height = KOF.CANVAS_H;
      this.draw(this._cache.getContext('2d'));
    }
    ctx.drawImage(this._cache, 0, 0);
  }
};
