// Sinh ngân hàng câu hỏi Toán lớp 5 – HK I.
// Mọi đáp án được TÍNH BẰNG CODE (số nguyên/phân số chính xác, không dùng số thực dấu phẩy động)
// nên không có sai số làm tròn. Chạy: node tools/gen-math.mjs  -> data/bank-toan.js
import { writeFileSync } from 'node:fs';

// ---------- tiện ích ----------
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const R = mulberry32(20261219);
const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
const pick = (a) => a[Math.floor(R() * a.length)];
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const lcm = (a, b) => a / gcd(a, b) * b;
const sp = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); // 12 345
// số thập phân: giá trị = n / 10^s  (n nguyên)
function D(n, s) {
  const neg = n < 0; let t = String(Math.abs(n)).padStart(s + 1, '0');
  const ip = t.slice(0, t.length - s), fp = s ? t.slice(t.length - s).replace(/0+$/, '') : '';
  return (neg ? '-' : '') + sp(Number(ip)) + (fp ? ',' + fp : '');
}
// đưa về cùng số chữ số thập phân
const scaleTo = (n, s, t) => n * 10 ** (t - s);
function F(a, b) { const g = gcd(a, b); return [a / g, b / g]; }
const fs = ([a, b]) => b === 1 ? String(a) : `${a}/${b}`;
const fhtml = ([a, b]) => b === 1 ? String(a) : `<span class="frac"><i>${a}</i><i>${b}</i></span>`;
function mixed([a, b]) { const w = Math.floor(a / b), r = a % b; if (!r) return String(w); return w ? `${w} ${r}/${b}` : `${r}/${b}`; }

const Q = [];
const counters = {};
function add(t, lv, o) {
  counters[t] = (counters[t] || 0) + 1;
  const id = `toan-${t}-${String(counters[t]).padStart(2, '0')}`;
  Q.push({ id, s: 'toan', t, lv, ...o });
}
function uniq(ans, ds) { const out = []; for (const d of ds) if (d !== ans && !out.includes(d)) out.push(d); return out; }
function mcq(t, lv, q, ans, ds, exp, extra = {}) {
  const d = uniq(ans, ds).slice(0, 3);
  if (d.length < 3) throw new Error('Thiếu phương án nhiễu: ' + q);
  add(t, lv, { type: 'mcq', q, opts: [ans, ...d], ans: 0, exp, ...extra });
}
const num = (t, lv, q, ans, exp, extra = {}) => add(t, lv, { type: 'number', q, ans: /^\d{4,}$/.test(String(ans)) ? sp(Number(ans)) : String(ans), exp, ...extra });
const tf = (t, lv, q, ans, exp) => add(t, lv, { type: 'tf', q, ans, exp });
const frac = (t, lv, q, ans, exp, simplest = true) => add(t, lv, { type: 'frac', q, ans: fs(ans), simplest, exp });
const order = (t, lv, q, items, exp) => add(t, lv, { type: 'order', q, items, exp });
const match = (t, lv, q, pairs, exp) => add(t, lv, { type: 'match', q, pairs, exp });
const fill = (t, lv, q, ans, exp) => add(t, lv, { type: 'fill', q, ans, exp }); // q chứa ___ ; ans: mảng
function shuffleCopy(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }

// ---------- hình SVG ----------
const SV = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" class="fig" role="img">${body}</svg>`;
function barFrac(k, n) {
  const W = 300, cw = W / n; let s = '';
  for (let i = 0; i < n; i++) s += `<rect x="${10 + i * cw}" y="10" width="${cw}" height="50" fill="${i < k ? '#f7a8c8' : '#fff'}" stroke="#6b5b95" stroke-width="2"/>`;
  return SV(320, 70, s);
}
function triFig(type) {
  if (type === 'vuong') return SV(220, 150, `<polygon points="30,130 30,20 190,130" fill="#d8f3ea" stroke="#6b5b95" stroke-width="3"/><rect x="30" y="115" width="15" height="15" fill="none" stroke="#6b5b95" stroke-width="2"/>`);
  if (type === 'tu') return SV(260, 150, `<polygon points="20,130 240,130 70,60" fill="#e7dcff" stroke="#6b5b95" stroke-width="3"/>`);
  return SV(220, 150, `<polygon points="20,130 200,130 120,20" fill="#ffe3ef" stroke="#6b5b95" stroke-width="3"/>`);
}
const triHeight = SV(260, 170, `<polygon points="30,150 230,150 150,25" fill="#ffe3ef" stroke="#6b5b95" stroke-width="3"/>
<line x1="150" y1="25" x2="150" y2="150" stroke="#3a86c8" stroke-width="3" stroke-dasharray="6 5"/><rect x="150" y="138" width="12" height="12" fill="none" stroke="#3a86c8" stroke-width="2"/>
<line x1="150" y1="25" x2="30" y2="150" stroke="transparent"/>
<text x="140" y="18" font-size="16">A</text><text x="14" y="164" font-size="16">B</text><text x="234" y="164" font-size="16">C</text><text x="154" y="166" font-size="16">H</text>`);
const shapesForTrap = SV(420, 110, `
<g><polygon points="20,90 110,90 85,25 45,25" fill="#d8f3ea" stroke="#6b5b95" stroke-width="3"/><text x="58" y="108" font-size="15">A</text></g>
<g><rect x="135" y="25" width="80" height="65" fill="#e7dcff" stroke="#6b5b95" stroke-width="3"/><text x="168" y="108" font-size="15">B</text></g>
<g><polygon points="240,90 320,90 280,22" fill="#ffe3ef" stroke="#6b5b95" stroke-width="3"/><text x="274" y="108" font-size="15">C</text></g>
<g><circle cx="375" cy="57" r="34" fill="#dcefff" stroke="#6b5b95" stroke-width="3"/><text x="370" y="108" font-size="15">D</text></g>`);
const circleFig = SV(240, 200, `<circle cx="120" cy="100" r="80" fill="#dcefff" stroke="#6b5b95" stroke-width="3"/>
<circle cx="120" cy="100" r="4" fill="#333"/><text x="104" y="96" font-size="16">O</text>
<line x1="120" y1="100" x2="200" y2="100" stroke="#e05a8a" stroke-width="3"/><text x="204" y="104" font-size="16">A</text>
<line x1="63" y1="43" x2="177" y2="157" stroke="#3a86c8" stroke-width="3"/><text x="48" y="40" font-size="16">M</text><text x="180" y="172" font-size="16">N</text>
<line x1="120" y1="100" x2="120" y2="20" stroke="#2a9d6f" stroke-width="3" stroke-dasharray="5 4"/><text x="114" y="16" font-size="16">P</text>`);

// =====================================================================
// m01. Số tự nhiên và các phép tính
{
  const t = 'm01';
  const names = ['đơn vị', 'chục', 'trăm', 'nghìn', 'chục nghìn', 'trăm nghìn', 'triệu'];
  for (let k = 0; k < 2; k++) {
    let digits; do { digits = Array.from({ length: 7 }, () => ri(0, 9)); digits[0] = ri(1, 9); } while (new Set(digits).size < 6);
    const n = Number(digits.join(''));
    const pos = ri(2, 5); // hàng trăm..trăm nghìn
    const d = digits[6 - pos]; if (d === 0) { k--; continue; }
    const val = d * 10 ** pos;
    mcq(t, 1, `Trong số ${sp(n)}, chữ số ${d} có giá trị là bao nhiêu?`, sp(val), [sp(d * 10 ** (pos - 1)), sp(d * 10 ** (pos + 1)), String(d), sp(d * 10 ** (pos - 2))],
      `Chữ số ${d} đứng ở hàng ${names[pos]} nên có giá trị là ${sp(val)}.`);
  }
  { const n = ri(100, 999) * 10 + 5; tf(t, 1, `Số ${sp(n)} chia hết cho 5.`, true, `Số có chữ số tận cùng là 0 hoặc 5 thì chia hết cho 5. ${sp(n)} tận cùng là 5 nên chia hết cho 5.`); }
  { const n = ri(1000, 9999) * 10 + pick([1, 3, 5, 7]); tf(t, 1, `Số ${sp(n)} chia hết cho 2.`, false, `Số chia hết cho 2 có chữ số tận cùng là 0, 2, 4, 6, 8. ${sp(n)} tận cùng là ${n % 10} nên không chia hết cho 2.`); }
  { const a = ri(20000, 59999), b = ri(10000, 39999); num(t, 1, `Tính: ${sp(a)} + ${sp(b)} = ?`, a + b, `Đặt tính rồi cộng từ phải sang trái: ${sp(a)} + ${sp(b)} = ${sp(a + b)}.`); }
  { const a = ri(1200, 4999), b = ri(12, 48); num(t, 2, `Tính: ${sp(a)} × ${b} = ?`, a * b, `Nhân lần lượt ${sp(a)} với hàng đơn vị rồi hàng chục của ${b}, cộng hai tích riêng: ${sp(a)} × ${b} = ${sp(a * b)}.`); }
  { const b = ri(12, 35), q = ri(205, 980); num(t, 2, `Tính: ${sp(b * q)} : ${b} = ?`, q, `Chia lần lượt từ trái sang phải. Thử lại: ${q} × ${b} = ${sp(b * q)}.`); }
  { let s; do { s = Array.from({ length: 4 }, () => ri(10000, 99999)); } while (new Set(s).size < 4);
    const base = ri(23, 87) * 1000; s = [base + ri(100, 999), base + ri(1, 99) * 10 + 1000 * ri(1, 3), base - 1000 + ri(100, 999), base + ri(100, 999) + 10000];
    s = [...new Set(s)]; const sorted = s.slice().sort((x, y) => x - y);
    order(t, 2, 'Sắp xếp các số theo thứ tự từ bé đến lớn:', sorted.map(sp), 'So sánh từ hàng cao nhất (hàng chục nghìn) rồi đến các hàng thấp hơn.'); }
  { const a = ri(120, 480), b = ri(12, 30), c = ri(6, 9); num(t, 2, `Tính giá trị biểu thức: ${a} + ${b} × ${c} = ?`, a + b * c, `Nhân trước, cộng sau: ${b} × ${c} = ${b * c}; ${a} + ${b * c} = ${a + b * c}.`); }
  { const xs = Array.from({ length: 3 }, () => ri(120, 260)); const sum = xs.reduce((p, c) => p + c, 0); const fix = (3 - sum % 3) % 3; xs[2] += fix; const s2 = sum + fix;
    num(t, 3, `Ba ngày một cửa hàng bán được lần lượt ${xs[0]} kg, ${xs[1]} kg và ${xs[2]} kg gạo. Trung bình mỗi ngày cửa hàng bán được bao nhiêu ki-lô-gam gạo?`, s2 / 3,
      `Tổng số gạo: ${xs[0]} + ${xs[1]} + ${xs[2]} = ${s2} (kg). Trung bình mỗi ngày: ${s2} : 3 = ${s2 / 3} (kg).`, { unit: 'kg' }); }
  { const small = ri(120, 300), diff = ri(20, 90) * 2, big = small + diff, sum = small + big;
    num(t, 3, `Tổng hai số là ${sum}, hiệu hai số là ${diff}. Tìm số lớn.`, big, `Số lớn = (Tổng + Hiệu) : 2 = (${sum} + ${diff}) : 2 = ${big}.`); }
  { const price = ri(12, 48) * 500, n = ri(6, 15), have = Math.ceil(price * n / 50000) * 50000 + 50000;
    num(t, 3, `Mẹ mua ${n} quyển vở, mỗi quyển giá ${sp(price)} đồng. Mẹ đưa cô bán hàng ${sp(have)} đồng. Cô bán hàng trả lại mẹ bao nhiêu đồng?`, have - price * n,
      `Số tiền mua vở: ${sp(price)} × ${n} = ${sp(price * n)} (đồng). Tiền trả lại: ${sp(have)} − ${sp(price * n)} = ${sp(have - price * n)} (đồng).`, { unit: 'đồng' }); }
}

