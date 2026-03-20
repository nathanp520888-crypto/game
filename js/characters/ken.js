KOF.Characters = KOF.Characters || {};

KOF.Characters.ken = {
  name: 'KEN',
  colorKey: 'ken',
  maxHealth: 1000,
  walkSpeed: 4,
  jumpForce: -14,
  weight: 1.0,
  description: 'Balanced fighter with projectile and anti-air',

  attacks: {
    punch: {
      name: 'Punch',
      animKey: 'punch',
      damage: 30,
      chipDamage: 5,
      startup: 8,
      active: 4,
      recovery: 12,
      hitstun: 18,
      blockstun: 10,
      knockback: { x: 3, y: 0 },
      hitbox: { x: 15, y: -55, w: 40, h: 20 },
      meterGain: 8,
      guardDamage: 5
    },
    kick: {
      name: 'Kick',
      animKey: 'kick',
      damage: 35,
      chipDamage: 5,
      startup: 10,
      active: 4,
      recovery: 14,
      hitstun: 20,
      blockstun: 12,
      knockback: { x: 4, y: 0 },
      hitbox: { x: 10, y: -25, w: 50, h: 25 },
      meterGain: 10,
      guardDamage: 6
    },
    jumpPunch: {
      name: 'Jump Punch',
      animKey: 'punch',
      damage: 25,
      chipDamage: 3,
      startup: 5,
      active: 6,
      recovery: 8,
      hitstun: 16,
      blockstun: 10,
      knockback: { x: 2, y: 0 },
      hitbox: { x: 10, y: -55, w: 35, h: 25 },
      meterGain: 6,
      guardDamage: 4
    },
    jumpKick: {
      name: 'Jump Kick',
      animKey: 'kick',
      damage: 30,
      chipDamage: 4,
      startup: 6,
      active: 6,
      recovery: 10,
      hitstun: 18,
      blockstun: 12,
      knockback: { x: 3, y: 0 },
      hitbox: { x: 5, y: -20, w: 45, h: 30 },
      meterGain: 8,
      guardDamage: 5
    },
    crouchPunch: {
      name: 'Crouch Punch',
      animKey: 'punch',
      damage: 20,
      chipDamage: 3,
      startup: 6,
      active: 3,
      recovery: 10,
      hitstun: 14,
      blockstun: 8,
      knockback: { x: 2, y: 0 },
      hitbox: { x: 12, y: -30, w: 38, h: 18 },
      meterGain: 5,
      guardDamage: 3
    },
    crouchKick: {
      name: 'Crouch Kick',
      animKey: 'kick',
      damage: 25,
      chipDamage: 3,
      startup: 7,
      active: 4,
      recovery: 12,
      hitstun: 16,
      blockstun: 10,
      knockback: { x: 3, y: 0 },
      hitbox: { x: 8, y: -8, w: 48, h: 16 },
      meterGain: 6,
      guardDamage: 4
    }
  },

  specials: {
    special1: {
      name: 'Fireball',
      animKey: 'special',
      damage: 0, // Damage comes from projectile
      startup: 12,
      active: 2,
      recovery: 16,
      hitstun: 0,
      blockstun: 0,
      knockback: { x: 0, y: 0 },
      hitbox: null,
      meterGain: 0,
      guardDamage: 0,
      onExecute(fighter) {
        const px = fighter.x + fighter.facing * 30;
        const py = fighter.y - 45;
        KOF.projectiles.push(new KOF.Projectile(
          px, py, fighter.facing * 6, 60, fighter.playerIndex, 20, '#4488ff', false
        ));
      }
    },
    special2: {
      name: 'Rising Uppercut',
      animKey: 'punch',
      damage: 80,
      chipDamage: 10,
      startup: 5,
      active: 8,
      recovery: 22,
      hitstun: 30,
      blockstun: 16,
      knockback: { x: 2, y: -12 },
      hitbox: { x: 5, y: -75, w: 35, h: 50 },
      meterGain: 15,
      guardDamage: 10,
      launcher: true,
      velocity: { x: 2, y: -12 },
      invincibleStart: 1,
      invincibleEnd: 6
    },
    super: {
      name: 'Vacuum Fireball',
      animKey: 'special',
      damage: 0,
      startup: 18,
      active: 2,
      recovery: 20,
      hitstun: 0,
      blockstun: 0,
      knockback: { x: 0, y: 0 },
      hitbox: null,
      meterGain: 0,
      guardDamage: 0,
      onExecute(fighter) {
        const px = fighter.x + fighter.facing * 30;
        const py = fighter.y - 45;
        KOF.projectiles.push(new KOF.Projectile(
          px, py, fighter.facing * 8, 120, fighter.playerIndex, 35, '#88bbff', true
        ));
      }
    }
  }
};
