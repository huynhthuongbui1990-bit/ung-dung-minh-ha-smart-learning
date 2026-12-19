// Lưu trữ cục bộ (localStorage) – không gửi dữ liệu ra ngoài. Toàn bộ tiến độ nằm trên thiết bị.
// Nhiều bé: mỗi bé một hồ sơ riêng (chỉ lưu TÊN GỌI do bé/bố mẹ nhập). Minh Hạ giữ khóa lưu trữ cũ.
(function () {
  const BASE_KEY = 'mh-smart-learning-v1', PROF_KEY = 'mh-profiles';
  const MH_NAME = 'Minh Hạ';
  let reg;
  try { reg = JSON.parse(localStorage.getItem(PROF_KEY)); } catch (e) { reg = null; }
  if (!reg || !Array.isArray(reg.list)) reg = { current: localStorage.getItem(BASE_KEY) ? 'mh' : null, list: [] };
  const saveReg = () => { try { localStorage.setItem(PROF_KEY, JSON.stringify(reg)); } catch (e) { } };
  const keyFor = (id) => id === 'mh' ? BASE_KEY : BASE_KEY + '::' + id;
  const cleanName = (n) => String(n || '').replace(/[<>"'`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, 30);
  const curName = () => reg.current === 'mh' || !reg.current ? MH_NAME : ((reg.list.find(p => p.id === reg.current) || {}).name || 'Bé');
  let KEY = keyFor(reg.current || 'mh');
  const todayStr = (d = new Date()) => { const z = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; };
  const fresh = () => ({
    version: 1, createdAt: Date.now(),
    settings: { sound: true, motion: true, pin: null },
    stars: { earned: 0, spent: 0, log: [] },
    lessons: {}, answers: {}, wrong: {}, tests: [], essays: [], badges: {},
    gifts: { pending: 0, opened: [] },
    messages: (reg.current && reg.current !== 'mh' && MH.friendMessages ? MH.friendMessages.map(t => t.replace(/\{ten\}/g, curName())) : MH.defaultMessages).map((t, i) => ({ id: 'm' + i, text: t })),
    rewards: MH.defaultRewards.slice(), redeemed: [],
    exams: Object.assign({}, MH.defaultExams || {}), examsSeed: MH.examSource || null, deadlines: Object.assign({}, MH.defaultDeadlines || {}), deadlineSeed: MH.deadlineSource || null, plan: null, taskDone: {}, activity: {}, cards: {},
    custom: { lessons: [], questions: [] },
    brainstorm: {},
  });
  let S;
  function load() {
    try { S = JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch (e) { S = fresh(); }
    const f = fresh(); for (const k in f) if (S[k] === undefined) S[k] = f[k];
    // Lần đầu có lịch thi chính thức: điền sẵn những môn mẹ chưa nhập (không ghi đè ngày mẹ đã nhập)
    if (MH.examSource && S.examsSeed !== MH.examSource) {
      for (const k in (MH.defaultExams || {})) if (!S.exams[k]) S.exams[k] = MH.defaultExams[k];
      S.examsSeed = MH.examSource; S.plan = null;
    }
    if (MH.deadlineSource && S.deadlineSeed !== MH.deadlineSource) {
      for (const k in (MH.defaultDeadlines || {})) if (!S.deadlines[k]) S.deadlines[k] = MH.defaultDeadlines[k];
      S.deadlineSeed = MH.deadlineSource; S.plan = null;
    }
    return S;
  }
  function save() { if (!reg.current) return; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { alert('Không lưu được dữ liệu: bộ nhớ trình duyệt có thể đã đầy. Hãy xuất bản sao lưu trong Góc của mẹ.'); } }
  load();

  // ---------- nội dung tổng hợp (có thể mở rộng HK II bằng gói dữ liệu) ----------
  function allLessons() {
    const base = [
      ...MH.lessonsToan.map(l => ({ ...l, s: 'toan', qTopic: l.id })),
      ...MH.lessonsTV.map(l => ({ ...l, s: 'tv', qTopic: l.id })),
      ...MH.lessonsWriting.map(l => ({ ...l, s: 'tv' })),
      ...(MH.lessonsKhac || []).map(l => ({ ...l, qTopic: l.id })),
      ...(MH.lessonsTA || []).map(l => ({ ...l, qTopic: l.id })),
    ];
    return base.concat(S.custom.lessons.map(l => ({ ...l, custom: true })));
  }
  function allQuestions() { return MH.bankToan.concat(MH.bankTV, MH.bankKhac || [], MH.bankTA || [], S.custom.questions); }
  let _qIndex = null, _qLen = -1;
  function qById(id) { const all = allQuestions(); if (!_qIndex || _qLen !== all.length) { _qIndex = new Map(all.map(q => [q.id, q])); _qLen = all.length; } return _qIndex.get(id); }
  function lessonById(id) { return allLessons().find(l => l.id === id); }
  function lessonQuestions(l) {
    if (!l) return [];
    if (l.qids && l.qids.length) return l.qids.map(qById).filter(Boolean);
    const t = l.qTopic || l.id; return allQuestions().filter(q => q.t === t);
  }
  function topicsOf(sid) {
    if (sid === 'toan') return MH.topicsToan;
    if (sid === 'tv') return MH.topicsTV;
    const groups = [];
    if (sid === 'ta' && MH.lessonsTA) MH.groupsTA.forEach(g => groups.push({ id: 'ta-' + g.id, name: g.name, lessons: MH.lessonsTA.filter(l => l.grp === g.id).map(l => l.id) }));
    const built = (MH.lessonsKhac || []).filter(l => l.s === sid).sort((a, b) => a.slot - b.slot);
    if (built.length) groups.push({ id: sid + '-sgk', name: 'Bài ôn tập theo yêu cầu của cô giáo', lessons: built.map(l => l.id) });
    const ls = S.custom.lessons.filter(l => l.s === sid);
    if (ls.length) groups.push({ id: sid + '-all', name: groups.length ? 'Bài mẹ nhập thêm' : 'Bài học', lessons: ls.map(l => l.id) });
    return groups;
  }
  function subjectName(sid) { const s = MH.subjects.find(x => x.id === sid); return s ? s.name : sid; }
  function lessonTitle(t) { const l = allLessons().find(x => (x.qTopic || x.id) === t || x.id === t); return l ? l.title : t; }

  // ---------- sao, hoạt động, huy hiệu ----------
  function markActive() { S.activity[todayStr()] = (S.activity[todayStr()] || 0) + 1; }
  function addStars(n, reason) {
    if (!n) return; S.stars.earned += n; S.stars.log.push({ n, reason, at: Date.now() });
    if (S.stars.log.length > 400) S.stars.log = S.stars.log.slice(-400);
    markActive(); save(); window.dispatchEvent(new CustomEvent('mh:stars', { detail: { n, reason } }));
  }
  const balance = () => S.stars.earned - S.stars.spent;
  function lessonsDone(sid) { return allLessons().filter(l => l.s === sid && S.lessons[l.id] && S.lessons[l.id].done).length; }
  function correctCount(sid) { let c = 0; for (const id in S.answers) if (id.startsWith(sid + '-') || (qById(id) || {}).s === sid) c += S.answers[id].c || 0; return c; }
  function checkBadges() {
    const got = [];
    const fixed = Object.values(S.wrong).filter(w => w.fixed).length;
    const days = Object.keys(S.activity).length;
    const rules = {
      toan: () => lessonsDone('toan') >= 5 || correctCount('toan') >= 60,
      but: () => S.essays.length >= 3,
      kh: () => lessonsDone('kh') >= 2,
      ls: () => lessonsDone('lsdl') >= 2,
      cn: () => lessonsDone('cn') >= 2,
      kientri: () => days >= 5 || fixed >= 15,
      sieusao: () => S.stars.earned >= 300 || Object.keys(S.badges).filter(b => b !== 'sieusao').length >= 4,
    };
    for (const b of MH.badges) if (!S.badges[b.id] && rules[b.id] && rules[b.id]()) { S.badges[b.id] = Date.now(); got.push(b); }
    if (got.length) save();
    return got;
  }

  // ---------- ghi nhận câu trả lời ----------
  function recordAnswer(q, ok, firstTry) {
    const a = S.answers[q.id] || (S.answers[q.id] = { c: 0, w: 0 });
    if (ok) a.c++; else a.w++; a.last = Date.now();
    if (!ok || !firstTry) {
      const w = S.wrong[q.id] || (S.wrong[q.id] = { count: 0, fixed: false });
      if (!ok) { w.count++; w.lastWrong = Date.now(); w.fixed = false; }
    }
    markActive(); save();
  }
  function markFixed(qid) { const w = S.wrong[qid]; if (w && !w.fixed) { w.fixed = true; w.fixedAt = Date.now(); save(); return true; } return false; }
  function topicStats() { // độ chính xác theo bài (topic t)
    const m = {};
    for (const id in S.answers) { const q = qById(id); if (!q) continue; const k = q.s + '|' + q.t; const x = m[k] || (m[k] = { s: q.s, t: q.t, c: 0, w: 0 }); x.c += S.answers[id].c; x.w += S.answers[id].w; }
    return Object.values(m).map(x => ({ ...x, acc: x.c / Math.max(1, x.c + x.w) }));
  }
  function weakTopics() { return topicStats().filter(x => x.c + x.w >= 3 && x.acc < 0.7).sort((a, b) => a.acc - b.acc); }

  // ---------- xuất / nhập ----------
  function exportData() { return JSON.stringify({ app: 'minh-ha-smart-learning', exportedAt: new Date().toISOString(), data: S }, null, 1); }
  function importData(text) {
    const o = JSON.parse(text);
    if (o.app === 'minh-ha-smart-learning' && o.data) { S = o.data; const f = fresh(); for (const k in f) if (S[k] === undefined) S[k] = f[k]; save(); return 'backup'; }
    if (o.type === 'mh-content-pack') { // gói nội dung: { type, lessons:[], questions:[] }
      const ls = (o.lessons || []), qs = (o.questions || []);
      for (const l of ls) { if (!l.id || !l.s || !l.title) throw new Error('Bài học thiếu id/s/title'); S.custom.lessons = S.custom.lessons.filter(x => x.id !== l.id).concat(l); }
      for (const q of qs) { if (!q.id || !q.s || !q.type || !q.q) throw new Error('Câu hỏi thiếu id/s/type/q'); S.custom.questions = S.custom.questions.filter(x => x.id !== q.id).concat(q); }
      save(); return `pack:${ls.length}:${qs.length}`;
    }
    throw new Error('Tệp không đúng định dạng của ứng dụng.');
  }
  function reset() { S = fresh(); save(); }

  // ---------- hồ sơ các bé ----------
  function profile() { return { id: reg.current, name: curName(), isMH: reg.current === 'mh' }; }
  function profiles() { return [{ id: 'mh', name: MH_NAME }, ...reg.list.map(p => ({ id: p.id, name: p.name }))]; }
  function useProfile(id) {
    if (id !== 'mh' && !reg.list.some(p => p.id === id)) return false;
    reg.current = id; saveReg(); KEY = keyFor(id); load(); save(); return true;
  }
  function addProfile(name) {
    const n = cleanName(name); if (!n) throw new Error('Con hãy nhập tên nhé.');
    if (n.toLowerCase() === MH_NAME.toLowerCase()) return useProfile('mh') && 'mh';
    const old = reg.list.find(p => p.name.toLowerCase() === n.toLowerCase()); if (old) { useProfile(old.id); return old.id; }
    const id = 'k' + Date.now().toString(36); reg.list.push({ id, name: n, createdAt: Date.now() }); useProfile(id); return id;
  }

  window.Store = {
    get S() { return S; }, save, todayStr, allLessons, allQuestions, qById, lessonById, lessonQuestions, topicsOf, subjectName, lessonTitle,
    profile, profiles, useProfile, addProfile, hasProfile: () => !!reg.current,
    addStars, balance, checkBadges, recordAnswer, markFixed, topicStats, weakTopics, lessonsDone, exportData, importData, reset, markActive,
  };
})();