// m02. Phân số, phân số thập phân, hỗn số
{
  const t = 'm02';
  { const n = pick([5, 6, 8]), k = ri(2, n - 1); mcq(t, 1, 'Phân số chỉ phần đã tô màu của hình bên là:', `${k}/${n}`, [`${n - k}/${n}`, `${k}/${n - k}`, `${n}/${k}`], `Hình được chia thành ${n} phần bằng nhau, tô màu ${k} phần → phân số ${k}/${n}.`, { svg: barFrac(k, n), kind: 'image' }); }
  mcq(t, 1, 'Phân số nào dưới đây là phân số thập phân?', '27/100', ['27/50', '10/27', '3/25'], 'Phân số thập phân là phân số có mẫu số là 10; 100; 1000; …  27/100 có mẫu số 100.');
  { const w = ri(2, 4), b = pick([3, 5, 7]), a = ri(1, b - 1); fill(t, 1, `Viết hỗn số thành phân số: ${w} ${a}/${b} = ___/${b}`, [String(w * b + a)], `Lấy phần nguyên nhân mẫu số rồi cộng tử số: ${w} × ${b} + ${a} = ${w * b + a}. Vậy ${w} ${a}/${b} = ${w * b + a}/${b}.`); }
  { const a = ri(1, 4), b = a + ri(1, 4), k = ri(2, 4); tf(t, 1, `${a}/${b} = ${a * k}/${b * k}`, true, `Nhân cả tử số và mẫu số của ${a}/${b} với ${k} ta được ${a * k}/${b * k}, nên hai phân số bằng nhau.`); }
  { const a = ri(1, 4), b = a + ri(1, 3); const g = ri(3, 6); const [p, q] = F(a, b);
    mcq(t, 1, `Rút gọn phân số ${a * g}/${b * g} được phân số tối giản là:`, `${p}/${q}`, [`${a * g}/${b}`, `${p + 1}/${q}`, `${p}/${q + 1}`, `${b}/${a}`], `Chia cả tử số và mẫu số cho ${g * gcd(a, b)} (ƯC lớn nhất) ta được ${p}/${q}.`); }
  { let a, b; do { a = ri(6, 40); b = ri(a + 2, 60); } while (gcd(a, b) < 3); frac(t, 2, `Rút gọn phân số ${a}/${b} thành phân số tối giản.`, F(a, b), `Tìm số lớn nhất mà cả ${a} và ${b} cùng chia hết, đó là ${gcd(a, b)}. ${a} : ${gcd(a, b)} = ${a / gcd(a, b)}; ${b} : ${gcd(a, b)} = ${b / gcd(a, b)}.`); }
  { const [b, m] = pick([[5, 20], [4, 25], [2, 50], [25, 4], [20, 5], [50, 2]]); const a = ri(1, b - 1);
    fill(t, 2, `Viết thành phân số thập phân: ${a}/${b} = ___/${b * m}`, [String(a * m)], `Nhân cả tử và mẫu với ${m}: ${a} × ${m} = ${a * m}; ${b} × ${m} = ${b * m}.`); }
  { const p1 = [ri(2, 5), 0]; p1[1] = p1[0] + ri(1, 4); const p2 = [ri(2, 5), 0]; p2[1] = p2[0] + ri(1, 4);
    if (p1[0] * p2[1] === p2[0] * p1[1]) p2[0]++;
    const v1 = p1[0] * p2[1], v2 = p2[0] * p1[1], sign = v1 > v2 ? '>' : '<';
    mcq(t, 2, `Chọn dấu thích hợp: ${p1[0]}/${p1[1]} … ${p2[0]}/${p2[1]}`, sign, ['>', '<', '='].filter(x => x !== sign).concat(['Không so sánh được']),
      `Quy đồng mẫu số: ${p1[0]}/${p1[1]} = ${v1}/${p1[1] * p2[1]}; ${p2[0]}/${p2[1]} = ${v2}/${p1[1] * p2[1]}. Vì ${v1} ${sign} ${v2} nên ${p1[0]}/${p1[1]} ${sign} ${p2[0]}/${p2[1]}.`); }
  { const den = 12; const nums = shuffleCopy([1, 5, 7, 11]).slice(0, 4).sort((a, b) => a - b);
    order(t, 2, 'Sắp xếp các phân số theo thứ tự từ bé đến lớn:', nums.map(n => `${n}/${den}`), 'Các phân số cùng mẫu số: phân số nào có tử số bé hơn thì bé hơn.'); }
  { const w = ri(1, 3), [a, b] = pick([[1, 4], [3, 4], [1, 2], [1, 3], [2, 3], [1, 5]]); const mins = w * 60 + 60 * a / b;
    num(t, 3, `${w} ${a}/${b} giờ = ? phút`, mins, `${w} ${a}/${b} giờ = ${w} giờ + ${a}/${b} giờ. ${w} giờ = ${w * 60} phút; ${a}/${b} giờ = 60 : ${b} × ${a} = ${60 * a / b} phút. Tổng: ${mins} phút.`, { unit: 'phút' }); }
  { const total = pick([24, 36, 36, 48]), [a, b] = pick([[2, 3], [3, 4], [5, 6], [1, 4]]); const r = total / b * a;
    num(t, 3, `Lớp 5A có ${total} học sinh, trong đó ${a}/${b} số học sinh thích đọc truyện tranh. Hỏi có bao nhiêu học sinh thích đọc truyện tranh?`, r, `${a}/${b} của ${total} là: ${total} : ${b} × ${a} = ${r} (học sinh).`, { unit: 'học sinh' }); }
  match(t, 3, 'Nối mỗi phân số với phân số thập phân bằng nó:', [['1/2', '5/10'], ['3/4', '75/100'], ['2/5', '40/100'], ['7/20', '35/100']], 'Nhân cả tử số và mẫu số với cùng một số để mẫu số thành 10 hoặc 100.');
}

// m03. Cộng trừ nhân chia phân số
{
  const t = 'm03';
  { const b = pick([7, 9, 11]), a = ri(1, 3), c = ri(1, 3); frac(t, 1, `Tính: ${a}/${b} + ${c}/${b} (viết dạng phân số tối giản)`, F(a + c, b), `Cùng mẫu số: cộng hai tử số, giữ nguyên mẫu số: (${a} + ${c})/${b} = ${fs(F(a + c, b))}.`); }
  { const b = pick([7, 9, 11]), a = ri(5, 6), c = ri(1, 4); frac(t, 1, `Tính: ${a}/${b} − ${c}/${b} (viết dạng phân số tối giản)`, F(a - c, b), `Cùng mẫu số: trừ hai tử số, giữ nguyên mẫu số: ${a - c}/${b}${gcd(a - c, b) > 1 ? ' = ' + fs(F(a - c, b)) : ''}.`); }
  { const a = ri(1, 4), b = ri(5, 7), c = ri(1, 4), d = ri(5, 9); frac(t, 1, `Tính: ${a}/${b} × ${c}/${d} (viết dạng phân số tối giản)`, F(a * c, b * d), `Nhân tử với tử, mẫu với mẫu: (${a} × ${c})/(${b} × ${d}) = ${a * c}/${b * d}${gcd(a * c, b * d) > 1 ? ' = ' + fs(F(a * c, b * d)) : ''}.`); }
  tf(t, 1, 'Muốn chia một phân số cho một phân số, ta lấy phân số thứ nhất nhân với phân số thứ hai đảo ngược.', true, 'Đúng. Ví dụ: 2/3 : 4/5 = 2/3 × 5/4 = 10/12 = 5/6.');
  mcq(t, 1, 'Muốn cộng hai phân số khác mẫu số, bước đầu tiên ta làm gì?', 'Quy đồng mẫu số hai phân số', ['Cộng hai tử số với nhau', 'Cộng hai mẫu số với nhau', 'Nhân hai phân số với nhau'], 'Phải quy đồng để hai phân số có cùng mẫu số, sau đó mới cộng hai tử số.');
  { const [b, d] = pick([[2, 3], [3, 4], [4, 6], [2, 5], [3, 5], [4, 5]]); const a = 1, c = ri(1, d - 1); const m = lcm(b, d); const res = F(a * m / b + c * m / d, m);
    frac(t, 2, `Tính: ${a}/${b} + ${c}/${d} (viết dạng phân số tối giản)`, res, `Quy đồng mẫu số ${m}: ${a}/${b} = ${a * m / b}/${m}; ${c}/${d} = ${c * m / d}/${m}. Cộng: ${a * m / b + c * m / d}/${m}${gcd(a * m / b + c * m / d, m) > 1 ? ' = ' + fs(res) : ''}.`); }
  { const a = ri(2, 5), b = a + ri(1, 3), c = ri(2, 5), d = c + ri(1, 3); const res = F(a * d, b * c);
    frac(t, 2, `Tính: ${a}/${b} : ${c}/${d} (viết dạng phân số tối giản)`, res, `${a}/${b} : ${c}/${d} = ${a}/${b} × ${d}/${c} = ${a * d}/${b * c}${gcd(a * d, b * c) > 1 ? ' = ' + fs(res) : ''}.`); }
  { const [b, d] = pick([[2, 6], [3, 4], [4, 8], [5, 10]]); const a = b - 1, c = 1; const m = lcm(b, d); const num_ = a * m / b - c * m / d; const res = F(num_, m);
    frac(t, 2, `Tính: ${a}/${b} − ${c}/${d} (viết dạng phân số tối giản)`, res, `Quy đồng mẫu số ${m}: ${a * m / b}/${m} − ${c * m / d}/${m} = ${num_}/${m}${gcd(num_, m) > 1 ? ' = ' + fs(res) : ''}.`); }
  { const p = [ri(1, 4), 0]; p[1] = p[0] + ri(1, 4); const k = [2, 3]; const r = [ri(2, 7), 0]; r[1] = r[0] + ri(1, 3);
    // x × k/m = r  => x = r : k
    const x = F(r[0] * k[1], r[1] * k[0]);
    frac(t, 2, `Tìm x: x × ${k[0]}/${k[1]} = ${r[0]}/${r[1]} (viết x dạng phân số tối giản)`, x, `Muốn tìm thừa số chưa biết, lấy tích chia cho thừa số đã biết: x = ${r[0]}/${r[1]} : ${k[0]}/${k[1]} = ${r[0]}/${r[1]} × ${k[1]}/${k[0]} = ${fs(x)}.`); }
  { const [a, b] = pick([[1, 4], [1, 3], [2, 5]]), [c, d] = pick([[1, 6], [1, 5], [1, 10]]); const m = lcm(b, d); const used = a * m / b + c * m / d; const res = F(m - used, m);
    frac(t, 3, `Một bể nước, buổi sáng người ta dùng ${a}/${b} bể, buổi chiều dùng ${c}/${d} bể. Hỏi trong bể còn lại bao nhiêu phần nước?`, res, `Cả ngày dùng: ${a}/${b} + ${c}/${d} = ${used}/${m} (bể). Còn lại: 1 − ${used}/${m} = ${m - used}/${m}${gcd(m - used, m) > 1 ? ' = ' + fs(res) : ''} (bể).`); }
  { const [a, b] = pick([[3, 4], [2, 3], [4, 5]]), [c, d] = pick([[1, 2], [2, 5], [3, 7]]); const res = F(a * c, b * d);
    frac(t, 3, `Một hình chữ nhật có chiều dài ${a}/${b} m, chiều rộng ${c}/${d} m. Tính diện tích hình chữ nhật đó (đơn vị m², viết dạng phân số tối giản).`, res, `Diện tích = chiều dài × chiều rộng = ${a}/${b} × ${c}/${d} = ${a * c}/${b * d}${gcd(a * c, b * d) > 1 ? ' = ' + fs(res) : ''} (m²).`); }
  { const [a, b, c, d] = pick([[3, 4, 1, 8], [3, 4, 3, 20], [9, 10, 3, 20], [6, 5, 3, 10], [3, 2, 1, 4]]); const n = a * d / (b * c);
    num(t, 3, `Có ${a}/${b} m dây ruy băng, cắt thành các đoạn dài ${c}/${d} m. Hỏi cắt được bao nhiêu đoạn như thế?`, n, `Số đoạn: ${a}/${b} : ${c}/${d} = ${a}/${b} × ${d}/${c} = ${a * d}/${b * c} = ${n} (đoạn).`, { unit: 'đoạn' }); }
}

