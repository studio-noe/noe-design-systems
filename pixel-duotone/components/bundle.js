/* @ds-bundle: {"format":4,"namespace":"PixelDuotone","components":[{"name":"PixelText"},{"name":"PixelEdge"}]} */
(function () {
  var GRADES = { s: 2, m: 4, l: 6 };
  var live = new Set();

  function gradeOf(el, cs) {
    var g = el.getAttribute('grade') || 'm';
    if (GRADES[g]) return parseFloat(cs.getPropertyValue('--grade-' + g)) || GRADES[g];
    return Math.max(1, parseFloat(g) || GRADES.m);
  }

  // PixelText: draws each word small on a canvas, cuts alpha to 1 bit, and scales it back up.
  class PixelText extends HTMLElement {
    static get observedAttributes() { return ['grade']; }
    connectedCallback() {
      if (!this.shadowRoot) {
        this.attachShadow({ mode: 'open' }).innerHTML =
          '<style>.t{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}' +
          'canvas{display:inline-block;image-rendering:pixelated}</style>' +
          '<span class="t"><slot></slot></span><span class="c" aria-hidden="true"></span>';
        // Upgraded mid-parse, the element has no text yet: slotchange fires once it arrives.
        var me = this;
        this.shadowRoot.querySelector('slot').addEventListener('slotchange', function () { me.refresh(); });
      }
      live.add(this);
      this.refresh();
    }
    refresh() {
      this.draw();
      var self = this, cs = getComputedStyle(this);
      if (this.textContent.trim() && document.fonts && document.fonts.load) {
        document.fonts.load(cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily, this.textContent)
          .then(function () { self.draw(); }, function () {});
      }
    }
    disconnectedCallback() { live.delete(this); }
    attributeChangedCallback() { if (this.shadowRoot) this.draw(); }
    draw() {
      var box = this.shadowRoot.querySelector('.c');
      var text = this.textContent.replace(/\s+/g, ' ').trim();
      box.textContent = '';
      if (!text) return;
      var cs = getComputedStyle(this);
      var size = parseFloat(cs.fontSize);
      var g = gradeOf(this, cs);
      var font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + size + 'px ' + cs.fontFamily;
      var m = document.createElement('canvas').getContext('2d');
      m.font = font;
      var fm = m.measureText('Hg');
      var asc = Math.ceil(fm.fontBoundingBoxAscent || size * 0.95);
      var desc = Math.ceil(fm.fontBoundingBoxDescent || size * 0.3);
      var rows = Math.ceil((asc + desc) / g);
      var line = parseFloat(cs.lineHeight) || rows * g;
      var trim = Math.max(0, (rows * g - line) / 2);
      var pad = Math.ceil(size * 0.08);
      text.split(' ').forEach(function (word, i) {
        if (i) box.appendChild(document.createTextNode(' '));
        var cols = Math.ceil((m.measureText(word).width + pad) / g);
        var big = document.createElement('canvas');
        big.width = cols * g; big.height = rows * g;
        var b = big.getContext('2d');
        b.font = font; b.textBaseline = 'alphabetic'; b.fillText(word, 0, asc);
        var c = document.createElement('canvas');
        c.width = cols; c.height = rows;
        var x = c.getContext('2d');
        x.imageSmoothingQuality = 'high';
        x.drawImage(big, 0, 0, cols, rows);
        var d = x.getImageData(0, 0, cols, rows), p = d.data;
        for (var k = 3; k < p.length; k += 4) p[k] = p[k] > 40 ? 255 : 0;
        x.putImageData(d, 0, 0);
        x.globalCompositeOperation = 'source-in';
        x.fillStyle = cs.color;
        x.fillRect(0, 0, cols, rows);
        c.style.width = cols * g + 'px';
        c.style.height = rows * g + 'px';
        c.style.margin = -trim + 'px ' + -pad + 'px ' + -trim + 'px 0';
        c.style.verticalAlign = -(rows * g - asc - trim) + 'px';
        box.appendChild(c);
      });
    }
  }

  function mulberry(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  // PixelEdge: a strip of square cells whose density rises from 0 to 1 across its rows.
  class PixelEdge extends HTMLElement {
    static get observedAttributes() { return ['cell', 'rows', 'seed', 'flip']; }
    connectedCallback() {
      if (!this.shadowRoot) {
        this.attachShadow({ mode: 'open' }).innerHTML =
          '<style>:host{display:block;overflow:hidden;line-height:0}canvas{display:block;image-rendering:pixelated}</style>' +
          '<canvas aria-hidden="true"></canvas>';
      }
      live.add(this);
      var self = this;
      if (window.ResizeObserver) { this._ro = new ResizeObserver(function () { self.draw(); }); this._ro.observe(this); }
      this.draw();
    }
    disconnectedCallback() { live.delete(this); if (this._ro) this._ro.disconnect(); }
    attributeChangedCallback() { if (this.shadowRoot) this.draw(); }
    draw() {
      var cs = getComputedStyle(this);
      var cell = parseFloat(this.getAttribute('cell')) || parseFloat(cs.getPropertyValue('--cell')) || 16;
      var rows = parseInt(this.getAttribute('rows'), 10) || 5;
      var cols = Math.ceil(this.clientWidth / cell);
      if (!cols) return;
      var flip = this.hasAttribute('flip');
      var rnd = mulberry(parseInt(this.getAttribute('seed'), 10) || 1);
      var c = this.shadowRoot.querySelector('canvas');
      c.width = cols; c.height = rows;
      c.style.width = cols * cell + 'px';
      c.style.height = rows * cell + 'px';
      var x = c.getContext('2d');
      x.fillStyle = cs.color;
      for (var r = 0; r < rows; r++) {
        var density = (r + 0.5) / rows;
        if (flip) density = 1 - density;
        for (var k = 0; k < cols; k++) if (rnd() < density) x.fillRect(k, r, 1, 1);
      }
    }
  }

  function redraw() { live.forEach(function (el) { el.draw(); }); }
  var queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; redraw(); });
  }

  if (!customElements.get('px-text')) customElements.define('px-text', PixelText);
  if (!customElements.get('px-edge')) customElements.define('px-edge', PixelEdge);
  window.addEventListener('resize', queue);
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', queue);
  // The theme is a data-theme attribute on <html>: redraw when it changes, since canvases hold a fixed colour.
  new MutationObserver(queue).observe(document.documentElement, { attributes: true });

  window.PixelDuotone = { PixelText: PixelText, PixelEdge: PixelEdge, redraw: redraw };
})();
