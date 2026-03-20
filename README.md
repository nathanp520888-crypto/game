# STICK FIGHTER K.O.F

A KOF-style 2D fighting game built with HTML5 Canvas and vanilla JavaScript. No frameworks, no build tools - just open `index.html` in a browser and play.

## How to Play

1. Open `index.html` in any modern browser (supports `file://` protocol)
2. Choose **VS PLAYER** (local 2P) or **VS COMPUTER** (AI opponent)
3. Select your fighter and battle it out! Best of 3 rounds wins the match.

## Controls

### Player 1
| Action | Key |
|--------|-----|
| Move | W/A/S/D |
| Punch | J |
| Kick | K |
| Special 1 | L |
| Special 2 | S + L (down + special) |
| Super | J + K (requires 50 power) |
| Block | Hold A (back direction) |

### Player 2
| Action | Key |
|--------|-----|
| Move | Arrow Keys |
| Punch | Numpad 1 |
| Kick | Numpad 2 |
| Special 1 | Numpad 3 |
| Special 2 | Down + Numpad 3 |
| Super | Numpad 1 + 2 (requires 50 power) |
| Block | Hold back direction |

## Characters

### KEN (Balanced)
- **HP:** 1000 | **Speed:** 4
- Fireball (L) - Projectile, 60 damage
- Rising Uppercut (Down+L) - Anti-air, 80 damage, invincible startup
- Vacuum Fireball (J+K) - Large projectile, 120 damage

### SWIFT (Speed)
- **HP:** 800 | **Speed:** 6
- Dash Strike (L) - Forward rush, 50 damage
- Multi-Kick (Down+L) - 5 rapid hits, 75 total damage
- Shadow Step (J+K) - Teleport behind + attack, 90 damage

### TITAN (Power)
- **HP:** 1200 | **Speed:** 2.5
- Heavy Smash (L) - Knockdown, 100 damage
- Ground Pound (Down+L) - Wide shockwave, 70 damage
- Armor Charge (J+K) - Super armor rush, 130 damage

## Game Mechanics

- **Combo System**: Consecutive hits scale damage down (10% per hit, min 40%)
- **Guard Gauge**: Blocking drains guard; if depleted, guard breaks leaving you open
- **Power Meter**: Builds on hit/block; spend 50 for super moves
- **Best of 3**: Win 2 rounds to win the match
- **99 Second Timer**: If time runs out, the fighter with more HP wins

## Tech Stack

- HTML5 Canvas (960x540)
- Vanilla JavaScript (no frameworks, no bundler)
- Web Audio API synthesized sound effects (no external assets)
- All scripts use `window.KOF` global namespace

## Project Structure

```
game/
  index.html              Entry point
  css/style.css           Styling
  js/
    constants.js          Game constants and enums
    input.js              Keyboard input handling
    physics.js            Gravity, collision, hitbox detection
    projectile.js         Fireball/projectile class
    fighter.js            Fighter base class and state machine
    characters/
      ken.js              Ken - balanced type
      swift.js            Swift - speed type
      titan.js            Titan - power type
    ai.js                 CPU opponent AI (FSM)
    renderer.js           Stick figure rendering and effects
    stage.js              Background stage drawing
    audio.js              Synthesized sound effects
    ui.js                 HUD, menus, character select
    main.js               Game loop and state management
```
