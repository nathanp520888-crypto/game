// Main game controller
(function() {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = KOF.CANVAS_W;
  canvas.height = KOF.CANVAS_H;

  // Scale canvas to fit window
  function resizeCanvas() {
    const scaleX = window.innerWidth / KOF.CANVAS_W;
    const scaleY = window.innerHeight / KOF.CANVAS_H;
    const scale = Math.min(scaleX, scaleY);
    canvas.style.width = (KOF.CANVAS_W * scale) + 'px';
    canvas.style.height = (KOF.CANVAS_H * scale) + 'px';
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Game state
  let gameState = KOF.STATE.TITLE;
  let fighters = [null, null];
  let ai = null;
  let battleTimer = KOF.ROUND_TIME;
  let introTimer = 0;
  let roundEndTimer = 0;
  let roundEndText = '';
  let winnerName = '';
  let shakeAmount = 0;
  let shakeTimer = 0;

  // Round system
  let p1Wins = 0;
  let p2Wins = 0;
  let currentRound = 1;

  KOF.gameMode = KOF.MODE.PVP;

  KOF.screenShake = function(amount) {
    shakeAmount = amount;
    shakeTimer = 8;
  };

  // Initialize input
  KOF.Input.init();

  function startBattle() {
    const p1Key = KOF.UI.charKeys[KOF.UI.p1CharIndex];
    const p2Key = KOF.UI.charKeys[KOF.UI.p2CharIndex];
    fighters[0] = new KOF.Fighter(KOF.Characters[p1Key], 0);
    fighters[1] = new KOF.Fighter(KOF.Characters[p2Key], 1);
    KOF.projectiles = [];
    battleTimer = KOF.ROUND_TIME;
    introTimer = 120;
    p1Wins = 0;
    p2Wins = 0;
    currentRound = 1;
    gameState = KOF.STATE.BATTLE_INTRO;
    if (KOF.gameMode === KOF.MODE.PVE) {
      ai = new KOF.AI();
    } else {
      ai = null;
    }
    KOF.Audio.playRoundStart();
  }

  function startNewRound() {
    fighters[0].reset(0);
    fighters[1].reset(1);
    KOF.projectiles = [];
    KOF.Renderer.particles = [];
    battleTimer = KOF.ROUND_TIME;
    introTimer = 120;
    gameState = KOF.STATE.BATTLE_INTRO;
    KOF.Audio.playRoundStart();
  }

  // Fixed timestep accumulator
  let accumulator = 0;
  let lastTime = performance.now();

  function gameLoop(currentTime) {
    const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
    lastTime = currentTime;

    accumulator += dt;
    while (accumulator >= KOF.FIXED_DT) {
      update();
      KOF.Input.update();
      accumulator -= KOF.FIXED_DT;
    }

    render();
    requestAnimationFrame(gameLoop);
  }

  function update() {
    switch (gameState) {
      case KOF.STATE.TITLE: {
        const result = KOF.UI.updateTitle();
        if (result !== gameState) gameState = result;
        break;
      }
      case KOF.STATE.CHARACTER_SELECT: {
        const result = KOF.UI.updateCharSelect();
        if (result === 'start_battle') {
          startBattle();
        }
        break;
      }
      case KOF.STATE.BATTLE_INTRO:
        introTimer--;
        if (introTimer <= 0) {
          gameState = KOF.STATE.BATTLE;
        }
        break;

      case KOF.STATE.BATTLE:
        updateBattle();
        break;

      case KOF.STATE.ROUND_END:
        roundEndTimer--;
        if (roundEndTimer <= 0) {
          if (p1Wins >= KOF.ROUNDS_TO_WIN || p2Wins >= KOF.ROUNDS_TO_WIN) {
            winnerName = p1Wins >= KOF.ROUNDS_TO_WIN ? fighters[0].name : fighters[1].name;
            if (p1Wins === p2Wins) winnerName = 'DRAW';
            gameState = KOF.STATE.MATCH_RESULT;
          } else {
            currentRound++;
            startNewRound();
          }
        }
        break;

      case KOF.STATE.MATCH_RESULT:
        if (KOF.Input.justPressed('Enter') || KOF.Input.justPressed('KeyJ') || KOF.Input.justPressed('Numpad1')) {
          gameState = KOF.STATE.TITLE;
          KOF.Audio.playMenuSelect();
        }
        break;
    }
  }

  function updateBattle() {
    // Get inputs
    const p1Input = KOF.Input.getPlayer(0);
    let p2Input;
    if (ai) {
      p2Input = ai.getInput(fighters[1], fighters[0]);
    } else {
      p2Input = KOF.Input.getPlayer(1);
    }

    // Store last input for blocking check
    fighters[0]._lastInput = p1Input;
    fighters[1]._lastInput = p2Input;

    // Update fighters
    fighters[0].update(p1Input, fighters[1]);
    fighters[1].update(p2Input, fighters[0]);

    // Pushbox resolution
    KOF.Physics.resolvePushbox(fighters[0], fighters[1]);

    // Hit detection
    checkCombat(fighters[0], fighters[1]);
    checkCombat(fighters[1], fighters[0]);

    // Multi-hit attacks
    handleMultiHit(fighters[0], fighters[1]);
    handleMultiHit(fighters[1], fighters[0]);

    // Update projectiles
    for (let i = KOF.projectiles.length - 1; i >= 0; i--) {
      const proj = KOF.projectiles[i];
      proj.update();
      if (!proj.alive) {
        KOF.projectiles.splice(i, 1);
        continue;
      }

      // Check projectile vs fighters
      for (const fighter of fighters) {
        if (fighter.playerIndex !== proj.owner && fighter.state !== KOF.FIGHTER_STATE.KNOCKDOWN) {
          if (KOF.Physics.checkProjectileHit(proj, fighter)) {
            if (fighter.isBlocking(fighters[proj.owner])) {
              fighter.takeBlock(proj.chipDamage, proj.blockstun, proj.guardDamage);
              KOF.Renderer.spawnBlockSpark(proj.x, proj.y);
              KOF.Audio.playBlock();
            } else if (!fighter.invincible) {
              fighter.takeDamage(proj.damage, proj.knockback, proj.hitstun, false, false);
              fighters[proj.owner].powerMeter = Math.min(100, fighters[proj.owner].powerMeter + proj.meterGain);
              KOF.Renderer.spawnHitSpark(proj.x, proj.y, '#ffaa44');
              KOF.Audio.playHit();
              fighter.hitFreeze = 4;
              fighters[proj.owner].hitFreeze = 4;
              // Combo display
              if (fighter.comboCount > 1) {
                KOF.UI.showCombo(proj.owner, fighter.comboCount);
              }
            }
            proj.alive = false;
          }
        }
      }

      // Projectile vs projectile
      for (let j = i - 1; j >= 0; j--) {
        const other = KOF.projectiles[j];
        if (other.owner !== proj.owner && other.alive) {
          const dx = proj.x - other.x;
          const dy = proj.y - other.y;
          if (Math.abs(dx) < (proj.size + other.size) / 2 && Math.abs(dy) < (proj.size + other.size) / 2) {
            proj.alive = false;
            other.alive = false;
            KOF.Renderer.spawnHitSpark((proj.x + other.x) / 2, (proj.y + other.y) / 2, '#ffffff');
          }
        }
      }
    }

    // Update particles
    KOF.Renderer.updateParticles();

    // Timer
    battleTimer -= KOF.FIXED_DT;
    if (battleTimer <= 0) battleTimer = 0;

    // Screen shake
    if (shakeTimer > 0) shakeTimer--;

    // Win condition
    if (fighters[0].health <= 0 || fighters[1].health <= 0 || battleTimer <= 0) {
      endRound();
    }
  }

  function checkCombat(attacker, defender) {
    if (KOF.Physics.checkHit(attacker, defender)) {
      attacker.hasHitThisAttack = true;
      const atk = attacker.currentAttack;

      if (defender.isBlocking(attacker)) {
        defender.takeBlock(atk.chipDamage, atk.blockstun, atk.guardDamage);
        KOF.Renderer.spawnBlockSpark(
          (attacker.x + defender.x) / 2,
          Math.min(attacker.y, defender.y) - 40
        );
        KOF.Audio.playBlock();
        if (defender.state === KOF.FIGHTER_STATE.GUARD_BREAK) {
          KOF.Audio.playGuardBreak();
          KOF.screenShake(5);
        }
      } else if (!defender.invincible) {
        defender.takeDamage(
          atk.damage,
          atk.knockback,
          atk.hitstun,
          atk.launcher || false,
          atk.knockdown || false
        );
        attacker.powerMeter = Math.min(100, attacker.powerMeter + (atk.meterGain || 8));

        const sparkX = (attacker.x + defender.x) / 2;
        const sparkY = Math.min(attacker.y, defender.y) - 40;

        if (attacker.isPerformingSuper) {
          KOF.Renderer.spawnHitSpark(sparkX, sparkY, '#ffffff');
          KOF.Renderer.spawnHitSpark(sparkX, sparkY, KOF.COLORS[attacker.colorKey].body);
          KOF.Audio.playHeavyHit();
          KOF.screenShake(10);
          attacker.hitFreeze = 10;
          defender.hitFreeze = 10;
        } else if (atk.damage >= 70) {
          KOF.Renderer.spawnHitSpark(sparkX, sparkY, '#ff4444');
          KOF.Audio.playHeavyHit();
          KOF.screenShake(6);
          attacker.hitFreeze = 6;
          defender.hitFreeze = 6;
        } else {
          KOF.Renderer.spawnHitSpark(sparkX, sparkY, '#ffff44');
          KOF.Audio.playHit();
          attacker.hitFreeze = 4;
          defender.hitFreeze = 4;
        }

        // Combo display
        if (defender.comboCount > 1) {
          KOF.UI.showCombo(attacker.playerIndex, defender.comboCount);
        }
      }
    }
  }

  function handleMultiHit(attacker, defender) {
    const atk = attacker.currentAttack;
    if (!atk || !atk.multiHit || !atk.multiHitInterval) return;
    if (attacker.attackFrame <= atk.startup) return;
    if (attacker.attackFrame > atk.startup + atk.active) return;

    const activeFrame = attacker.attackFrame - atk.startup;
    if (activeFrame % atk.multiHitInterval === 0 && activeFrame > 0) {
      attacker.hasHitThisAttack = false; // Allow re-hit
    }
  }

  function endRound() {
    let roundWinner = -1; // -1 = draw
    if (fighters[0].health <= 0 && fighters[1].health <= 0) {
      roundEndText = 'DOUBLE K.O.!';
    } else if (fighters[0].health <= 0) {
      roundEndText = 'K.O.!';
      roundWinner = 1;
      p2Wins++;
    } else if (fighters[1].health <= 0) {
      roundEndText = 'K.O.!';
      roundWinner = 0;
      p1Wins++;
    } else {
      roundEndText = 'TIME UP!';
      if (fighters[0].health > fighters[1].health) {
        roundWinner = 0;
        p1Wins++;
      } else if (fighters[1].health > fighters[0].health) {
        roundWinner = 1;
        p2Wins++;
      }
    }
    roundEndTimer = 120;
    gameState = KOF.STATE.ROUND_END;
    KOF.Audio.playKO();
  }

  function render() {
    ctx.save();

    // Screen shake
    if (shakeTimer > 0) {
      const sx = (Math.random() - 0.5) * shakeAmount;
      const sy = (Math.random() - 0.5) * shakeAmount;
      ctx.translate(sx, sy);
    }

    // Clear
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, KOF.CANVAS_W, KOF.CANVAS_H);

    switch (gameState) {
      case KOF.STATE.TITLE:
        KOF.UI.drawTitle(ctx);
        break;

      case KOF.STATE.CHARACTER_SELECT:
        KOF.UI.drawCharSelect(ctx);
        break;

      case KOF.STATE.BATTLE_INTRO:
        KOF.Stage.drawCached(ctx);
        KOF.Renderer.drawFighter(ctx, fighters[0]);
        KOF.Renderer.drawFighter(ctx, fighters[1]);
        KOF.UI.drawHUD(ctx, fighters, battleTimer, p1Wins, p2Wins);
        KOF.UI.drawBattleIntro(ctx, introTimer, currentRound);
        break;

      case KOF.STATE.BATTLE:
        KOF.Stage.drawCached(ctx);
        // Draw super aura behind fighters
        KOF.Renderer.drawSuperAura(ctx, fighters[0]);
        KOF.Renderer.drawSuperAura(ctx, fighters[1]);
        // Draw fighters
        KOF.Renderer.drawFighter(ctx, fighters[0]);
        KOF.Renderer.drawFighter(ctx, fighters[1]);
        // Draw projectiles
        for (const proj of KOF.projectiles) {
          proj.draw(ctx);
        }
        // Draw particles
        KOF.Renderer.drawParticles(ctx);
        // Draw super flash overlay
        KOF.Renderer.drawSuperFlash(ctx);
        // Draw HUD
        KOF.UI.drawHUD(ctx, fighters, battleTimer, p1Wins, p2Wins);
        break;

      case KOF.STATE.ROUND_END:
        KOF.Stage.drawCached(ctx);
        KOF.Renderer.drawFighter(ctx, fighters[0]);
        KOF.Renderer.drawFighter(ctx, fighters[1]);
        for (const proj of KOF.projectiles) proj.draw(ctx);
        KOF.Renderer.drawParticles(ctx);
        KOF.UI.drawHUD(ctx, fighters, battleTimer, p1Wins, p2Wins);
        KOF.UI.drawRoundEnd(ctx, roundEndText, 120 - roundEndTimer);
        break;

      case KOF.STATE.MATCH_RESULT:
        KOF.Stage.drawCached(ctx);
        KOF.Renderer.drawFighter(ctx, fighters[0]);
        KOF.Renderer.drawFighter(ctx, fighters[1]);
        KOF.UI.drawHUD(ctx, fighters, battleTimer, p1Wins, p2Wins);
        KOF.UI.drawMatchResult(ctx, winnerName, p1Wins, p2Wins);
        break;
    }

    ctx.restore();
  }

  // Start
  requestAnimationFrame(gameLoop);
})();