// m04. Số thập phân: khái niệm, cấu tạo, đọc, viết
{
  const t = 'm04';
  { const a = ri(2, 9), b = ri(1, 9), c = ri(1, 9); mcq(t, 1, `Số thập phân gồm ${a} đơn vị, ${b} phần mười và ${c} phần trăm viết là:`, `${a},${b}${c}`, [`${a},${c}${b}`, `${a}${b},${c}`, `${a},0${b}${c}`, `${b},${a}${c}`], `${a} đơn vị → phần nguyên ${a}; ${b} phần mười và ${c} phần trăm → phần thập phân ${b}${c}. Số là ${a},${b}${c}.`); }
  { const ip = ri(12, 98), fp = ri(11, 99); const s = `${ip},${fp}`; mcq(t, 1, `Số ${s} có phần nguyên là:`, String(ip), [String(fp), s, `${ip}${fp}`], `Phần đứng trước dấu phẩy là phần nguyên: ${ip}. Phần sau dấu phẩy (${fp}) là phần thập phân.`); }
  { const a = ri(1, 9); fill(t, 1, `Viết phân số thập phân thành số thập phân: ${a}/10 = ___`, [`0,${a}`], `${a}/10 là ${a} phần mười, viết là 0,${a}.`); }
  mcq(t, 1, 'Số 12,05 đọc là:', 'Mười hai phẩy không năm', ['Mười hai phẩy năm', 'Mười hai phẩy năm mươi', 'Một hai phẩy không năm'], 'Đọc phần nguyên (mười hai), đọc “phẩy”, rồi đọc phần thập phân “không năm”.');
  { const s = `${ri(1, 9)},${ri(1, 9)}4${ri(1, 9)}`; mcq(t, 1, `Trong số ${s}, chữ số 4 thuộc hàng nào?`, 'Hàng phần trăm', ['Hàng phần mười', 'Hàng phần nghìn', 'Hàng chục'], 'Sau dấu phẩy lần lượt là: hàng phần mười, hàng phần trăm, hàng phần nghìn. Chữ số 4 đứng thứ hai sau dấu phẩy → hàng phần trăm.'); }
  { const w = ri(3, 19), n = ri(1, 99); fill(t, 2, `Viết hỗn số thành số thập phân: ${w} ${n}/100 = ___`, [D(w * 100 + n, 2)], `${n}/100 = ${D(n, 2)}, nên ${w} ${n}/100 = ${D(w * 100 + n, 2)}.`); }
  mcq(t, 2, 'Số 305,7 đọc là:', 'Ba trăm linh năm phẩy bảy', ['Ba trăm năm phẩy bảy', 'Ba mươi lăm phẩy bảy', 'Ba trăm linh năm phẩy bảy mươi'], 'Phần nguyên 305 đọc là “ba trăm linh năm”, phần thập phân 7 đọc là “bảy”.');
  match(t, 2, 'Nối số thập phân với phân số thập phân bằng nó:', [['0,3', '3/10'], ['0,03', '3/100'], ['0,003', '3/1000'], ['0,33', '33/100']], 'Mỗi chữ số sau dấu phẩy ứng với một chữ số 0 ở mẫu số: 1 chữ số → /10, 2 chữ số → /100, 3 chữ số → /1000.');
  { const s = `${ri(1, 9)},0${7}${ri(1, 9)}`; mcq(t, 2, `Chữ số 7 trong số ${s} có giá trị là:`, '7/100', ['7/10', '7/1000', '7'], `Chữ số 7 đứng ở hàng phần trăm nên có giá trị 7/100.`); }
  mcq(t, 3, 'Viết số thập phân: “Hai mươi mốt đơn vị, bốn phần trăm”.', '21,04', ['21,4', '21,40', '2,104'], 'Không có phần mười nên viết chữ số 0 ở hàng phần mười, 4 ở hàng phần trăm: 21,04. (Lưu ý 21,4 = 21,40 là 4 phần mười.)');
  tf(t, 3, 'Số 0,40 và số 0,4 bằng nhau.', true, 'Thêm (hoặc bớt) chữ số 0 ở tận cùng bên phải phần thập phân thì giá trị số thập phân không đổi: 0,40 = 0,4.');
  mcq(t, 3, 'Số thập phân lớn nhất có một chữ số ở phần thập phân và bé hơn 5 là:', '4,9', ['4,99', '5,9', '4,1'], 'Phần nguyên lớn nhất có thể là 4, phần thập phân một chữ số lớn nhất là 9 → 4,9. (4,99 có hai chữ số ở phần thập phân.)');
}

// m05. So sánh, sắp xếp, làm tròn
{
  const t = 'm05';
  for (let k = 0; k < 2; k++) {
    const ip = ri(2, 30); const a = ri(10, 90), b = a + pick([1, 3, 5]) ; // tránh bằng
    let x = [ip * 100 + a, 2], y = [ip * 100 + b, 2]; if (k === 1) { y = [ip * 10 + Math.floor(b / 10), 1]; }
    const vx = x[0] * 10 ** (2 - x[1]), vy = y[0] * 10 ** (2 - y[1]); if (vx === vy) { k--; continue; }
    const sign = vx > vy ? '>' : '<';
    mcq(t, 1, `Chọn dấu thích hợp: ${D(...x)} … ${D(...y)}`, sign, ['>', '<', '='].filter(c => c !== sign).concat(['Không so sánh được']), `Phần nguyên bằng nhau thì so sánh phần thập phân từ hàng phần mười, phần trăm…: ${D(...x)} ${sign} ${D(...y)}.`);
  }
  tf(t, 1, '0,7 > 0,65', true, 'So sánh hàng phần mười: 7 > 6 nên 0,7 > 0,65 (có thể viết 0,7 = 0,70 > 0,65).');
  { const ip = ri(3, 18), d = ri(1, 9), d2 = ri(0, 9); const n = `${ip},${d}${d2}`; const r = d >= 5 ? ip + 1 : ip;
    mcq(t, 1, `Làm tròn số ${n} đến hàng đơn vị ta được:`, String(r), [String(d >= 5 ? ip : ip + 1), `${ip},${d}`, String(ip + 2)], `Xét chữ số hàng phần mười là ${d}: ${d >= 5 ? 'từ 5 trở lên thì làm tròn lên' : 'bé hơn 5 thì làm tròn xuống'} → ${r}.`); }
  { const base = ri(3, 8); const vals = [base * 100 + ri(10, 40), base * 100 + ri(41, 70), base * 100 + ri(71, 99), (base - 1) * 100 + ri(50, 99)]; const mx = Math.max(...vals);
    mcq(t, 1, `Số lớn nhất trong các số ${vals.map(v => D(v, 2)).join('; ')} là:`, D(mx, 2), vals.filter(v => v !== mx).map(v => D(v, 2)), 'So sánh phần nguyên trước, rồi đến hàng phần mười, phần trăm.'); }
  { const ip = ri(2, 5); const v = [[ip * 1000 + ri(100, 299), 3], [ip * 100 + ri(31, 59), 2], [ip * 10 + 7, 1], [ip * 100 + ri(80, 95), 2]];
    const sorted = v.slice().sort((a, b) => scaleTo(a[0], a[1], 3) - scaleTo(b[0], b[1], 3));
    order(t, 2, 'Sắp xếp các số theo thứ tự từ bé đến lớn:', sorted.map(x => D(...x)), 'Viết thêm chữ số 0 cho các số có cùng số chữ số ở phần thập phân rồi so sánh.'); }
  { const n = ri(1000, 9999); let r = Math.round(n / 100); if (n % 100 === 50) r = Math.floor(n / 100) + 1; num(t, 2, `Làm tròn số ${D(n, 3)} đến hàng phần mười.`, D(Math.floor(n / 100) + (n % 100 >= 50 ? 1 : 0), 1), `Xét chữ số hàng phần trăm của ${D(n, 3)} là ${Math.floor(n / 10) % 10}: ${(n % 100 >= 50) ? 'từ 5 trở lên → tăng hàng phần mười thêm 1' : 'bé hơn 5 → giữ nguyên hàng phần mười'}.`); }
  { let n; do { n = ri(10000, 99999); } while (n % 10 === 0); const r = Math.floor(n / 10) + (n % 10 >= 5 ? 1 : 0);
    num(t, 2, `Làm tròn số ${D(n, 3)} đến hàng phần trăm.`, D(r, 2), `Xét chữ số hàng phần nghìn là ${n % 10}: ${n % 10 >= 5 ? 'từ 5 trở lên → làm tròn lên' : 'bé hơn 5 → làm tròn xuống'} → ${D(r, 2)}.`); }
  { const a = ri(2, 7); num(t, 2, `Tìm số tự nhiên x, biết: ${a},9 < x < ${a + 1},5`, a + 1, `Số tự nhiên lớn hơn ${a},9 và bé hơn ${a + 1},5 chỉ có ${a + 1}.`); }
  { const names = ['An', 'Bình', 'Chi', 'Dũng']; const w = shuffleCopy([[3, 2], [3, 2], [3, 2], [3, 2]]).map(() => [ri(300, 380), 1]);
    w[1] = [w[0][0] * 10 + ri(1, 9), 2]; w[2] = [w[0][0] + 1, 1]; w[3] = [w[0][0] - 2, 1];
    const vals = w.map(x => scaleTo(x[0], x[1], 2)); const mx = vals.indexOf(Math.max(...vals));
    mcq(t, 3, `Cân nặng của bốn bạn: ${names.map((n, i) => `${n} ${D(...w[i])} kg`).join('; ')}. Bạn nào nặng nhất?`, names[mx], names.filter((_, i) => i !== mx), `So sánh các số thập phân: ${D(...w[mx])} kg là lớn nhất nên ${names[mx]} nặng nhất.`); }
  { let n; do { n = ri(1400, 1499); } while (n % 10 === 0); const r = Math.floor(n / 10) + (n % 10 >= 5 ? 1 : 0);
    num(t, 3, `Chiều cao của Minh Hạ đo được là ${D(n, 3)} m. Làm tròn số đo này đến hàng phần trăm thì được bao nhiêu mét?`, D(r, 2), `Chữ số hàng phần nghìn là ${n % 10} ${n % 10 >= 5 ? '≥ 5 nên làm tròn lên' : '< 5 nên làm tròn xuống'}: ${D(r, 2)} m.`, { unit: 'm' }); }
  { const v = [[ri(50, 59) * 10 + 1, 3], [ri(50, 59) * 10 + ri(1, 9), 2], [ri(60, 69), 2], [ri(5, 5) * 10 + ri(1, 9), 1]];
    const sorted = v.slice().sort((a, b) => scaleTo(b[0], b[1], 3) - scaleTo(a[0], a[1], 3));
    order(t, 3, 'Sắp xếp các số theo thứ tự từ lớn đến bé:', sorted.map(x => D(...x)), 'So sánh phần nguyên trước; nếu bằng nhau thì so sánh từng hàng của phần thập phân.'); }
}

