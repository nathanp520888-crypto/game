KOF.AI = class {
  constructor() {
    this.state = 'neutral';
    this.reactionDelay = 12;
    this.decisionTimer = 0;
    this.currentAction = null;
    this.actionTimer = 0;
    this.blockRate = 0.65;
  }

  getInput(fighter, opponent) {
    const input = {
      left: false, right: false, up: false, down: false,
      punch: false, kick: false, special: false,
      punchJust: false, kickJust: false, specialJust: false
    };

    const dist = Math.abs(fighter.x - opponent.x);
    const facingOpponent = (opponent.x > fighter.x && fighter.facing === 1) ||
                           (opponent.x < fighter.x && fighter.facing === -1);

    // Update AI state based on conditions
    this.updateState(fighter, opponent, dist);

    // Decision timer
    this.decisionTimer--;
    if (this.decisionTimer <= 0) {
      this.currentAction = this.decide(fighter, opponent, dist, facingOpponent);
      this.decisionTimer = 20 + Math.floor(Math.random() * 20);
      this.actionTimer = 0;
    }

    this.actionTimer++;

    // React to incoming attacks - try to block
    if (opponent.state === KOF.FIGHTER_STATE.ATTACK ||
        opponent.state === KOF.FIGHTER_STATE.SPECIAL) {
      if (dist < 100 && Math.random() < this.blockRate) {
        // Hold back to block
        if (fighter.facing === 1) input.left = true;
        else input.right = true;
        return input;
      }
    }

    // React to projectiles
    for (const proj of KOF.projectiles) {
      if (proj.owner !== fighter.playerIndex) {
        const projDist = Math.abs(proj.x - fighter.x);
        if (projDist < 200 && ((proj.vx > 0 && proj.x < fighter.x) || (proj.vx < 0 && proj.x > fighter.x))) {
          if (Math.random() < 0.6) {
            input.up = true; // Jump over
          } else {
            // Block
            if (fighter.facing === 1) input.left = true;
            else input.right = true;
          }
          return input;
        }
      }
    }

    // Execute current action
    this.executeAction(input, fighter, opponent, dist);

    return input;
  }

  updateState(fighter, opponent, dist) {
    if (fighter.health < fighter.maxHealth * 0.3) {
      this.state = 'defensive';
    } else if (opponent.health < opponent.maxHealth * 0.3 || fighter.powerMeter >= 50) {
      this.state = 'aggressive';
    } else if (opponent.state === KOF.FIGHTER_STATE.ATTACK &&
               opponent.attackFrame > opponent.currentAttack?.startup + opponent.currentAttack?.active) {
      this.state = 'punish';
    } else {
      this.state = 'neutral';
    }
  }

  decide(fighter, opponent, dist, facingOpponent) {
    const rand = Math.random();

    switch (this.state) {
      case 'neutral':
        if (dist > 250) return 'approach';
        if (dist > 120) {
          if (rand < 0.3) return 'approach';
          if (rand < 0.5) return 'poke';
          if (rand < 0.65) return 'special';
          if (rand < 0.8) return 'jump_attack';
          return 'retreat';
        }
        if (rand < 0.3) return 'punch';
        if (rand < 0.55) return 'kick';
        if (rand < 0.7) return 'special';
        if (rand < 0.85) return 'retreat';
        return 'block';

      case 'aggressive':
        if (dist > 150) return 'approach';
        if (rand < 0.25) return 'punch';
        if (rand < 0.5) return 'kick';
        if (rand < 0.7) return 'special';
        if (rand < 0.85) return 'super';
        return 'jump_attack';

      case 'defensive':
        if (dist < 80) {
          if (rand < 0.4) return 'retreat';
          if (rand < 0.7) return 'block';
          return 'special';
        }
        if (rand < 0.4) return 'retreat';
        if (rand < 0.6) return 'block';
        if (rand < 0.8) return 'poke';
        return 'approach';

      case 'punish':
        if (dist < 120) {
          if (rand < 0.5) return 'punch';
          if (rand < 0.8) return 'kick';
          return 'special';
        }
        return 'approach';

      default:
        return 'approach';
    }
  }

  executeAction(input, fighter, opponent, dist) {
    const action = this.currentAction;

    switch (action) {
      case 'approach':
        if (opponent.x > fighter.x) input.right = true;
        else input.left = true;
        break;

      case 'retreat':
        if (opponent.x > fighter.x) input.left = true;
        else input.right = true;
        break;

      case 'punch':
        if (dist < 80 && this.actionTimer === this.reactionDelay) {
          input.punchJust = true;
          input.punch = true;
        } else if (dist >= 80) {
          if (opponent.x > fighter.x) input.right = true;
          else input.left = true;
        }
        break;

      case 'kick':
        if (dist < 90 && this.actionTimer === this.reactionDelay) {
          input.kickJust = true;
          input.kick = true;
        } else if (dist >= 90) {
          if (opponent.x > fighter.x) input.right = true;
          else input.left = true;
        }
        break;

      case 'poke':
        if (dist < 100 && this.actionTimer === this.reactionDelay) {
          if (Math.random() < 0.5) {
            input.punchJust = true;
            input.punch = true;
          } else {
            input.kickJust = true;
            input.kick = true;
          }
        } else if (dist >= 100) {
          if (opponent.x > fighter.x) input.right = true;
          else input.left = true;
        }
        break;

      case 'special':
        if (this.actionTimer === this.reactionDelay) {
          if (dist < 100 && Math.random() < 0.5) {
            input.down = true;
            input.specialJust = true;
            input.special = true;
          } else {
            input.specialJust = true;
            input.special = true;
          }
        }
        break;

      case 'super':
        if (fighter.powerMeter >= 50 && this.actionTimer === this.reactionDelay) {
          input.punchJust = true;
          input.punch = true;
          input.kickJust = true;
          input.kick = true;
        }
        break;

      case 'jump_attack':
        if (this.actionTimer < 5) {
          if (opponent.x > fighter.x) input.right = true;
          else input.left = true;
          input.up = true;
        } else if (this.actionTimer === this.reactionDelay && !fighter.isGrounded) {
          if (Math.random() < 0.5) {
            input.punchJust = true;
            input.punch = true;
          } else {
            input.kickJust = true;
            input.kick = true;
          }
        }
        break;

      case 'block':
        if (fighter.facing === 1) input.left = true;
        else input.right = true;
        break;
    }
  }
};
