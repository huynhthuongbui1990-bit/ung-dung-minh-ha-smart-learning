// Hiển thị & chấm các dạng câu hỏi. Tối ưu cảm ứng (iPad): chạm hoặc kéo thả.
(function () {
  const $ = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  // Hiển thị phân số dạng chồng cho môn Toán: "3/4" -> phân số
  function pretty(s, isMath) {
    let h = esc(s);
    if (isMath) h = h.replace(/(\d+)\/(\d+)/g, '<span class="frac"><i>$1</i><i>$2</i></span>');
    return h.replace(/\n/g, '<br>');
  }
  const normText = (s) => String(s).toLowerCase().normalize('NFC').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[.!?;:]+$/g, '').replace(/\s+/g, ' ').trim();
  function parseNum(s) {
    let t = String(s).trim().replace(/\s+/g, '');
    if (!t) return null;
    if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
    return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : null;
  }
  const numEq = (a, b) => a !== null && b !== null && Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b));
  function parseFrac(s) {
    const t = String(s).trim().replace(/\s+/g, ' ');
    let m;
    if ((m = t.match(/^(\d+) (\d+)\/(\d+)$/))) { const w = +m[1], a = +m[2], b = +m[3]; return b ? [w * b + a, b, true] : null; }
    if ((m = t.match(/^(\d+)\/(\d+)$/))) return +m[2] ? [+m[1], +m[2], false] : null;
    if ((m = t.match(/^\d+$/))) return [+t, 1, false];
    return null;
  }
  function correctText(q) {
    switch (q.type) {
      case 'mcq': return q.opts[q.ans];
      case 'tf': return q.ans ? 'Đúng' : 'Sai';
      case 'number': return q.ans + (q.unit ? ' ' + q.unit : '');
      case 'frac': return q.ans;
      case 'fill': return q.ans.map(a => String(a).split('|')[0]).join(' ; ');
      case 'drag': return q.ans.join(' ; ');
      case 'match': return q.pairs.map(p => `${p[0]} → ${p[1]}`).join('\n');
      case 'order': return q.items.join(' → ');
      case 'multi': return q.ans.map(i => q.opts[i]).join(' ; ');
      case 'essay': return '(Bài tự luận – tự đánh giá theo tiêu chí / mẹ chấm)';
    }
    return '';
  }
  const typeLabel = { mcq: 'Chọn đáp án đúng', tf: 'Đúng hay sai?', number: 'Tính và nhập kết quả', frac: 'Nhập phân số (ví dụ 3/4)', fill: 'Điền vào chỗ trống', drag: 'Kéo thả (hoặc chạm) từ vào chỗ trống', match: 'Nối cho đúng', order: 'Sắp xếp theo thứ tự', multi: 'Chọn TẤT CẢ đáp án đúng', essay: 'Bài tự luận' };
  const typeHint = {
    mcq: 'Đọc lại câu hỏi thật chậm, loại bỏ đáp án chắc chắn sai trước nhé.',
    tf: 'Con thử tìm một ví dụ để kiểm tra câu này nhé.',
    number: 'Con kiểm tra lại từng bước tính và vị trí dấu phẩy nhé.',
    frac: 'Nhớ rút gọn phân số đến tối giản: chia cả tử và mẫu cho cùng một số.',
    fill: 'Đọc cả câu xem chỗ trống cần loại từ/số nào.',
    drag: 'Đọc lại cả câu sau khi điền xem đã hợp nghĩa chưa nhé.',
    match: 'Nối cặp con chắc chắn nhất trước, rồi mới đến các cặp còn lại.',
    order: 'Tìm mục đứng đầu tiên trước, rồi lần lượt các mục tiếp theo.',
    multi: 'Có thể có nhiều đáp án đúng – con xét từng lựa chọn một.',
  };

  function keypad(input, withFrac) {
    const keys = ['7', '8', '9', '4', '5', '6', '1', '2', '3', ',', '0', '⌫'].concat(withFrac ? ['/', '␣'] : []);
    const pad = $(`<div class="keypad ${withFrac ? 'kp-frac' : ''}"></div>`);
    keys.forEach(k => {
      const b = $(`<button type="button" class="key">${k}</button>`);
      b.onclick = () => {
        if (input.disabled) return;
        if (k === '⌫') input.value = input.value.slice(0, -1);
        else if (k === '␣') input.value += ' ';
        else input.value += k;
        input.dispatchEvent(new Event('input'));
        window.Sound && Sound.tick();
      };
      pad.appendChild(b);
    });
    return pad;
  }

  // ---------- render ----------
  function render(q, host, opts = {}) {
    const isMath = q.s === 'toan';
    const box = $(`<div class="q q-${q.type}" data-qid="${esc(q.id)}"></div>`);
    const lvName = ['', 'Nhận biết', 'Kết nối', 'Vận dụng'][q.lv] || '';
    box.appendChild($(`<div class="q-meta"><span class="chip">${typeLabel[q.type] || ''}</span>${lvName ? `<span class="chip lv lv${q.lv}">${lvName}</span>` : ''}</div>`));
    if (q.passage && MH.passages[q.passage]) {
      const p = MH.passages[q.passage];
      const d = $(`<details class="passage"><summary>📄 Bài đọc: ${esc(p.title)} (chạm để mở)</summary><div class="ptext">${esc(p.text).replace(/\n/g, '<br><br>')}</div></details>`);
      if (opts.openPassage) d.open = true;
      box.appendChild(d);
    }
    const stemText = q.type === 'drag' || q.type === 'fill' ? null : q.q;
    if (stemText !== null) box.appendChild($(`<div class="q-stem">${pretty(stemText, isMath)}</div>`));
    if (q.svg) box.appendChild($(`<div class="q-fig">${q.svg}</div>`));
    const area = $(`<div class="q-area"></div>`); box.appendChild(area);
    const fb = $(`<div class="q-fb" hidden></div>`); box.appendChild(fb);
    host.appendChild(box);
    let locked = false; const changed = () => opts.onChange && opts.onChange();
    let ctrl = {};

    if (q.type === 'mcq' || q.type === 'tf') {
      const list = q.type === 'tf' ? [{ t: 'Đúng', v: true }, { t: 'Sai', v: false }] : shuffle(q.opts.map((t, i) => ({ t, v: i })));
      let sel = null;
      const wrap = $(`<div class="opts ${q.type === 'tf' ? 'tf' : ''}"></div>`);
      const btns = list.map((o, k) => {
        const b = $(`<button type="button" class="opt"><span class="opt-l">${q.type === 'tf' ? (o.v ? '✔' : '✘') : 'ABCD'[k]}</span><span>${pretty(o.t, isMath)}</span></button>`);
        b.onclick = () => { if (locked || b.disabled) return; sel = o.v; btns.forEach(x => x.classList.remove('sel')); b.classList.add('sel'); window.Sound && Sound.tick(); changed(); };
        wrap.appendChild(b); return b;
      });
      area.appendChild(wrap);
      ctrl = {
        answered: () => sel !== null,
        check: () => ({ ok: sel === q.ans, given: sel === null ? '' : (q.type === 'tf' ? (sel ? 'Đúng' : 'Sai') : q.opts[sel]) }),
        eliminate: () => { const b = btns[list.findIndex(o => o.v === sel)]; if (b) { b.disabled = true; b.classList.remove('sel'); b.classList.add('elim'); } sel = null; },
        mark: () => btns.forEach((b, k) => { if (list[k].v === q.ans) b.classList.add('right'); else if (list[k].v === sel) b.classList.add('wrong'); }),
      };
    } else if (q.type === 'number' || q.type === 'frac') {
      const row = $(`<div class="num-row"><input class="num-in" ${q.type === 'number' ? 'inputmode="decimal"' : 'inputmode="text"'} autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${q.type === 'frac' ? 'ví dụ 3/4' : 'Nhập kết quả'}"> ${q.unit ? `<span class="unit">${esc(q.unit)}</span>` : ''}</div>`);
      const inp = row.querySelector('input'); inp.oninput = changed;
      area.appendChild(row); area.appendChild(keypad(inp, q.type === 'frac'));
      ctrl = {
        answered: () => inp.value.trim() !== '',
        check: () => {
          const g = inp.value.trim();
          if (q.type === 'number') return { ok: numEq(parseNum(g), parseNum(q.ans)), given: g };
          const a = parseFrac(q.ans), b = parseFrac(g);
          if (!b) return { ok: false, given: g };
          const eq = a[0] * b[1] === b[0] * a[1];
          const simplest = gcd(b[0], b[1]) === 1 || (b[0] % b[1] === 0 && b[1] === 1);
          if (eq && q.simplest && !simplest) return { ok: false, near: 'Đúng giá trị rồi! Nhưng con cần rút gọn đến phân số tối giản nhé.', given: g };
          return { ok: eq, given: g };
        },
        lockInput: () => { inp.disabled = true; },
      };
    } else if (q.type === 'fill') {
      const parts = q.q.split('___'); const stem = $(`<div class="q-stem"></div>`); const ins = [];
      parts.forEach((p, i) => { stem.appendChild($(`<span>${pretty(p, isMath)}</span>`)); if (i < parts.length - 1) { const inp = $(`<input class="blank-in" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="${isMath ? 'decimal' : 'text'}">`); inp.oninput = changed; ins.push(inp); stem.appendChild(inp); } });
      area.appendChild(stem);
      if (isMath && ins.length === 1) area.appendChild(keypad(ins[0], false));
      ctrl = {
        answered: () => ins.every(i => i.value.trim() !== ''),
        check: () => { const g = ins.map(i => i.value.trim()); const ok = g.every((v, i) => String(q.ans[i]).split('|').some(a => { const na = parseNum(a), nv = parseNum(v); return na !== null ? numEq(nv, na) : normText(v) === normText(a); })); return { ok, given: g.join(' ; ') }; },
        lockInput: () => ins.forEach(i => i.disabled = true),
      };
    } else if (q.type === 'drag') {
      const parts = q.q.split('___'); const stem = $(`<div class="q-stem drag-stem"></div>`); const slots = [];
      parts.forEach((p, i) => { stem.appendChild($(`<span>${pretty(p, isMath)}</span>`)); if (i < parts.length - 1) { const s = $(`<span class="slot" data-i="${i}">&nbsp;</span>`); slots.push(s); stem.appendChild(s); } });
      const pool = $(`<div class="chips"></div>`);
      const chips = shuffle(q.chips.map((t, i) => ({ t, i })));
      const fillv = slots.map(() => null);
      const chipEls = chips.map(c => { const e = $(`<button type="button" class="dchip">${esc(c.t)}</button>`); e._c = c; pool.appendChild(e); return e; });
      function place(e, slotIdx) {
        if (slotIdx === undefined) slotIdx = fillv.findIndex(v => v === null);
        if (slotIdx < 0) return;
        if (fillv[slotIdx]) unplace(slotIdx);
        fillv[slotIdx] = e; e.hidden = true; slots[slotIdx].textContent = e._c.t; slots[slotIdx].classList.add('filled'); window.Sound && Sound.tick(); changed();
      }
      function unplace(i) { const e = fillv[i]; if (!e) return; e.hidden = false; fillv[i] = null; slots[i].innerHTML = '&nbsp;'; slots[i].classList.remove('filled'); changed(); }
      slots.forEach((s, i) => s.onclick = () => { if (!locked) unplace(i); });
      chipEls.forEach(e => dragify(e, (x, y) => {
        const t = document.elementFromPoint(x, y); const s = t && t.closest('.slot');
        if (s && slots.includes(s)) place(e, +s.dataset.i);
      }, () => { if (!locked) place(e); }, () => locked));
      area.appendChild(stem); area.appendChild(pool);
      ctrl = {
        answered: () => fillv.every(Boolean),
        check: () => { const g = fillv.map(e => e ? e._c.t : ''); return { ok: g.every((v, i) => normText(v) === normText(q.ans[i])), given: g.join(' ; ') }; },
      };
    } else if (q.type === 'match') {
      const L = q.pairs.map(p => p[0]); const Rt = shuffle(q.pairs.map(p => p[1]));
      const grid = $(`<div class="match"><div class="mcol ml"></div><div class="mcol mr"></div></div>`);
      const pairOf = L.map(() => null); let selL = null;
      const colors = ['c0', 'c1', 'c2', 'c3', 'c4', 'c5'];
      const lb = L.map((t, i) => { const b = $(`<button type="button" class="mitem">${pretty(t, isMath)}</button>`); grid.children[0].appendChild(b); return b; });
      const rb = Rt.map((t) => { const b = $(`<button type="button" class="mitem">${pretty(t, isMath)}</button>`); grid.children[1].appendChild(b); return b; });
      function paint() {
        lb.forEach((b, i) => { b.className = 'mitem' + (selL === i ? ' sel' : '') + (pairOf[i] !== null ? ' ' + colors[i] : ''); });
        rb.forEach((b, j) => { const i = pairOf.indexOf(j); b.className = 'mitem' + (i >= 0 ? ' ' + colors[i] : ''); });
      }
      lb.forEach((b, i) => b.onclick = () => { if (locked) return; if (pairOf[i] !== null && selL !== i) { pairOf[i] = null; } selL = selL === i ? null : i; paint(); changed(); window.Sound && Sound.tick(); });
      rb.forEach((b, j) => b.onclick = () => {
        if (locked) return;
        const owner = pairOf.indexOf(j);
        if (selL === null) { if (owner >= 0) { pairOf[owner] = null; paint(); changed(); } return; }
        if (owner >= 0) pairOf[owner] = null;
        pairOf[selL] = j; selL = null; paint(); changed(); window.Sound && Sound.tick();
      });
      area.appendChild(grid); area.appendChild($(`<p class="small">Chạm một ô bên trái, rồi chạm ô tương ứng bên phải.</p>`));
      ctrl = {
        answered: () => pairOf.every(v => v !== null),
        check: () => ({ ok: pairOf.every((j, i) => j !== null && Rt[j] === q.pairs[i][1]), given: pairOf.map((j, i) => `${L[i]} → ${j === null ? '?' : Rt[j]}`).join('\n') }),
      };
    } else if (q.type === 'order') {
      let pool = shuffle(q.items.map((t, i) => ({ t, i })));
      if (pool.length > 2 && pool.every((p, k) => p.i === k)) pool = pool.slice(1).concat(pool[0]);
      const ans = [];
      const wrap = $(`<div class="order"><div class="o-ans"></div><div class="o-pool"></div></div>`);
      const A = wrap.children[0], P = wrap.children[1];
      function draw() {
        A.innerHTML = ''; P.innerHTML = '';
        if (!ans.length) A.appendChild($(`<span class="small muted">Chạm lần lượt các mục bên dưới theo đúng thứ tự…</span>`));
        ans.forEach((o, k) => { const b = $(`<button type="button" class="ochip in"><b>${k + 1}</b> ${pretty(o.t, isMath)}</button>`); b.onclick = () => { if (locked) return; ans.splice(k, 1); pool.push(o); draw(); changed(); }; A.appendChild(b); });
        pool.forEach((o, k) => { const b = $(`<button type="button" class="ochip">${pretty(o.t, isMath)}</button>`); b.onclick = () => { if (locked) return; pool.splice(k, 1); ans.push(o); draw(); changed(); window.Sound && Sound.tick(); }; P.appendChild(b); });
      }
      draw(); area.appendChild(wrap);
      ctrl = {
        answered: () => pool.length === 0,
        check: () => ({ ok: pool.length === 0 && ans.every((o, k) => o.t === q.items[k]), given: ans.map(o => o.t).join(' → ') }),
      };
    } else if (q.type === 'multi') {
      const list = shuffle(q.opts.map((t, i) => ({ t, i }))); const sel = new Set();
      const wrap = $(`<div class="opts multi"></div>`);
      const btns = list.map(o => { const b = $(`<button type="button" class="opt"><span class="opt-l chk"></span><span>${pretty(o.t, isMath)}</span></button>`); b.onclick = () => { if (locked) return; sel.has(o.i) ? sel.delete(o.i) : sel.add(o.i); b.classList.toggle('sel'); changed(); window.Sound && Sound.tick(); }; wrap.appendChild(b); return b; });
      area.appendChild(wrap);
      ctrl = {
        answered: () => sel.size > 0,
        check: () => ({ ok: sel.size === q.ans.length && q.ans.every(i => sel.has(i)), given: [...sel].map(i => q.opts[i]).join(' ; ') }),
        mark: () => btns.forEach((b, k) => { const i = list[k].i; if (q.ans.includes(i)) b.classList.add('right'); else if (sel.has(i)) b.classList.add('wrong'); }),
      };
    } else if (q.type === 'essay') {
      const ta = $(`<textarea class="essay-in" rows="8" placeholder="Con viết bài ở đây nhé… (có thể viết ra vở rồi chụp ảnh gửi mẹ – ở đây con ghi tóm tắt hoặc chép lại)"></textarea>`);
      ta.oninput = changed;
      const rb = $(`<div class="rubric"><p><b>Phiếu tự đánh giá</b> – con tự kiểm tra bài của mình:</p></div>`);
      const cks = (q.rubric || []).map(r => { const l = $(`<label class="rub"><input type="checkbox"> <span>${esc(r)}</span></label>`); rb.appendChild(l); return l.querySelector('input'); });
      area.appendChild(ta); area.appendChild(rb);
      if (q.exp) area.appendChild($(`<details class="hint"><summary>💡 Gợi ý cách làm</summary><p>${pretty(q.exp)}</p></details>`));
      ctrl = {
        answered: () => ta.value.trim().length > 0,
        check: () => ({ essay: true, ok: null, given: ta.value.trim(), self: cks.map(c => c.checked) }),
        lockInput: () => { ta.disabled = true; cks.forEach(c => c.disabled = true); },
      };
    }

    function feedback(html, cls) { fb.hidden = false; fb.className = 'q-fb ' + (cls || ''); fb.innerHTML = html; }
    const api = {
      q, el: box,
      answered: () => ctrl.answered(),
      check: () => ctrl.check(),
      lock() { locked = true; box.classList.add('locked'); ctrl.lockInput && ctrl.lockInput(); },
      reveal(res) {
        api.lock(); ctrl.mark && ctrl.mark();
        if (q.type === 'essay') { feedback(`<b>📝 Bài tự luận</b> – không chấm tự động. Con tự đánh giá theo phiếu, bài sẽ được gửi để mẹ đọc và nhận xét.`, 'info'); return; }
        const ok = res && res.ok;
        feedback(`<div class="fb-title">${ok ? '✅ Đúng rồi!' : (res && res.given ? '💭 Chưa đúng' : '⏳ Chưa trả lời')}</div>
          ${!ok ? `<div><b>Đáp án đúng:</b> ${pretty(correctText(q), isMath)}</div>` : ''}
          <div class="exp"><b>Lời giải:</b> ${pretty(q.exp || '', isMath)}</div>`, ok ? 'ok' : 'no');
      },
      feedback, eliminate: () => ctrl.eliminate && ctrl.eliminate(),
    };
    return api;
  }

  // Chế độ luyện tập: phản hồi ngay, sai thì gợi ý nhẹ nhàng và cho làm lại.
  function practice(q, host, { hint, onDone } = {}) {
    const r = render(q, host, { openPassage: true });
    const bar = document.createElement('div'); bar.className = 'q-actions';
    const btn = document.createElement('button'); btn.className = 'btn primary big'; btn.textContent = q.type === 'essay' ? 'Lưu bài & tự đánh giá' : 'Kiểm tra';
    bar.appendChild(btn); r.el.appendChild(bar);
    let tries = 0;
    btn.onclick = () => {
      if (!r.answered()) { r.feedback('Con hãy trả lời trước khi kiểm tra nhé 🙂', 'info'); return; }
      const res = r.check();
      if (res.essay) { r.reveal(res); btn.remove(); onDone && onDone({ essay: true, res }); return; }
      tries++;
      if (res.ok) {
        window.Sound && Sound.ok();
        r.reveal(res);
        r.feedback(`<div class="fb-title">🎉 ${pick(tries === 1 ? MH.cheer.correct : MH.cheer.fixed)}</div><div class="exp">${pretty(q.exp || '', q.s === 'toan')}</div>`, 'ok');
        btn.remove(); onDone && onDone({ ok: true, firstTry: tries === 1 });
      } else if (tries === 1) {
        window.Sound && Sound.no();
        if (q.type === 'mcq') r.eliminate();
        r.feedback(`<div class="fb-title">🌱 ${res.near ? res.near : pick(MH.cheer.retry)}</div><div>💡 <b>Gợi ý:</b> ${pretty(hint || typeHint[q.type] || '', q.s === 'toan')}</div>`, 'retry');
        btn.textContent = 'Thử lại';
      } else {
        window.Sound && Sound.no();
        r.reveal(res);
        r.feedback(r.el.querySelector('.q-fb').innerHTML + `<div class="small">Câu này đã được ghi vào <b>Sổ tay câu sai</b> để mình ôn lại sau nhé. Không sao đâu! 💪</div>`, 'no');
        btn.remove(); onDone && onDone({ ok: false, firstTry: false });
      }
    };
    return r;
  }
  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  // Kéo thả bằng Pointer Events (chạy trên iPad Safari); chạm nhẹ = đặt vào ô trống đầu tiên.
  function dragify(el, onDrop, onTap, isLocked) {
    let sx, sy, ghost = null, moved = false, pid = null;
    el.addEventListener('pointerdown', (e) => { if (isLocked()) return; pid = e.pointerId; sx = e.clientX; sy = e.clientY; moved = false; el.setPointerCapture(pid); });
    el.addEventListener('pointermove', (e) => {
      if (pid !== e.pointerId) return;
      if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) > 8) {
        moved = true; ghost = el.cloneNode(true); ghost.classList.add('ghost'); document.body.appendChild(ghost);
      }
      if (ghost) { ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px'; e.preventDefault(); }
    });
    const end = (e) => {
      if (pid !== e.pointerId) return; pid = null;
      if (ghost) { ghost.remove(); ghost = null; }
      if (moved) onDrop(e.clientX, e.clientY); else onTap();
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', (e) => { if (ghost) { ghost.remove(); ghost = null; } pid = null; });
    el.style.touchAction = 'none';
  }

  window.QR = { render, practice, correctText, pretty, shuffle, parseNum, parseFrac, numEq, normText };
})();