// m06. Viết số đo đại lượng dưới dạng số thập phân
{
  const t = 'm06';
  { const a = ri(2, 9), b = ri(1, 9); num(t, 1, `${a} m ${b} cm = ? m`, D(a * 100 + b, 2), `1 cm = 1/100 m, nên ${b} cm = ${D(b, 2)} m. Vậy ${a} m ${b} cm = ${D(a * 100 + b, 2)} m.`, { unit: 'm' }); }
  { const a = ri(1, 9), b = ri(1, 9) * 100; num(t, 1, `${a} kg ${b} g = ? kg`, D(a * 1000 + b, 3), `1 g = 1/1000 kg, nên ${b} g = ${D(b, 3)} kg. Vậy ${a} kg ${b} g = ${D(a * 1000 + b, 3)} kg.`, { unit: 'kg' }); }
  { const a = ri(1, 9); num(t, 1, `${a} dm = ? m`, D(a, 1), `1 dm = 1/10 m = 0,1 m, nên ${a} dm = ${D(a, 1)} m.`, { unit: 'm' }); }
  { const a = ri(2, 9), b = ri(1, 9) * 10; num(t, 1, `${a} tấn ${b} kg = ? tấn`, D(a * 1000 + b, 3), `1 kg = 1/1000 tấn, nên ${b} kg = ${D(b, 3)} tấn. Vậy ${a} tấn ${b} kg = ${D(a * 1000 + b, 3)} tấn.`, { unit: 'tấn' }); }
  { const a = ri(2, 9), b = ri(11, 99); num(t, 1, `${a} m² ${b} dm² = ? m²`, D(a * 100 + b, 2), `Hai đơn vị đo diện tích liền nhau gấp nhau 100 lần: 1 dm² = 1/100 m². Vậy ${a} m² ${b} dm² = ${D(a * 100 + b, 2)} m².`, { unit: 'm²' }); }
  { const g = ri(1100, 3900); num(t, 2, `${sp(g)} g = ? kg`, D(g, 3), `1000 g = 1 kg nên ${sp(g)} g = ${D(g, 3)} kg (dời dấu phẩy sang trái 3 chữ số).`, { unit: 'kg' }); }
  { const a = ri(2, 9), b = ri(1, 9); num(t, 2, `${a} cm ${b} mm = ? cm`, D(a * 10 + b, 1), `1 mm = 0,1 cm nên ${a} cm ${b} mm = ${D(a * 10 + b, 1)} cm.`, { unit: 'cm' }); }
  { const kg = ri(11, 95) * 10; num(t, 2, `${kg} kg = ? tấn`, D(kg, 3), `1 tấn = 1000 kg nên ${kg} kg = ${D(kg, 3)} tấn.`, { unit: 'tấn' }); }
  { const a = ri(2, 9), b = ri(1, 9); num(t, 2, `${a} m² ${b} dm² = ? m²`, D(a * 100 + b, 2), `${b} dm² = ${D(b, 2)} m² (vì 1 dm² = 0,01 m²). Vậy kết quả là ${D(a * 100 + b, 2)} m². Chú ý: phải viết 0 ở hàng phần mười.`, { unit: 'm²' }); }
  match(t, 3, 'Nối mỗi số đo với số thập phân tương ứng (đơn vị mét):', [['3 m 4 dm', '3,4 m'], ['3 m 4 cm', '3,04 m'], ['3 m 4 mm', '3,004 m'], ['34 cm', '0,34 m']], 'dm là phần mười, cm là phần trăm, mm là phần nghìn của mét.');
  { const a = ri(2, 4), b = ri(10, 90), c = [ri(11, 29), 1]; const tot = a * 100 + b + c[0] * 10;
    num(t, 3, `Một sợi dây dài ${a} m ${b} cm, sợi dây thứ hai dài ${D(...c)} m. Cả hai sợi dây dài bao nhiêu mét?`, D(tot, 2), `Đổi: ${a} m ${b} cm = ${D(a * 100 + b, 2)} m. Tổng: ${D(a * 100 + b, 2)} + ${D(...c)} = ${D(tot, 2)} (m).`, { unit: 'm' }); }
  { const a = ri(2, 6); mcq(t, 3, `Số đo nào bằng ${a},05 kg?`, `${a} kg 50 g`, [`${a} kg 5 g`, `${a} kg 500 g`, `${a + 5} kg`], `${a},05 kg = ${a} kg + 0,05 kg = ${a} kg + 50 g (vì 0,05 kg = 50/1000 kg).`); }
}

// m07. Chuyển đổi đơn vị đo
{
  const t = 'm07';
  { const n = ri(21, 89); num(t, 1, `${D(n, 1)} m = ? cm`, n * 10, `1 m = 100 cm nên ${D(n, 1)} m = ${D(n, 1)} × 100 = ${n * 10} cm.`, { unit: 'cm' }); }
  { const n = ri(11, 59); num(t, 1, `${D(n, 1)} kg = ? g`, sp(n * 100), `1 kg = 1000 g nên ${D(n, 1)} kg = ${D(n, 1)} × 1000 = ${sp(n * 100)} g.`, { unit: 'g' }); }
  { const n = ri(2, 9); num(t, 1, `${n} m² = ? dm²`, n * 100, `1 m² = 100 dm² nên ${n} m² = ${n * 100} dm².`, { unit: 'dm²' }); }
  mcq(t, 1, '1 tạ = ? kg', '100 kg', ['10 kg', '1000 kg', '50 kg'], 'Thứ tự: tấn – tạ – yến – kg. 1 tạ = 10 yến = 100 kg.');
  tf(t, 1, '1 m² = 100 cm²', false, 'Sai. 1 m² = 100 dm² = 10 000 cm². Hai đơn vị diện tích liền nhau hơn kém nhau 100 lần.');
  { const n = ri(11, 99); num(t, 2, `${D(n, 2)} tấn = ? kg`, n * 10, `1 tấn = 1000 kg nên ${D(n, 2)} tấn = ${n * 10} kg.`, { unit: 'kg' }); }
  { const n = ri(21, 89); num(t, 2, `${D(n, 1)} dm² = ? cm²`, n * 10, `1 dm² = 100 cm² nên ${D(n, 1)} dm² = ${n * 10} cm².`, { unit: 'cm²' }); }
  { const n = ri(101, 189); num(t, 2, `${D(n, 2)} km = ? m`, sp(n * 10), `1 km = 1000 m nên ${D(n, 2)} km = ${sp(n * 10)} m.`, { unit: 'm' }); }
  { const n = ri(11, 99); num(t, 2, `${n} dm² = ? m²`, D(n, 2), `100 dm² = 1 m² nên ${n} dm² = ${D(n, 2)} m².`, { unit: 'm²' }); }
  { const m = ri(12, 35) * 100; const k = ri(2, 4); const per = m / k; num(t, 3, `Một con đường dài ${D(m / 10, 2)} km. Người ta trồng cây đều trên ${k} đoạn bằng nhau. Mỗi đoạn dài bao nhiêu mét?`, sp(per), `Đổi ${D(m / 10, 2)} km = ${sp(m)} m. Mỗi đoạn dài: ${sp(m)} : ${k} = ${sp(per)} (m).`, { unit: 'm' }); }
  { const a = ri(2, 4), b = ri(200, 800); const tot = a * 1000 + b; mcq(t, 3, `Bao gạo nặng ${a} kg ${b} g. Số đo đó bằng bao nhiêu gam?`, `${sp(tot)} g`, [`${sp(a * 1000 + b * 10)} g`, `${sp(a * 100 + b)} g`, `${sp(tot * 10)} g`], `${a} kg = ${sp(a * 1000)} g. ${sp(a * 1000)} + ${b} = ${sp(tot)} g.`); }
  fill(t, 3, 'Điền số: 5 m² 7 dm² = ___ dm²', ['507'], '5 m² = 500 dm². 500 + 7 = 507 dm². (Không viết 57 vì 1 m² = 100 dm².)');
}

// m08. Ki-lô-mét vuông, héc-ta
{
  const t = 'm08';
  mcq(t, 1, '1 km² = ? m²', '1 000 000 m²', ['1 000 m²', '10 000 m²', '100 000 m²'], '1 km² là diện tích hình vuông cạnh 1 km = 1000 m: 1000 × 1000 = 1 000 000 m².');
  mcq(t, 1, '1 ha = ? m²', '10 000 m²', ['1 000 m²', '100 m²', '100 000 m²'], '1 héc-ta là diện tích hình vuông cạnh 100 m: 100 × 100 = 10 000 m².');
  { const n = ri(2, 9); num(t, 1, `${n} ha = ? m²`, sp(n * 10000), `1 ha = 10 000 m² nên ${n} ha = ${sp(n * 10000)} m².`, { unit: 'm²' }); }
  tf(t, 1, '1 km² = 100 ha', true, 'Đúng. 1 km² = 1 000 000 m², 1 ha = 10 000 m² nên 1 km² = 100 ha.');
  mcq(t, 1, 'Đơn vị nào thích hợp nhất để đo diện tích một tỉnh?', 'km²', ['cm²', 'dm²', 'm²'], 'Diện tích rất lớn như diện tích tỉnh, quốc gia thường đo bằng ki-lô-mét vuông (km²).');
  { const n = ri(2, 9); num(t, 2, `${n} km² = ? ha`, n * 100, `1 km² = 100 ha nên ${n} km² = ${n * 100} ha.`, { unit: 'ha' }); }
  { const n = ri(12, 48) * 1000 + 500 * ri(0, 1); num(t, 2, `${sp(n)} m² = ? ha`, D(n / 100, 2), `10 000 m² = 1 ha nên ${sp(n)} m² = ${D(n / 100, 2)} ha.`, { unit: 'ha' }); }
  { const n = ri(1, 9); num(t, 2, `0,${n} km² = ? ha`, n * 10, `1 km² = 100 ha nên 0,${n} km² = 0,${n} × 100 = ${n * 10} ha.`, { unit: 'ha' }); }
  { const n = ri(3, 9); mcq(t, 2, `${n} ha = ? km²`, `0,0${n} km²`, [`0,${n} km²`, `${n * 100} km²`, `0,00${n} km²`], `100 ha = 1 km² nên ${n} ha = ${n}/100 km² = 0,0${n} km².`); }
  { const a = pick([400, 500, 250, 200]), b = pick([250, 200, 300, 150]); num(t, 3, `Một cánh đồng hình chữ nhật có chiều dài ${a} m, chiều rộng ${b} m. Diện tích cánh đồng là bao nhiêu héc-ta?`, D(a * b / 100, 2), `Diện tích: ${a} × ${b} = ${sp(a * b)} (m²). Đổi: ${sp(a * b)} m² = ${D(a * b / 100, 2)} ha.`, { unit: 'ha' }); }
  { const a = ri(11, 39), b = ri(110, 290); num(t, 3, `Khu rừng A rộng ${D(a, 1)} km², khu rừng B rộng ${b} ha. Cả hai khu rừng rộng bao nhiêu héc-ta?`, a * 10 + b, `Đổi ${D(a, 1)} km² = ${a * 10} ha. Tổng: ${a * 10} + ${b} = ${a * 10 + b} (ha).`, { unit: 'ha' }); }
  { const k = ri(2, 6); mcq(t, 3, `So sánh: ${k} km² … ${k * 100 - 1} ha`, '>', ['<', '=', 'Không so sánh được'], `${k} km² = ${k * 100} ha > ${k * 100 - 1} ha.`); }
}

