KOF.Fighter = class {
  constructor(config, playerIndex) {
    this.name = config.name;
    this.colorKey = config.colorKey;
    this.playerIndex = playerIndex;

    // Stats from config
    this.maxHealth = config.maxHealth || 1000;
    this.walkSpeed = config.walkSpeed || 4;
    this.jumpForce = config.jumpForce || -14;
    this.weight = config.weight || 1.0;

    // Attacks from config
    this.attacks = config.attacks || {};
    this.specials = config.specials || {};

    // Position
    this.x = playerIndex === 0 ? 300 : 660;
    this.y = KOF.GROUND_Y;
    this.vx = 0;
    this.vy = 0;
    this.facing = playerIndex === 0 ? 1 : -1;

    // State
    this.health = this.maxHealth;
    this.guardGauge = 100;
    this.powerMeter = 0;
    this.state = KOF.FIGHTER_STATE.IDLE;
    this.stateTimer = 0;
    this.isGrounded = true;
    this.comboCount = 0;
    this.comboTimer = 0;

    // Attack state
    this.currentAttack = null;
    this.attackFrame = 0;
    this.activeHitbox = null;
    this.hasHitThisAttack = false;
    this.invincible = false;
    this.superArmor = false;
    this.isPerformingSuper = false;

    // Hitstun / blockstun
    this.hitstun = 0;
    this.blockstun = 0;

    // Hit freeze
    this.hitFreeze = 0;

    // Animation
    this.animFrame = 0;
    this.animTimer = 0;

    // Store config for character-specific logic
    this.config = config;
  }

  reset(playerIndex) {
    this.x = playerIndex === 0 ? 300 : 660;
    this.y = KOF.GROUND_Y;
    this.vx = 0;
    this.vy = 0;
    this.facing = playerIndex === 0 ? 1 : -1;
    this.health = this.maxHealth;
    this.guardGauge = 100;
    this.powerMeter = 0;
    this.state = KOF.FIGHTER_STATE.IDLE;
    this.stateTimer = 0;
    this.isGrounded = true;
    this.currentAttack = null;
    this.attackFrame = 0;
    this.activeHitbox = null;
    this.hasHitThisAttack = false;
    this.hitstun = 0;
    this.blockstun = 0;
    this.hitFreeze = 0;
    this.comboCount = 0;
    this.comboTimer = 0;
    this.invincible = false;
    this.superArmor = false;
    this.isPerformingSuper = false;
  }

  update(input, opponent) {
    if (this.hitFreeze > 0) {
      this.hitFreeze--;
      return;
    }

    this.stateTimer++;
    this.animTimer++;

    // Update facing
    if (this.state !== KOF.FIGHTER_STATE.ATTACK &&
        this.state !== KOF.FIGHTER_STATE.SPECIAL &&
        this.state !== KOF.FIGHTER_STATE.HITSTUN &&
        this.state !== KOF.FIGHTER_STATE.KNOCKDOWN) {
      this.facing = opponent.x > this.x ? 1 : -1;
    }

    // Guard gauge regen
    if (this.state !== KOF.FIGHTER_STATE.BLOCKSTUN && this.guardGauge < 100) {
      this.guardGauge = Math.min(100, this.guardGauge + 0.08);
    }

    // Combo timer
    if (this.comboTimer > 0) {
      this.comboTimer--;
      if (this.comboTimer === 0) this.comboCount = 0;
    }

    switch (this.state) {
      case KOF.FIGHTER_STATE.IDLE:
        this.handleIdle(input, opponent);
        break;
      case KOF.FIGHTER_STATE.WALK:
        this.handleWalk(input, opponent);
        break;
      case KOF.FIGHTER_STATE.JUMP:
        this.handleJump(input, opponent);
        break;
      case KOF.FIGHTER_STATE.CROUCH:
        this.handleCrouch(input, opponent);
        break;
      case KOF.FIGHTER_STATE.ATTACK:
      case KOF.FIGHTER_STATE.SPECIAL:
        this.handleAttack(input);
        break;
      case KOF.FIGHTER_STATE.HITSTUN:
        this.handleHitstun();
        break;
      case KOF.FIGHTER_STATE.BLOCKSTUN:
        this.handleBlockstun();
        break;
      case KOF.FIGHTER_STATE.KNOCKDOWN:
        this.handleKnockdown();
        break;
      case KOF.FIGHTER_STATE.GUARD_BREAK:
        this.handleGuardBreak();
        break;
    }

    KOF.Physics.applyGravity(this);
    KOF.Physics.applyMovement(this);
  }

  handleIdle(input, opponent) {
    this.vx = 0;

    if (this.tryAttack(input, opponent)) return;

    if (input.up && this.isGrounded) {
      this.setState(KOF.FIGHTER_STATE.JUMP);
      this.vy = this.jumpForce;
      this.isGrounded = false;
      return;
    }
    if (input.down) {
      this.setState(KOF.FIGHTER_STATE.CROUCH);
      return;
    }
    if (input.left || input.right) {
      this.setState(KOF.FIGHTER_STATE.WALK);
      return;
    }
  }

  handleWalk(input, opponent) {
    if (this.tryAttack(input, opponent)) return;

    if (input.up && this.isGrounded) {
      this.setState(KOF.FIGHTER_STATE.JUMP);
      this.vy = this.jumpForce;
      this.isGrounded = false;
      return;
    }
    if (input.down) {
      this.setState(KOF.FIGHTER_STATE.CROUCH);
      return;
    }
    if (input.left) {
      this.vx = -this.walkSpeed;
    } else if (input.right) {
      this.vx = this.walkSpeed;
    } else {
      this.vx = 0;
      this.setState(KOF.FIGHTER_STATE.IDLE);
    }
  }

  handleJump(input, opponent) {
    // Air attacks
    if (input.punchJust) {
      this.startAttack(this.attacks.jumpPunch || this.attacks.punch);
      return;
    }
    if (input.kickJust) {
      this.startAttack(this.attacks.jumpKick || this.attacks.kick);
      return;
    }

    // Air control
    if (input.left) this.vx = -this.walkSpeed * 0.7;
    else if (input.right) this.vx = this.walkSpeed * 0.7;

    if (this.isGrounded) {
      this.vx = 0;
      this.setState(KOF.FIGHTER_STATE.IDLE);
    }
  }

  handleCrouch(input, opponent) {
    this.vx = 0;

    if (this.tryAttack(input, opponent)) return;

    if (!input.down) {
      this.setState(KOF.FIGHTER_STATE.IDLE);
    }
  }

  handleAttack() {
    this.attackFrame++;
    const atk = this.currentAttack;
    if (!atk) {
      this.setState(KOF.FIGHTER_STATE.IDLE);
      return;
    }

    // Apply velocity if attack has it
    if (atk.velocity && this.attackFrame <= atk.startup + atk.active) {
      this.vx = atk.velocity.x * this.facing;
      if (atk.velocity.y && this.attackFrame === 1) {
        this.vy = atk.velocity.y;
        this.isGrounded = false;
      }
    }

    if (this.attackFrame <= atk.startup) {
      // Startup frames - invincibility check
      this.activeHitbox = null;
      if (atk.invincibleStart && atk.invincibleEnd) {
        this.invincible = this.attackFrame >= atk.invincibleStart && this.attackFrame <= atk.invincibleEnd;
      }
    } else if (this.attackFrame <= atk.startup + atk.active) {
      // Active frames
      this.activeHitbox = atk.hitbox;
      this.invincible = false;
    } else if (this.attackFrame <= atk.startup + atk.active + atk.recovery) {
      // Recovery frames
      this.activeHitbox = null;
      this.invincible = false;
    } else {
      // Attack finished
      this.finishAttack();
    }
  }

  handleHitstun() {
    this.hitstun--;
    if (this.hitstun <= 0) {
      this.vx = 0;
      this.setState(KOF.FIGHTER_STATE.IDLE);
    }
  }

  handleBlockstun() {
    this.blockstun--;
    if (this.blockstun <= 0) {
      this.vx = 0;
      this.setState(KOF.FIGHTER_STATE.IDLE);
    }
  }

  handleKnockdown() {
    if (this.isGrounded && this.stateTimer > 30) {
      this.vx = 0;
      this.setState(KOF.FIGHTER_STATE.IDLE);
    }
  }

  handleGuardBreak() {
    if (this.stateTimer > 45) {
      this.guardGauge = 30;
      this.setState(KOF.FIGHTER_STATE.IDLE);
    }
  }

  tryAttack(input, opponent) {
    // Super: punch + kick (costs 50 meter)
    if (input.punchJust && input.kick && this.powerMeter >= 50) {
      const superAtk = this.specials.super;
      if (superAtk) {
        this.powerMeter -= 50;
        this.startAttack(superAtk);
        this.state = KOF.FIGHTER_STATE.SPECIAL;
        this.isPerformingSuper = true;
        KOF.Renderer.triggerSuperFlash(this.x, this.y - 35, KOF.COLORS[this.colorKey].body);
        KOF.Audio.playSuper();
        KOF.screenShake(4);
        if (superAtk.onExecute) superAtk.onExecute(this, opponent);
        return true;
      }
    }
    if (input.kickJust && input.punch && this.powerMeter >= 50) {
      const superAtk = this.specials.super;
      if (superAtk) {
        this.powerMeter -= 50;
        this.startAttack(superAtk);
        this.state = KOF.FIGHTER_STATE.SPECIAL;
        this.isPerformingSuper = true;
        KOF.Renderer.triggerSuperFlash(this.x, this.y - 35, KOF.COLORS[this.colorKey].body);
        KOF.Audio.playSuper();
        KOF.screenShake(4);
        if (superAtk.onExecute) superAtk.onExecute(this, opponent);
        return true;
      }
    }

    // Special 2: down + special
    if (input.specialJust && input.down) {
      const sp2 = this.specials.special2;
      if (sp2) {
        this.startAttack(sp2);
        this.state = KOF.FIGHTER_STATE.SPECIAL;
        if (sp2.onExecute) sp2.onExecute(this, opponent);
        return true;
      }
    }

    // Special 1: special button
    if (input.specialJust) {
      const sp1 = this.specials.special1;
      if (sp1) {
        this.startAttack(sp1);
        this.state = KOF.FIGHTER_STATE.SPECIAL;
        if (sp1.onExecute) sp1.onExecute(this, opponent);
        return true;
      }
    }

    // Basic attacks
    if (input.punchJust) {
      const atk = input.down ? (this.attacks.crouchPunch || this.attacks.punch) : this.attacks.punch;
      this.startAttack(atk);
      return true;
    }
    if (input.kickJust) {
      const atk = input.down ? (this.attacks.crouchKick || this.attacks.kick) : this.attacks.kick;
      this.startAttack(atk);
      return true;
    }

    return false;
  }

  startAttack(attackData) {
    if (!attackData) return;
    this.currentAttack = attackData;
    this.attackFrame = 0;
    this.activeHitbox = null;
    this.hasHitThisAttack = false;
    this.invincible = false;
    this.superArmor = attackData.superArmor || false;
    if (this.state !== KOF.FIGHTER_STATE.SPECIAL) {
      this.setState(KOF.FIGHTER_STATE.ATTACK);
    }
  }

  finishAttack() {
    this.currentAttack = null;
    this.activeHitbox = null;
    this.attackFrame = 0;
    this.invincible = false;
    this.superArmor = false;
    this.isPerformingSuper = false;
    this.vx = 0;
    if (this.isGrounded) {
      this.setState(KOF.FIGHTER_STATE.IDLE);
    } else {
      this.setState(KOF.FIGHTER_STATE.JUMP);
    }
  }

  takeDamage(damage, knockback, hitstunFrames, isLauncher, isKnockdown) {
    // Combo scaling
    let scaledDamage = damage;
    if (this.comboCount > 0) {
      scaledDamage = Math.floor(damage * Math.max(0.4, 1 - this.comboCount * 0.1));
    }

    this.health = Math.max(0, this.health - scaledDamage);
    this.powerMeter = Math.min(100, this.powerMeter + 4);

    this.comboCount++;
    this.comboTimer = 60;

    if (isKnockdown) {
      this.setState(KOF.FIGHTER_STATE.KNOCKDOWN);
      this.vx = -this.facing * (knockback.x || 5);
      this.vy = knockback.y || -8;
      this.isGrounded = false;
      this.hitstun = 0;
    } else if (isLauncher) {
      this.setState(KOF.FIGHTER_STATE.HITSTUN);
      this.vx = -this.facing * (knockback.x || 3);
      this.vy = knockback.y || -10;
      this.isGrounded = false;
      this.hitstun = hitstunFrames || 30;
    } else {
      this.setState(KOF.FIGHTER_STATE.HITSTUN);
      this.vx = -this.facing * (knockback.x || 3);
      this.hitstun = hitstunFrames || 18;
    }
  }

  takeBlock(chipDamage, blockstunFrames, guardDmg) {
    this.health = Math.max(0, this.health - (chipDamage || 0));
    this.guardGauge = Math.max(0, this.guardGauge - (guardDmg || 5));
    this.powerMeter = Math.min(100, this.powerMeter + 2);

    if (this.guardGauge <= 0) {
      this.setState(KOF.FIGHTER_STATE.GUARD_BREAK);
      this.vx = -this.facing * 4;
    } else {
      this.setState(KOF.FIGHTER_STATE.BLOCKSTUN);
      this.vx = -this.facing * 2;
      this.blockstun = blockstunFrames || 10;
    }
  }

  isBlocking(opponent) {
    if (!this.isGrounded) return false;
    if (this.state === KOF.FIGHTER_STATE.ATTACK ||
        this.state === KOF.FIGHTER_STATE.SPECIAL ||
        this.state === KOF.FIGHTER_STATE.HITSTUN ||
        this.state === KOF.FIGHTER_STATE.KNOCKDOWN ||
        this.state === KOF.FIGHTER_STATE.GUARD_BREAK) return false;

    // Blocking = holding direction away from opponent
    const input = this._lastInput;
    if (!input) return false;

    const holdingBack = (this.facing === 1 && input.left) || (this.facing === -1 && input.right);
    return holdingBack;
  }

  setState(newState) {
    if (this.state !== newState) {
      this.state = newState;
      this.stateTimer = 0;
      this.animFrame = 0;
      this.animTimer = 0;
    }
  }
};
