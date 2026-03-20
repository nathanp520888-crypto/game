KOF.Physics = {
  applyGravity(fighter) {
    if (!fighter.isGrounded) {
      fighter.vy += KOF.GRAVITY;
    }
  },

  applyMovement(fighter) {
    fighter.x += fighter.vx;
    fighter.y += fighter.vy;

    // Ground collision
    if (fighter.y >= KOF.GROUND_Y) {
      fighter.y = KOF.GROUND_Y;
      fighter.vy = 0;
      fighter.isGrounded = true;
    }

    // Stage boundaries
    if (fighter.x < KOF.STAGE_LEFT + 20) fighter.x = KOF.STAGE_LEFT + 20;
    if (fighter.x > KOF.STAGE_RIGHT - 20) fighter.x = KOF.STAGE_RIGHT - 20;
  },

  resolvePushbox(f1, f2) {
    const overlap = 40 - Math.abs(f1.x - f2.x);
    if (overlap > 0) {
      const push = overlap / 2;
      if (f1.x < f2.x) {
        f1.x -= push;
        f2.x += push;
      } else {
        f1.x += push;
        f2.x -= push;
      }
    }
  },

  aabbOverlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x &&
           a.y < b.y + b.h && a.y + a.h > b.y;
  },

  getWorldHitbox(fighter, hitbox) {
    const fx = fighter.facing === 1 ? hitbox.x : -hitbox.x - hitbox.w;
    return {
      x: fighter.x + fx,
      y: fighter.y + hitbox.y,
      w: hitbox.w,
      h: hitbox.h
    };
  },

  getWorldHurtbox(fighter) {
    return {
      x: fighter.x - 18,
      y: fighter.y - 78,
      w: 36,
      h: 78
    };
  },

  checkHit(attacker, defender) {
    if (!attacker.activeHitbox || attacker.hasHitThisAttack) return false;
    const atkBox = this.getWorldHitbox(attacker, attacker.activeHitbox);
    const defBox = this.getWorldHurtbox(defender);
    return this.aabbOverlap(atkBox, defBox);
  },

  checkProjectileHit(proj, defender) {
    const defBox = this.getWorldHurtbox(defender);
    const projBox = { x: proj.x - proj.size / 2, y: proj.y - proj.size / 2, w: proj.size, h: proj.size };
    return this.aabbOverlap(projBox, defBox);
  }
};
