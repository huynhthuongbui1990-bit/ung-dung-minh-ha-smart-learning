// Âm thanh (WebAudio, không tải tệp ngoài), pháo giấy, thông báo, hộp thoại, linh vật Cú Bông.
(function () {
  let ctx = null;
  function tone(freqs, dur = 0.12, type = 'sine', vol = 0.08) {
    if (!Store.S.settings.sound) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
      let t = ctx.currentTime;
      freqs.forEach(f => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur); t += dur * 0.9;
      });
    } catch (e) { /* thiết bị không hỗ trợ âm thanh */ }
  }
  window.Sound = {
    tick: () => tone([880], 0.04, 'sine', 0.03),
    ok: () => tone([660, 880, 1175], 0.11),
    no: () => tone([330, 262], 0.14, 'triangle', 0.05),
    win: () => tone([523, 659, 784, 1047, 1319], 0.12),
    gift: () => tone([784, 988, 1175, 1568], 0.1, 'triangle'),
  };

  window.confetti = function (n = 120) {
    if (!Store.S.settings.motion || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
    const W = c.width = innerWidth, H = c.height = innerHeight, g = c.getContext('2d');
    const cols = ['#f7a8c8', '#c8b6ff', '#a8e6cf', '#9fd3ff', '#ffe08a'];
    const P = Array.from({ length: n }, () => ({ x: Math.random() * W, y: -20 - Math.random() * H * 0.5, r: 4 + Math.random() * 6, vy: 2 + Math.random() * 3, vx: -1 + Math.random() * 2, a: Math.random() * 6, c: cols[(Math.random() * cols.length) | 0], star: Math.random() < 0.3 }));
    let f = 0;
    (function loop() {
      g.clearRect(0, 0, W, H);
      P.forEach(p => {
        p.y += p.vy; p.x += p.vx; p.a += 0.1; g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.fillStyle = p.c;
        if (p.star) { g.font = `${p.r * 3}px sans-serif`; g.fillText('★', 0, 0); } else g.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.6);
        g.restore();
      });
      if (++f < 200) requestAnimationFrame(loop); else c.remove();
    })();
  };

  window.toast = function (msg, ms = 2200) {
    const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = msg; document.body.appendChild(t);
    setTimeout(() => t.classList.add('show'), 10); setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, ms);
  };

  window.modal = function (html, { buttons = [{ label: 'Đóng', cls: 'primary' }], onOpen } = {}) {
    return new Promise(res => {
      const m = document.createElement('div'); m.className = 'modal-bg';
      m.innerHTML = `<div class="modal" role="dialog" aria-modal="true"><div class="modal-body">${html}</div><div class="modal-actions"></div></div>`;
      const act = m.querySelector('.modal-actions');
      buttons.forEach((b, i) => { const x = document.createElement('button'); x.className = 'btn ' + (b.cls || ''); x.textContent = b.label; x.onclick = () => { m.remove(); res(b.value !== undefined ? b.value : i); }; act.appendChild(x); });
      document.body.appendChild(m); onOpen && onOpen(m);
    });
  };

  // Cú Bông – linh vật đồng hành (SVG tự vẽ)
  window.owlSVG = (mood = 'happy', size = 120) => `<svg class="owl" width="${size}" height="${size}" viewBox="0 0 120 120" aria-hidden="true">
    <ellipse cx="60" cy="72" rx="40" ry="42" fill="#c8b6ff"/>
    <path d="M24 40 L34 16 L48 34 Z M96 40 L86 16 L72 34 Z" fill="#a993f5"/>
    <ellipse cx="60" cy="82" rx="26" ry="26" fill="#fff4f8"/>
    <circle cx="43" cy="52" r="16" fill="#fff"/><circle cx="77" cy="52" r="16" fill="#fff"/>
    ${mood === 'sleep' ? '<path d="M35 53 q8 6 16 0 M69 53 q8 6 16 0" stroke="#4b3f72" stroke-width="3" fill="none"/>' : `<circle cx="45" cy="54" r="7" fill="#4b3f72"/><circle cx="75" cy="54" r="7" fill="#4b3f72"/><circle cx="47" cy="51" r="2.5" fill="#fff"/><circle cx="77" cy="51" r="2.5" fill="#fff"/>`}
    <path d="M54 66 L60 75 L66 66 Z" fill="#ffb347"/>
    <ellipse cx="32" cy="70" rx="5" ry="3" fill="#f7a8c8" opacity=".8"/><ellipse cx="88" cy="70" rx="5" ry="3" fill="#f7a8c8" opacity=".8"/>
    <path d="M30 108 q6 -6 12 0 M78 108 q6 -6 12 0" stroke="#ffb347" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${mood === 'cheer' ? '<path d="M18 70 q-12 -18 2 -30 M102 70 q12 -18 -2 -30" stroke="#a993f5" stroke-width="8" fill="none" stroke-linecap="round"/>' : ''}
  </svg>`;
})();
