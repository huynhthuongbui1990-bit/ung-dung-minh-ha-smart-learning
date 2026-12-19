// Minh Hạ Smart Learning – giao diện & điều hướng (hash router, chạy hoàn toàn ngoại tuyến).
(function () {
  const S = () => Store.S;
  const $ = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const fmt1 = (x) => (Math.round(x * 10) / 10).toString().replace('.', ',');
  const dfmt = (ts) => { const d = new Date(ts); return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' }) + ' ' + d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }); };
  const mmss = (sec) => `${Math.floor(sec / 60)} phút ${String(sec % 60).padStart(2, '0')} giây`;
  const main = () => document.getElementById('main');
  const go = (h) => { location.hash = h; };
  let session = null;      // phiên thi đang làm
  let drill = null;        // phiên luyện câu sai
  let parentUntil = 0;     // mở khóa Góc của mẹ đến thời điểm này

  // ================= khung =================
  function header() {
    const wb = document.getElementById('whoBtn'); if (wb) wb.textContent = '🧒 ' + (Store.hasProfile() ? Store.profile().name : 'Chọn bé');
    document.getElementById('starCount').textContent = Store.balance();
    document.getElementById('soundBtn').textContent = S().settings.sound ? '🔊' : '🔇';
    document.body.classList.toggle('no-motion', !S().settings.motion);
  }
  window.addEventListener('mh:stars', (e) => { header(); if (e.detail.n > 0) { const b = document.getElementById('starBadge'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); } });
  function afterAward() {
    const got = Store.checkBadges();
    got.forEach((b, i) => setTimeout(() => { modal(`<div class="center"><div class="big-ico">${b.icon}</div><h2>Huy hiệu mới!</h2><p class="lead">${esc(b.name)}</p><p>${esc(b.desc)}</p></div>`, { buttons: [{ label: 'Tuyệt quá!', cls: 'primary' }] }); confetti(); Sound.win(); }, 400 + i * 300));
    header();
  }
  function page(title, back, html) {
    main().innerHTML = `<section class="page">${title ? `<div class="page-h">${back ? `<a class="back" href="${back}" aria-label="Quay lại">‹</a>` : ''}<h1>${title}</h1></div>` : ''}${html || ''}</section>`;
    main().scrollTop = 0; window.scrollTo(0, 0);
    return main().querySelector('.page');
  }
  function setNav(k) { document.querySelectorAll('.tabbar a').forEach(a => a.classList.toggle('on', a.dataset.k === k)); }

  // ================= LỘ TRÌNH 4 TUẦN =================
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const parseD = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  function buildPlan(startStr) {
    const start = parseD(startStr || Store.todayStr());
    const ex = S().exams || {};
    const examD = (sid) => ex[sid] ? parseD(ex[sid]) : null;
    const acc = {}; Store.topicStats().forEach(x => acc[x.t] = x.acc);
    const doneL = (id) => S().lessons[id] && S().lessons[id].done;
    const orderQ = (ids) => ids.slice().sort((a, b) => (doneL(a) - doneL(b)) || ((acc[a] ?? 0.5) - (acc[b] ?? 0.5)) || 0);
    const mathQ = orderQ(MH.lessonsToan.filter(l => l.id !== 'm17').map(l => l.id));
    const tvSessions = [['tv01', 'tv02', 'w1'], ['tv03', 'tv04', 'tv05', 'w2'], ['tv06', 'tv07', 'tv08', 'w3', 'w4'], ['tv09', 'tv10', 'w5', 'w6', 'w7']];
    const quickSubs = ['kh', 'lsdl', 'cn'].sort((a, b) => ((examD(a) || 9e15) - (examD(b) || 9e15)));
    const slotQ = {}; quickSubs.forEach(s => slotQ[s] = MH.subjects.find(x => x.id === s).slots.slice());
    let qi = 0; const days = [];
    const alive = (sid, d) => { const e = examD(sid); return !e || d <= e; };
    const dayN = (d) => Store.todayStr(d);
    // --- Phân bổ buổi Toán: 2 buổi/tuần (T3, T6); nếu không kịp ôn hết trước ngày thi thì thêm buổi Thứ Bảy.
    const eT = examD('toan');
    const inLastT = (d) => eT ? (eT - d) / 864e5 <= 3 : addDays(start, 24) <= d;
    const examDay = (d) => Object.values(ex).includes(dayN(d));
    const range = [...Array(28)].map((_, i) => addDays(start, i)).filter(d => !examDay(d));
    let mathDays = range.filter(d => [2, 5].includes(d.getDay()) && alive('toan', d) && !inLastT(d));
    if (eT && mathDays.length * 2 < mathQ.length) mathDays = range.filter(d => [2, 5, 6].includes(d.getDay()) && alive('toan', d) && !inLastT(d));
    const dl = S().deadlines || {};
    const dlD = (sid) => { const x = dl[sid] ? parseD(dl[sid]) : null; const e = examD(sid); return x && x >= start && (!e || x < e) ? x : null; };
    const dT = dlD('toan');
    if (dT) mathDays = range.filter(d => d <= dT); // lượt 1: ôn hết trước hạn mẹ đặt
    const reviewT = range.filter(d => [2, 5].includes(d.getDay()) && alive('toan', d) && inLastT(d)).map(dayN);
    const weakT = dT ? range.filter(d => d > dT && [2, 5, 6].includes(d.getDay()) && alive('toan', d) && !inLastT(d)).map(dayN) : [];
    // --- Phân bổ buổi Tiếng Việt: 1 buổi/tuần (T5); nếu thiếu buổi trước ngày thi thì thêm Chủ nhật.
    const eV = examD('tv'); const beforeV = (d) => !eV || (eV - d) / 864e5 >= 2;
    let tvDays = range.filter(d => d.getDay() === 4 && beforeV(d));
    if (eV && tvDays.length < tvSessions.length) tvDays = range.filter(d => [4, 0].includes(d.getDay()) && beforeV(d));
    const dV = dlD('tv');
    if (dV) tvDays = range.filter(d => d <= dV);
    const weakV = dV ? range.filter(d => d > dV && [4, 0].includes(d.getDay()) && beforeV(d)).map(dayN) : [];
    const tvPlan = {}; { const flat = tvSessions.flat(); let ti = 0;
      if (eV || dV) tvDays.forEach((d, k) => { const per = Math.ceil((flat.length - ti) / (tvDays.length - k)); tvPlan[dayN(d)] = flat.slice(ti, ti + per); ti += per; });
      else tvDays.forEach((d, k) => { tvPlan[dayN(d)] = tvSessions[k % tvSessions.length]; }); }
    // Toán: chia đều; khi có hạn ôn xong thì cân bằng cùng Tiếng Việt để tổng số bài mỗi ngày gần bằng nhau
    const mathPlan = {}; { let mi = 0; mathDays.forEach((d, k) => {
      const rem = mathDays.slice(k); const tvLoad = (x) => dT ? (tvPlan[dayN(x)] || []).length : 0;
      const total = (mathQ.length - mi) + rem.reduce((a, x) => a + tvLoad(x), 0);
      let per = dT ? Math.ceil(total / rem.length) - tvLoad(d) : Math.ceil((mathQ.length - mi) / rem.length);
      per = Math.max(1, Math.min(per, mathQ.length - mi));
      mathPlan[dayN(d)] = mathQ.slice(mi, mi + per); mi += per; }); }
    const crunch = (ds) => (mathPlan[ds] || []).length + (tvPlan[ds] || []).length >= 5; // ngày ôn dồn: tạm hoãn ôn nhanh môn khác
    // Tiếng Anh (English · Maths · Science song ngữ): học hết các bài trước ngày thi thử (2 ngày trước kỳ thi).
    // Ngày đã có ≥9 bài Toán/Tiếng Việt: không thêm; ngày ôn dồn: 1 bài; các ngày khác gánh phần còn lại.
    const taPlan = {}; { const eA = examD('ta'); const ids = (MH.lessonsTA || []).map(l => l.id);
      const order = ['en01', 'em01', 'es01', 'en02', 'em02', 'es02', 'en03', 'em03', 'es03', 'en04', 'em04', 'es04', 'en05', 'em05', 'es05', 'en06', 'em06', 'es06', 'en07'].filter(x => ids.includes(x));
      const q = orderQ(order).sort((a, b) => doneL(a) - doneL(b) || order.indexOf(a) - order.indexOf(b)).filter(x => !doneL(x));
      const tDays = eA ? range.filter(d => (eA - d) / 864e5 >= 2) : [];
      const ld = (d) => (mathPlan[dayN(d)] || []).length + (tvPlan[dayN(d)] || []).length; const w = tDays.map(d => ld(d) >= 9 ? 0 : crunch(dayN(d)) ? 1 : 3); let ai = 0;
      tDays.forEach((d, k) => { const wr = w.slice(k).reduce((a, x) => a + x, 0); if (!w[k] || !wr) return; const per = Math.min(q.length - ai, Math.max(1, Math.round((q.length - ai) * w[k] / wr))); if (per > 0) { taPlan[dayN(d)] = q.slice(ai, ai + per); ai += per; } }); }
    for (let i = 0; i < 28; i++) {
      const d = addDays(start, i), ds = Store.todayStr(d), wd = d.getDay(); const tasks = [];
      const T = (kind, sid, ref, label, min) => tasks.push({ id: `${ds}|${kind}|${ref}`, kind, s: sid, ref, label, min });
      // Ngày trước kỳ thi của từng môn: thi thử
      for (const sid of ['toan', 'tv', 'ta', 'kh', 'lsdl', 'cn']) { const e = examD(sid); if (e && Store.todayStr(addDays(e, -1)) === ds) T('exam', sid, sid, `Thi thử học kỳ I – ${Store.subjectName(sid)} (làm nhẹ nhàng, ngủ sớm nhé!)`, 40); }
      const examToday = Object.keys(ex).filter(k => ex[k] === ds);
      if (mathPlan[ds]) { const ls = mathPlan[ds]; ls.forEach(id => T('lesson', 'toan', id, 'Toán: ' + Store.lessonTitle(id), ls.length > 2 ? 15 : 20)); }
      else if (reviewT.includes(ds) && !tasks.some(t => t.kind === 'exam' && t.s === 'toan')) T('lesson', 'toan', 'm17', 'Toán: Tổng ôn học kỳ I', 35);
      if (tvPlan[ds]) tvPlan[ds].forEach(id => T('lesson', 'tv', id, 'Tiếng Việt: ' + Store.lessonTitle(id), 15));
      if (taPlan[ds]) taPlan[ds].forEach(id => T('lesson', 'ta', id, 'Tiếng Anh: ' + Store.lessonTitle(id), 15));
      // Ôn lượt 2 (sau hạn ôn xong): chọn tại thời điểm học những bài con còn yếu nhất
      if (weakT.includes(ds)) [0, 1].forEach(k => T('weak', 'toan', 'w' + k, 'Toán – ôn lượt 2', 15));
      if (weakV.includes(ds)) [0, 1].forEach(k => T('weak', 'tv', 'w' + k, 'Tiếng Việt – ôn lượt 2', 15));
      if ((wd === 1 || wd === 3 || wd === 6) && !examToday.length && !crunch(ds)) {
        const cands = quickSubs.filter(s => alive(s, d)); if (cands.length) {
          const sid = cands[qi % cands.length]; qi++;
          const sl = slotQ[sid]; const n = sl.length ? sl[(qi - 1) % sl.length] : null;
          const cl = (MH.lessonsKhac || []).find(l => l.s === sid && l.slot === n) || S().custom.lessons.find(l => l.s === sid && Number(l.slot) === n);
          if (cl) T('lesson', sid, cl.id, `${Store.subjectName(sid)}: ${cl.title} (ôn nhanh 10–15 phút)`, 15);
          else T('offline', sid, `${sid}-b${n}`, `${Store.subjectName(sid)}: Ôn nhanh Bài ${n} trong SGK/vở ghi (10–15 phút)`, 15);
        }
        if (wd === 6 && !mathPlan[ds]) T('quiz', 'toan', 'quick', 'Luyện nhanh 10 câu (chọn môn con thích)', 10);
      }
      if (examToday.length) T('rest', null, 'rest', `Hôm nay con thi ${examToday.map(k => Store.subjectName(k)).join(', ')}. Cố lên con! Về nhà nghỉ ngơi thật thoải mái nhé 💗`, 0);
      if (wd === 0) T('cards', null, 'cards', 'Ôn Flashcard 10 phút và nghỉ ngơi vui vẻ', 10);
      days.push({ date: ds, tasks });
    }
    S().plan = { start: Store.todayStr(start), generatedAt: Date.now(), days }; Store.save();
    return S().plan;
  }
  function planToday() {
    const t = Store.todayStr(); let p = S().plan;
    if (!p || !p.days.some(d => d.date === t)) p = buildPlan(t);
    const day = p.days.find(d => d.date === t);
    const extra = [];
    const wrongN = Object.values(S().wrong).filter(w => !w.fixed).length;
    if (wrongN) extra.push({ id: `${t}|wrong|all`, kind: 'wrong', ref: 'all', label: `Ôn lại ${Math.min(wrongN, 10)} câu trong Sổ tay câu sai`, min: 10 });
    // Nhắc ôn lại kiến thức đã học (lặp lại ngắt quãng: sau 1, 3, 7, 14 ngày)
    for (const id in S().lessons) {
      const L = S().lessons[id]; if (!L.done || !L.doneAt) continue;
      const days = Math.round((parseD(t) - parseD(Store.todayStr(new Date(L.doneAt)))) / 864e5);
      if ([1, 3, 7, 14].includes(days)) extra.push({ id: `${t}|review|${id}`, kind: 'cardsL', ref: id, label: `Nhắc ôn: ${Store.lessonTitle(id)} (flashcard 5 phút)`, min: 5 });
    }
    return (day ? day.tasks : []).concat(extra);
  }
  // Bài cần ôn lượt 2: bài chưa xong trước, rồi bài có tỉ lệ đúng thấp nhất (chưa làm câu nào tính 50%)
  function weakPick(sid, k) {
    const acc = {}; Store.topicStats().forEach(x => { if (x.s === sid) acc[x.t] = x.acc; });
    const ids = sid === 'toan' ? MH.lessonsToan.filter(l => l.id !== 'm17').map(l => l.id) : MH.lessonsTV.map(l => l.id);
    const done = (id) => S().lessons[id] && S().lessons[id].done ? 1 : 0;
    const sorted = ids.slice().sort((a, b) => (done(a) - done(b)) || ((acc[a] ?? 0.5) - (acc[b] ?? 0.5)));
    return sorted[k % sorted.length];
  }
  function taskLink(t) {
    if (t.kind === 'weak') { const id = weakPick(t.s, Number(String(t.ref).slice(1))); const st = S().lessons[id]; return `#/lesson/${id}/${st && st.done ? 4 : 1}`; }
    if (t.kind === 'lesson') return `#/lesson/${t.ref}/1`;
    if (t.kind === 'exam') return `#/exam?s=${t.ref}&mode=semester`;
    if (t.kind === 'quiz') return '#/exam';
    if (t.kind === 'cards') return '#/cards';
    if (t.kind === 'cardsL') return `#/cards/${t.ref}`;
    if (t.kind === 'wrong') return '#/drill/wrong';
    return null;
  }
  function taskRow(t) {
    const done = !!S().taskDone[t.id]; const link = taskLink(t);
    const label = t.kind === 'weak' ? `${t.label}: ${Store.lessonTitle(weakPick(t.s, Number(String(t.ref).slice(1))))}` : t.label;
    const row = $(`<div class="task ${done ? 'done' : ''}"><button class="tick" aria-label="Đánh dấu hoàn thành">${done ? '✔' : ''}</button><div class="t-txt">${esc(label)}<span class="small muted"> · ${t.min} phút</span></div>${link ? `<a class="btn small" href="${link}">Học</a>` : ''}</div>`);
    row.querySelector('.tick').onclick = () => {
      if (S().taskDone[t.id]) delete S().taskDone[t.id]; else { S().taskDone[t.id] = Date.now(); Store.addStars(1, 'Hoàn thành nhiệm vụ'); Sound.ok(); }
      Store.save(); row.replaceWith(taskRow(t)); afterAward();
    };
    return row;
  }

  // ================= TRANG CHỦ =================
  function viewHome() {
    setNav('home');
    const tasks = planToday(); const doneN = tasks.filter(t => S().taskDone[t.id]).length;
    const pg = page('', null, `
      <div class="hero card">
        <div class="hero-owl">${owlSVG('happy', 110)}</div>
        <div>
          <h1 class="hello">Xin chào ${esc(Store.profile().name)}!</h1>
          <p class="lead">Hôm nay mình cùng học một chút và tiến bộ thêm một chút nhé!</p>
          <p class="slogan">🌸 Mỗi ngày tiến bộ một chút – ${Store.profile().isMH ? 'Mẹ' : 'Bố mẹ'} luôn tự hào về con!</p>
        </div>
      </div>
      <div class="grid2">
        <div class="card">
          <h2>📋 Nhiệm vụ hôm nay <span class="pill">${doneN}/${tasks.length}</span></h2>
          <div class="tasks"></div>
          <a class="link" href="#/plan">Xem lộ trình 4 tuần ›</a>
        </div>
        <div class="card quick">
          <h2>⚡ Học nhanh</h2>
          <div class="qgrid">
            <a class="qbtn pink" href="#/exam"><span>📝</span>Thi thử</a>
            <a class="qbtn lav" href="#/cards"><span>🃏</span>Flashcard</a>
            <a class="qbtn mint" href="#/wrong"><span>📒</span>Sổ câu sai</a>
            <a class="qbtn sky" href="#/badges"><span>🏅</span>Huy hiệu</a>
            <a class="qbtn cream" href="#/gift"><span>🎁</span>Hộp quà${S().gifts.pending ? ` <b class="dot">${S().gifts.pending}</b>` : ''}</a>
            <a class="qbtn pink" href="#/progress"><span>📈</span>Tiến độ</a>
          </div>
        </div>
      </div>
      <h2 class="sec">📚 Các môn học</h2>
      <div class="subjects"></div>`);
    const tl = pg.querySelector('.tasks');
    if (!tasks.length) tl.appendChild($(`<p class="muted">Hôm nay là ngày nghỉ nhẹ. Con có thể ôn flashcard hoặc đọc sách nhé! 📖</p>`));
    tasks.forEach(t => tl.appendChild(taskRow(t)));
    const sg = pg.querySelector('.subjects'); MH.subjects.forEach(s => sg.appendChild(subjectCard(s)));
  }
  function subjectProgress(sid) {
    const ls = Store.allLessons().filter(l => l.s === sid); const done = ls.filter(l => S().lessons[l.id] && S().lessons[l.id].done).length;
    return { total: ls.length, done, pct: ls.length ? Math.round(done / ls.length * 100) : 0 };
  }
  function subjectCard(s) {
    const p = subjectProgress(s.id); const hasCustom = S().custom.lessons.some(l => l.s === s.id);
    const status = s.status === 'ready' || hasCustom ? '' : (s.status === 'pending' ? '<span class="pill warn">Chờ tài liệu</span>' : '<span class="pill">Sắp có</span>');
    return $(`<a class="subj ${s.color}" href="#/subject/${s.id}"><div class="s-ico">${s.icon}</div><div class="s-name">${s.name}</div>${status}<div class="small">${esc(s.note)}</div>${p.total ? `<div class="bar"><i style="width:${p.pct}%"></i></div><div class="small">${p.done}/${p.total} bài</div>` : ''}</a>`);
  }

  // ================= MÔN HỌC =================
  function viewLearn() { setNav('learn'); const pg = page('📚 Học bài', null, '<div class="subjects"></div>'); MH.subjects.forEach(s => pg.querySelector('.subjects').appendChild(subjectCard(s))); }
  function viewSubject(sid) {
    setNav('learn');
    const s = MH.subjects.find(x => x.id === sid); if (!s) return go('#/learn');
    const pg = page(`${s.icon} ${s.name}`, '#/learn', '<div class="topics"></div>');
    const box = pg.querySelector('.topics');
    if (s.status !== 'ready') {
      const custom = S().custom.lessons.filter(l => l.s === sid);
      box.appendChild($(`<div class="card note"><p>${owlSVG('happy', 64)}</p><p><b>${s.status === 'pending' ? `Phạm vi ôn tập do cô giáo yêu cầu: ${s.slots.map(n => 'Bài ' + n).join(', ')}.` : 'Khu vực này để dành cho tài liệu sẽ bổ sung sau.'}</b></p>
        <p>Để đảm bảo đúng sách giáo khoa, ứng dụng <b>không tự đoán</b> tên bài hay nội dung từ số thứ tự. Mẹ vào <a href="#/parent/kien-thuc">Góc của mẹ › Kiến thức</a> để nhập nội dung (hoặc nhập gói dữ liệu). Khi có nội dung, bài học và câu hỏi sẽ hiện ở đây.</p></div>`));
      if (s.slots && s.slots.length) {
        const g = $(`<div class="lessons"></div>`);
        s.slots.forEach(n => { const cl = custom.find(l => Number(l.slot) === n); g.appendChild(cl ? lessonCard(cl) : $(`<div class="lesson-card empty"><div class="l-ico">📄</div><div><b>Bài ${n}</b><div class="small muted">Chưa có nội dung – chờ mẹ nhập theo SGK</div></div></div>`)); });
        box.appendChild(g);
      }
      const others = custom.filter(l => !s.slots || !s.slots.includes(Number(l.slot)));
      if (others.length) { const g = $(`<div class="lessons"></div>`); others.forEach(l => g.appendChild(lessonCard(l))); box.appendChild($('<h2 class="sec">Bài học đã nhập</h2>')); box.appendChild(g); }
      return;
    }
    for (const t of Store.topicsOf(sid)) {
      const sec = $(`<div class="topic"><h2 class="sec">${esc(t.name)}</h2><div class="lessons"></div></div>`);
      t.lessons.forEach(id => { const l = Store.lessonById(id); if (l) sec.querySelector('.lessons').appendChild(lessonCard(l)); });
      box.appendChild(sec);
    }
    if (MH.textbook && sid !== 'ta') box.appendChild($(`<div class="small muted">📘 Bộ sách: ${esc(MH.textbook)}</div>`));
    if (['kh', 'lsdl', 'cn'].includes(sid)) box.appendChild($(`<div class="card note small">Đây là các bài cô giáo giao ôn: ${s.slots.map(n => 'Bài ' + n).join(', ')}. Tên bài đã đối chiếu mục lục SGK; phần kiến thức là <b>tóm tắt do ứng dụng biên soạn</b>, không thay thế sách giáo khoa. Khi học, con mở SGK (trang ghi ở mỗi bài) để đối chiếu nhé.</div>`));
    if (sid === 'ta') box.appendChild($(`<div class="card note small">Nội dung theo <b>tài liệu ôn tập học kì I cô giáo gửi</b> (G5 English · G5 Maths &amp; Science): truyện đọc <i>The Present</i>, từ vựng, ngữ pháp, bài viết; Toán và Khoa học bằng tiếng Anh. Các câu luyện tập có đáp án của cô được giữ nguyên, ứng dụng viết thêm câu cùng dạng.</div>`));
    if (sid === 'tv') box.appendChild($(`<div class="card note small">Bốn chủ điểm học kỳ I: ${MH.chuDiemTV.join(' · ')}. Các bài đọc trong ứng dụng là văn bản luyện tập do ứng dụng biên soạn theo chủ điểm, không thay thế bài đọc trong SGK. Mẹ có thể nhập thêm bài đọc/câu hỏi của 32 bài trong SGK ở Góc của mẹ.</div>`));
  }
  function lessonCard(l) {
    const st = S().lessons[l.id] || {}; const steps = st.steps ? Object.keys(st.steps).length : 0;
    return $(`<a class="lesson-card ${st.done ? 'done' : ''}" href="#/lesson/${l.id}/1"><div class="l-ico">${l.icon || '📘'}</div><div><b>${esc(l.title)}</b><div class="steps-dots">${[1, 2, 3, 4, 5, 6].map(i => `<i class="${st.steps && st.steps[i] ? 'on' : ''}"></i>`).join('')}</div><div class="small muted">${st.done ? '✅ Đã hoàn thành' : steps ? `Đang học: ${steps}/6 bước` : 'Chưa học'}</div></div></a>`);
  }

  // ================= BÀI HỌC 6 BƯỚC =================
  const STEP_NAMES = ['', 'Khám phá', 'Ghi nhớ', 'Ví dụ', 'Luyện tập', 'Kiểm tra', 'Ôn câu sai'];
  function markStep(lid, n) {
    const L = S().lessons[lid] || (S().lessons[lid] = { steps: {} });
    if (!L.steps[n]) { L.steps[n] = Date.now(); Store.save(); Store.addStars(1, `Hoàn thành bước ${n}`); }
  }
  function textBlock(t) { return esc(t).split(/\n+/).map(p => `<p>${p}</p>`).join(''); }
  function viewLesson(lid, step) {
    setNav('learn');
    const l = Store.lessonById(lid); if (!l) return go('#/learn');
    step = Math.min(6, Math.max(1, Number(step) || 1));
    const st = S().lessons[lid] || {};
    const pg = page(`${l.icon || '📘'} ${esc(l.title)}`, `#/subject/${l.s}`, `
      <div class="stepper">${[1, 2, 3, 4, 5, 6].map(i => `<a class="step ${i === step ? 'cur' : ''} ${st.steps && st.steps[i] ? 'ok' : ''}" href="#/lesson/${lid}/${i}"><b>${st.steps && st.steps[i] ? '✓' : i}</b><span>${STEP_NAMES[i]}</span></a>`).join('')}</div>
      <div class="card step-body"></div>`);
    const body = pg.querySelector('.step-body');
    const next = (label = 'Tiếp tục ›') => { const b = $(`<div class="q-actions"><button class="btn primary big">${label}</button></div>`); b.querySelector('button').onclick = () => { markStep(lid, step); afterAward(); go(`#/lesson/${lid}/${step + 1}`); }; return b; };
    const qs = Store.lessonQuestions(l);
    const hint = l.remember && l.remember.formula ? 'Nhớ lại: ' + l.remember.formula : (l.remember && l.remember.keys ? 'Từ khóa: ' + l.remember.keys.join(' · ') : '');

    if (l.writing) return writingStep(l, step, body, next, qs);

    if (step === 1) {
      body.innerHTML = `<h2>🔎 Bước 1 · Khám phá kiến thức</h2><div class="explore">${l.custom ? textBlock(l.explore || '') : (l.explore || '')}</div>${l.visual && !l.custom ? `<div class="visual">${l.visual}</div>` : ''}`;
      if (l.src && l.src.length) body.appendChild($(`<div class="card note small src-box">📘 <b>${l.s === 'ta' ? 'Nguồn' : 'Đối chiếu SGK' + (l.pages ? ' (' + esc(l.pages) + ')' : '')}:</b> ${l.s === 'ta' ? 'nội dung theo tài liệu ôn tập cô giáo gửi.' : 'phần trên là tóm tắt do ứng dụng biên soạn.'} ${l.src.map(x => x.u ? `<a href="${esc(x.u)}" target="_blank" rel="noopener noreferrer">${esc(x.n)}</a>` : `<span>${esc(x.n)}</span>`).join(' · ')}</div>`));
      if (l.passages) {
        body.appendChild($(`<h3>📄 Bài đọc luyện tập</h3>`));
        l.passages.forEach(pid => { const p = MH.passages[pid]; body.appendChild($(`<details class="passage"><summary>${esc(p.title)} <span class="pill">${esc(p.chuDiem)}</span></summary><div class="ptext">${esc(p.text).replace(/\n/g, '<br><br>')}</div></details>`)); });
      }
      body.appendChild(next('Con đã hiểu – sang Bước 2 ›'));
    } else if (step === 2) {
      const r = l.remember || { keys: l.keys || [] };
      body.innerHTML = `<h2>🧠 Bước 2 · Ghi nhớ nhanh</h2>
        ${r.map ? `<div class="mindmap"><div class="mm-c">${esc(r.map[0])}</div><div class="mm-b">${r.map[1].map(x => `<span>${esc(x)}</span>`).join('')}</div></div>` : ''}
        <div class="keys">${(r.keys || []).map(k => `<span class="key-chip">🔑 ${esc(k)}</span>`).join('')}</div>
        ${r.formula ? `<div class="formula">${QR.pretty(r.formula, l.s === 'toan')}</div>` : ''}
        ${(l.cards || []).length ? `<p><a class="btn" href="#/cards/${l.id}">🃏 Ôn bằng flashcard (${l.cards.length} thẻ)</a></p>` : ''}`;
      body.appendChild(next('Sang Bước 3 ›'));
    } else if (step === 3) {
      body.innerHTML = `<h2>💡 Bước 3 · Ví dụ minh họa</h2>`;
      (l.examples || []).forEach((ex, k) => {
        const e = $(`<div class="example"><div class="ex-q"><b>Ví dụ ${k + 1}:</b> ${QR.pretty(ex.q, l.s === 'toan')}</div><ol class="ex-steps"></ol><button class="btn">Xem bước tiếp ›</button><div class="ex-a" hidden><b>Kết quả:</b> ${QR.pretty(ex.a, l.s === 'toan')}</div></div>`);
        const ol = e.querySelector('ol'); let i = 0; const btn = e.querySelector('button');
        btn.onclick = () => { if (i < ex.steps.length) { ol.appendChild($(`<li>${QR.pretty(ex.steps[i], l.s === 'toan')}</li>`)); i++; } if (i >= ex.steps.length) { e.querySelector('.ex-a').hidden = false; btn.remove(); } };
        body.appendChild(e);
      });
      if (l.interactive) body.appendChild(geoLab(l.interactive));
      body.appendChild(next('Sang Bước 4 – Luyện tập ›'));
    } else if (step === 4) {
      body.innerHTML = `<h2>✍️ Bước 4 · Luyện tập tương tác</h2><p class="muted">Làm sai không sao – con sẽ được gợi ý và làm lại. ⭐ +1 cho mỗi câu đúng.</p><div class="pq"></div>`;
      const list = pickPractice(qs, 5, lid);
      runSequence(list, body.querySelector('.pq'), hint, () => { markStep(lid, 4); afterAward(); body.appendChild($(`<div class="center"><p class="lead">🎉 Con đã luyện xong!</p><a class="btn primary big" href="#/lesson/${lid}/5">Sang Bước 5 – Kiểm tra ›</a></div>`)); });
    } else if (step === 5) {
      body.innerHTML = `<h2>📝 Bước 5 · Kiểm tra kiến thức</h2><p class="muted">Làm hết rồi bấm <b>Nộp bài</b>. Đáp án sẽ hiện sau khi nộp.</p><div class="mini"></div>`;
      const used = new Set((S().lessons[lid] || {}).practiced || []);
      let pool = qs.filter(q => q.type !== 'essay' && !used.has(q.id)); if (pool.length < 5) pool = qs.filter(q => q.type !== 'essay');
      const list = QR.shuffle(pool).slice(0, Math.min(5, pool.length));
      if (!list.length) { body.appendChild($(`<p>Bài này chưa có câu hỏi kiểm tra. Mẹ có thể thêm trong Góc của mẹ.</p>`)); body.appendChild(next()); return; }
      miniTest(list, body.querySelector('.mini'), (res) => { markStep(lid, 5); saveTest({ mode: 'lesson', s: l.s, topic: l.id, ...res }); });
    } else if (step === 6) {
      body.innerHTML = `<h2>🔁 Bước 6 · Ôn lại câu làm sai</h2><div class="pq"></div>`;
      const ids = new Set(qs.map(q => q.id));
      const wrongs = Object.keys(S().wrong).filter(id => ids.has(id) && !S().wrong[id].fixed).map(Store.qById).filter(Boolean);
      const finish = () => {
        const L = S().lessons[lid] || (S().lessons[lid] = { steps: {} });
        markStep(lid, 6);
        if (!L.done) { L.done = true; L.doneAt = Date.now(); Store.save(); Store.addStars(5, 'Hoàn thành bài học'); }
        afterAward(); confetti(80); Sound.win();
        body.appendChild($(`<div class="center"><div class="big-ico">🏆</div><p class="lead">Con đã hoàn thành bài “${esc(l.title)}”!</p><p class="muted">Ứng dụng sẽ nhắc con ôn lại sau 1, 3, 7 và 14 ngày.</p><a class="btn primary big" href="#/subject/${l.s}">Về danh sách bài ›</a></div>`));
      };
      if (!wrongs.length) { body.querySelector('.pq').appendChild($(`<p class="lead">🌟 Tuyệt vời! Con không còn câu sai nào trong bài này.</p>`)); finish(); }
      else { body.querySelector('.pq').appendChild($(`<p class="muted">Có ${wrongs.length} câu con từng làm sai. Sửa đúng mỗi câu được ⭐ +2!</p>`)); runSequence(wrongs, body.querySelector('.pq'), hint, finish, true); }
    }
  }
  function pickPractice(qs, n, lid) {
    const pool = qs.filter(q => q.type !== 'essay');
    const by = (lv) => QR.shuffle(pool.filter(q => q.lv === lv));
    const want = [1, 1, 2, 2, 3]; const out = [];
    const b = { 1: by(1), 2: by(2), 3: by(3) };
    for (const lv of want) { const q = b[lv].shift() || b[1].shift() || b[2].shift() || b[3].shift(); if (q && !out.includes(q)) out.push(q); }
    const L = S().lessons[lid] || (S().lessons[lid] = { steps: {} }); L.practiced = out.map(q => q.id); Store.save();
    return out.slice(0, n);
  }
  // Làm lần lượt từng câu ở chế độ luyện tập
  function runSequence(list, host, hint, onEnd, fixing) {
    let i = 0;
    const prog = $(`<div class="seq-prog"></div>`); host.appendChild(prog);
    const area = $(`<div></div>`); host.appendChild(area);
    function show() {
      prog.textContent = `Câu ${i + 1}/${list.length}`; area.innerHTML = '';
      const q = list[i];
      QR.practice(q, area, {
        hint, onDone: (r) => {
          if (r.essay) saveEssay(q, r.res);
          else {
            Store.recordAnswer(q, r.ok, r.firstTry);
            if (r.ok) {
              if (fixing && Store.markFixed(q.id)) Store.addStars(2, 'Sửa đúng câu sai');
              else Store.addStars(1, r.firstTry ? 'Câu đúng' : 'Làm đúng sau khi thử lại');
            }
          }
          afterAward();
          const nb = $(`<div class="q-actions"><button class="btn primary big">${i + 1 < list.length ? 'Câu tiếp theo ›' : 'Hoàn thành ✓'}</button></div>`);
          nb.querySelector('button').onclick = () => { i++; if (i < list.length) show(); else { area.innerHTML = ''; prog.remove(); onEnd && onEnd(); } };
          area.appendChild(nb);
        },
      });
    }
    if (list.length) show(); else onEnd && onEnd();
  }
  function saveEssay(q, res, extra = {}) {
    S().essays.push({ id: 'e' + Date.now() + Math.floor(Math.random() * 1000), qid: q.id, q: q.q, text: res.given, self: res.self, rubric: q.rubric, date: Date.now(), status: 'pending', ...extra });
    Store.save(); Store.addStars(3, 'Hoàn thành bài viết'); toast('📨 Bài viết đã được lưu để mẹ đọc và nhận xét!');
  }

  // Phòng thí nghiệm hình học: kéo thanh trượt để thấy diện tích thay đổi
  function geoLab(kind) {
    const el = $(`<div class="geolab"><h3>📐 Thực hành hình học – kéo thanh trượt</h3><div class="gl-fig"></div><div class="gl-ctrl"></div><div class="formula gl-out"></div></div>`);
    const ctrl = el.querySelector('.gl-ctrl'), fig = el.querySelector('.gl-fig'), out = el.querySelector('.gl-out');
    const v = kind === 'tri' ? { a: 8, h: 5 } : kind === 'trap' ? { a: 10, b: 6, h: 4 } : { r: 3 };
    const names = { a: kind === 'trap' ? 'Đáy lớn a' : 'Đáy a', b: 'Đáy bé b', h: 'Chiều cao h', r: 'Bán kính r' };
    const n = (x) => String(Math.round(x * 100) / 100).replace('.', ',');
    function draw() {
      if (kind === 'tri') {
        const W = 300, sc = 300 / 16, a = v.a * sc * 0.9, h = v.h * sc * 0.9;
        fig.innerHTML = `<svg viewBox="0 0 ${W} 200" class="fig"><polygon points="10,190 ${10 + a},190 ${10 + a * 0.6},${190 - h}" fill="#ffe3ef" stroke="#6b5b95" stroke-width="3"/><line x1="${10 + a * 0.6}" y1="${190 - h}" x2="${10 + a * 0.6}" y2="190" stroke="#3a86c8" stroke-width="3" stroke-dasharray="6 4"/></svg>`;
        out.innerHTML = `S = a × h : 2 = ${v.a} × ${v.h} : 2 = <b>${n(v.a * v.h / 2)} cm²</b>`;
      } else if (kind === 'trap') {
        const sc = 18, a = v.a * sc, b = Math.min(v.b, v.a) * sc, h = v.h * sc, x0 = 10;
        fig.innerHTML = `<svg viewBox="0 0 300 200" class="fig"><polygon points="${x0},190 ${x0 + a},190 ${x0 + (a + b) / 2},${190 - h} ${x0 + (a - b) / 2},${190 - h}" fill="#d8f3ea" stroke="#6b5b95" stroke-width="3"/></svg>`;
        const bb = Math.min(v.b, v.a);
        out.innerHTML = `S = (a + b) × h : 2 = (${v.a} + ${bb}) × ${v.h} : 2 = <b>${n((v.a + bb) * v.h / 2)} cm²</b>`;
      } else {
        const r = v.r * 14;
        fig.innerHTML = `<svg viewBox="0 0 300 200" class="fig"><circle cx="150" cy="100" r="${r}" fill="#dcefff" stroke="#6b5b95" stroke-width="3"/><line x1="150" y1="100" x2="${150 + r}" y2="100" stroke="#e05a8a" stroke-width="3"/><circle cx="150" cy="100" r="3"/></svg>`;
        out.innerHTML = `d = r × 2 = <b>${v.r * 2} cm</b> · C = d × 3,14 = <b>${n(v.r * 2 * 3.14)} cm</b> · S = r × r × 3,14 = <b>${n(v.r * v.r * 3.14)} cm²</b>`;
      }
    }
    Object.keys(v).forEach(k => {
      const max = k === 'r' ? 6 : k === 'h' ? 9 : 15;
      const row = $(`<label class="slider"><span>${names[k]}: <b>${v[k]}</b> cm</span><input type="range" min="1" max="${max}" value="${v[k]}"></label>`);
      row.querySelector('input').oninput = (e) => { v[k] = +e.target.value; row.querySelector('b').textContent = v[k]; draw(); };
      ctrl.appendChild(row);
    });
    draw(); return el;
  }

  function writingStep(l, step, body, next, qs) {
    const essays = qs.filter(q => q.type === 'essay'), mcqs = qs.filter(q => q.type !== 'essay');
    if (step === 1) { body.innerHTML = `<h2>🔎 Bước 1 · Phương pháp làm bài</h2><ul class="nice">${l.method.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`; body.appendChild(next('Sang Bước 2 – Dàn ý ›')); }
    else if (step === 2) { body.innerHTML = `<h2>🧠 Bước 2 · Dàn ý ghi nhớ</h2><div class="outline">${l.outline.map((x, i) => `<div class="ol-item"><b>${['①', '②', '③', '④', '⑤'][i]}</b> ${esc(x)}</div>`).join('')}</div>`; body.appendChild(next('Sang Bước 3 ›')); }
    else if (step === 3) {
      body.innerHTML = `<h2>💡 Bước 3 · Câu hỏi gợi ý & bài tham khảo</h2><h3>❓ Câu hỏi gợi ý</h3><ul class="nice">${l.questions.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <details class="sample"><summary>📄 Xem bài tham khảo</summary><p class="warn-note">Bài tham khảo chỉ để con xem <b>cách</b> viết. Con <b>không học thuộc</b> – hãy viết bằng suy nghĩ và cảm xúc của chính mình nhé!</p><div class="sample-t">${esc(l.sample).replace(/\n/g, '<br>')}</div></details>
      <h3>✅ Tiêu chí tự đánh giá</h3><ul class="nice">${l.rubric.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
      body.appendChild(next('Sang Bước 4 – Luyện tập ›'));
    } else if (step === 4) {
      body.innerHTML = `<h2>✍️ Bước 4 · Luyện tập: lập ý cho bài viết</h2><p class="muted">Trả lời ngắn các câu hỏi gợi ý – đây là “nguyên liệu” để con viết bài ở Bước 5.</p><div class="bs"></div><div class="pq"></div>`;
      const bs = S().brainstorm[l.id] || (S().brainstorm[l.id] = {});
      l.questions.forEach((x, i) => { const r = $(`<label class="bs-row"><span>${esc(x)}</span><textarea rows="2"></textarea></label>`); const ta = r.querySelector('textarea'); ta.value = bs[i] || ''; ta.oninput = () => { bs[i] = ta.value; Store.save(); }; body.querySelector('.bs').appendChild(r); });
      const done = () => { markStep(l.id, 4); afterAward(); body.appendChild($(`<div class="center"><a class="btn primary big" href="#/lesson/${l.id}/5">Sang Bước 5 – Viết bài ›</a></div>`)); };
      if (mcqs.length) runSequence(mcqs, body.querySelector('.pq'), '', done); else done();
    } else if (step === 5) {
      body.innerHTML = `<h2>📝 Bước 5 · Viết bài & tự đánh giá</h2><div class="pq"></div>`;
      const bs = S().brainstorm[l.id] || {}; const ideas = Object.values(bs).filter(Boolean);
      if (ideas.length) body.querySelector('.pq').appendChild($(`<details class="hint" open><summary>📝 Ý con đã chuẩn bị ở Bước 4</summary><ul>${ideas.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>`));
      if (!essays.length) { body.appendChild(next()); return; }
      runSequence(essays, body.querySelector('.pq'), '', () => { markStep(l.id, 5); afterAward(); body.appendChild($(`<div class="center"><p>Bài viết đã gửi mẹ. Mẹ sẽ đọc và nhận xét trong Góc của mẹ.</p><a class="btn primary big" href="#/lesson/${l.id}/6">Sang Bước 6 ›</a></div>`)); });
    } else if (step === 6) {
      const ids = new Set(essays.map(q => q.id)); const mine = S().essays.filter(e => ids.has(e.qid)).slice(-3).reverse();
      body.innerHTML = `<h2>🔁 Bước 6 · Xem lời nhận xét & viết lại</h2>${mine.length ? mine.map(e => `<div class="essay-card"><div class="small muted">${dfmt(e.date)}</div><div class="essay-t">${esc(e.text).replace(/\n/g, '<br>')}</div>${e.status === 'graded' ? `<div class="mom-say">💌 <b>Mẹ nhận xét:</b> ${esc(e.comment || '')} ${e.level ? `<span class="pill">${esc(e.level)}</span>` : ''}</div>` : '<div class="small">⏳ Đang chờ mẹ đọc…</div>'}</div>`).join('') : '<p class="muted">Con chưa có bài viết nào ở dạng này.</p>'}<p>Sau khi đọc nhận xét, con có thể quay lại <a href="#/lesson/${l.id}/5">Bước 5</a> để viết lại cho hay hơn – viết lại cũng được thưởng sao!</p>`;
      const b = $(`<div class="q-actions"><button class="btn primary big">Hoàn thành bài học ✓</button></div>`);
      b.querySelector('button').onclick = () => { const L = S().lessons[l.id] || (S().lessons[l.id] = { steps: {} }); markStep(l.id, 6); if (!L.done) { L.done = true; L.doneAt = Date.now(); Store.save(); Store.addStars(5, 'Hoàn thành bài học'); } afterAward(); confetti(80); go(`#/subject/${l.s}`); };
      body.appendChild(b);
    }
  }

  // ================= KIỂM TRA (bài nhỏ trong bài học & thi thử) =================
  function miniTest(list, host, onSubmit) {
    const t0 = Date.now(); const R = list.map((q, i) => { const w = $(`<div class="mt-item"><div class="mt-n">Câu ${i + 1}</div></div>`); host.appendChild(w); return QR.render(q, w, {}); });
    const b = $(`<div class="q-actions"><button class="btn primary big">Nộp bài</button></div>`); host.appendChild(b);
    b.querySelector('button').onclick = async () => {
      const blank = R.filter(r => !r.answered()).length;
      if (blank && !(await modal(`<p>Con còn <b>${blank}</b> câu chưa trả lời. Con có muốn nộp bài không?</p>`, { buttons: [{ label: 'Làm tiếp', value: false }, { label: 'Nộp bài', cls: 'primary', value: true }] }))) return;
      const res = gradeAll(R, t0); b.remove(); onSubmit(res);
      host.prepend(resultSummary(res));
      giftAndCheer(res.score);
    };
  }
  function gradeAll(R, t0) {
    const details = []; let correct = 0, wrong = 0, blankN = 0, essays = 0;
    R.forEach(r => {
      const q = r.q; const ans = r.answered();
      if (q.type === 'essay') { essays++; const res = r.check(); if (ans) saveEssay(q, res, { fromTest: true }); r.reveal(res); details.push({ qid: q.id, essay: true, given: res.given }); return; }
      if (!ans) { blankN++; r.reveal(null); details.push({ qid: q.id, blank: true }); return; }
      const res = r.check(); r.reveal(res);
      Store.recordAnswer(q, res.ok, true);
      if (res.ok) correct++; else wrong++;
      details.push({ qid: q.id, ok: res.ok, given: res.given });
    });
    const auto = correct + wrong + blankN;
    const score = auto ? correct / auto * 10 : 0;
    return { details, correct, wrong, blank: blankN, essays, total: R.length, auto, score: Math.round(score * 10) / 10, duration: Math.round((Date.now() - t0) / 1000) };
  }
  function saveTest(o) {
    const t = { id: 't' + Date.now(), date: Date.now(), ...o }; S().tests.push(t);
    S().gifts.pending++;
    Store.save();
    Store.addStars(3 + (o.score >= 8 ? 5 : o.score >= 5 ? 2 : 0), 'Hoàn thành bài kiểm tra');
    afterAward(); return t;
  }
  function giftAndCheer(score) {
    if (score >= 8) { confetti(); Sound.win(); } else Sound.ok();
  }
  function resultSummary(res, t) {
    const msg = res.score >= 8 ? pick(MH.cheer.high) : res.score >= 5 ? pick(MH.cheer.mid) : pick(MH.cheer.low);
    return $(`<div class="result card">
      <div class="res-top"><div class="score-ring ${res.score >= 8 ? 'hi' : res.score >= 5 ? 'mid' : 'lo'}"><b>${fmt1(res.score)}</b><span>/10</span></div>
      <div>${owlSVG(res.score >= 8 ? 'cheer' : 'happy', 70)}<p class="lead">${esc(msg)}</p></div></div>
      <div class="stats">
        <div><b>${res.correct}</b><span>Đúng</span></div><div><b>${res.wrong}</b><span>Chưa đúng</span></div><div><b>${res.blank}</b><span>Chưa trả lời</span></div>
        <div><b>${res.auto ? Math.round(res.correct / res.auto * 100) : 0}%</b><span>Chính xác</span></div><div><b>${Math.floor(res.duration / 60)}′${String(res.duration % 60).padStart(2, '0')}″</b><span>Thời gian</span></div>
        ${res.essays ? `<div><b>${res.essays}</b><span>Tự luận (mẹ chấm)</span></div>` : ''}
      </div>
      <div class="q-actions"><a class="btn pink big" href="#/gift">🎁 Mở hộp quà của mẹ</a></div>
    </div>`);
  }

  // ---- màn hình thiết lập thi thử ----
  function subjectsWithQuestions() { const set = new Set(Store.allQuestions().map(q => q.s)); return MH.subjects.filter(s => set.has(s.id)); }
  function viewExam(qs) {
    setNav('exam');
    const p = new URLSearchParams(qs || '');
    const subs = subjectsWithQuestions();
    const pg = page('📝 Thi thử', null, `
      <div class="card">
        <h2>1. Chọn chế độ</h2>
        <div class="seg modes">
          <button data-m="quick" class="on">⚡ Luyện nhanh<br><small>10 câu</small></button>
          <button data-m="topic">🎯 Kiểm tra chuyên đề<br><small>20 câu</small></button>
          <button data-m="semester">🏆 Thi thử học kỳ I<br><small>Đề tổng hợp</small></button>
        </div>
        <h2>2. Chọn môn</h2><div class="seg subs">${subs.map((s, i) => `<button data-s="${s.id}" class="${i === 0 ? 'on' : ''}">${s.icon} ${s.name}</button>`).join('')}</div>
        <div class="topicRow"><h2>3. Chọn chuyên đề</h2><select class="topicSel"></select></div>
        <div class="row2"><label>Độ khó <select class="lvSel"><option value="0">Tất cả mức độ</option><option value="1">Nhận biết</option><option value="2">Kết nối kiến thức</option><option value="3">Vận dụng</option></select></label>
        <label>Số câu <select class="nSel">${[5, 10, 15, 20, 25, 30, 40].map(n => `<option>${n}</option>`).join('')}</select></label></div>
        <p class="small muted mode-note"></p>
        <div class="q-actions"><button class="btn primary big start">Bắt đầu làm bài 🚀</button></div>
      </div>
      <p class="small muted">Trong lúc thi, đáp án chỉ hiện sau khi nộp bài. Câu hỏi và đáp án được xáo trộn mỗi lần.</p>`);
    let mode = p.get('mode') || 'quick', sid = p.get('s') && subs.some(s => s.id === p.get('s')) ? p.get('s') : (subs[0] || {}).id;
    const tSel = pg.querySelector('.topicSel'), nSel = pg.querySelector('.nSel'), lvSel = pg.querySelector('.lvSel');
    function refresh() {
      pg.querySelectorAll('.modes button').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
      pg.querySelectorAll('.subs button').forEach(b => b.classList.toggle('on', b.dataset.s === sid));
      const tops = Store.topicsOf(sid);
      tSel.innerHTML = `<option value="">Tất cả chuyên đề</option>` + tops.map(t => `<optgroup label="${esc(t.name)}"><option value="G:${t.id}">Cả chủ đề: ${esc(t.name)}</option>${t.lessons.map(id => `<option value="L:${id}">${esc(Store.lessonTitle(id))}</option>`).join('')}</optgroup>`).join('');
      if (!tops.length) tSel.innerHTML = `<option value="">Tất cả câu hỏi của môn</option>`;
      pg.querySelector('.topicRow').style.display = mode === 'semester' ? 'none' : '';
      nSel.value = mode === 'quick' ? 10 : mode === 'topic' ? 20 : 20; nSel.disabled = mode === 'semester'; lvSel.disabled = mode === 'semester';
      pg.querySelector('.mode-note').textContent = mode === 'semester' ? (sid === 'toan' ? 'Đề Toán tổng hợp 20 câu theo tỉ lệ Nhận biết 40% – Kết nối 35% – Vận dụng 25%, trải đều các chuyên đề.' : sid === 'tv' ? 'Đề Tiếng Việt: 1 bài đọc hiểu + câu hỏi luyện từ và câu + 1 đề viết (tự luận do mẹ chấm).' : (['kh', 'lsdl', 'cn', 'ta'].includes(sid) ? 'Đề tổng hợp 20 câu trải đều các bài cô giao ôn, theo tỉ lệ Nhận biết – Kết nối – Vận dụng.' : 'Đề tổng hợp từ các câu hỏi mẹ đã nhập.')) : '';
    }
    pg.querySelectorAll('.modes button').forEach(b => b.onclick = () => { mode = b.dataset.m; refresh(); });
    pg.querySelectorAll('.subs button').forEach(b => b.onclick = () => { sid = b.dataset.s; refresh(); });
    refresh();
    pg.querySelector('.start').onclick = () => {
      const list = buildExam(sid, mode, tSel.value, +lvSel.value, +nSel.value);
      if (!list.length) return modal('<p>Chưa có câu hỏi phù hợp với lựa chọn này. Con chọn chuyên đề hoặc độ khó khác nhé!</p>');
      session = { id: 's' + Date.now(), s: sid, mode, topic: tSel.value, list, t0: Date.now() };
      go('#/exam-run');
    };
  }
  function balancedPick(pool, n) { // tỉ lệ 40/35/25, trải đều các bài
    const want = { 1: Math.round(n * 0.4), 2: Math.round(n * 0.35) }; want[3] = n - want[1] - want[2];
    const out = [];
    for (const lv of [1, 2, 3]) {
      const byT = {}; QR.shuffle(pool.filter(q => q.lv === lv)).forEach(q => (byT[q.t] = byT[q.t] || []).push(q));
      const keys = QR.shuffle(Object.keys(byT)); let k = 0, got = 0;
      while (got < want[lv] && keys.some(t => byT[t].length)) { const t = keys[k++ % keys.length]; if (byT[t].length) { out.push(byT[t].shift()); got++; } }
    }
    if (out.length < n) out.push(...QR.shuffle(pool.filter(q => !out.includes(q))).slice(0, n - out.length));
    return out;
  }
  function buildExam(sid, mode, topic, lv, n) {
    let pool = Store.allQuestions().filter(q => q.s === sid);
    if (mode === 'semester') {
      if (sid === 'tv') {
        const pid = pick(Object.keys(MH.passages).filter(k => !MH.passages[k].s || MH.passages[k].s === 'tv'));
        const reading = pool.filter(q => q.passage === pid);
        const lt = balancedPick(pool.filter(q => /^tv0\d$/.test(q.t) && q.type !== 'essay'), 8);
        const writing = pick(pool.filter(q => q.t === 'tv11' && q.type === 'essay'));
        return [...reading.filter(q => q.type !== 'essay'), ...reading.filter(q => q.type === 'essay').slice(0, 1), ...lt, writing].filter(Boolean);
      }
      return QR.shuffle(balancedPick(pool.filter(q => q.type !== 'essay'), 20));
    }
    if (topic.startsWith('G:')) { const t = Store.topicsOf(sid).find(x => x.id === topic.slice(2)); const ids = new Set(); t.lessons.forEach(id => Store.lessonQuestions(Store.lessonById(id)).forEach(q => ids.add(q.id))); pool = pool.filter(q => ids.has(q.id)); }
    else if (topic.startsWith('L:')) { const ids = new Set(Store.lessonQuestions(Store.lessonById(topic.slice(2))).map(q => q.id)); pool = pool.filter(q => ids.has(q.id)); }
    if (lv) pool = pool.filter(q => q.lv === lv);
    if (mode === 'quick') pool = pool.filter(q => q.type !== 'essay');
    return lv ? QR.shuffle(pool).slice(0, n) : QR.shuffle(balancedPick(pool, Math.min(n, pool.length)));
  }
  function viewExamRun() {
    setNav('exam');
    if (!session) return go('#/exam');
    const modeName = { quick: 'Luyện nhanh', topic: 'Kiểm tra chuyên đề', semester: 'Thi thử học kỳ I' }[session.mode];
    const pg = page(`${modeName} · ${Store.subjectName(session.s)}`, null, `
      <div class="exam-bar card"><span class="timer">⏱ 0:00</span><div class="nav-dots"></div><button class="btn primary submit">Nộp bài</button></div>
      <div class="card exam-q"></div>
      <div class="q-actions spread"><button class="btn prev">‹ Câu trước</button><button class="btn primary next">Câu sau ›</button></div>`);
    const host = pg.querySelector('.exam-q'), dots = pg.querySelector('.nav-dots');
    let cur = 0;
    const R = session.list.map((q, i) => { const w = $(`<div class="mt-item" hidden><div class="mt-n">Câu ${i + 1}/${session.list.length}</div></div>`); host.appendChild(w); const r = QR.render(q, w, { onChange: paintDots }); r.wrap = w; return r; });
    session.R = R;
    function paintDots() { dots.innerHTML = ''; R.forEach((r, i) => { const d = $(`<button class="nd ${r.answered() ? 'ans' : ''} ${i === cur ? 'cur' : ''}">${i + 1}</button>`); d.onclick = () => showQ(i); dots.appendChild(d); }); }
    function showQ(i) { cur = i; R.forEach((r, k) => r.wrap.hidden = k !== i); pg.querySelector('.prev').disabled = i === 0; pg.querySelector('.next').textContent = i === R.length - 1 ? 'Xem lại & nộp' : 'Câu sau ›'; paintDots(); window.scrollTo(0, 0); }
    pg.querySelector('.prev').onclick = () => showQ(Math.max(0, cur - 1));
    pg.querySelector('.next').onclick = () => cur < R.length - 1 ? showQ(cur + 1) : submit();
    pg.querySelector('.submit').onclick = submit;
    const timer = setInterval(() => { if (!document.body.contains(pg)) return clearInterval(timer); const s = Math.round((Date.now() - session.t0) / 1000); pg.querySelector('.timer').textContent = `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 1000);
    async function submit() {
      const blank = R.filter(r => !r.answered()).length;
      if (blank && !(await modal(`<p>Con còn <b>${blank}</b> câu chưa trả lời. Con có muốn nộp bài không?</p>`, { buttons: [{ label: 'Làm tiếp', value: false }, { label: 'Nộp bài', cls: 'primary', value: true }] }))) return;
      clearInterval(timer);
      const res = gradeAll(R, session.t0);
      const t = saveTest({ mode: session.mode, s: session.s, topic: session.topic, ...res });
      session = null; giftAndCheer(res.score);
      go('#/result/' + t.id);
    }
    showQ(0);
  }
  function viewResult(tid) {
    setNav('exam');
    const t = S().tests.find(x => x.id === tid); if (!t) return go('#/exam');
    const pg = page('Kết quả bài làm', '#/progress', '');
    pg.appendChild(resultSummary(t, true));
    // Kiến thức nắm vững / cần củng cố theo bài
    const by = {}; t.details.forEach(d => { if (d.essay) return; const q = Store.qById(d.qid); if (!q) return; const x = by[q.t] || (by[q.t] = { c: 0, n: 0 }); x.n++; if (d.ok) x.c++; });
    const good = [], need = [];
    for (const k in by) (by[k].c / by[k].n >= 0.8 ? good : need).push(`${esc(Store.lessonTitle(k))} <span class="small muted">(${by[k].c}/${by[k].n})</span>`);
    const wrongIds = t.details.filter(d => !d.essay && !d.ok).map(d => d.qid);
    pg.appendChild($(`<div class="grid2"><div class="card"><h2>🌟 Kiến thức đã nắm vững</h2>${good.length ? `<ul class="nice">${good.map(x => `<li>${x}</li>`).join('')}</ul>` : '<p class="muted">Mình cùng ôn thêm để mục này dài ra nhé!</p>'}</div>
      <div class="card"><h2>🌱 Kiến thức cần củng cố</h2>${need.length ? `<ul class="nice">${need.map(x => `<li>${x}</li>`).join('')}</ul>` : '<p class="muted">Không có – con giỏi quá!</p>'}</div></div>`));
    const act = $(`<div class="q-actions"><button class="btn mint big redo" ${wrongIds.length ? '' : 'disabled'}>🔁 Luyện lại câu sai (${wrongIds.length})</button><a class="btn primary big" href="#/exam?s=${t.s}&mode=${t.mode === 'lesson' ? 'quick' : t.mode}">📝 Làm bài kiểm tra mới</a></div>`);
    act.querySelector('.redo').onclick = () => { drill = { title: 'Luyện lại câu sai', ids: wrongIds }; go('#/drill/session'); };
    pg.appendChild(act);
    const rv = $(`<div class="card"><h2>📖 Đáp án và lời giải</h2></div>`);
    t.details.forEach((d, i) => {
      const q = Store.qById(d.qid); if (!q) return; const m = q.s === 'toan';
      rv.appendChild($(`<details class="rv ${d.essay ? 'es' : d.ok ? 'ok' : 'no'}"><summary><b>Câu ${i + 1}</b> ${d.essay ? '📝' : d.ok ? '✅' : d.blank ? '⏳' : '💭'} ${QR.pretty(q.type === 'drag' || q.type === 'fill' ? q.q.replace(/___/g, '…') : q.q, m).slice(0, 400)}</summary>
        ${d.essay ? `<p><b>Bài của con:</b><br>${esc(d.given || '(chưa viết)').replace(/\n/g, '<br>')}</p><p class="small">Bài tự luận được gửi để mẹ đọc và nhận xét (không chấm tự động).</p>` :
          `<p><b>Con trả lời:</b> ${d.blank ? '<i>chưa trả lời</i>' : QR.pretty(d.given || '', m)}</p><p><b>Đáp án đúng:</b> ${QR.pretty(QR.correctText(q), m)}</p><p class="exp"><b>Lời giải:</b> ${QR.pretty(q.exp || '', m)}</p>`}</details>`));
    });
    pg.appendChild(rv);
  }

  // ================= LUYỆN CÂU SAI =================
  function viewDrill(kind) {
    setNav('review');
    if (kind === 'wrong') { const ids = Object.keys(S().wrong).filter(id => !S().wrong[id].fixed && Store.qById(id)); drill = { title: 'Ôn lại câu sai', ids: QR.shuffle(ids).slice(0, 10) }; }
    if (!drill || !drill.ids.length) { page('Ôn lại câu sai', '#/wrong', `<div class="card center"><div class="big-ico">🌈</div><p class="lead">Không có câu sai nào cần ôn. Con giỏi quá!</p></div>`); return; }
    const pg = page(esc(drill.title), '#/wrong', '<div class="card pq"></div>');
    const list = drill.ids.map(Store.qById).filter(Boolean);
    runSequence(list, pg.querySelector('.pq'), '', () => { pg.querySelector('.pq').appendChild($(`<div class="center"><div class="big-ico">💪</div><p class="lead">Con đã ôn xong! Biết sửa sai là rất đáng khen.</p><a class="btn primary big" href="#/wrong">Về Sổ tay câu sai</a></div>`)); confetti(60); }, true);
    drill = null;
  }
  function viewWrong() {
    setNav('review');
    const all = Object.entries(S().wrong).map(([id, w]) => ({ id, w, q: Store.qById(id) })).filter(x => x.q);
    const open = all.filter(x => !x.w.fixed), fixed = all.filter(x => x.w.fixed);
    const pg = page('📒 Sổ tay câu sai', '#/review', `<div class="card"><p>Những câu con từng làm chưa đúng được lưu ở đây. Mỗi câu sửa đúng được ⭐ +2 và chuyển sang mục “Đã sửa”.</p>
      <div class="stats"><div><b>${open.length}</b><span>Cần ôn</span></div><div><b>${fixed.length}</b><span>Đã sửa</span></div></div>
      <div class="q-actions"><a class="btn primary big" href="#/drill/wrong" ${open.length ? '' : 'aria-disabled="true"'}>🔁 Ôn 10 câu sai</a></div></div><div class="wl"></div>`);
    const wl = pg.querySelector('.wl');
    const groups = {}; open.forEach(x => (groups[x.q.s + '|' + x.q.t] = groups[x.q.s + '|' + x.q.t] || []).push(x));
    Object.entries(groups).forEach(([k, xs]) => {
      const [s, t] = k.split('|');
      const c = $(`<div class="card"><h3>${esc(Store.subjectName(s))} · ${esc(Store.lessonTitle(t))} <span class="pill">${xs.length}</span></h3><ul class="wlist">${xs.map(x => `<li>${QR.pretty((x.q.q || '').replace(/___/g, '…').slice(0, 140), x.q.s === 'toan')} <span class="small muted">· sai ${x.w.count} lần</span></li>`).join('')}</ul><button class="btn">Ôn nhóm này</button></div>`);
      c.querySelector('button').onclick = () => { drill = { title: 'Ôn: ' + Store.lessonTitle(t), ids: xs.map(x => x.id) }; go('#/drill/session'); };
      wl.appendChild(c);
    });
    if (fixed.length) wl.appendChild($(`<details class="card"><summary><b>✅ Đã sửa (${fixed.length})</b></summary><ul class="wlist">${fixed.map(x => `<li>${QR.pretty((x.q.q || '').replace(/___/g, '…').slice(0, 120), x.q.s === 'toan')}</li>`).join('')}</ul></details>`));
  }

  // ================= ÔN TẬP: FLASHCARD =================
  function viewReview() {
    setNav('review');
    page('🧠 Ôn tập', null, `<div class="qgrid big"><a class="qbtn lav" href="#/cards"><span>🃏</span>Kho Flashcard</a><a class="qbtn mint" href="#/wrong"><span>📒</span>Sổ tay câu sai</a><a class="qbtn sky" href="#/plan"><span>🗓️</span>Lộ trình 4 tuần</a><a class="qbtn pink" href="#/exam"><span>📝</span>Thi thử</a></div>`);
  }
  function decks() { return Store.allLessons().filter(l => (l.cards || []).length); }
  function viewCards(lid) {
    setNav('review');
    if (!lid) {
      const pg = page('🃏 Kho Flashcard', '#/review', '<div class="lessons decks"></div>');
      decks().forEach(l => { const known = l.cards.filter((c, i) => S().cards[l.id + '|' + i]).length; pg.querySelector('.decks').appendChild($(`<a class="lesson-card" href="#/cards/${l.id}"><div class="l-ico">${l.icon || '🃏'}</div><div><b>${esc(l.title)}</b><div class="small muted">${Store.subjectName(l.s)} · đã nhớ ${known}/${l.cards.length} thẻ</div><div class="bar"><i style="width:${known / l.cards.length * 100}%"></i></div></div></a>`)); });
      return;
    }
    const l = Store.lessonById(lid); if (!l || !(l.cards || []).length) return go('#/cards');
    const order = QR.shuffle(l.cards.map((c, i) => i).sort((a, b) => !!S().cards[lid + '|' + a] - !!S().cards[lid + '|' + b]));
    let k = 0, rem = 0;
    const pg = page('🃏 ' + esc(l.title), '#/cards', `<div class="fc-wrap"><div class="fc-prog small muted"></div><button class="flash"><div class="fc-inner"><div class="fc-front"></div><div class="fc-back"></div></div></button><p class="small muted center">Chạm vào thẻ để lật</p><div class="q-actions spread"><button class="btn again">🔁 Chưa nhớ</button><button class="btn primary got">✅ Đã nhớ</button></div></div>`);
    const card = pg.querySelector('.flash');
    function show() {
      if (k >= order.length) { pg.querySelector('.fc-wrap').innerHTML = `<div class="center card"><div class="big-ico">🎉</div><p class="lead">Con đã ôn hết ${order.length} thẻ! Đã nhớ ${order.length - rem} thẻ.</p><a class="btn primary big" href="#/cards">Về kho thẻ</a></div>`; Store.addStars(2, 'Ôn xong bộ flashcard'); afterAward(); return; }
      const c = l.cards[order[k]]; card.classList.remove('flip');
      pg.querySelector('.fc-front').innerHTML = QR.pretty(c[0], l.s === 'toan'); pg.querySelector('.fc-back').innerHTML = QR.pretty(c[1], l.s === 'toan');
      pg.querySelector('.fc-prog').textContent = `Thẻ ${k + 1}/${order.length}`;
    }
    card.onclick = () => { card.classList.toggle('flip'); Sound.tick(); };
    pg.querySelector('.got').onclick = () => { S().cards[lid + '|' + order[k]] = Date.now(); Store.save(); Store.markActive(); k++; show(); };
    pg.querySelector('.again').onclick = () => { delete S().cards[lid + '|' + order[k]]; Store.save(); rem++; k++; show(); };
    show();
  }

  // ================= LỘ TRÌNH =================
  function viewPlan() {
    setNav('review');
    if (!S().plan) buildPlan();
    const p = S().plan; const t = Store.todayStr();
    const ex = S().exams; const exTxt = Object.keys(ex).filter(k => ex[k]).map(k => `${Store.subjectName(k)}: ${parseD(ex[k]).toLocaleDateString('vi-VN')}`).join(' · ');
    const pg = page('🗓️ Lộ trình ôn tập 4 tuần', '#/review', `<div class="card small">Mỗi tuần: 2 buổi Toán, 1 buổi Tiếng Việt, xen kẽ ôn nhanh 10–15 phút Khoa học, Lịch sử – Địa lí, Công nghệ. Môn thi trước và kiến thức còn yếu được ưu tiên; nếu không đủ thời gian trước ngày thi, lộ trình tự thêm buổi Toán (Thứ Bảy) và Tiếng Việt (Chủ nhật). Ngày thi chỉ nghỉ ngơi, không giao bài mới. ${Object.keys(S().deadlines || {}).length ? `<br><b>Hạn ôn xong lượt 1:</b> ${esc(Object.entries(S().deadlines).map(([k, v]) => `${Store.subjectName(k)} ${parseD(v).toLocaleDateString('vi-VN')}`).join(' · '))} – sau đó ôn lượt 2 phần còn yếu.` : ''}${exTxt ? `<br><b>Lịch thi:</b> ${esc(exTxt)}${MH.examNote ? ` <span class="muted">(${esc(MH.examNote)})</span>` : ''}` : '<br>⚠️ Chưa có lịch thi – mẹ nhập trong <a href="#/parent/lich-thi">Góc của mẹ › Lịch thi</a> để lộ trình khớp thực tế.'}</div><div class="weeks"></div>`);
    const W = pg.querySelector('.weeks');
    for (let w = 0; w < 4; w++) {
      const wk = $(`<div class="card week"><h2>Tuần ${w + 1}</h2></div>`);
      p.days.slice(w * 7, w * 7 + 7).forEach(d => {
        const dd = parseD(d.date); const name = dd.toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit' });
        const box = $(`<div class="pday ${d.date === t ? 'today' : ''} ${d.date < t ? 'past' : ''}"><div class="pd-h">${name}${d.date === t ? ' <span class="pill">Hôm nay</span>' : ''}</div></div>`);
        if (!d.tasks.length) box.appendChild($(`<div class="small muted">Nghỉ ngơi 🌿</div>`));
        d.tasks.forEach(x => box.appendChild(taskRow(x)));
        wk.appendChild(box);
      });
      W.appendChild(wk);
    }
  }

  // ================= THÀNH TÍCH, HỘP QUÀ =================
  function viewBadges() {
    setNav('badges');
    const pg = page('🏅 Thành tích của con', null, `
      <div class="card stars-card"><div class="big-ico">⭐</div><div><div class="lead"><b>${Store.balance()}</b> ngôi sao đang có</div><div class="small muted">Tổng đã tích lũy: ${S().stars.earned} · đã đổi quà: ${S().stars.spent}</div><div class="small">Sao được thưởng cho cả sự <b>cố gắng</b>, việc <b>hoàn thành bài</b> và khả năng <b>sửa lỗi</b> – không chỉ điểm số.</div></div></div>
      <h2 class="sec">Bộ sưu tập huy hiệu</h2><div class="badges"></div>
      <h2 class="sec">🎀 Đổi sao lấy phần thưởng</h2><div class="rewards"></div>
      <div class="q-actions"><a class="btn pink big" href="#/gift">🎁 Hộp quà yêu thương từ mẹ Thương</a></div>`);
    MH.badges.forEach(b => { const got = S().badges[b.id]; pg.querySelector('.badges').appendChild($(`<div class="badge ${got ? 'got' : ''}"><div class="b-ico">${b.icon}</div><b>${esc(b.name)}</b><div class="small">${esc(b.desc)}</div><div class="small muted">${got ? '✨ Đạt ngày ' + new Date(got).toLocaleDateString('vi-VN') : '🔒 Chưa đạt'}</div></div>`)); });
    const rw = pg.querySelector('.rewards');
    if (!S().rewards.length) rw.appendChild($(`<p class="muted">Mẹ chưa thêm phần thưởng nào.</p>`));
    S().rewards.forEach(r => {
      const pending = S().redeemed.filter(x => x.rewardId === r.id && x.status === 'cho').length;
      const e = $(`<div class="reward card"><div><b>${esc(r.title)}</b><div class="small">⭐ ${r.cost} sao ${pending ? `· <span class="pill">đang chờ mẹ trao (${pending})</span>` : ''}</div></div><button class="btn primary" ${Store.balance() >= r.cost ? '' : 'disabled'}>Đổi quà</button></div>`);
      e.querySelector('button').onclick = async () => {
        if (!(await modal(`<p>Con dùng <b>${r.cost}</b> sao để đổi “${esc(r.title)}” nhé?</p>`, { buttons: [{ label: 'Để sau', value: false }, { label: 'Đổi quà', cls: 'primary', value: true }] }))) return;
        S().stars.spent += r.cost; S().redeemed.push({ rewardId: r.id, title: r.title, cost: r.cost, date: Date.now(), status: 'cho' }); Store.save();
        confetti(60); Sound.gift(); toast('🎀 Đã gửi yêu cầu! Mẹ sẽ trao quà cho con.'); viewBadges();
      };
      rw.appendChild(e);
    });
  }
  function viewGift() {
    setNav('badges');
    const n = S().gifts.pending;
    const pg = page('🎁 Hộp quà yêu thương từ mẹ Thương', '#/badges', `
      <div class="card center gift-area">
        <p class="lead">${n ? `Con có <b>${n}</b> hộp quà chưa mở!` : 'Hoàn thành một bài kiểm tra để nhận hộp quà mới nhé!'}</p>
        <button class="giftbox ${n ? '' : 'locked'}" ${n ? '' : 'disabled'} aria-label="Mở hộp quà"><span class="lid">🎀</span><span class="box">🎁</span></button>
        <div class="gift-msg" hidden></div>
      </div>
      <h2 class="sec">💌 Những lời nhắn con đã nhận</h2><div class="opened"></div>`);
    const op = pg.querySelector('.opened');
    const drawOpened = () => { op.innerHTML = ''; S().gifts.opened.slice().reverse().slice(0, 30).forEach(o => op.appendChild($(`<div class="card msg"><div>💗 ${esc(o.text)}</div><div class="small muted">${dfmt(o.date)}</div></div>`))); };
    drawOpened();
    pg.querySelector('.giftbox').onclick = (e) => {
      const btn = e.currentTarget; if (!S().gifts.pending) return;
      const msgs = S().messages.length ? S().messages : MH.defaultMessages.map(t => ({ text: t }));
      const recent = S().gifts.opened.slice(-Math.min(5, msgs.length - 1)).map(o => o.text);
      const cand = msgs.filter(m => !recent.includes(m.text)); const m = pick(cand.length ? cand : msgs);
      S().gifts.pending--; S().gifts.opened.push({ text: m.text, date: Date.now() }); Store.save();
      btn.classList.add('open'); Sound.gift(); confetti(90);
      setTimeout(() => { const box = pg.querySelector('.gift-msg'); box.hidden = false; box.innerHTML = `<div class="letter">💌<p>${esc(m.text)}</p><p class="sign">– ${Store.profile().isMH ? 'Mẹ Thương' : 'Bố mẹ yêu con'} –</p></div>${S().gifts.pending ? '<button class="btn primary again">Mở hộp tiếp theo 🎁</button>' : ''}`; const a = box.querySelector('.again'); if (a) a.onclick = viewGift; drawOpened(); }, 700);
    };
  }

  // ================= TIẾN ĐỘ (DASHBOARD) =================
  function avgScore(sid) { const ts = S().tests.filter(t => t.s === sid && t.auto); return ts.length ? ts.reduce((a, t) => a + t.score, 0) / ts.length : null; }
  function scoreChart(tests) {
    const ts = tests.filter(t => t.auto).slice(-20);
    if (ts.length < 2) return `<p class="muted">Cần ít nhất 2 bài kiểm tra để vẽ biểu đồ điểm theo thời gian.</p>`;
    const W = 640, H = 220, L = 34, B = 30, T = 12, R = 12;
    const x = (i) => L + i * (W - L - R) / (ts.length - 1), y = (v) => T + (10 - v) * (H - T - B) / 10;
    const grid = [0, 2, 4, 6, 8, 10].map(v => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="g"/><text x="${L - 8}" y="${y(v) + 4}" class="ax" text-anchor="end">${v}</text>`).join('');
    const pts = ts.map((t, i) => `${x(i)},${y(t.score)}`).join(' ');
    const dots = ts.map((t, i) => `<g class="pt" data-tip="${esc(new Date(t.date).toLocaleDateString('vi-VN'))} · ${esc(Store.subjectName(t.s))}: ${fmt1(t.score)} điểm"><circle cx="${x(i)}" cy="${y(t.score)}" r="16" fill="transparent"/><circle cx="${x(i)}" cy="${y(t.score)}" r="5" class="dot"/></g>`).join('');
    const last = ts[ts.length - 1];
    return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ điểm các bài kiểm tra gần đây">${grid}<polyline points="${pts}" class="ln"/>${dots}<text x="${x(ts.length - 1) - 6}" y="${y(last.score) - 10}" text-anchor="end" class="lbl">${fmt1(last.score)}</text><text x="${L}" y="${H - 8}" class="ax">Bài cũ</text><text x="${W - R}" y="${H - 8}" class="ax" text-anchor="end">Bài mới nhất</text></svg><div class="tip" hidden></div></div>`;
  }
  function bindChart(root) {
    root.querySelectorAll('.chart').forEach(ch => { const tip = ch.querySelector('.tip'); ch.querySelectorAll('.pt').forEach(p => { const sh = (e) => { tip.hidden = false; tip.textContent = p.dataset.tip; const r = ch.getBoundingClientRect(), c = p.querySelector('.dot').getBoundingClientRect(); tip.style.left = (c.left - r.left) + 'px'; tip.style.top = (c.top - r.top - 36) + 'px'; }; p.addEventListener('pointerenter', sh); p.addEventListener('pointerdown', sh); p.addEventListener('pointerleave', () => tip.hidden = true); }); });
  }
  function dashboardHTML() {
    const lessons = Store.allLessons(); const done = lessons.filter(l => S().lessons[l.id] && S().lessons[l.id].done).length;
    const subs = MH.subjects.filter(s => lessons.some(l => l.s === s.id));
    const weak = Store.weakTopics().slice(0, 8);
    const openWrong = Object.values(S().wrong).filter(w => !w.fixed).length;
    return `
      <div class="kpis"><div class="kpi"><b>${Store.balance()}</b><span>⭐ Ngôi sao</span></div><div class="kpi"><b>${done}/${lessons.length}</b><span>📘 Bài đã hoàn thành</span></div><div class="kpi"><b>${S().tests.length}</b><span>📝 Bài kiểm tra</span></div><div class="kpi"><b>${Object.keys(S().badges).length}/${MH.badges.length}</b><span>🏅 Huy hiệu</span></div></div>
      <div class="card"><h2>📊 Tiến độ & điểm trung bình từng môn</h2>${subs.map(s => { const p = subjectProgress(s.id), a = avgScore(s.id); return `<div class="prow"><span class="pname">${s.icon} ${s.name}</span><div class="bar"><i style="width:${p.pct}%"></i></div><span class="small">${p.done}/${p.total} bài · TB: <b>${a === null ? '–' : fmt1(a)}</b></span></div>`; }).join('')}
      ${MH.subjects.filter(s => s.status !== 'ready' && !subs.includes(s)).map(s => `<div class="prow muted"><span class="pname">${s.icon} ${s.name}</span><span class="small">Chưa có nội dung</span></div>`).join('')}</div>
      <div class="card"><h2>📈 Điểm số theo thời gian</h2>${scoreChart(S().tests)}</div>
      <div class="grid2"><div class="card"><h2>🌱 Kiến thức còn yếu</h2>${weak.length ? `<ul class="nice">${weak.map(w => `<li>${esc(Store.subjectName(w.s))} · ${esc(Store.lessonTitle(w.t))} – đúng ${Math.round(w.acc * 100)}%</li>`).join('')}</ul>` : '<p class="muted">Chưa có (cần làm ít nhất 3 câu mỗi bài để đánh giá).</p>'}</div>
      <div class="card"><h2>🏅 Huy hiệu đã đạt</h2>${Object.keys(S().badges).length ? MH.badges.filter(b => S().badges[b.id]).map(b => `<span class="key-chip">${b.icon} ${esc(b.name)}</span>`).join(' ') : '<p class="muted">Chưa có – cố lên nhé!</p>'}<p><a href="#/wrong">📒 Sổ tay câu sai: ${openWrong} câu cần ôn ›</a></p></div></div>
      <div class="card"><h2>🗂️ Lịch sử làm bài kiểm tra</h2>${S().tests.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Ngày</th><th>Môn</th><th>Chế độ</th><th>Điểm</th><th>Đúng</th><th>Thời gian</th><th></th></tr></thead><tbody>${S().tests.slice().reverse().map(t => `<tr><td>${dfmt(t.date)}</td><td>${esc(Store.subjectName(t.s))}</td><td>${{ quick: 'Luyện nhanh', topic: 'Chuyên đề', semester: 'Thi thử HK I', lesson: 'Kiểm tra bài học' }[t.mode] || t.mode}</td><td><b>${fmt1(t.score)}</b></td><td>${t.correct}/${t.auto}</td><td>${mmss(t.duration)}</td><td><a href="#/result/${t.id}">Xem</a></td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">Chưa có bài kiểm tra nào.</p>'}</div>`;
  }
  function viewProgress() { setNav('progress'); const pg = page('📈 Tiến độ học tập', null, dashboardHTML()); bindChart(pg); }

  // ================= GÓC CỦA MẸ =================
  async function parentGate() {
    if (Date.now() < parentUntil) return true;
    if (!S().settings.pin) {
      const pin = await askPin('Lần đầu vào Góc của mẹ: mẹ đặt mã PIN 4 số (để bé không vô tình chỉnh sửa).');
      if (!pin) return false; const again = await askPin('Nhập lại mã PIN để xác nhận.');
      if (pin !== again) { await modal('<p>Hai lần nhập không khớp. Mẹ thử lại nhé.</p>'); return false; }
      S().settings.pin = pin; Store.save(); parentUntil = Date.now() + 15 * 60e3; return true;
    }
    const pin = await askPin('Nhập mã PIN của mẹ');
    if (pin === S().settings.pin) { parentUntil = Date.now() + 15 * 60e3; return true; }
    if (pin !== null) await modal('<p>Mã PIN chưa đúng.</p><p class="small muted">Quên mã PIN? Xem mục “Quên mã PIN” trong Hướng dẫn.</p>');
    return false;
  }
  function askPin(text) {
    return new Promise(res => {
      let v = '';
      modal(`<p>${text}</p><div class="pin-dots"><i></i><i></i><i></i><i></i></div><div class="keypad pinpad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map(k => k ? `<button class="key" data-k="${k}">${k}</button>` : '<span></span>').join('')}</div>`, {
        buttons: [{ label: 'Hủy', value: null }],
        onOpen: (m) => {
          const dots = m.querySelectorAll('.pin-dots i');
          m.querySelectorAll('.pinpad .key').forEach(b => b.onclick = () => {
            const k = b.dataset.k; if (k === '⌫') v = v.slice(0, -1); else if (v.length < 4) v += k;
            dots.forEach((d, i) => d.classList.toggle('on', i < v.length));
            if (v.length === 4) { setTimeout(() => { m.remove(); res(v); }, 150); }
          });
        },
      }).then(r => { if (r === null || r === 0) res(null); });
    });
  }
  const PTABS = [['tong-quan', '📊 Tổng quan'], ['cham-bai', '📝 Chấm bài'], ['lich-thi', '🗓️ Lịch thi'], ['loi-nhan', '💌 Lời nhắn'], ['phan-thuong', '🎀 Phần thưởng'], ['cau-hoi', '❓ Câu hỏi'], ['kien-thuc', '📚 Kiến thức'], ['du-lieu', '💾 Dữ liệu'], ['cai-dat', '⚙️ Cài đặt']];
  async function viewParent(tab) {
    setNav('');
    if (!(await parentGate())) return go('#/');
    tab = tab || 'tong-quan';
    const pendingE = S().essays.filter(e => e.status === 'pending').length;
    const pg = page(Store.profile().isMH ? '👩 Góc của mẹ Thương' : `👪 Góc phụ huynh của ${esc(Store.profile().name)}`, '#/', `<div class="ptabs">${PTABS.map(([k, n]) => `<a class="${k === tab ? 'on' : ''}" href="#/parent/${k}">${n}${k === 'cham-bai' && pendingE ? ` <b class="dot">${pendingE}</b>` : ''}</a>`).join('')}</div><div class="pbody"></div>`);
    const B = pg.querySelector('.pbody');
    ({ 'tong-quan': pOverview, 'cham-bai': pGrade, 'lich-thi': pExams, 'loi-nhan': pMessages, 'phan-thuong': pRewards, 'cau-hoi': pQuestions, 'kien-thuc': pKnowledge, 'du-lieu': pData, 'cai-dat': pSettings }[tab] || pOverview)(B);
  }
  function pOverview(B) {
    const recent = S().stars.log.slice(-8).reverse();
    B.innerHTML = dashboardHTML() + `<div class="card"><h2>⭐ Hoạt động gần đây</h2>${recent.length ? `<ul class="nice">${recent.map(r => `<li>${dfmt(r.at)} – ${esc(r.reason)} (+${r.n})</li>`).join('')}</ul>` : '<p class="muted">Chưa có hoạt động.</p>'}<p class="small">Số ngày đã học: <b>${Object.keys(S().activity).length}</b></p></div>`;
    bindChart(B);
  }
  function pGrade(B) {
    const list = S().essays.slice().reverse();
    B.innerHTML = `<div class="card small">Bài tự luận và bài viết văn <b>không được chấm tự động</b> (hệ thống chưa đủ tin cậy để chấm văn). Mẹ đọc, đánh giá theo tiêu chí và gửi lời nhận xét – con sẽ thấy ở Bước 6 của bài học.</div>`;
    if (!list.length) B.appendChild($(`<p class="muted">Chưa có bài viết nào.</p>`));
    list.forEach(e => {
      const c = $(`<div class="card essay-card ${e.status}"><div class="small muted">${dfmt(e.date)} · ${e.status === 'pending' ? '⏳ Chờ chấm' : '✅ Đã nhận xét'}</div><p><b>Đề:</b> ${esc(e.q)}</p><div class="essay-t">${esc(e.text || '(trống)').replace(/\n/g, '<br>')}</div>
        ${e.rubric ? `<p class="small"><b>Con tự đánh giá:</b></p><ul class="small">${e.rubric.map((r, i) => `<li>${e.self && e.self[i] ? '☑' : '☐'} ${esc(r)}</li>`).join('')}</ul>` : ''}
        <label>Mức đánh giá <select class="lvl"><option>Hoàn thành tốt</option><option>Hoàn thành</option><option>Cần cố gắng thêm</option></select></label>
        <label>Lời nhận xét của mẹ<textarea rows="3" class="cmt" placeholder="Ví dụ: Con dùng hình ảnh so sánh rất hay! Lần sau con thêm phần kết bài nhé.">${esc(e.comment || '')}</textarea></label>
        <label>Thưởng sao <select class="st"><option value="0">0</option><option value="3" selected>3</option><option value="5">5</option><option value="10">10</option></select></label>
        <div class="q-actions"><button class="btn primary">Gửi nhận xét</button></div></div>`);
      if (e.level) c.querySelector('.lvl').value = e.level;
      c.querySelector('button').onclick = () => { const first = e.status !== 'graded'; e.status = 'graded'; e.level = c.querySelector('.lvl').value; e.comment = c.querySelector('.cmt').value.trim(); e.gradedAt = Date.now(); Store.save(); const st = +c.querySelector('.st').value; if (first && st) Store.addStars(st, 'Mẹ khen bài viết'); afterAward(); toast('Đã gửi nhận xét cho con 💌'); viewParent('cham-bai'); };
      B.appendChild(c);
    });
  }
  function pExams(B) {
    B.innerHTML = `<div class="card"><h2>🗓️ Lịch thi cuối học kỳ I</h2><p class="small">Nhập ngày thi thực tế của từng môn. Lộ trình 4 tuần sẽ tự điều chỉnh: môn thi trước được ưu tiên, không xếp bài sau ngày thi, ngày trước kỳ thi có bài thi thử.</p>
      ${['toan', 'tv', 'kh', 'lsdl', 'cn', 'ta', 'tin', 'dd'].map(s => `<label class="row-l"><span>${Store.subjectName(s)}</span><input type="date" data-s="${s}" value="${esc(S().exams[s] || '')}"></label>`).join('')}
      <h2 style="margin-top:18px">⏳ Hạn ôn xong lượt 1</h2><p class="small">Ngày mẹ muốn con ôn hết các bài một lượt (trước ngày thi). Sau hạn này, lộ trình chuyển sang ôn lượt 2: luyện lại những bài con còn yếu nhất cho đến ngày thi. Để trống nếu không cần.</p>
      ${['toan', 'tv'].map(s => `<label class="row-l"><span>${Store.subjectName(s)}</span><input type="date" data-d="${s}" value="${esc((S().deadlines || {})[s] || '')}"></label>`).join('')}
      <label class="row-l"><span>Bắt đầu lộ trình từ ngày</span><input type="date" class="start" value="${Store.todayStr()}"></label>
      <div class="q-actions"><button class="btn primary">Lưu & tạo lại lộ trình</button></div></div>`;
    B.querySelector('button').onclick = () => { B.querySelectorAll('input[data-s]').forEach(i => { if (i.value) S().exams[i.dataset.s] = i.value; else delete S().exams[i.dataset.s]; }); S().deadlines = S().deadlines || {}; B.querySelectorAll('input[data-d]').forEach(i => { if (i.value) S().deadlines[i.dataset.d] = i.value; else delete S().deadlines[i.dataset.d]; }); Store.save(); buildPlan(B.querySelector('.start').value || Store.todayStr()); toast('Đã cập nhật lộ trình ✔'); go('#/plan'); };
  }
  function pMessages(B) {
    B.innerHTML = `<div class="card"><h2>💌 Lời nhắn trong Hộp quà</h2><p class="small">Mỗi lần con hoàn thành bài kiểm tra sẽ được mở một hộp quà chứa ngẫu nhiên một lời nhắn dưới đây.</p><div class="mlist"></div>
      <label>Thêm lời nhắn mới<textarea rows="2" class="newm" placeholder="Viết lời yêu thương của mẹ…"></textarea></label><div class="q-actions"><button class="btn primary add">Thêm</button><button class="btn reset">Khôi phục lời nhắn mặc định</button></div></div>`;
    const L = B.querySelector('.mlist');
    S().messages.forEach((m, i) => { const r = $(`<div class="mrow"><textarea rows="2">${esc(m.text)}</textarea><button class="btn small">Xóa</button></div>`); r.querySelector('textarea').onchange = (e) => { m.text = e.target.value.trim(); Store.save(); toast('Đã lưu'); }; r.querySelector('button').onclick = () => { S().messages.splice(i, 1); Store.save(); pMessages(B); }; L.appendChild(r); });
    B.querySelector('.add').onclick = () => { const v = B.querySelector('.newm').value.trim(); if (!v) return; S().messages.push({ id: 'm' + Date.now(), text: v }); Store.save(); pMessages(B); };
    B.querySelector('.reset').onclick = () => { S().messages = MH.defaultMessages.map((t, i) => ({ id: 'm' + i, text: t })); Store.save(); pMessages(B); };
  }
  function pRewards(B) {
    const req = S().redeemed.slice().reverse();
    B.innerHTML = `<div class="card"><h2>🎀 Phần thưởng đổi bằng sao</h2><div class="rlist"></div><div class="row2"><input class="rt" placeholder="Tên phần thưởng (VD: Đi ăn kem cùng mẹ)"><input class="rc" type="number" min="1" placeholder="Số sao"></div><div class="q-actions"><button class="btn primary add">Thêm phần thưởng</button></div></div>
      <div class="card"><h2>📬 Yêu cầu đổi quà của con</h2>${req.length ? '' : '<p class="muted">Chưa có yêu cầu.</p>'}<div class="req"></div></div>
      <div class="card"><h2>⭐ Tặng sao bất ngờ</h2><p class="small">Khen con khi con chăm chỉ ngoài ứng dụng (đọc sách, giúp việc nhà…).</p><div class="row2"><input class="gr" placeholder="Lí do"><input class="gn" type="number" min="1" value="5"></div><div class="q-actions"><button class="btn mint gift">Tặng sao</button></div></div>`;
    const L = B.querySelector('.rlist');
    S().rewards.forEach((r, i) => { const e = $(`<div class="mrow"><input value="${esc(r.title)}"><input type="number" value="${r.cost}" style="max-width:90px"><button class="btn small">Xóa</button></div>`); const [t, c] = e.querySelectorAll('input'); t.onchange = () => { r.title = t.value; Store.save(); }; c.onchange = () => { r.cost = Math.max(1, +c.value || 1); Store.save(); }; e.querySelector('button').onclick = () => { S().rewards.splice(i, 1); Store.save(); pRewards(B); }; L.appendChild(e); });
    B.querySelector('.add').onclick = () => { const t = B.querySelector('.rt').value.trim(), c = +B.querySelector('.rc').value; if (!t || !c) return toast('Nhập tên và số sao'); S().rewards.push({ id: 'r' + Date.now(), title: t, cost: c }); Store.save(); pRewards(B); };
    const R = B.querySelector('.req');
    req.forEach(x => { const e = $(`<div class="mrow"><span>${dfmt(x.date)} – ${esc(x.title)} (${x.cost} ⭐)</span>${x.status === 'cho' ? '<button class="btn small primary">Đã trao quà</button>' : '<span class="pill">Đã trao</span>'}</div>`); const b = e.querySelector('button'); if (b) b.onclick = () => { x.status = 'xong'; Store.save(); pRewards(B); }; R.appendChild(e); });
    B.querySelector('.gift').onclick = () => { const n = +B.querySelector('.gn').value; if (n > 0) { Store.addStars(n, 'Mẹ tặng: ' + (B.querySelector('.gr').value || 'con thật đáng yêu')); afterAward(); toast(`Đã tặng ${n} sao ⭐`); } };
  }
  function pQuestions(B) {
    const subs = MH.subjects;
    B.innerHTML = `<div class="card"><h2>❓ Tạo câu hỏi mới</h2>
      <div class="row2"><label>Môn <select class="qs">${subs.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}</select></label><label>Bài học <select class="ql"></select></label></div>
      <div class="row2"><label>Dạng <select class="qt"><option value="mcq">Trắc nghiệm 4 đáp án</option><option value="tf">Đúng / Sai</option><option value="number">Tính toán – nhập số</option><option value="fill">Điền vào chỗ trống (1 ô)</option><option value="essay">Tự luận</option></select></label>
      <label>Mức độ <select class="qv"><option value="1">Nhận biết</option><option value="2">Kết nối</option><option value="3">Vận dụng</option></select></label></div>
      <label>Câu hỏi (dạng điền: dùng ___ cho chỗ trống)<textarea rows="2" class="qq"></textarea></label>
      <div class="qopts"></div>
      <label>Lời giải / giải thích<textarea rows="2" class="qe"></textarea></label>
      <div class="q-actions"><button class="btn primary save">Lưu câu hỏi</button></div></div>
      <div class="card"><h2>Câu hỏi mẹ đã tạo (${S().custom.questions.length})</h2><div class="cq"></div></div>`;
    const qs = B.querySelector('.qs'), ql = B.querySelector('.ql'), qt = B.querySelector('.qt'), qo = B.querySelector('.qopts');
    const fillL = () => { const ls = Store.allLessons().filter(l => l.s === qs.value); ql.innerHTML = ls.length ? ls.map(l => `<option value="${l.qTopic || l.id}">${esc(l.title)}</option>`).join('') : `<option value="${qs.value}-chung">(Chưa có bài – câu hỏi chung của môn)</option>`; };
    const fillO = () => {
      const t = qt.value;
      qo.innerHTML = t === 'mcq' ? `<label>Đáp án ĐÚNG<input class="o0"></label><label>Đáp án sai 1<input class="o1"></label><label>Đáp án sai 2<input class="o2"></label><label>Đáp án sai 3<input class="o3"></label>` :
        t === 'tf' ? `<label>Đáp án <select class="tfv"><option value="1">Đúng</option><option value="0">Sai</option></select></label>` :
        t === 'number' ? `<div class="row2"><label>Kết quả đúng (dùng dấu phẩy cho số thập phân)<input class="na"></label><label>Đơn vị (nếu có)<input class="nu"></label></div>` :
        t === 'fill' ? `<label>Từ/số đúng cho chỗ trống<input class="fa"></label>` : `<label>Tiêu chí tự đánh giá (mỗi dòng một tiêu chí)<textarea rows="3" class="ru"></textarea></label>`;
    };
    qs.onchange = fillL; qt.onchange = fillO; fillL(); fillO();
    B.querySelector('.save').onclick = () => {
      const t = qt.value, text = B.querySelector('.qq').value.trim(); if (!text) return toast('Mẹ nhập nội dung câu hỏi nhé');
      const q = { id: 'me-' + Date.now(), s: qs.value, t: ql.value, lv: +B.querySelector('.qv').value, type: t, q: text, exp: B.querySelector('.qe').value.trim(), byParent: true };
      const v = (c) => (B.querySelector(c) || {}).value?.trim() || '';
      if (t === 'mcq') { q.opts = ['.o0', '.o1', '.o2', '.o3'].map(v); q.ans = 0; if (q.opts.some(x => !x) || new Set(q.opts).size < 4) return toast('Cần đủ 4 đáp án khác nhau'); }
      if (t === 'tf') q.ans = v('.tfv') === '1';
      if (t === 'number') { q.ans = v('.na'); q.unit = v('.nu') || undefined; if (QR.parseNum(q.ans) === null) return toast('Kết quả phải là số'); }
      if (t === 'fill') { if (!text.includes('___')) return toast('Câu điền cần có ___'); q.ans = [v('.fa')]; if (!q.ans[0]) return toast('Nhập đáp án'); }
      if (t === 'essay') q.rubric = v('.ru').split('\n').map(x => x.trim()).filter(Boolean);
      S().custom.questions.push(q); Store.save(); toast('Đã lưu câu hỏi ✔'); pQuestions(B);
    };
    const CQ = B.querySelector('.cq');
    S().custom.questions.slice().reverse().forEach(q => { const e = $(`<div class="mrow"><span><b>${esc(Store.subjectName(q.s))}</b> · ${esc(q.q).slice(0, 90)}</span><button class="btn small">Xóa</button></div>`); e.querySelector('button').onclick = () => { S().custom.questions = S().custom.questions.filter(x => x.id !== q.id); Store.save(); pQuestions(B); }; CQ.appendChild(e); });
  }
  function pKnowledge(B) {
    B.innerHTML = `<div class="card"><h2>📚 Nhập kiến thức bài học</h2><p class="small">Dùng cho Khoa học, Lịch sử – Địa lí, Công nghệ (theo đúng SGK con đang học), các môn bổ sung sau, hoặc học kỳ II. Bài mới sẽ có đủ 6 bước học; câu hỏi tạo ở mục “Câu hỏi”.</p>
      <div class="row2"><label>Môn <select class="ks">${MH.subjects.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}</select></label><label>Số bài (nếu có) <input class="kn" type="number" min="1" placeholder="VD: 9"></label></div>
      <label>Tên bài (ghi đúng như SGK)<input class="kt" placeholder="VD: Bài 9. …"></label>
      <label>Bước 1 – Kiến thức chính (ngắn gọn, mỗi ý một dòng)<textarea rows="5" class="ke"></textarea></label>
      <label>Bước 2 – Từ khóa ghi nhớ (cách nhau bằng dấu phẩy)<input class="kk"></label>
      <label>Bước 3 – Ví dụ (mỗi dòng: câu hỏi | bước 1; bước 2 | kết quả)<textarea rows="3" class="kx"></textarea></label>
      <label>Flashcard (mỗi dòng: mặt trước | mặt sau)<textarea rows="4" class="kc"></textarea></label>
      <div class="q-actions"><button class="btn primary save">Lưu bài học</button></div></div>
      <div class="card"><h2>Bài học mẹ đã nhập (${S().custom.lessons.length})</h2><div class="cl"></div></div>
      <div class="card small">💡 Có thể nhập nhanh cả bộ bài học và câu hỏi bằng <b>gói dữ liệu (.json)</b> ở mục “Dữ liệu”. Cấu trúc gói được mô tả trong tệp <code>docs/HUONG-DAN.md</code>.</div>`;
    const v = (c) => B.querySelector(c).value.trim();
    B.querySelector('.save').onclick = () => {
      const title = v('.kt'); if (!title) return toast('Mẹ nhập tên bài nhé');
      const sid = v('.ks'); const id = 'me-' + sid + '-' + Date.now();
      const lines = (s) => s.split('\n').map(x => x.trim()).filter(Boolean);
      const l = { id, s: sid, slot: v('.kn') ? Number(v('.kn')) : undefined, title, icon: (MH.subjects.find(x => x.id === sid) || {}).icon, explore: v('.ke'), keys: v('.kk').split(',').map(x => x.trim()).filter(Boolean), remember: { keys: v('.kk').split(',').map(x => x.trim()).filter(Boolean) },
        examples: lines(v('.kx')).map(x => { const [q, st, a] = x.split('|').map(y => (y || '').trim()); return { q, steps: (st || '').split(';').map(y => y.trim()).filter(Boolean), a: a || '' }; }),
        cards: lines(v('.kc')).map(x => x.split('|').map(y => y.trim())).filter(x => x.length >= 2 && x[0] && x[1]).map(x => [x[0], x[1]]), qTopic: id };
      S().custom.lessons.push(l); Store.save(); toast('Đã lưu bài học ✔'); pKnowledge(B);
    };
    const CL = B.querySelector('.cl');
    S().custom.lessons.forEach(l => { const e = $(`<div class="mrow"><span><b>${esc(Store.subjectName(l.s))}</b> · ${esc(l.title)}</span><a class="btn small" href="#/lesson/${l.id}/1">Xem</a><button class="btn small">Xóa</button></div>`); e.querySelector('button').onclick = () => { S().custom.lessons = S().custom.lessons.filter(x => x.id !== l.id); Store.save(); pKnowledge(B); }; CL.appendChild(e); });
  }
  function pData(B) {
    B.innerHTML = `<div class="card"><h2>💾 Sao lưu & khôi phục</h2><p class="small">Toàn bộ dữ liệu (điểm, lịch sử, sao, huy hiệu, lời nhắn, câu hỏi mẹ tạo) chỉ lưu trên thiết bị này. Mẹ nên xuất bản sao lưu mỗi tuần.</p>
      <div class="q-actions"><button class="btn primary exp">⬇️ Xuất dữ liệu sao lưu</button><button class="btn cpy">📋 Sao chép dữ liệu</button><label class="btn imp">⬆️ Nhập tệp sao lưu / gói dữ liệu<input type="file" accept=".json,application/json" hidden></label></div><p class="small muted">Nếu trình duyệt không cho tải tệp, bấm “Sao chép dữ liệu” rồi dán vào Ghi chú / email để lưu.</p></div>
      <div class="card"><h2>📊 Xuất Excel kết quả học</h2><p class="small">Tạo tệp Excel ngay trên máy này (3 trang: Tổng quan, Bài học, Thi thử) của <b>${esc(Store.profile().name)}</b>. Ứng dụng <b>không tự gửi</b> tệp đi đâu: bố mẹ tự lưu tệp rồi tải lên Google Drive, hoặc bấm “Chia sẻ” và chọn ứng dụng Google Drive.</p><div class="q-actions"><button class="btn primary xls">📊 Tải tệp Excel</button>${navigator.canShare ? '<button class="btn shr">📤 Chia sẻ tệp Excel (Drive, Zalo…)</button>' : ''}</div></div>
      <div class="card"><h2>🔒 Quyền riêng tư</h2><ul class="small nice"><li>Không cần tài khoản hay mật khẩu. Ứng dụng chỉ lưu <b>tên gọi</b> của bé để phân biệt hồ sơ; không thu thập ngày sinh, trường lớp, email hay vị trí.</li><li>Không gửi dữ liệu ra Internet, không quảng cáo, không công cụ theo dõi.</li><li>Dữ liệu nằm trong bộ nhớ trình duyệt của thiết bị; xóa dữ liệu trang web sẽ xóa tiến độ – hãy sao lưu.</li></ul></div>
      <div class="card"><h2>⚠️ Xóa toàn bộ dữ liệu</h2><button class="btn danger wipe">Xóa và bắt đầu lại</button></div>`;
    B.querySelector('.exp').onclick = () => download(new Blob([Store.exportData()], { type: 'application/json' }), `${Store.profile().isMH ? 'minh-ha' : slug(Store.profile().name)}-sao-luu-${Store.todayStr()}.json`);
    const xlsName = () => `ket-qua-hoc-${slug(Store.profile().name)}-${Store.todayStr()}.xlsx`;
    B.querySelector('.xls').onclick = () => { download(XLSX.build(reportSheets()), xlsName()); toast('Đã tạo tệp Excel ✔'); };
    const sh = B.querySelector('.shr'); if (sh) sh.onclick = async () => { const f = new File([XLSX.build(reportSheets())], xlsName(), { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }); if (navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: xlsName() }); } catch (e) { } } else { download(f, f.name); } };
    B.querySelector('.cpy').onclick = async () => { try { await navigator.clipboard.writeText(Store.exportData()); toast('Đã sao chép dữ liệu ✔'); } catch (e) { modal('<p>Không sao chép được trên thiết bị này. Mẹ hãy dùng nút “Xuất dữ liệu sao lưu”.</p>'); } };
    B.querySelector('.imp input').onchange = (e) => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { try { const k = Store.importData(r.result); if (k === 'backup') toast('Đã khôi phục dữ liệu ✔'); else { const [, a, b] = k.split(':'); toast(`Đã nhập ${a} bài học, ${b} câu hỏi ✔`); } header(); } catch (err) { modal(`<p>Không nhập được tệp: ${esc(err.message)}</p>`); } }; r.readAsText(f); };
    B.querySelector('.wipe').onclick = async () => { if (await modal('<p>Xóa <b>toàn bộ</b> tiến độ, điểm, sao và dữ liệu mẹ đã nhập? Không thể hoàn tác.</p>', { buttons: [{ label: 'Hủy', value: false }, { label: 'Xóa hết', cls: 'danger', value: true }] })) { Store.reset(); parentUntil = 0; header(); go('#/'); } };
  }
  function pSettings(B) {
    const st = S().settings;
    B.innerHTML = `<div class="card"><h2>⚙️ Cài đặt</h2><label class="sw"><input type="checkbox" class="snd" ${st.sound ? 'checked' : ''}> Âm thanh</label><label class="sw"><input type="checkbox" class="mot" ${st.motion ? 'checked' : ''}> Hiệu ứng chuyển động (pháo giấy…)</label>
      <div class="q-actions"><button class="btn pin">Đổi mã PIN</button><button class="btn lock">Khóa Góc của mẹ ngay</button></div><p class="small muted">Phiên bản ${MH.APP_VERSION}</p></div>`;
    B.querySelector('.snd').onchange = (e) => { st.sound = e.target.checked; Store.save(); header(); };
    B.querySelector('.mot').onchange = (e) => { st.motion = e.target.checked; Store.save(); header(); };
    B.querySelector('.pin').onclick = async () => { const p = await askPin('Nhập mã PIN mới'); if (!p) return; const p2 = await askPin('Nhập lại mã PIN mới'); if (p === p2) { st.pin = p; Store.save(); toast('Đã đổi mã PIN'); } else modal('<p>Không khớp, chưa đổi.</p>'); };
    B.querySelector('.lock').onclick = () => { parentUntil = 0; go('#/'); };
  }

  // ================= HƯỚNG DẪN =================
  function viewHelp() {
    setNav('');
    page('❔ Hướng dẫn sử dụng', '#/', `<div class="card"><h2>📲 Cài lên màn hình chính iPad</h2><ol class="nice"><li>Mở ứng dụng bằng <b>Safari</b>.</li><li>Chạm nút <b>Chia sẻ</b> (hình vuông có mũi tên lên).</li><li>Chọn <b>“Thêm vào MH chính”</b> → <b>Thêm</b>.</li><li>Mở ứng dụng từ biểu tượng Cú Bông. Sau lần mở đầu tiên (có mạng), ứng dụng chạy được khi <b>không có Internet</b>.</li></ol></div>
      <div class="card"><h2>🧭 Cách học mỗi ngày</h2><ol class="nice"><li>Xem <b>Nhiệm vụ hôm nay</b> ở trang chủ và bấm <b>Học</b>.</li><li>Mỗi bài có 6 bước: Khám phá → Ghi nhớ → Ví dụ → Luyện tập → Kiểm tra → Ôn câu sai.</li><li>Làm xong bài kiểm tra được mở <b>Hộp quà của mẹ</b> 🎁.</li><li>Cuối tuần ôn <b>Flashcard</b> và <b>Sổ tay câu sai</b>.</li></ol></div>
      <div class="card"><h2>👩 Dành cho mẹ</h2><ul class="nice"><li>Bấm biểu tượng 👩 ở góc trên để vào <b>Góc của mẹ</b> (cần mã PIN).</li><li>Nhập <b>lịch thi</b> để lộ trình 4 tuần khớp thực tế.</li><li>Chấm bài viết, thêm lời nhắn yêu thương, phần thưởng, câu hỏi và kiến thức mới.</li><li>Xuất <b>bản sao lưu</b> hằng tuần.</li><li><b>Quên mã PIN:</b> trong Safari, mở lại trang với địa chỉ kết thúc bằng <code>#/reset-pin</code>, xác nhận bằng phép tính dành cho người lớn.</li></ul></div>`);
  }
  async function resetPin() {
    const a = 17 + Math.floor(Math.random() * 20), b = 13 + Math.floor(Math.random() * 20);
    const ok = await new Promise(res => modal(`<p>Đặt lại mã PIN – xác nhận người lớn: ${a} × ${b} = ?</p><input class="rp" inputmode="numeric" style="font-size:22px;width:140px">`, { buttons: [{ label: 'Hủy', value: false }, { label: 'Xác nhận', cls: 'primary', value: true }], onOpen: (m) => { m.querySelector('.btn.primary').addEventListener('click', () => res(+m.querySelector('.rp').value === a * b), { capture: true }); m.querySelector('.btn:not(.primary)').addEventListener('click', () => res(false), { capture: true }); } }));
    if (ok) { S().settings.pin = null; Store.save(); toast('Đã xóa mã PIN. Mẹ vào Góc của mẹ để đặt mã mới.'); } else toast('Chưa đặt lại mã PIN.');
    go('#/');
  }

  // ================= CHỌN BÉ =================
  function viewWho() {
    setNav('');
    const others = Store.profiles().filter(p => p.id !== 'mh');
    const pg = page('🧒 Ai đang học?', Store.hasProfile() ? '#/' : null, `
      <div class="card center who">${owlSVG('happy', 90)}<h2>Con là Minh Hạ hay bé khác?</h2>
        <div class="q-actions" style="justify-content:center"><button class="btn primary big who-mh">🌸 Con là Minh Hạ</button><button class="btn big who-other">🧒 Bé khác</button></div>
        ${others.length ? `<p class="small muted">Các bạn đã học trên máy này:</p><div class="q-actions who-list" style="justify-content:center">${others.map(p => `<button class="btn who-p" data-id="${esc(p.id)}">${esc(p.name)}</button>`).join('')}</div>` : ''}
        <form class="who-form" hidden><p><b>Con tên là gì?</b></p><input class="who-name" maxlength="30" autocomplete="off" placeholder="Nhập tên gọi của con (ví dụ: Bảo An)" style="font-size:20px;padding:10px;border-radius:12px;border:2px solid var(--line);width:min(360px,90%)">
          <p class="small muted">Chỉ cần tên gọi, không cần họ, ngày sinh hay mật khẩu. Tiến độ của mỗi bạn lưu riêng trên máy này.</p><button class="btn primary big" type="submit">Bắt đầu học ›</button></form>
      </div>`);
    const startAs = (fn) => { try { fn(); parentUntil = 0; S().plan = null; header(); go('#/'); } catch (e) { toast(e.message); } };
    pg.querySelector('.who-mh').onclick = () => startAs(() => Store.useProfile('mh'));
    pg.querySelectorAll('.who-p').forEach(b => b.onclick = () => startAs(() => Store.useProfile(b.dataset.id)));
    const f = pg.querySelector('.who-form');
    pg.querySelector('.who-other').onclick = () => { f.hidden = false; f.querySelector('input').focus(); };
    f.onsubmit = (e) => { e.preventDefault(); startAs(() => Store.addProfile(f.querySelector('.who-name').value)); };
  }

  // ================= BÁO CÁO EXCEL =================
  const slug = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase() || 'be';
  function download(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); }
  function reportSheets() {
    const name = Store.profile().name, now = new Date();
    const dstr = (ts) => ts ? new Date(ts).toLocaleString('vi-VN') : '';
    const pct = (c, w) => c + w ? Math.round(c / (c + w) * 100) : '';
    const stats = {}; Store.topicStats().forEach(x => stats[x.t] = x);
    const subs = MH.subjects.filter(s => Store.allLessons().some(l => l.s === s.id));
    const modeName = { quick: 'Luyện nhanh', topic: 'Kiểm tra chuyên đề', semester: 'Thi thử học kỳ I' };
    const tong = [['Mục', 'Giá trị'], ['Tên bé', name], ['Ngày xuất', now.toLocaleString('vi-VN')], ['Ngôi sao hiện có', Store.balance()], ['Số ngày đã học', Object.keys(S().activity).length], ['Số bài kiểm tra đã làm', S().tests.length], ['Huy hiệu', Object.keys(S().badges).map(k => (MH.badges.find(b => b.id === k) || {}).name).filter(Boolean).join(', ')], [],
      ['Môn', 'Bài đã hoàn thành', 'Tổng số bài', 'Câu trả lời đúng', 'Câu trả lời sai', 'Tỉ lệ đúng (%)', 'Điểm TB bài kiểm tra (thang 10)', 'Số bài kiểm tra']];
    subs.forEach(s => { let c = 0, w = 0; Store.topicStats().filter(x => x.s === s.id).forEach(x => { c += x.c; w += x.w; }); const ts = S().tests.filter(t => t.s === s.id && t.auto); const ls = Store.allLessons().filter(l => l.s === s.id);
      tong.push([s.name, ls.filter(l => S().lessons[l.id] && S().lessons[l.id].done).length, ls.length, c, w, pct(c, w), ts.length ? Math.round(ts.reduce((a, t) => a + t.score, 0) / ts.length * 10) / 10 : '', ts.length]); });
    const bai = [['Môn', 'Bài học', 'Số bước đã xong (/6)', 'Hoàn thành', 'Ngày hoàn thành', 'Câu đúng', 'Câu sai', 'Tỉ lệ đúng (%)']];
    subs.forEach(s => Store.allLessons().filter(l => l.s === s.id).forEach(l => { const st = S().lessons[l.id] || {}; const x = stats[l.qTopic || l.id] || { c: 0, w: 0 };
      bai.push([s.name, l.title, st.steps ? Object.keys(st.steps).length : 0, st.done ? 'Có' : 'Chưa', dstr(st.doneAt), x.c, x.w, pct(x.c, x.w)]); }));
    const thi = [['Ngày giờ', 'Môn', 'Hình thức', 'Điểm (thang 10)', 'Số câu đúng', 'Số câu chấm tự động', 'Bài tự luận', 'Thời gian làm (phút)']];
    S().tests.slice().sort((a, b) => a.date - b.date).forEach(t => thi.push([dstr(t.date), Store.subjectName(t.s), modeName[t.mode] || t.mode || '', t.auto ? t.score : '', t.correct ?? '', t.auto ?? '', t.essays || 0, t.duration ? Math.round(t.duration / 6) / 10 : '']));
    return [{ name: 'Tổng quan', rows: tong, widths: [26, 18, 12, 16, 16, 14, 24, 14] }, { name: 'Bài học', rows: bai, widths: [16, 60, 18, 12, 20, 10, 10, 14] }, { name: 'Thi thử', rows: thi, widths: [20, 16, 20, 14, 12, 18, 12, 18] }];
  }

  // ================= ROUTER =================
  function route() {
    const h = location.hash.slice(1) || '/'; const [path, qs] = h.split('?'); const p = path.split('/').filter(Boolean);
    header();
    if (!Store.hasProfile() && p[0] !== 'who' && p[0] !== 'help') return viewWho();
    try {
      switch (p[0]) {
        case 'who': return viewWho();
        case undefined: return viewHome();
        case 'learn': return viewLearn();
        case 'subject': return viewSubject(p[1]);
        case 'lesson': return viewLesson(p[1], p[2]);
        case 'exam': return viewExam(qs);
        case 'exam-run': return viewExamRun();
        case 'result': return viewResult(p[1]);
        case 'review': return viewReview();
        case 'cards': return viewCards(p[1]);
        case 'wrong': return viewWrong();
        case 'drill': return viewDrill(p[1]);
        case 'plan': return viewPlan();
        case 'badges': return viewBadges();
        case 'gift': return viewGift();
        case 'progress': return viewProgress();
        case 'parent': return viewParent(p[1]);
        case 'help': return viewHelp();
        case 'reset-pin': return resetPin();
        default: return viewHome();
      }
    } catch (e) { console.error(e); page('Ối!', '#/', `<div class="card"><p>Có lỗi nhỏ khi mở trang này. Con quay lại trang chủ nhé.</p><p class="small muted">${esc(e.message)}</p></div>`); }
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('DOMContentLoaded', () => {
    document.getElementById('soundBtn').onclick = () => { S().settings.sound = !S().settings.sound; Store.save(); header(); if (S().settings.sound) Sound.ok(); };
    route();
    if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
  });
  window.MHApp = { buildPlan, buildExam, route, reportSheets };
})();
