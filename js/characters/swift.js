KOF.Characters = KOF.Characters || {};

KOF.Characters.swift = {
  name: 'SWIFT',
  colorKey: 'swift',
  maxHealth: 800,
  walkSpeed: 6,
  jumpForce: -15,
  weight: 0.8,
  description: 'Fast fighter with dash and multi-hit attacks',

  attacks: {
    punch: {
      name: 'Quick Jab',
      animKey: 'punch',
      damage: 20,
      chipDamage: 3,
      startup: 5,
      active: 3,
      recovery: 8,
      hitstun: 14,
      blockstun: 8,
      knockback: { x: 2, y: 0 },
      hitbox: { x: 15, y: -55, w: 35, h: 18 },
      meterGain: 5,
      guardDamage: 3
    },
    kick: {
      name: 'Quick Kick',
      animKey: 'kick',
      damage: 25,
      chipDamage: 4,
      startup: 6,
      active: 3,
      recovery: 10,
      hitstun: 16,
      blockstun: 9,
      knockback: { x: 3, y: 0 },
      hitbox: { x: 10, y: -25, w: 45, h: 22 },
      meterGain: 6,
      guardDamage: 4
    },
    jumpPunch: {
      name: 'Air Jab',
      animKey: 'punch',
      damage: 15,
      chipDamage: 2,
      startup: 4,
      active: 4,
      recovery: 6,
      hitstun: 12,
      blockstun: 8,
      knockback: { x: 2, y: 0 },
      hitbox: { x: 10, y: -55, w: 30, h: 20 },
      meterGain: 4,
      guardDamage: 3
    },
    jumpKick: {
      name: 'Dive Kick',
      animKey: 'kick',
      damage: 28,
      chipDamage: 4,
      startup: 5,
      active: 8,
      recovery: 8,
      hitstun: 16,
      blockstun: 10,
      knockback: { x: 3, y: 0 },
      hitbox: { x: 5, y: -20, w: 40, h: 30 },
      meterGain: 7,
      guardDamage: 5
    },
    crouchPunch: {
      name: 'Low Jab',
      animKey: 'punch',
      damage: 15,
      chipDamage: 2,
      startup: 4,
      active: 3,
      recovery: 7,
      hitstun: 12,
      blockstun: 7,
      knockback: { x: 1, y: 0 },
      hitbox: { x: 12, y: -30, w: 32, h: 16 },
      meterGain: 4,
      guardDamage: 2
    },
    crouchKick: {
      name: 'Slide',
      animKey: 'kick',
      damage: 22,
      chipDamage: 3,
      startup: 5,
      active: 4,
      recovery: 10,
      hitstun: 14,
      blockstun: 8,
      knockback: { x: 3, y: 0 },
      hitbox: { x: 8, y: -8, w: 50, h: 16 },
      meterGain: 5,
      guardDamage: 3
    }
  },

  specials: {
    special1: {
      name: 'Dash Strike',
      animKey: 'punch',
      damage: 50,
      chipDamage: 8,
      startup: 6,
      active: 6,
      recovery: 14,
      hitstun: 22,
      blockstun: 14,
      knockback: { x: 6, y: 0 },
      hitbox: { x: 10, y: -55, w: 50, h: 30 },
      meterGain: 12,
      guardDamage: 8,
      velocity: { x: 12, y: 0 }
    },
    special2: {
      name: 'Multi-Kick',
      animKey: 'kick',
      damage: 15, // per hit, hits 5 times via onExecute
      chipDamage: 2,
      startup: 8,
      active: 20,
      recovery: 16,
      hitstun: 4,
      blockstun: 3,
      knockback: { x: 1, y: 0 },
      hitbox: { x: 8, y: -50, w: 42, h: 40 },
      meterGain: 3,
      guardDamage: 2,
      multiHit: 5,
      multiHitInterval: 4
    },
    super: {
      name: 'Shadow Step',
      animKey: 'special',
      damage: 90,
      chipDamage: 15,
      startup: 8,
      active: 4,
      recovery: 18,
      hitstun: 28,
      blockstun: 16,
      knockback: { x: 5, y: -6 },
      hitbox: { x: 5, y: -60, w: 45, h: 50 },
      meterGain: 0,
      guardDamage: 12,
      onExecute(fighter, opponent) {
        // Teleport behind opponent
        if (opponent) {
          fighter.x = opponent.x - opponent.facing * 50;
          fighter.facing = opponent.x > fighter.x ? 1 : -1;
        }
      }
    }
  }
};