// m09. Bốn phép tính với số thập phân
{
  const t = 'm09';
  { const a = ri(1000, 9999), b = ri(100, 999); num(t, 1, `Tính: ${D(a, 2)} + ${D(b, 1)} = ?`, D(a + b * 10, 2), `Đặt tính sao cho các dấu phẩy thẳng cột: ${D(a, 2)} + ${D(b * 10, 2)} = ${D(a + b * 10, 2)}.`); }
  { const a = ri(5000, 9999), b = ri(1000, 4999); num(t, 1, `Tính: ${D(a, 2)} − ${D(b, 2)} = ?`, D(a - b, 2), `Viết dấu phẩy thẳng cột, trừ như số tự nhiên: ${D(a - b, 2)}.`); }
  { const a = ri(111, 999), b = ri(3, 9); num(t, 1, `Tính: ${D(a, 2)} × ${b} = ?`, D(a * b, 2), `Nhân như số tự nhiên: ${a} × ${b} = ${a * b}; phần thập phân của thừa số có 2 chữ số nên đếm từ phải sang trái 2 chữ số rồi đặt dấu phẩy: ${D(a * b, 2)}.`); }
  { const b = ri(3, 9), q = ri(111, 999); num(t, 1, `Tính: ${D(q * b, 2)} : ${b} = ?`, D(q, 2), `Chia như số tự nhiên, khi chia đến phần thập phân thì đặt dấu phẩy vào thương: ${D(q * b, 2)} : ${b} = ${D(q, 2)}.`); }
  tf(t, 1, 'Khi cộng hai số thập phân, ta đặt tính sao cho các chữ số cùng hàng và các dấu phẩy thẳng cột với nhau.', true, 'Đúng, các dấu phẩy phải thẳng cột thì chữ số cùng hàng mới thẳng cột.');
  { const a = ri(11, 99), b = ri(11, 49); num(t, 2, `Tính: ${D(a, 1)} × ${D(b, 1)} = ?`, D(a * b, 2), `Nhân ${a} × ${b} = ${a * b}. Hai thừa số có tổng cộng 2 chữ số ở phần thập phân nên tích có 2 chữ số ở phần thập phân: ${D(a * b, 2)}.`); }
  { const b = pick([12, 15, 25, 16, 24]), q = ri(11, 99); num(t, 2, `Tính: ${D(q * b, 2)} : ${D(b, 1)} = ?`, D(q, 1), `Dời dấu phẩy của số chia và số bị chia sang phải 1 chữ số: ${D(q * b, 1)} : ${b} = ${D(q, 1)}.`); }
  { const b = pick([[25, 1], [5, 1], [125, 2], [4, 1]]); const a = ri(2, 9) * (b[0] === 125 ? 1 : 1); const res100 = a * 10 ** b[1] * 100 / b[0];
    if (Number.isInteger(res100)) num(t, 2, `Tính: ${a} : ${D(...b)} = ?`, D(res100, 2), `Viết thêm chữ số 0 vào số bị chia và bỏ dấu phẩy ở số chia: ${a * 10 ** b[1]} : ${b[0]} = ${D(res100, 2)}.`);
    else throw new Error('m09 chia'); }
  { const a = ri(11, 49), b = ri(11, 49), c = ri(2, 5); num(t, 2, `Tính giá trị biểu thức: ${D(a, 1)} + ${D(b, 1)} × ${c} = ?`, D(a + b * c, 1), `Nhân trước: ${D(b, 1)} × ${c} = ${D(b * c, 1)}. Rồi cộng: ${D(a, 1)} + ${D(b * c, 1)} = ${D(a + b * c, 1)}.`); }
  { const kg = ri(15, 45), price = ri(18, 36) * 1000; const cost = kg * price / 10; num(t, 3, `Mỗi ki-lô-gam táo giá ${sp(price)} đồng. Mẹ mua ${D(kg, 1)} kg táo thì phải trả bao nhiêu tiền?`, sp(cost), `Số tiền: ${sp(price)} × ${D(kg, 1)} = ${sp(cost)} (đồng).`, { unit: 'đồng' }); }
  { const n = pick([4, 5, 8]), each = ri(11, 49) * (n === 8 ? 5 : 1); const tot = each * n; num(t, 3, `Có ${D(tot, 2)} lít nước mắm chia đều vào ${n} chai. Mỗi chai có bao nhiêu lít nước mắm?`, D(each, 2), `Mỗi chai: ${D(tot, 2)} : ${n} = ${D(each, 2)} (l).`, { unit: 'l' }); }
  { const L = ri(51, 99), W = ri(21, 49); num(t, 3, `Một mảnh vườn hình chữ nhật có chiều dài ${D(L, 1)} m, chiều rộng ${D(W, 1)} m. Tính diện tích mảnh vườn.`, D(L * W, 2), `Diện tích = dài × rộng = ${D(L, 1)} × ${D(W, 1)} = ${D(L * W, 2)} (m²).`, { unit: 'm²' }); }
}

// m10. Tính nhẩm, tính nhanh, tính thuận tiện
{
  const t = 'm10';
  { const a = ri(11, 99); num(t, 1, `Tính nhanh: ${D(a, 1)} × 25 × 4 = ?`, D(a * 100, 1), `${D(a, 1)} × (25 × 4) = ${D(a, 1)} × 100 = ${D(a * 100, 1)}.`); }
  { const a = ri(11, 99); num(t, 1, `Tính nhanh: 0,5 × ${D(a, 1)} × 2 = ?`, D(a, 1), `(0,5 × 2) × ${D(a, 1)} = 1 × ${D(a, 1)} = ${D(a, 1)}.`); }
  { const a = ri(11, 39), b = 100 - a, c = ri(11, 49); num(t, 1, `Tính nhanh: ${D(a, 1)} + ${D(c, 1)} + ${D(b, 1)} = ?`, D(100 + c, 1), `Nhóm ${D(a, 1)} + ${D(b, 1)} = 10, rồi 10 + ${D(c, 1)} = ${D(100 + c, 1)}.`); }
  tf(t, 1, 'a × b = b × a là tính chất giao hoán của phép nhân.', true, 'Đúng. Khi đổi chỗ các thừa số trong một tích thì tích không thay đổi.');
  { const a = ri(2, 9); num(t, 1, `Tính nhẩm: ${a},5 × 2 = ?`, a * 2 + 1, `${a},5 × 2 = ${a} × 2 + 0,5 × 2 = ${a * 2} + 1 = ${a * 2 + 1}.`); }
  { const a = ri(11, 99), b = ri(11, 89), c = 100 - b; num(t, 2, `Tính bằng cách thuận tiện: ${D(a, 1)} × ${D(b, 1)} + ${D(a, 1)} × ${D(c, 1)} = ?`, D(a * 10, 1), `${D(a, 1)} × (${D(b, 1)} + ${D(c, 1)}) = ${D(a, 1)} × 10 = ${D(a * 10, 1)}.`); }
  { const a = ri(11, 99); num(t, 2, `Tính bằng cách thuận tiện: ${D(a, 1)} × 99 + ${D(a, 1)} = ?`, D(a * 100, 1), `${D(a, 1)} × 99 + ${D(a, 1)} × 1 = ${D(a, 1)} × (99 + 1) = ${D(a, 1)} × 100 = ${D(a * 100, 1)}.`); }
  { const a = ri(11, 99); num(t, 2, `Tính nhanh: 2,5 × ${D(a, 1)} × 4 = ?`, D(a * 10, 1), `(2,5 × 4) × ${D(a, 1)} = 10 × ${D(a, 1)} = ${D(a * 10, 1)}.`); }
  mcq(t, 2, 'Đẳng thức a × (b + c) = a × b + a × c thể hiện tính chất nào?', 'Nhân một số với một tổng', ['Giao hoán của phép nhân', 'Kết hợp của phép nhân', 'Nhân với số 1'], 'Muốn nhân một số với một tổng, ta nhân số đó với từng số hạng của tổng rồi cộng các kết quả lại.');
  { const a = ri(2, 9); num(t, 3, `Tính nhanh: 12,5 × ${a} × 0,8 = ?`, a * 10, `12,5 × 0,8 = 10, nên 12,5 × ${a} × 0,8 = 10 × ${a} = ${a * 10}.`); }
  num(t, 3, 'Tính nhanh: 0,1 + 0,2 + 0,3 + 0,4 + 0,5 + 0,6 + 0,7 + 0,8 + 0,9 = ?', '4,5', 'Ghép cặp: (0,1 + 0,9) + (0,2 + 0,8) + (0,3 + 0,7) + (0,4 + 0,6) + 0,5 = 1 + 1 + 1 + 1 + 0,5 = 4,5.');
  { const a = ri(11, 99), b = ri(111, 199), c = b - 100; num(t, 3, `Tính bằng cách thuận tiện: ${D(a, 1)} × ${D(b, 1)} − ${D(a, 1)} × ${D(c, 1)} = ?`, D(a * 10, 1), `${D(a, 1)} × (${D(b, 1)} − ${D(c, 1)}) = ${D(a, 1)} × 10 = ${D(a * 10, 1)}.`); }
}

