KOF.Input = {
  keys: {},
  prevKeys: {},

  init() {
    window.addEventListener('keydown', (e) => {
      e.preventDefault();
      this.keys[e.code] = true;
    });
    window.addEventListener('keyup', (e) => {
      e.preventDefault();
      this.keys[e.code] = false;
    });
  },

  update() {
    this.prevKeys = { ...this.keys };
  },

  justPressed(code) {
    return this.keys[code] && !this.prevKeys[code];
  },

  getPlayer(index) {
    if (index === 0) {
      return {
        left: !!this.keys['KeyA'],
        right: !!this.keys['KeyD'],
        up: !!this.keys['KeyW'],
        down: !!this.keys['KeyS'],
        punch: !!this.keys['KeyJ'],
        kick: !!this.keys['KeyK'],
        special: !!this.keys['KeyL'],
        punchJust: this.justPressed('KeyJ'),
        kickJust: this.justPressed('KeyK'),
        specialJust: this.justPressed('KeyL')
      };
    } else {
      return {
        left: !!this.keys['ArrowLeft'],
        right: !!this.keys['ArrowRight'],
        up: !!this.keys['ArrowUp'],
        down: !!this.keys['ArrowDown'],
        punch: !!this.keys['Numpad1'],
        kick: !!this.keys['Numpad2'],
        special: !!this.keys['Numpad3'],
        punchJust: this.justPressed('Numpad1'),
        kickJust: this.justPressed('Numpad2'),
        specialJust: this.justPressed('Numpad3')
      };
    }
  }
};
