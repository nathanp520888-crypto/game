window.KOF = {};

KOF.CANVAS_W = 960;
KOF.CANVAS_H = 540;
KOF.GROUND_Y = 440;
KOF.GRAVITY = 0.65;
KOF.FIXED_DT = 1 / 60;
KOF.STAGE_LEFT = 40;
KOF.STAGE_RIGHT = 920;
KOF.ROUND_TIME = 99;
KOF.ROUNDS_TO_WIN = 2;

KOF.STATE = {
  TITLE: 'title',
  CHARACTER_SELECT: 'characterSelect',
  BATTLE_INTRO: 'battleIntro',
  BATTLE: 'battle',
  ROUND_END: 'roundEnd',
  MATCH_RESULT: 'matchResult'
};

KOF.FIGHTER_STATE = {
  IDLE: 'idle',
  WALK: 'walk',
  JUMP: 'jump',
  CROUCH: 'crouch',
  ATTACK: 'attack',
  SPECIAL: 'special',
  HITSTUN: 'hitstun',
  BLOCKSTUN: 'blockstun',
  KNOCKDOWN: 'knockdown',
  GUARD_BREAK: 'guardBreak'
};

KOF.COLORS = {
  ken: { body: '#4488ff', outline: '#2266dd', name: 'KEN' },
  swift: { body: '#44dd66', outline: '#22aa44', name: 'SWIFT' },
  titan: { body: '#dd4444', outline: '#aa2222', name: 'TITAN' }
};

KOF.MODE = {
  PVP: 'pvp',
  PVE: 'pve'
};