// m11. Nhân, chia với 10, 100, 1000, 0,1, 0,01, 0,001
{
  const t = 'm11';
  { const a = ri(1001, 9999); num(t, 1, `${D(a, 3)} × 10 = ?`, D(a, 2), `Nhân với 10: dời dấu phẩy sang PHẢI 1 chữ số → ${D(a, 2)}.`); }
  { const a = ri(1001, 9999); num(t, 1, `${D(a, 3)} × 100 = ?`, D(a, 1), `Nhân với 100: dời dấu phẩy sang PHẢI 2 chữ số → ${D(a, 1)}.`); }
  { const a = ri(101, 999); num(t, 1, `${D(a, 1)} : 10 = ?`, D(a, 2), `Chia cho 10: dời dấu phẩy sang TRÁI 1 chữ số → ${D(a, 2)}.`); }
  { const a = ri(101, 999); num(t, 1, `${D(a, 1)} × 0,1 = ?`, D(a, 2), `Nhân với 0,1: dời dấu phẩy sang TRÁI 1 chữ số → ${D(a, 2)}.`); }
  tf(t, 1, 'Nhân một số thập phân với 0,1 cũng giống như chia số đó cho 10.', true, 'Đúng: × 0,1 và : 10 đều dời dấu phẩy sang trái 1 chữ số.');
  { const a = ri(101, 999); num(t, 2, `${D(a, 2)} : 0,01 = ?`, String(a), `Chia cho 0,01 giống nhân với 100: dời dấu phẩy sang PHẢI 2 chữ số → ${a}.`); }
  { const a = ri(11, 99); num(t, 2, `${D(a, 1)} × 0,001 = ?`, D(a, 4), `Nhân với 0,001: dời dấu phẩy sang TRÁI 3 chữ số (thêm chữ số 0 nếu thiếu) → ${D(a, 4)}.`); }
  { const a = ri(11, 99) * 10 + ri(1, 9); num(t, 2, `${D(a, 1)} : 1000 = ?`, D(a, 4), `Chia cho 1000: dời dấu phẩy sang TRÁI 3 chữ số → ${D(a, 4)}.`); }
  mcq(t, 2, 'Chia một số thập phân cho 0,1 ta được kết quả giống như:', 'Nhân số đó với 10', ['Chia số đó cho 10', 'Nhân số đó với 0,01', 'Chia số đó cho 100'], 'Chia cho 0,1 = nhân với 10: dời dấu phẩy sang phải 1 chữ số.');
  { const a = ri(101, 999); fill(t, 3, `Điền số thích hợp: ${D(a, 2)} × ___ = ${a}`, ['100'], `Từ ${D(a, 2)} thành ${a}, dấu phẩy dời sang phải 2 chữ số → nhân với 100.`); }
  { const g = pick([25, 125, 75, 45]); num(t, 3, `Mỗi gói kẹo nặng ${D(g, 3)} kg. Hỏi 100 gói kẹo như thế nặng bao nhiêu ki-lô-gam?`, D(g * 100, 3), `${D(g, 3)} × 100 = ${D(g * 100, 3)} (kg).`, { unit: 'kg' }); }
  { const a = ri(11, 99); mcq(t, 3, `Kết quả nào bằng ${D(a, 1)} × 0,01?`, `${D(a, 1)} : 100`, [`${D(a, 1)} × 100`, `${D(a, 1)} : 10`, `${D(a, 1)} : 0,01`], 'Nhân với 0,01 cũng như chia cho 100 (dời dấu phẩy sang trái 2 chữ số).'); }
}

// m12. Hình tam giác và diện tích
{
  const t = 'm12';
  mcq(t, 1, 'Trong tam giác ABC ở hình bên, đoạn thẳng nào là đường cao ứng với đáy BC?', 'AH', ['AB', 'AC', 'BC'], 'Đường cao là đoạn thẳng kẻ từ đỉnh A vuông góc với đáy BC, đó là AH.', { svg: triHeight, kind: 'image' });
  for (let k = 0; k < 2; k++) { const a = ri(6, 24), h = ri(4, 16) & ~1 || 6; num(t, 1, `Tính diện tích hình tam giác có độ dài đáy ${a} cm và chiều cao ${h} cm.`, a * h / 2, `S = độ dài đáy × chiều cao : 2 = ${a} × ${h} : 2 = ${a * h / 2} (cm²).`, { unit: 'cm²' }); }
  mcq(t, 1, 'Muốn tính diện tích hình tam giác, ta làm thế nào?', 'Lấy độ dài đáy nhân với chiều cao (cùng đơn vị đo) rồi chia cho 2', ['Lấy độ dài đáy nhân với chiều cao', 'Lấy tổng ba cạnh chia cho 2', 'Lấy độ dài đáy cộng chiều cao rồi nhân 2'], 'S = a × h : 2, với a và h cùng đơn vị đo.');
  mcq(t, 1, 'Hình tam giác bên là tam giác gì?', 'Tam giác có một góc vuông', ['Tam giác có ba góc nhọn', 'Tam giác có một góc tù', 'Tam giác đều'], 'Hình có kí hiệu góc vuông ở một đỉnh nên là tam giác có một góc vuông (tam giác vuông).', { svg: triFig('vuong'), kind: 'image' });
  { const a = ri(21, 89), h = ri(11, 39); const s = a * h; num(t, 2, `Tính diện tích hình tam giác có độ dài đáy ${D(a, 1)} m và chiều cao ${D(h, 1)} m.`, D(s * 5, 3), `S = ${D(a, 1)} × ${D(h, 1)} : 2 = ${D(s, 2)} : 2 = ${D(s * 5, 3)} (m²).`, { unit: 'm²' }); }
  { const a = ri(3, 9), hcm = ri(12, 48) & ~1; num(t, 2, `Tam giác có độ dài đáy ${a} dm, chiều cao ${hcm} cm. Tính diện tích tam giác theo xăng-ti-mét vuông.`, a * 10 * hcm / 2, `Đổi ${a} dm = ${a * 10} cm. S = ${a * 10} × ${hcm} : 2 = ${a * 10 * hcm / 2} (cm²).`, { unit: 'cm²' }); }
  { const a = ri(8, 20), h = ri(5, 14); const s = a * h / 2; if (!Number.isInteger(s)) { } num(t, 2, `Một tam giác có diện tích ${D(a * h * 5, 1)} cm² và chiều cao ${h} cm. Tính độ dài đáy.`, a, `Đáy = S × 2 : chiều cao = ${D(a * h * 5, 1)} × 2 : ${h} = ${a} (cm).`, { unit: 'cm' }); }
  { const p = ri(6, 15), q = ri(4, 12) * 2; num(t, 2, `Tam giác vuông có hai cạnh góc vuông dài ${p} cm và ${q} cm. Tính diện tích.`, p * q / 2, `Ở tam giác vuông, một cạnh góc vuông là đáy, cạnh kia là chiều cao: S = ${p} × ${q} : 2 = ${p * q / 2} (cm²).`, { unit: 'cm²' }); }
  { const a = ri(12, 30) * 2, h = ri(10, 25); const s = a * h / 2, perm = ri(2, 5); num(t, 3, `Một mảnh đất hình tam giác có đáy ${a} m, chiều cao ${h} m. Người ta trồng rau, cứ mỗi mét vuông thu được ${perm} kg rau. Hỏi thu được bao nhiêu ki-lô-gam rau?`, s * perm, `Diện tích: ${a} × ${h} : 2 = ${s} (m²). Số rau: ${s} × ${perm} = ${s * perm} (kg).`, { unit: 'kg' }); }
  { const L = ri(8, 16), W = ri(5, 10) * 2; num(t, 3, `Hình chữ nhật ABCD có chiều dài ${L} cm, chiều rộng ${W} cm. Nối A với C ta được tam giác ABC. Tính diện tích tam giác ABC.`, L * W / 2, `Tam giác ABC vuông tại B, hai cạnh góc vuông là ${L} cm và ${W} cm. S = ${L} × ${W} : 2 = ${L * W / 2} (cm²) – bằng nửa diện tích hình chữ nhật.`, { unit: 'cm²' }); }
  { const a = ri(10, 24), h = ri(6, 18); const S = a * h / 2; num(t, 3, `Tam giác có diện tích ${D(a * h * 5, 1)} dm², đáy ${a} dm. Tính chiều cao tam giác.`, h, `Chiều cao = S × 2 : đáy = ${D(a * h * 5, 1)} × 2 : ${a} = ${h} (dm).`, { unit: 'dm' }); }
}

// m13. Hình thang và diện tích
{
  const t = 'm13';
  mcq(t, 1, 'Công thức tính diện tích hình thang (a, b là độ dài hai đáy, h là chiều cao) là:', 'S = (a + b) × h : 2', ['S = a × b × h', 'S = (a + b) × 2', 'S = (a + b) : h × 2'], 'Diện tích hình thang bằng tổng độ dài hai đáy nhân với chiều cao (cùng đơn vị đo) rồi chia cho 2.');
  for (let k = 0; k < 2; k++) { const a = ri(8, 20), b = ri(4, a - 2), h = ri(3, 12); if ((a + b) * h % 2) { k--; continue; } num(t, 1, `Tính diện tích hình thang có độ dài hai đáy là ${a} cm và ${b} cm, chiều cao ${h} cm.`, (a + b) * h / 2, `S = (${a} + ${b}) × ${h} : 2 = ${a + b} × ${h} : 2 = ${(a + b) * h / 2} (cm²).`, { unit: 'cm²' }); }
  mcq(t, 1, 'Hình nào trong các hình bên là hình thang?', 'Hình A', ['Hình B', 'Hình C', 'Hình D'], 'Hình thang có một cặp cạnh đối diện song song (hai đáy). Hình A có đáy trên và đáy dưới song song, hai cạnh bên không song song.', { svg: shapesForTrap, kind: 'image' });
  tf(t, 1, 'Hình thang có một cặp cạnh đối diện song song.', true, 'Đúng. Hai cạnh song song gọi là hai đáy, hai cạnh còn lại là hai cạnh bên.');
  { const a = ri(41, 89), b = ri(21, 39), h = ri(2, 8) * 2; num(t, 2, `Tính diện tích hình thang có hai đáy ${D(a, 1)} m và ${D(b, 1)} m, chiều cao ${h} m.`, D((a + b) * h / 2, 1), `S = (${D(a, 1)} + ${D(b, 1)}) × ${h} : 2 = ${D(a + b, 1)} × ${h} : 2 = ${D((a + b) * h / 2, 1)} (m²).`, { unit: 'm²' }); }
  { const a = ri(10, 20), b = ri(4, 9), h = ri(4, 12); const S = (a + b) * h; num(t, 2, `Hình thang có diện tích ${D(S * 5, 1)} cm², tổng hai đáy là ${a + b} cm. Tính chiều cao hình thang.`, h, `h = S × 2 : (a + b) = ${D(S * 5, 1)} × 2 : ${a + b} = ${h} (cm).`, { unit: 'cm' }); }
  { const a = ri(2, 5), b = ri(12, 18), h = ri(6, 14) * 2; num(t, 2, `Hình thang có đáy lớn ${a} dm, đáy bé ${b} cm, chiều cao ${h} cm. Tính diện tích theo cm².`, (a * 10 + b) * h / 2, `Đổi ${a} dm = ${a * 10} cm. S = (${a * 10} + ${b}) × ${h} : 2 = ${(a * 10 + b) * h / 2} (cm²).`, { unit: 'cm²' }); }
  { const a = ri(8, 15), b = ri(4, 7), h = ri(4, 9) * 2; mcq(t, 2, `Hình thang vuông có hai đáy ${a} cm và ${b} cm, cạnh bên vuông góc với hai đáy dài ${h} cm. Diện tích là:`, `${(a + b) * h / 2} cm²`, [`${(a + b) * h} cm²`, `${a * b * h} cm²`, `${(a + b + h) * 2} cm²`], `Ở hình thang vuông, cạnh bên vuông góc với hai đáy chính là chiều cao. S = (${a} + ${b}) × ${h} : 2 = ${(a + b) * h / 2} (cm²).`); }
  { const a = ri(6, 12) * 10, b = ri(3, 5) * 10, h = ri(3, 6) * 10, kg = pick([2, 3]); const S = (a + b) * h / 2; num(t, 3, `Một thửa ruộng hình thang có hai đáy ${a} m và ${b} m, chiều cao ${h} m. Cứ 10 m² thu hoạch được ${kg * 10} kg thóc. Hỏi thu được bao nhiêu ki-lô-gam thóc?`, sp(S / 10 * kg * 10), `Diện tích: (${a} + ${b}) × ${h} : 2 = ${sp(S)} (m²). ${sp(S)} : 10 = ${sp(S / 10)} (lần 10 m²). Số thóc: ${sp(S / 10)} × ${kg * 10} = ${sp(S / 10 * kg * 10)} (kg).`, { unit: 'kg' }); }
  { const a = ri(14, 24), b = ri(6, 12), h = ri(4, 10) * 2; const S = (a + b) * h / 2; num(t, 3, `Hình thang có diện tích ${S} cm², chiều cao ${h} cm. Tính tổng độ dài hai đáy.`, a + b, `Tổng hai đáy = S × 2 : h = ${S} × 2 : ${h} = ${a + b} (cm).`, { unit: 'cm' }); }
  { const b = ri(6, 12), d = ri(2, 6) * 2, h = ri(4, 10); const a = b + d; num(t, 3, `Hình thang có đáy bé ${b} m, đáy lớn hơn đáy bé ${d} m, chiều cao ${h} m. Tính diện tích hình thang.`, (a + b) * h / 2, `Đáy lớn: ${b} + ${d} = ${a} (m). S = (${a} + ${b}) × ${h} : 2 = ${(a + b) * h / 2} (m²).`, { unit: 'm²' }); }
}

