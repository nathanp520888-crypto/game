KOF.Characters = KOF.Characters || {};

KOF.Characters.titan = {
  name: 'TITAN',
  colorKey: 'titan',
  maxHealth: 1200,
  walkSpeed: 2.5,
  jumpForce: -12,
  weight: 1.4,
  description: 'Slow powerhouse with devastating hits',

  attacks: {
    punch: {
      name: 'Heavy Punch',
      animKey: 'punch',
      damage: 50,
      chipDamage: 8,
      startup: 14,
      active: 6,
      recovery: 18,
      hitstun: 24,
      blockstun: 16,
      knockback: { x: 6, y: 0 },
      hitbox: { x: 12, y: -58, w: 48, h: 26 },
      meterGain: 12,
      guardDamage: 10
    },
    kick: {
      name: 'Heavy Kick',
      animKey: 'kick',
      damage: 45,
      chipDamage: 7,
      startup: 12,
      active: 5,
      recovery: 16,
      hitstun: 22,
      blockstun: 14,
      knockback: { x: 5, y: 0 },
      hitbox: { x: 8, y: -28, w: 55, h: 30 },
      meterGain: 10,
      guardDamage: 9
    },
    jumpPunch: {
      name: 'Air Smash',
      animKey: 'punch',
      damage: 40,
      chipDamage: 6,
      startup: 8,
      active: 6,
      recovery: 12,
      hitstun: 22,
      blockstun: 14,
      knockback: { x: 4, y: 2 },
      hitbox: { x: 8, y: -55, w: 44, h: 30 },
      meterGain: 10,
      guardDamage: 8
    },
    jumpKick: {
      name: 'Drop Kick',
      animKey: 'kick',
      damage: 45,
      chipDamage: 7,
      startup: 10,
      active: 8,
      recovery: 14,
      hitstun: 24,
      blockstun: 16,
      knockback: { x: 5, y: 2 },
      hitbox: { x: 5, y: -20, w: 50, h: 35 },
      meterGain: 10,
      guardDamage: 9
    },
    crouchPunch: {
      name: 'Low Hammer',
      animKey: 'punch',
      damage: 35,
      chipDamage: 5,
      startup: 10,
      active: 5,
      recovery: 14,
      hitstun: 20,
      blockstun: 12,
      knockback: { x: 3, y: 0 },
      hitbox: { x: 10, y: -32, w: 42, h: 22 },
      meterGain: 8,
      guardDamage: 7
    },
    crouchKick: {
      name: 'Sweep',
      animKey: 'kick',
      damage: 40,
      chipDamage: 6,
      startup: 12,
      active: 6,
      recovery: 18,
      hitstun: 0,
      blockstun: 14,
      knockback: { x: 3, y: -6 },
      hitbox: { x: 5, y: -8, w: 55, h: 18 },
      meterGain: 10,
      guardDamage: 8,
      knockdown: true
    }
  },

  specials: {
    special1: {
      name: 'Heavy Smash',
      animKey: 'punch',
      damage: 100,
      chipDamage: 15,
      startup: 20,
      active: 6,
      recovery: 24,
      hitstun: 0,
      blockstun: 20,
      knockback: { x: 4, y: -8 },
      hitbox: { x: 8, y: -65, w: 55, h: 55 },
      meterGain: 18,
      guardDamage: 15,
      knockdown: true,
      velocity: { x: 3, y: 0 }
    },
    special2: {
      name: 'Ground Pound',
      animKey: 'special',
      damage: 70,
      chipDamage: 10,
      startup: 16,
      active: 10,
      recovery: 22,
      hitstun: 26,
      blockstun: 18,
      knockback: { x: 5, y: -4 },
      hitbox: { x: -20, y: -15, w: 120, h: 20 },
      meterGain: 14,
      guardDamage: 12,
      onExecute(fighter) {
        // Screen shake effect
        if (KOF.screenShake) KOF.screenShake(8);
      }
    },
    super: {
      name: 'Armor Charge',
      animKey: 'punch',
      damage: 130,
      chipDamage: 20,
      startup: 12,
      active: 15,
      recovery: 26,
      hitstun: 0,
      blockstun: 22,
      knockback: { x: 8, y: -10 },
      hitbox: { x: 10, y: -60, w: 60, h: 50 },
      meterGain: 0,
      guardDamage: 20,
      knockdown: true,
      superArmor: true,
      velocity: { x: 8, y: 0 }
    }
  }
};
