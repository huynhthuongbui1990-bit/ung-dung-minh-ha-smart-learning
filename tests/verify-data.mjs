// Kiểm tra độc lập ngân hàng câu hỏi: cấu trúc, đáp án, và TÍNH LẠI các biểu thức Toán bằng bộ tính riêng.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['data/config.js', 'data/bank-toan.js', 'data/bank-tieng-viet.js', 'data/lessons-toan.js', 'data/lessons-tieng-viet.js', 'data/lessons-khac.js', 'data/bank-khac.js', 'data/lessons-ta.js', 'data/bank-ta.js'])
  vm.runInContext(readFileSync(new URL('../' + f, import.meta.url), 'utf8'), ctx, { filename: f });
const MH = ctx.window.MH;
const all = [...MH.bankToan, ...MH.bankTV, ...MH.bankKhac, ...MH.bankTA];
const errs = []; const E = (q, m) => errs.push(`${q.id}: ${m}`);
const ids = new Set();
for (const q of all) {
  if (ids.has(q.id)) E(q, 'trùng ID'); ids.add(q.id);
  if (![1, 2, 3].includes(q.lv)) E(q, 'mức độ sai');
  if (!q.q || !q.exp) E(q, 'thiếu nội dung/lời giải');
  switch (q.type) {
    case 'mcq': if (q.opts.length !== 4 || new Set(q.opts).size !== 4 || q.ans !== 0) E(q, 'mcq cần 4 đáp án khác nhau'); break;
    case 'tf': if (typeof q.ans !== 'boolean') E(q, 'tf'); break;
    case 'multi': if (!q.ans.length || q.ans.some(i => i >= q.opts.length)) E(q, 'multi'); break;
    case 'drag': if ((q.q.match(/___/g) || []).length !== q.ans.length || q.ans.some(a => !q.chips.includes(a))) E(q, 'drag: số chỗ trống/chip'); break;
    case 'fill': if ((q.q.match(/___/g) || []).length !== q.ans.length) E(q, 'fill: số chỗ trống'); break;
    case 'match': if (new Set(q.pairs.map(p => p[0])).size !== q.pairs.length) E(q, 'match trùng vế trái'); /* vế phải được phép trùng: chấm theo nội dung */; break;
    case 'order': if (new Set(q.items).size !== q.items.length) E(q, 'order trùng'); break;
    case 'number': if (!/^-?[\d ]+(,\d+)?$/.test(q.ans)) E(q, 'number: đáp án không phải số: ' + q.ans); break;
    case 'frac': if (!/^\d+(\/\d+)?$/.test(q.ans)) E(q, 'frac'); break;
    case 'essay': if (!q.rubric || q.rubric.length < 3) E(q, 'essay thiếu tiêu chí'); break;
    default: E(q, 'dạng lạ ' + q.type);
  }
  if (q.passage && !MH.passages[q.passage]) E(q, 'bài đọc không tồn tại');
  if (/[ \t]{2,}/.test(q.q.replace(/\d \d/g, ''))) E(q, 'thừa khoảng trắng');
}
// ---- Tính lại độc lập các câu "Tính: <biểu thức> = ?" và các câu đổi đơn vị đơn giản ----
const toNum = (s) => Number(s.replace(/ /g, '').replace(',', '.'));
function evalExpr(e) { // hỗ trợ + − × : ( ) và số thập phân Việt
  const js = e.replace(/(\d) (?=\d{3}\b)/g, '$1').replace(/(\d),(\d)/g, '$1.$2').replace(/×/g, '*').replace(/:/g, '/').replace(/−/g, '-');
  if (!/^[\d.+\-*/() ]+$/.test(js)) return null;
  return Function('return (' + js + ')')();
}
let checked = 0;
for (const q of MH.bankToan) {
  if (q.type !== 'number') continue;
  let m = q.q.match(/^(?:Tính(?: nhanh| nhẩm| giá trị biểu thức| bằng cách thuận tiện)?: )?([\d ,.+−×:()]+) = \?$/);
  if (m) { const v = evalExpr(m[1].trim()); if (v === null) continue; checked++; if (Math.abs(v - toNum(q.ans)) > 1e-7) E(q, `tính lại được ${v}, đáp án ghi ${q.ans}`); continue; }
  const U = { km: 1000, m: 1, dm: .1, cm: .01, mm: .001, 'tấn': 1000, 'tạ': 100, 'yến': 10, kg: 1, g: .001, 'km²': 1e6, ha: 1e4, 'm²': 1, 'dm²': .01, 'cm²': .0001 };
  m = q.q.match(/^([\d ,]+) (km²|ha|m²|dm²|cm²|km|m|dm|cm|mm|tấn|tạ|yến|kg|g)(?: ([\d ,]+) (m²|dm²|cm²|m|dm|cm|mm|kg|g|ha))? = \? (\S+)$/);
  if (m) { const v = (toNum(m[1]) * U[m[2]] + (m[3] ? toNum(m[3]) * U[m[4]] : 0)) / U[m[5]]; checked++; if (Math.abs(v - toNum(q.ans)) > 1e-7 * Math.max(1, v)) E(q, `đổi đơn vị tính lại ${v}, ghi ${q.ans}`); }
}
// Kiểm tra câu hình học: diện tích tam giác / hình tròn
for (const q of MH.bankToan) {
  let m = q.q.match(/^Tính diện tích hình tam giác có độ dài đáy ([\d,]+) (cm|m) và chiều cao ([\d,]+) \2\.$/);
  if (m) { checked++; const v = toNum(m[1]) * toNum(m[3]) / 2; if (Math.abs(v - toNum(q.ans)) > 1e-7) E(q, 'diện tích tam giác sai'); }
  m = q.q.match(/^Tính diện tích hình tròn có bán kính ([\d,]+) (cm|dm)\.$/);
  if (m) { checked++; const v = toNum(m[1]) ** 2 * 3.14; if (Math.abs(v - toNum(q.ans)) > 1e-6) E(q, 'diện tích tròn sai'); }
  m = q.q.match(/^Tính chu vi hình tròn có (đường kính|bán kính) ([\d,]+) cm\.$/);
  if (m) { checked++; const v = toNum(m[2]) * (m[1] === 'bán kính' ? 2 : 1) * 3.14; if (Math.abs(v - toNum(q.ans)) > 1e-6) E(q, 'chu vi tròn sai'); }
}
// Dữ liệu bài học
const lessonIds = new Set([...MH.lessonsToan, ...MH.lessonsTV, ...MH.lessonsWriting].map(l => l.id));
for (const t of [...MH.topicsToan, ...MH.topicsTV]) for (const id of t.lessons) if (!lessonIds.has(id)) errs.push('Chủ đề trỏ tới bài không có: ' + id);
for (const w of MH.lessonsWriting) for (const id of w.qids) if (!ids.has(id)) errs.push(`${w.id} trỏ tới câu không có ${id}`);
for (const l of MH.lessonsToan) if (MH.bankToan.filter(q => q.t === l.id).length < 10) errs.push('Bài ' + l.id + ' ít câu hỏi');
// Khoa học, LS–ĐL, Công nghệ: đúng các bài cô giao, mỗi bài 20 câu theo 8/7/5, có nguồn đối chiếu
for (const sb of MH.subjects.filter(x => ['kh', 'lsdl', 'cn'].includes(x.id))) {
  const ls = MH.lessonsKhac.filter(l => l.s === sb.id);
  if (ls.map(l => l.slot).join() !== sb.slots.join()) errs.push(sb.id + ': bài không khớp phạm vi cô giao');
  for (const l of ls) {
    const qs = MH.bankKhac.filter(q => q.t === l.id && q.s === sb.id);
    if (qs.length !== 20 || [1, 2, 3].map(x => qs.filter(q => q.lv === x).length).join() !== '8,7,5') errs.push(l.id + ': cần 20 câu theo 8/7/5');
    if (!l.src || !l.src.length || !l.title.startsWith('Bài ' + l.slot + '.')) errs.push(l.id + ': thiếu nguồn hoặc tên bài');
  }
}