// m14. Đường tròn, bán kính, đường kính
{
  const t = 'm14';
  { const r = ri(3, 15); num(t, 1, `Hình tròn có bán kính ${r} cm. Đường kính của hình tròn là bao nhiêu xăng-ti-mét?`, r * 2, `Đường kính gấp 2 lần bán kính: d = ${r} × 2 = ${r * 2} (cm).`, { unit: 'cm' }); }
  { const d = ri(3, 15) * 2; num(t, 1, `Hình tròn có đường kính ${d} dm. Bán kính là bao nhiêu đề-xi-mét?`, d / 2, `Bán kính bằng một nửa đường kính: r = ${d} : 2 = ${d / 2} (dm).`, { unit: 'dm' }); }
  mcq(t, 1, 'Đoạn thẳng nối tâm hình tròn với một điểm trên đường tròn gọi là:', 'Bán kính', ['Đường kính', 'Chu vi', 'Dây cung'], 'Bán kính nối tâm O với một điểm trên đường tròn.');
  mcq(t, 1, 'Trong hình bên, đoạn thẳng nào là bán kính?', 'OA', ['MN', 'OM', 'AP'], 'OA nối tâm O với điểm A nằm trên đường tròn. MN đi qua tâm là đường kính. OP không chạm đường tròn nên không phải bán kính.', { svg: circleFig, kind: 'image' });
  tf(t, 1, 'Trong một hình tròn, tất cả các bán kính đều bằng nhau.', true, 'Đúng. Mọi điểm trên đường tròn cách đều tâm.');
  { const d = ri(21, 99); num(t, 2, `Hình tròn có đường kính ${D(d, 1)} m. Tính bán kính.`, D(d * 5, 2), `r = d : 2 = ${D(d, 1)} : 2 = ${D(d * 5, 2)} (m).`, { unit: 'm' }); }
  mcq(t, 2, 'Muốn vẽ hình tròn tâm O bán kính 3 cm bằng com-pa, ta mở khẩu độ com-pa:', '3 cm', ['6 cm', '1,5 cm', '9 cm'], 'Khẩu độ com-pa (khoảng cách giữa đầu kim và đầu chì) bằng bán kính = 3 cm.');
  order(t, 2, 'Sắp xếp các bước vẽ hình tròn tâm O, bán kính 2 cm:', ['Chấm một điểm O làm tâm', 'Mở com-pa với khoảng cách 2 cm trên thước', 'Đặt đầu có kim của com-pa vào điểm O', 'Quay đầu bút chì một vòng để vẽ hình tròn'], 'Xác định tâm → mở khẩu độ bằng bán kính → đặt kim vào tâm → quay một vòng.');
  { const r1 = ri(4, 9), d2 = r1 * 2 + 2; mcq(t, 2, `Hình tròn A có bán kính ${r1} cm, hình tròn B có đường kính ${d2} cm. Khẳng định nào đúng?`, 'Hình tròn B lớn hơn hình tròn A', ['Hình tròn A lớn hơn hình tròn B', 'Hai hình tròn bằng nhau', 'Không so sánh được'], `Bán kính hình B là ${d2} : 2 = ${d2 / 2} cm > ${r1} cm nên hình tròn B lớn hơn.`); }
  { const d = pick([50, 60, 70]); num(t, 3, `Bánh xe đạp có đường kính ${d} cm. Từ tâm bánh xe đến vành xe dài bao nhiêu xăng-ti-mét?`, d / 2, `Khoảng cách từ tâm đến vành là bán kính: ${d} : 2 = ${d / 2} (cm).`, { unit: 'cm' }); }
  { const a = ri(4, 12) * 2; num(t, 3, `Vẽ hình tròn lớn nhất nằm trong hình vuông cạnh ${a} cm (hình tròn chạm cả 4 cạnh). Bán kính hình tròn là bao nhiêu?`, a / 2, `Đường kính hình tròn bằng cạnh hình vuông = ${a} cm, nên bán kính = ${a} : 2 = ${a / 2} (cm).`, { unit: 'cm' }); }
  { const r = ri(3, 8); mcq(t, 3, `Cho hình tròn tâm O bán kính ${r} cm. Điểm M cách O một khoảng ${r + 1} cm. Điểm M nằm ở đâu?`, 'Nằm ngoài hình tròn', ['Nằm trên đường tròn', 'Nằm trong hình tròn', 'Trùng với tâm O'], `OM = ${r + 1} cm > bán kính ${r} cm nên M nằm ngoài hình tròn.`); }
}

// m15. Chu vi và diện tích hình tròn (π = 3,14)
{
  const t = 'm15';
  { const d = ri(2, 12); num(t, 1, `Tính chu vi hình tròn có đường kính ${d} cm.`, D(d * 314, 2), `C = d × 3,14 = ${d} × 3,14 = ${D(d * 314, 2)} (cm).`, { unit: 'cm' }); }
  { const r = ri(2, 10); num(t, 1, `Tính chu vi hình tròn có bán kính ${r} cm.`, D(r * 2 * 314, 2), `C = r × 2 × 3,14 = ${r} × 2 × 3,14 = ${D(r * 2 * 314, 2)} (cm).`, { unit: 'cm' }); }
  { const r = ri(2, 10); num(t, 1, `Tính diện tích hình tròn có bán kính ${r} cm.`, D(r * r * 314, 2), `S = r × r × 3,14 = ${r} × ${r} × 3,14 = ${D(r * r * 314, 2)} (cm²).`, { unit: 'cm²' }); }
  mcq(t, 1, 'Công thức tính diện tích hình tròn bán kính r là:', 'S = r × r × 3,14', ['S = r × 2 × 3,14', 'S = r × 3,14', 'S = r × r × 2'], 'Diện tích hình tròn = bán kính nhân bán kính nhân 3,14. (r × 2 × 3,14 là chu vi.)');
  tf(t, 1, 'Muốn tính chu vi hình tròn, ta lấy đường kính nhân với 3,14.', true, 'Đúng: C = d × 3,14 (hoặc C = r × 2 × 3,14).');
  { const r = ri(11, 49); num(t, 2, `Tính diện tích hình tròn có bán kính ${D(r, 1)} dm.`, D(r * r * 314, 4), `S = ${D(r, 1)} × ${D(r, 1)} × 3,14 = ${D(r * r, 2)} × 3,14 = ${D(r * r * 314, 4)} (dm²).`, { unit: 'dm²' }); }
  { const d = ri(3, 15); num(t, 2, `Một hình tròn có chu vi ${D(d * 314, 2)} cm. Tính đường kính.`, d, `d = C : 3,14 = ${D(d * 314, 2)} : 3,14 = ${d} (cm).`, { unit: 'cm' }); }
  { const r = ri(3, 12); num(t, 2, `Một hình tròn có chu vi ${D(r * 628, 2)} m. Tính bán kính.`, r, `r = C : 2 : 3,14 = ${D(r * 628, 2)} : 2 : 3,14 = ${r} (m).`, { unit: 'm' }); }
  { const d = ri(2, 10) * 2; num(t, 2, `Tính diện tích hình tròn có đường kính ${d} cm.`, D((d / 2) ** 2 * 314, 2), `Bán kính: ${d} : 2 = ${d / 2} (cm). S = ${d / 2} × ${d / 2} × 3,14 = ${D((d / 2) ** 2 * 314, 2)} (cm²).`, { unit: 'cm²' }); }
  { const d = pick([5, 6, 7]) , n = pick([10, 100]); const C = d * 314; num(t, 3, `Bánh xe có đường kính ${D(d, 1)} m. Bánh xe lăn trên mặt đất được ${n} vòng thì người đi xe đi được bao nhiêu mét?`, D(C * n, 3), `Chu vi bánh xe: ${D(d, 1)} × 3,14 = ${D(C, 3)} (m). Đi được: ${D(C, 3)} × ${n} = ${D(C * n, 3)} (m).`, { unit: 'm' }); }
  { const r = ri(3, 8), price = pick([20000, 15000, 25000]); const C = r * 628; num(t, 3, `Một bồn hoa hình tròn có bán kính ${r} m. Người ta làm hàng rào quanh bồn hoa, mỗi mét hàng rào giá ${sp(price)} đồng. Hỏi làm hàng rào hết bao nhiêu tiền?`, sp(C * price / 100), `Chu vi bồn hoa: ${r} × 2 × 3,14 = ${D(C, 2)} (m). Tiền làm rào: ${D(C, 2)} × ${sp(price)} = ${sp(C * price / 100)} (đồng).`, { unit: 'đồng' }); }
  { const R2 = ri(4, 8), r2 = R2 - ri(1, 2); const S = (R2 * R2 - r2 * r2) * 314; num(t, 3, `Một tấm bìa hình tròn bán kính ${R2} cm bị khoét ở giữa một hình tròn cùng tâm, bán kính ${r2} cm. Tính diện tích phần bìa còn lại.`, D(S, 2), `Diện tích hình tròn lớn: ${R2} × ${R2} × 3,14 = ${D(R2 * R2 * 314, 2)} (cm²). Hình tròn nhỏ: ${r2} × ${r2} × 3,14 = ${D(r2 * r2 * 314, 2)} (cm²). Còn lại: ${D(R2 * R2 * 314, 2)} − ${D(r2 * r2 * 314, 2)} = ${D(S, 2)} (cm²).`, { unit: 'cm²' }); }
}

// m16. Giải toán có lời văn
{
  const t = 'm16';
  { const a = ri(11, 39), b = ri(11, 29); num(t, 1, `Buổi sáng cửa hàng bán được ${D(a, 1)} kg đường, buổi chiều bán được ${D(b, 1)} kg đường. Cả ngày cửa hàng bán được bao nhiêu ki-lô-gam đường?`, D(a + b, 1), `Cả ngày: ${D(a, 1)} + ${D(b, 1)} = ${D(a + b, 1)} (kg).`, { unit: 'kg' }); }
  { const a = ri(31, 59), b = ri(11, 29); num(t, 1, `Một can có ${D(a, 1)} lít dầu. Người ta lấy ra ${D(b, 1)} lít. Trong can còn lại bao nhiêu lít dầu?`, D(a - b, 1), `Còn lại: ${D(a, 1)} − ${D(b, 1)} = ${D(a - b, 1)} (l).`, { unit: 'l' }); }
  { const e = ri(12, 35), n = ri(3, 8); num(t, 1, `Mỗi chai nước chứa ${D(e, 1)} lít. Hỏi ${n} chai như thế chứa bao nhiêu lít nước?`, D(e * n, 1), `${D(e, 1)} × ${n} = ${D(e * n, 1)} (l).`, { unit: 'l' }); }
  { const L = ri(12, 25), W = ri(6, 11); num(t, 1, `Sân trường hình chữ nhật dài ${L} m, rộng ${W} m. Tính chu vi sân trường.`, (L + W) * 2, `Chu vi = (dài + rộng) × 2 = (${L} + ${W}) × 2 = ${(L + W) * 2} (m).`, { unit: 'm' }); }
  { const n = ri(3, 6), each = ri(15, 45), m = ri(7, 12); num(t, 1, `${n} túi gạo như nhau nặng ${n * each} kg. Hỏi ${m} túi gạo như thế nặng bao nhiêu ki-lô-gam?`, each * m, `Rút về đơn vị: 1 túi nặng ${n * each} : ${n} = ${each} (kg). ${m} túi nặng: ${each} × ${m} = ${each * m} (kg).`, { unit: 'kg' }); }
  { const [p, q] = pick([[2, 3], [3, 4], [4, 5], [2, 5], [3, 5], [3, 7]]), unit = ri(8, 25); const sum = (p + q) * unit; num(t, 2, `Tổng của hai số là ${sum}. Tỉ số của hai số là ${p}/${q}. Tìm số bé.`, p * unit, `Tổng số phần bằng nhau: ${p} + ${q} = ${p + q}. Giá trị 1 phần: ${sum} : ${p + q} = ${unit}. Số bé: ${unit} × ${p} = ${p * unit}.`); }
  { const [p, q] = pick([[1, 3], [2, 5], [1, 4], [3, 7], [2, 7], [3, 5]]), unit = ri(6, 20); const diff = (q - p) * unit; num(t, 2, `Hiệu của hai số là ${diff}. Số bé bằng ${p}/${q} số lớn. Tìm số lớn.`, q * unit, `Hiệu số phần: ${q} − ${p} = ${q - p}. Giá trị 1 phần: ${diff} : ${q - p} = ${unit}. Số lớn: ${unit} × ${q} = ${q * unit}.`); }
  { const days = ri(4, 6), per = ri(3, 6) * 10, more = ri(2, 4); const workers = per; const total = days * per; // per người làm days ngày; tăng
    const men1 = ri(3, 6) * 2, d1 = ri(3, 6) * 2; const men2 = men1 * 2; num(t, 2, `${men1} người đắp xong một đoạn đường trong ${d1} ngày. Hỏi ${men2} người (làm như nhau) đắp xong đoạn đường đó trong bao nhiêu ngày?`, d1 / 2, `Số người gấp ${men2} : ${men1} = 2 lần thì số ngày giảm đi 2 lần: ${d1} : 2 = ${d1 / 2} (ngày).`, { unit: 'ngày' }); }
  { const a = ri(25, 45), b = ri(25, 45), c = ri(25, 45); const s = a + b + c; const fix = (3 - s % 3) % 3; num(t, 2, `Ba thùng dầu có lần lượt ${a} lít, ${b} lít và ${c + fix} lít. Trung bình mỗi thùng có bao nhiêu lít dầu?`, (s + fix) / 3, `Tổng: ${a} + ${b} + ${c + fix} = ${s + fix} (l). Trung bình: ${s + fix} : 3 = ${(s + fix) / 3} (l).`, { unit: 'l' }); }
  { const L = ri(15, 30), W = ri(8, 14), r = ri(1, 2); const S = L * W - r * r * 314 / 100; num(t, 3, `Một mảnh vườn hình chữ nhật dài ${L} m, rộng ${W} m. Giữa vườn có một bể nước hình tròn bán kính ${r} m. Tính diện tích phần đất còn lại.`, D(L * W * 100 - r * r * 314, 2), `Diện tích vườn: ${L} × ${W} = ${L * W} (m²). Diện tích bể: ${r} × ${r} × 3,14 = ${D(r * r * 314, 2)} (m²). Còn lại: ${L * W} − ${D(r * r * 314, 2)} = ${D(L * W * 100 - r * r * 314, 2)} (m²).`, { unit: 'm²' }); }
  { const sum = ri(60, 120), p = 2, q = 3; const L = sum / 2; const unit = L / (p + q); if (!Number.isInteger(unit)) { }
    const half = ri(10, 25) * 5; const w = half * 2, l = half * 3; num(t, 3, `Một mảnh đất hình chữ nhật có chu vi ${(w + l) * 2} m, chiều rộng bằng 2/3 chiều dài. Tính diện tích mảnh đất.`, sp(w * l), `Nửa chu vi: ${(w + l) * 2} : 2 = ${w + l} (m). Tổng số phần: 2 + 3 = 5. Chiều rộng: ${w + l} : 5 × 2 = ${w} (m). Chiều dài: ${w + l} − ${w} = ${l} (m). Diện tích: ${l} × ${w} = ${sp(w * l)} (m²).`, { unit: 'm²' }); }
  { const price = ri(12, 18) * 1000, n1 = ri(3, 5), n2 = ri(2, 4), money = 200000; const cost = price * n1 + 25000 * n2; num(t, 3, `Mẹ có ${sp(money)} đồng. Mẹ mua ${n1} kg cam, mỗi ki-lô-gam giá ${sp(price)} đồng và ${n2} hộp sữa chua, mỗi hộp giá 25 000 đồng. Mẹ còn lại bao nhiêu tiền?`, sp(money - cost), `Tiền cam: ${sp(price)} × ${n1} = ${sp(price * n1)} (đồng). Tiền sữa chua: 25 000 × ${n2} = ${sp(25000 * n2)} (đồng). Còn lại: ${sp(money)} − ${sp(price * n1)} − ${sp(25000 * n2)} = ${sp(money - cost)} (đồng).`, { unit: 'đồng' }); }
}

// m17. Tổng ôn học kỳ I (câu tổng hợp nhiều kiến thức)
{
  const t = 'm17';
  mcq(t, 1, 'Số thập phân 0,75 viết dưới dạng phân số tối giản là:', '3/4', ['75/10', '7/5', '1/75'], '0,75 = 75/100 = 3/4 (chia cả tử và mẫu cho 25).');
  tf(t, 1, '2 ha = 20 000 m²', true, '1 ha = 10 000 m² nên 2 ha = 20 000 m².');
  num(t, 1, 'Tính: 4,25 × 100 = ?', '425', 'Nhân với 100: dời dấu phẩy sang phải 2 chữ số → 425.');
  mcq(t, 1, 'Làm tròn số 7,46 đến hàng phần mười ta được:', '7,5', ['7,4', '7', '8'], 'Chữ số hàng phần trăm là 6 ≥ 5 nên tăng hàng phần mười thêm 1: 7,5.');
  match(t, 1, 'Nối mỗi hình với công thức tính diện tích của nó:', [['Hình tam giác', 'a × h : 2'], ['Hình thang', '(a + b) × h : 2'], ['Hình tròn', 'r × r × 3,14'], ['Hình chữ nhật', 'a × b']], 'Ghi nhớ bốn công thức diện tích quan trọng của học kỳ I.');
  num(t, 2, 'Tính: 3,6 : 0,4 + 1,25 × 4 = ?', '14', 'Chia và nhân trước: 3,6 : 0,4 = 9; 1,25 × 4 = 5. Rồi cộng: 9 + 5 = 14.');
  frac(t, 2, 'Tính: 2/3 + 1/2 × 2/3 (viết dạng phân số tối giản)', [1, 1], 'Nhân trước: 1/2 × 2/3 = 2/6 = 1/3. Rồi cộng: 2/3 + 1/3 = 3/3 = 1.');
  num(t, 2, '5 tấn 75 kg = ? tấn', '5,075', '75 kg = 75/1000 tấn = 0,075 tấn. Vậy 5 tấn 75 kg = 5,075 tấn.', { unit: 'tấn' });
  order(t, 2, 'Sắp xếp theo thứ tự từ bé đến lớn:', ['0,09', '0,9', '1/2 + 1/2', '1,09'], '0,09 < 0,9 < 1 (vì 1/2 + 1/2 = 1) < 1,09.');
  num(t, 3, 'Một hình thang có đáy lớn 12 cm, đáy bé bằng 3/4 đáy lớn, chiều cao bằng đáy bé. Tính diện tích hình thang.', '94,5', 'Đáy bé: 12 × 3/4 = 9 (cm). Chiều cao: 9 cm. S = (12 + 9) × 9 : 2 = 189 : 2 = 94,5 (cm²).', { unit: 'cm²' });
  num(t, 3, 'Một sân chơi hình tròn có đường kính 20 m. Người ta trải cỏ toàn bộ sân, mỗi mét vuông cỏ giá 50 000 đồng. Hỏi trải cỏ hết bao nhiêu tiền?', '15 700 000', 'Bán kính: 20 : 2 = 10 (m). Diện tích: 10 × 10 × 3,14 = 314 (m²). Tiền cỏ: 314 × 50 000 = 15 700 000 (đồng).', { unit: 'đồng' });
  num(t, 3, 'Trung bình cộng của ba số là 4,5. Số thứ nhất là 3,2; số thứ hai là 5,1. Tìm số thứ ba.', '5,2', 'Tổng ba số: 4,5 × 3 = 13,5. Số thứ ba: 13,5 − 3,2 − 5,1 = 5,2.');
}

// ---------- kiểm tra tự động ----------
const errs = [];
for (const q of Q) {
  const s = JSON.stringify(q);
  if (/undefined|NaN|null|Infinity/.test(s)) errs.push(q.id + ' chứa giá trị lỗi');
  if (q.type === 'mcq' && new Set(q.opts).size !== q.opts.length) errs.push(q.id + ' trùng phương án');
  if (q.type === 'order' && new Set(q.items).size !== q.items.length) errs.push(q.id + ' trùng mục sắp xếp');
  if (!q.exp) errs.push(q.id + ' thiếu lời giải');
}
const lv = [1, 2, 3].map(l => Q.filter(q => q.lv === l).length);
const byType = Q.reduce((m, q) => (m[q.kind || q.type] = (m[q.kind || q.type] || 0) + 1, m), {});
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
writeFileSync(new URL('../data/bank-toan.js', import.meta.url),
  `// TỰ ĐỘNG SINH bởi tools/gen-math.mjs – đáp án được tính bằng code. Không sửa tay; sửa trong tool rồi chạy lại.\nwindow.MH = window.MH || {};\nwindow.MH.bankToan = ${JSON.stringify(Q, null, 0).replace(/},{/g, '},\n{')};\n`);
console.log(`Toán: ${Q.length} câu | mức độ NB/KN/VD: ${lv.join('/')} (${lv.map(x => Math.round(x / Q.length * 100) + '%').join('/')}) | dạng:`, byType);