// Tiếng Anh (tài liệu cô gửi): mỗi bài 15 câu theo 6/5/4
for (const l of MH.lessonsTA) {
  const qs = MH.bankTA.filter(q => q.t === l.id);
  if (qs.length !== 15 || [1, 2, 3].map(x => qs.filter(q => q.lv === x).length).join() !== '6,5,4') errs.push(l.id + ': cần 15 câu theo 6/5/4, có ' + qs.length + ' (' + [1, 2, 3].map(x => qs.filter(q => q.lv === x).length) + ')');
  if (!l.src || !l.src.length || !MH.groupsTA.some(g => g.id === l.grp)) errs.push(l.id + ': thiếu nguồn hoặc nhóm');
}
for (const q of MH.bankTA) if (q.type === 'mcq' && q.opts.some(o => !o)) errs.push(q.id + ': đáp án rỗng');
const lv = (b) => [1, 2, 3].map(x => b.filter(q => q.lv === x).length);
console.log(`Toán ${MH.bankToan.length} câu (NB/KN/VD ${lv(MH.bankToan)}), Tiếng Việt ${MH.bankTV.length} câu (${lv(MH.bankTV)}), KH/LS-ĐL/CN ${MH.bankKhac.length} câu (${lv(MH.bankKhac)}), Tiếng Anh ${MH.bankTA.length} câu (${lv(MH.bankTA)}). Tổng ${all.length} câu.`);
console.log(`Đã tính lại độc lập ${checked} câu Toán.`);
if (errs.length) { console.log('LỖI:\n' + errs.join('\n')); process.exit(1); } else console.log('✔ Không phát hiện lỗi dữ liệu.');
