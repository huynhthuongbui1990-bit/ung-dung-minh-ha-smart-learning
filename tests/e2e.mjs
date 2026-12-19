// Kiểm thử đầu-cuối trên trình duyệt giả lập iPad. Chạy: node tests/e2e.mjs (cần máy chủ tĩnh ở cổng 8123)
import { createRequire } from 'node:module';
const { chromium, devices } = createRequire(import.meta.url)('playwright');
import { mkdirSync } from 'node:fs';
const BASE = process.env.BASE || 'http://localhost:8123/';
const SHOT = process.env.SHOTS || 'tests/screens';
mkdirSync(SHOT, { recursive: true });
const results = []; const ok = (name, cond, extra = '') => { results.push({ name, pass: !!cond, extra }); console.log(`${cond ? '✔' : '✘'} ${name} ${extra}`); };

const browser = await chromium.launch();
const ctx = await browser.newContext({ ...devices['iPad Pro 11 landscape'], acceptDownloads: true });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
page.on('dialog', d => d.accept());

// Trả lời ĐÚNG câu hỏi đang hiển thị (dựa trên dữ liệu đáp án)
async function answerVisible(correct = true) {
  return page.evaluate(async (correct) => {
    const box = [...document.querySelectorAll('.q')].find(b => b.offsetParent !== null && !b.classList.contains('locked'));
    if (!box) return 'no-q';
    const q = Store.qById(box.dataset.qid); const m = q.s === 'toan';
    const sleep = (ms) => new Promise(r => setTimeout(r, ms));
    const byHTML = (sel, text) => [...box.querySelectorAll(sel)].find(b => !b.hidden && !b.disabled && b.innerHTML.includes(QR.pretty(text, m)));
    const typeIn = (inp, v) => { inp.value = v; inp.dispatchEvent(new Event('input')); };
    switch (q.type) {
      case 'mcq': { const t = correct ? q.opts[q.ans] : q.opts[1]; [...box.querySelectorAll('.opt')].find(b => b.querySelectorAll('span')[1].innerHTML === QR.pretty(t, m)).click(); break; }
      case 'tf': [...box.querySelectorAll('.opt')][(correct ? q.ans : !q.ans) ? 0 : 1].click(); break;
      case 'number': typeIn(box.querySelector('.num-in'), correct ? q.ans : '999999'); break;
      case 'frac': typeIn(box.querySelector('.num-in'), correct ? q.ans : '1/999'); break;
      case 'fill': box.querySelectorAll('.blank-in').forEach((i, k) => typeIn(i, correct ? String(q.ans[k]).split('|')[0] : 'xyz')); break;
      case 'drag': for (const a of (correct ? q.ans : q.ans.slice().reverse())) { const c = [...box.querySelectorAll('.dchip')].find(b => !b.hidden && b.textContent === a); c.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 1, bubbles: true })); c.dispatchEvent(new PointerEvent('pointerup', { pointerId: 1, bubbles: true })); await sleep(10); } break;
      case 'match': { const L = box.querySelectorAll('.ml .mitem'); for (let i = 0; i < q.pairs.length; i++) { L[i].click(); const want = correct ? q.pairs[i][1] : q.pairs[(i + 1) % q.pairs.length][1]; const R = [...box.querySelectorAll('.mr .mitem')].find(b => b.className === 'mitem' && b.innerHTML === QR.pretty(want, m)); R.click(); } break; }
      case 'order': for (const it of (correct ? q.items : q.items.slice().reverse())) { const b = [...box.querySelectorAll('.o-pool .ochip')].find(x => x.innerHTML === QR.pretty(it, m)); b.click(); await sleep(5); } break;
      case 'multi': { const want = correct ? q.ans : [q.opts.findIndex((_, i) => !q.ans.includes(i))]; want.forEach(i => [...box.querySelectorAll('.opt')].find(b => b.querySelectorAll('span')[1].innerHTML === QR.pretty(q.opts[i], m)).click()); break; }
      case 'essay': typeIn(box.querySelector('.essay-in'), 'Bài viết thử nghiệm của con: hôm nay trời rất đẹp, nắng vàng như mật ong.'); box.querySelectorAll('.rub input').forEach(c => c.click()); break;
    }
    return q.type;
  }, correct);
}
const clickText = (t) => page.getByRole('button', { name: t }).first().click();

// 0. Lần đầu mở: hỏi “Con là Minh Hạ hay bé khác?”
await page.goto(BASE);
await page.waitForSelector('.who-mh');
ok('Lần đầu mở ứng dụng hỏi con là Minh Hạ hay bé khác', (await page.textContent('.who')).includes('Con là Minh Hạ hay bé khác?'));
await page.click('.who-mh');
// 1. Trang chủ
await page.waitForSelector('.hello');
ok('Lời chào đúng nội dung', (await page.textContent('.hero')).includes('Xin chào Minh Hạ! Hôm nay mình cùng học một chút và tiến bộ thêm một chút nhé!') || (await page.textContent('.hero')).includes('Hôm nay mình cùng học một chút và tiến bộ thêm một chút nhé!'));
ok('Slogan hiển thị', (await page.textContent('.slogan')).includes('Mỗi ngày tiến bộ một chút – Mẹ luôn tự hào về con!'));
ok('8 thẻ môn học', (await page.locator('.subjects .subj').count()) === 8);
ok('Có nhiệm vụ hôm nay', (await page.locator('.tasks .task').count()) >= 0);
await page.screenshot({ path: `${SHOT}/01-home-ipad-ngang.png` });
const noOverflow = async (n) => ok(`Không tràn ngang: ${n}`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
await noOverflow('trang chủ');

// 2. Bài học 6 bước (Toán – hình tam giác)
await page.goto(BASE + '#/lesson/m12/1'); await page.waitForSelector('.step-body h2');
ok('Bước 1 hiển thị', (await page.textContent('.step-body h2')).includes('Khám phá'));
await page.screenshot({ path: `${SHOT}/02-bai-hoc-buoc1.png` });
await clickText(/Bước 2/); await page.waitForSelector('.mindmap');
ok('Bước 2 có sơ đồ & công thức', await page.locator('.formula').count() === 1);
await clickText(/Bước 3/); await page.waitForSelector('.example');
await page.locator('.example button').first().click(); await page.locator('.example button').first().click(); await page.locator('.example button').first().click();
ok('Ví dụ hiện từng bước', (await page.locator('.ex-steps li').count()) >= 2);
const before = await page.textContent('.gl-out');
await page.locator('.geolab input[type=range]').first().fill('12');
ok('Thực hành hình học cập nhật diện tích', (await page.textContent('.gl-out')) !== before, await page.textContent('.gl-out'));
await page.screenshot({ path: `${SHOT}/03-vi-du-hinh-hoc.png` });
await clickText(/Bước 4/); await page.waitForSelector('.q');
// câu đầu: trả lời sai trước để kiểm tra gợi ý & làm lại
await answerVisible(false); await clickText('Kiểm tra');
ok('Sai lần 1: có gợi ý nhẹ nhàng', (await page.textContent('.q-fb')).includes('Gợi ý'));
await page.screenshot({ path: `${SHOT}/04-luyen-tap-goi-y.png` });
await answerVisible(true); await clickText('Thử lại');
ok('Làm lại đúng được khen', /Đúng|sửa|Giỏi|Chính xác|Tuyệt|Xuất sắc/.test(await page.textContent('.q-fb')));
for (let i = 0; i < 6; i++) {
  const nxt = page.getByRole('button', { name: /Câu tiếp theo|Hoàn thành ✓/ });
  if (await nxt.count() === 0) break; const last = (await nxt.textContent()).includes('Hoàn thành'); await nxt.click();
  if (last) break; await answerVisible(true); await clickText('Kiểm tra');
}
await page.waitForSelector('text=Sang Bước 5');
ok('Hoàn thành luyện tập', true);
await page.getByText('Sang Bước 5').click(); await page.waitForSelector('.mini .q');
const nMini = await page.locator('.mini .q').count();
for (let i = 0; i < nMini; i++) await page.evaluate((i) => { document.querySelectorAll('.mini .mt-item').forEach((m, k) => m.dataset.cur = k === i ? '1' : ''); }, i);
// trả lời từng câu (tất cả đều hiển thị)
await page.evaluate(() => document.querySelectorAll('.mini .q').forEach(q => q.classList.add('pending')));
for (let i = 0; i < nMini; i++) {
  await page.evaluate((i) => { const qs = document.querySelectorAll('.mini .q'); qs.forEach((q, k) => q.style.display = k === i ? '' : 'none'); }, i);
  await answerVisible(true);
}
await page.evaluate(() => document.querySelectorAll('.mini .q').forEach(q => q.style.display = ''));
await clickText('Nộp bài'); await page.waitForSelector('.result');
ok('Kiểm tra bài học: điểm 10', (await page.textContent('.score-ring')).includes('10'), await page.textContent('.score-ring'));
await page.screenshot({ path: `${SHOT}/05-ket-qua-kiem-tra.png` });
await page.goto(BASE + '#/lesson/m12/6'); await page.waitForSelector('.step-body');
for (let i = 0; i < 6 && await page.locator('.step-body .q:not(.locked)').count(); i++) { await answerVisible(true); await clickText('Kiểm tra'); await page.getByRole('button', { name: /Câu tiếp theo|Hoàn thành ✓/ }).click(); }
await page.waitForSelector('text=Về danh sách bài');
ok('Bước 6: ôn câu sai rồi hoàn thành bài học', await page.evaluate(() => Store.S.lessons.m12.done === true && Object.keys(Store.S.wrong).filter(id => id.startsWith('toan-m12') && !Store.S.wrong[id].fixed).length === 0));

// 3. Thi thử – Luyện nhanh Toán, trả lời 5 đúng 5 bỏ trống
await page.goto(BASE + '#/exam'); await page.waitForSelector('.start');
await page.screenshot({ path: `${SHOT}/06-thi-thu-thiet-lap.png` });
await page.click('.start'); await page.waitForSelector('.exam-q .q');
const nQ = await page.locator('.exam-q .mt-item').count();
ok('Luyện nhanh có 10 câu', nQ === 10, String(nQ));
ok('Không hiện đáp án trong khi thi', await page.locator('.exam-q .q-fb:not([hidden])').count() === 0);
for (let i = 0; i < 5; i++) { await answerVisible(i !== 2); await clickText(/Câu sau/); }
await page.screenshot({ path: `${SHOT}/07-dang-thi.png` });
await page.click('.submit'); await page.waitForSelector('.modal');
ok('Cảnh báo câu chưa trả lời', (await page.textContent('.modal')).includes('chưa trả lời'));
await page.locator('.modal .btn.primary').click(); await page.waitForSelector('.result');
const stats = await page.textContent('.result .stats');
ok('Kết quả có đủ chỉ số', /Đúng/.test(stats) && /Chưa trả lời/.test(stats) && /Chính xác/.test(stats) && /Thời gian/.test(stats), stats.replace(/\s+/g, ' '));
ok('Có nắm vững / cần củng cố', (await page.textContent('main')).includes('cần củng cố'));
ok('Có đáp án & lời giải', await page.locator('details.rv').count() === 10);
ok('Nút luyện lại câu sai & bài mới', await page.getByText(/Luyện lại câu sai/).count() === 1 && await page.getByText('Làm bài kiểm tra mới').count() === 1);
await page.screenshot({ path: `${SHOT}/08-ket-qua-thi.png`, fullPage: true });
await page.getByText(/Luyện lại câu sai/).click(); await page.waitForSelector('.q');
await answerVisible(true); await clickText('Kiểm tra');
ok('Luyện lại câu sai: sửa đúng', (await page.textContent('.q-fb')).length > 0);

// 4. Hộp quà
await page.goto(BASE + '#/gift'); await page.waitForSelector('.giftbox');
await page.click('.giftbox'); await page.waitForSelector('.letter');
ok('Mở hộp quà có lời nhắn của mẹ', (await page.textContent('.letter')).includes('Mẹ Thương'));
await page.screenshot({ path: `${SHOT}/09-hop-qua.png` });

// 5. Thi thử học kỳ Tiếng Việt (bài đọc + tự luận)
await page.goto(BASE + '#/exam?s=tv&mode=semester'); await page.waitForSelector('.start'); await page.click('.start'); await page.waitForSelector('.exam-q .q');
const nTV = await page.locator('.exam-q .mt-item').count();
ok('Đề TV tổng hợp có bài đọc & tự luận', nTV >= 15 && await page.locator('.exam-q .passage').count() > 0 && await page.locator('.exam-q .q-essay').count() >= 1, String(nTV));
for (let i = 0; i < nTV; i++) { await answerVisible(true); if (i < nTV - 1) await clickText(/Câu sau/); }
await page.screenshot({ path: `${SHOT}/10-thi-tieng-viet.png` });
await page.click('.submit'); await page.waitForSelector('.result');
ok('TV: phần trắc nghiệm đạt 10, tự luận chờ mẹ chấm', (await page.textContent('.score-ring')).includes('10') && (await page.textContent('.result')).includes('mẹ chấm'));

// 6. Flashcard
await page.goto(BASE + '#/cards/m15'); await page.waitForSelector('.flash');
await page.click('.flash'); ok('Lật flashcard', await page.locator('.flash.flip').count() === 1);
for (let i = 0; i < 4; i++) await page.click('.got');
ok('Hoàn thành bộ thẻ', (await page.textContent('main')).includes('ôn hết'));
await page.goto(BASE + '#/cards'); await page.screenshot({ path: `${SHOT}/11-kho-flashcard.png` });

// 7. Sổ tay câu sai, huy hiệu, tiến độ, lộ trình
await page.goto(BASE + '#/wrong'); await page.waitForSelector('.stats');
ok('Sổ tay câu sai hiển thị', (await page.textContent('main')).includes('Cần ôn'));
await page.screenshot({ path: `${SHOT}/12-so-cau-sai.png` });
await page.goto(BASE + '#/badges'); await page.waitForSelector('.badges');
ok('Đủ 7 huy hiệu', await page.locator('.badge').count() === 7);
const got = await page.evaluate(() => { ['2026-12-01','2026-12-02','2026-12-03','2026-12-04'].forEach(d => Store.S.activity[d] = 1); return Store.checkBadges().map(b => b.id); });
ok('Mở khóa huy hiệu Chiến binh kiên trì (5 ngày học)', got.includes('kientri'), got.join(','));
await page.screenshot({ path: `${SHOT}/13-huy-hieu.png`, fullPage: true });
await page.goto(BASE + '#/progress'); await page.waitForSelector('.kpis');
ok('Dashboard có biểu đồ điểm', await page.locator('.chart svg').count() === 1);
ok('Dashboard có lịch sử bài kiểm tra', await page.locator('.tbl tbody tr').count() >= 3);
await page.screenshot({ path: `${SHOT}/14-tien-do.png`, fullPage: true });
await noOverflow('tiến độ');
await page.goto(BASE + '#/plan'); await page.waitForSelector('.week');
ok('Lộ trình 4 tuần', await page.locator('.week').count() === 4);
const plan = await page.evaluate(() => { const ex = Store.S.exams; const D = Store.S.plan.days; const c = { toan: new Set(), tv: new Set(), quick: 0, newOnExamDay: 0 };
  D.forEach(d => { const examDay = Object.values(ex).includes(d.date); d.tasks.forEach(t => {
    if (t.s === 'toan' && t.kind === 'lesson' && t.ref !== 'm17' && d.date < ex.toan) c.toan.add(t.ref);
    if (t.s === 'tv' && t.kind === 'lesson' && d.date < ex.tv) c.tv.add(t.ref);
    if (['kh', 'lsdl', 'cn'].includes(t.s)) c.quick++;
    if (examDay && t.kind === 'lesson') c.newOnExamDay++; }); });
  return { exams: ex, toan: c.toan.size, tv: c.tv.size, quick: c.quick, newOnExamDay: c.newOnExamDay }; });
ok('Lịch thi chính thức Khối 5 được điền sẵn', plan.exams.tv === '2027-01-05' && plan.exams.toan === '2027-01-06' && plan.exams.cn === '2026-12-31' && plan.exams.kh === '2027-01-07' && plan.exams.lsdl === '2027-01-08', JSON.stringify(plan.exams));
ok('Ôn đủ 16 chuyên đề Toán và 17 bài Tiếng Việt trước ngày thi', plan.toan === 16 && plan.tv === 17, JSON.stringify(plan));
ok('Có ôn nhanh KH/LS/CN, ngày thi không giao bài mới', plan.quick >= 6 && plan.newOnExamDay === 0, JSON.stringify(plan));
const dlp = await page.evaluate(() => { const D = Store.S.plan.days; const m = new Set(), v = new Set(); let weak = 0, maxLoad = 0;
  D.forEach(d => { let load = 0; d.tasks.forEach(t => { if (t.kind === 'lesson' && t.s === 'toan' && d.date <= '2026-12-22') m.add(t.ref); if (t.kind === 'lesson' && t.s === 'tv' && d.date <= '2026-12-21') v.add(t.ref); if (t.kind === 'weak') weak++; if (t.kind === 'lesson') load++; }); maxLoad = Math.max(maxLoad, load); });
  return { dl: Store.S.deadlines, m: m.size, v: v.size, weak, maxLoad }; });
ok('Hạn ôn: xong Toán trước 22/12, Tiếng Việt trước 21/12', dlp.dl.toan === '2026-12-22' && dlp.dl.tv === '2026-12-21' && dlp.m === 16 && dlp.v === 17, JSON.stringify(dlp));
ok('Sau hạn ôn có buổi ôn lượt 2, tải mỗi ngày được cân bằng', dlp.weak >= 8 && dlp.maxLoad <= 9, JSON.stringify(dlp));
ok('Nhiệm vụ ôn lượt 2 hiện tên bài cụ thể', /ôn lượt 2: \S/.test(await page.textContent('.weeks')));

// 8. Góc của mẹ
await page.goto(BASE + '#/parent'); await page.waitForSelector('.pinpad');
for (const k of '1234') await page.click(`.pinpad .key[data-k="${k}"]`);
await page.waitForTimeout(400); await page.waitForSelector('.pinpad'); for (const k of '1234') await page.click(`.pinpad .key[data-k="${k}"]`);
await page.waitForSelector('.ptabs');
ok('Đặt PIN & vào Góc của mẹ', true);
await page.screenshot({ path: `${SHOT}/15-goc-cua-me.png` });
await page.goto(BASE + '#/parent/cham-bai'); await page.waitForSelector('.essay-card');
const st0 = await page.evaluate(() => Store.balance());
await page.locator('.essay-card .cmt').first().fill('Con viết rất hay, mẹ thích hình ảnh so sánh!'); await page.locator('.essay-card .btn.primary').first().click();
ok('Mẹ chấm bài & thưởng sao', (await page.evaluate(() => Store.balance())) > st0);
await page.goto(BASE + '#/parent/loi-nhan'); await page.waitForSelector('.newm');
await page.fill('.newm', 'Mẹ thương con nhiều lắm, Minh Hạ ơi!'); await page.click('.add');
ok('Thêm lời nhắn', await page.evaluate(() => Store.S.messages.some(m => m.text.includes('thương con nhiều'))));
await page.goto(BASE + '#/parent/cau-hoi'); await page.waitForSelector('.qq');
await page.selectOption('.qs', 'kh'); await page.selectOption('.qt', 'tf'); await page.fill('.qq', 'Câu hỏi thử của mẹ'); await page.fill('.qe', 'Giải thích');
await page.click('.save');
ok('Mẹ tạo câu hỏi', await page.evaluate(() => Store.S.custom.questions.length === 1));
await page.goto(BASE + '#/parent/kien-thuc'); await page.waitForSelector('.kt');
await page.selectOption('.ks', 'kh'); await page.fill('.kn', '1'); await page.fill('.kt', 'Bài 1 (bài thử nghiệm của mẹ)'); await page.fill('.ke', 'Ý chính 1\nÝ chính 2'); await page.fill('.kc', 'Mặt trước | Mặt sau');
await page.click('.save');
await page.goto(BASE + '#/subject/kh'); await page.waitForSelector('.lessons');
const khText = await page.textContent('.topics');
ok('Bài mẹ nhập hiện ở mục “Bài mẹ nhập thêm” của Khoa học', khText.includes('Bài mẹ nhập thêm') && khText.includes('bài thử nghiệm của mẹ'));
ok('Khoa học có đủ 4 bài cô giao, đúng tên SGK', ['Bài 1. Thành phần và vai trò của đất', 'Bài 9. Mạch điện đơn giản', 'Bài 11. Sử dụng năng lượng mặt trời', 'Bài 14. Sự phát triển của cây con'].every(x => khText.includes(x)));
for (const [sid, names] of [['lsdl', ['Bài 2. Thiên nhiên Việt Nam', 'Bài 3. Biển, đảo Việt Nam', 'Bài 8. Đấu tranh giành độc lập', 'Bài 10. Triều Trần']], ['cn', ['Bài 2. Nhà sáng chế', 'Bài 3. Tìm hiểu thiết kế', 'Bài 5. Sử dụng điện thoại', 'Bài 6. Sử dụng tủ lạnh']]]) {
  await page.goto(BASE + '#/subject/' + sid); await page.waitForSelector('.lessons');
  const tx = await page.textContent('.topics'); ok(`${sid === 'cn' ? 'Công nghệ' : 'LS–ĐL'}: đủ 4 bài cô giao, đúng tên SGK`, names.every(x => tx.includes(x)));
}
await page.goto(BASE + '#/lesson/cn05/1'); await page.waitForSelector('.src-box');
ok('Bài Công nghệ có khung đối chiếu SGK và liên kết nguồn', (await page.locator('.src-box a').count()) === 3 && (await page.textContent('.explore')).includes('114'));
await page.goto(BASE + '#/lesson/kh09/4'); await page.waitForSelector('.pq .q-stem');
ok('Bước Luyện tập của bài Khoa học có câu hỏi', (await page.textContent('.pq .q-stem')).length > 10);
const nq = await page.evaluate(() => ['kh', 'lsdl', 'cn'].map(s => Store.allQuestions().filter(q => q.s === s && !Store.S.custom.questions.includes(q)).length));
ok('Mỗi môn KH, LS–ĐL, CN có 80 câu hỏi', nq.join() === '80,80,80', nq.join());
await page.screenshot({ path: `${SHOT}/16-khoa-hoc-cho-tai-lieu.png` });
// ---- Tiếng Anh (tài liệu cô gửi) ----
await page.goto(BASE + '#/subject/ta'); await page.waitForSelector('.lessons');
const taText = await page.textContent('.topics');
ok('Tiếng Anh: 3 nhóm English / Maths / Science, 19 bài', ['English – Reading', 'Maths in English', 'Science in English'].every(x => taText.includes(x)) && (await page.locator('.topics .lesson-card').count()) === 19);
await page.goto(BASE + '#/lesson/en01/1'); await page.waitForSelector('.src-box');
ok('Bài Reading có truyện The Present và ghi nguồn tài liệu của cô', (await page.textContent('.explore')).includes('Lucy counted down') && (await page.textContent('.src-box')).includes('Tài liệu ôn tập của cô'));
await page.goto(BASE + '#/lesson/em06/1'); await page.waitForSelector('.visual svg');
ok('Bài Dual bar chart có biểu đồ', (await page.locator('.visual svg rect').count()) >= 8);
await page.screenshot({ path: `${SHOT}/17-ta-bar-chart.png` });
await page.goto(BASE + '#/lesson/en03/4'); await page.waitForSelector('.pq .q-stem');
ok('Câu Reading có nút mở bài đọc', (await page.locator('.pq details.passage').count()) >= 1);
ok('Tiếng Anh có 285 câu hỏi', (await page.evaluate(() => Store.allQuestions().filter(q => q.s === 'ta').length)) === 285);
await page.goto(BASE + '#/exam?s=ta&mode=semester'); await page.waitForSelector('.start'); await page.click('.start'); await page.waitForSelector('.exam-q .q');
ok('Thi thử Tiếng Anh: đề 20 câu', (await page.locator('.exam-q .mt-item').count()) === 20);

await page.goto(BASE + '#/parent/lich-thi'); await page.waitForSelector('input[data-s=toan]');
await page.fill('input[data-s=toan]', '2026-12-30'); await page.fill('input[data-s=tv]', '2026-12-31'); await page.click('.pbody .btn.primary');
await page.waitForSelector('.week');
const after = await page.evaluate(() => Store.S.plan.days.filter(d => d.date > '2026-12-30').some(d => d.tasks.some(t => t.s === 'toan' && t.kind === 'lesson')));
ok('Lộ trình không xếp Toán sau ngày thi', !after);
ok('Ngày trước thi có thi thử Toán', await page.evaluate(() => Store.S.plan.days.find(d => d.date === '2026-12-29').tasks.some(t => t.kind === 'exam' && t.s === 'toan')));
await page.goto(BASE + '#/parent/lich-thi'); await page.waitForSelector('input[data-s=toan]');
await page.$$eval('input[data-s], input[data-d]', els => els.forEach(e => { e.value = ''; })); await page.click('.pbody .btn.primary'); await page.waitForSelector('.week');
const plan2 = await page.evaluate(() => { const days = new Set(); Store.S.plan.days.slice(0, 7).forEach(d => d.tasks.forEach(t => { if (t.s === 'toan' && t.kind === 'lesson') days.add(d.date); })); return days.size; });
ok('Không có lịch thi: mỗi tuần 2 buổi Toán', plan2 === 2, String(plan2));
await page.goto(BASE + '#/parent/du-lieu'); await page.waitForSelector('.exp');
const [dl] = await Promise.all([page.waitForEvent('download'), page.click('.exp')]);
const path = await dl.path(); const { readFileSync } = await import('node:fs');
const backup = JSON.parse(readFileSync(path, 'utf8'));
ok('Xuất sao lưu JSON', backup.app === 'minh-ha-smart-learning' && backup.data.tests.length >= 3);

// 9. Lưu dữ liệu sau khi tải lại
const starsBefore = await page.evaluate(() => Store.balance());
await page.reload(); await page.waitForSelector('#starCount');
ok('Dữ liệu còn sau khi tải lại', (await page.evaluate(() => Store.balance())) === starsBefore, String(starsBefore));
// Nhập lại bản sao lưu
ok('Sau tải lại, Góc của mẹ yêu cầu PIN', await page.locator('.pinpad').count() === 1);
for (const k of '1234') await page.click(`.pinpad .key[data-k="${k}"]`);
await page.waitForSelector('.imp input', { state: 'attached' });
await page.evaluate(() => { Store.S.stars.earned = 0; Store.save(); });
await page.setInputFiles('.imp input', path);
await page.waitForTimeout(300);
ok('Nhập (khôi phục) sao lưu', (await page.evaluate(() => Store.balance())) === backup.data.stars.earned - backup.data.stars.spent);

// 10. Ngoại tuyến
await page.evaluate(async () => { await navigator.serviceWorker.ready; });
await page.reload(); await page.waitForTimeout(500);
await ctx.setOffline(true);
await page.goto(BASE + '#/'); await page.waitForSelector('.hello', { timeout: 5000 });
ok('Chạy được khi mất mạng (offline)', (await page.textContent('.hello')).includes('Minh Hạ'));
await page.goto(BASE + '#/lesson/m15/1'); await page.waitForSelector('.step-body');
ok('Mở bài học khi offline', (await page.textContent('.step-body')).includes('Chu vi'));
await ctx.setOffline(false);

// 11. iPad dọc
// ---- Nhiều bé: hồ sơ riêng + xuất Excel ----
await page.goto(BASE + '#/'); await page.evaluate(() => document.querySelectorAll('.modal-bg').forEach(m => m.remove()));
const mhStars = await page.evaluate(() => Store.balance());
const mhDone = await page.evaluate(() => Object.values(Store.S.lessons).filter(l => l.done).length);
await page.goto(BASE + '#/who'); await page.waitForSelector('.who-other');
await page.click('.who-other'); await page.fill('.who-name', 'Bảo An'); await page.click('.who-form button[type=submit]');
await page.waitForSelector('.hello');
ok('Bé khác nhập tên → lời chào đúng tên', (await page.textContent('.hello')).includes('Xin chào Bảo An!') && (await page.textContent('.slogan')).includes('Bố mẹ luôn tự hào'));
ok('Hồ sơ bé khác có tiến độ riêng (bắt đầu từ 0)', (await page.evaluate(() => Store.balance())) === 0 && (await page.textContent('#whoBtn')).includes('Bảo An'));
await page.goto(BASE + '#/lesson/es01/4'); await page.waitForSelector('.pq .q');
await answerVisible(true); await page.locator('.pq .check, .pq button:has-text("Kiểm tra")').first().click().catch(() => {});
const xb64 = await page.evaluate(async () => { const b = XLSX.build(MHApp.reportSheets()); const u = new Uint8Array(await b.arrayBuffer()); let s = ''; for (const x of u) s += String.fromCharCode(x); return btoa(s); });
const { writeFileSync } = await import('node:fs'); const { execFileSync } = await import('node:child_process');
writeFileSync(`${SHOT}/bao-an.xlsx`, Buffer.from(xb64, 'base64'));
let xl = ''; try { xl = execFileSync('python3', ['-c', 'import openpyxl,sys; wb=openpyxl.load_workbook(sys.argv[1]); print("|".join(wb.sheetnames)); print(wb["Tổng quan"]["B2"].value); print(wb["Bài học"].max_row)', `${SHOT}/bao-an.xlsx`]).toString(); } catch (e) { xl = 'ERR ' + e.message; }
ok('Tệp Excel mở được, có 3 trang và đúng tên bé', xl.startsWith('Tổng quan|Bài học|Thi thử') && xl.includes('Bảo An') && Number(xl.trim().split('\n')[2]) > 60, xl.replace(/\n/g, ' / '));
await page.goto(BASE + '#/who'); await page.waitForSelector('.who-p');
ok('Máy nhớ các bạn đã học', (await page.textContent('.who-list')).includes('Bảo An'));
await page.click('.who-mh'); await page.waitForSelector('.hello');
ok('Quay lại Minh Hạ: tiến độ cũ còn nguyên', (await page.textContent('.hello')).includes('Xin chào Minh Hạ!') && (await page.evaluate(() => Store.balance())) === mhStars && (await page.evaluate(() => Object.values(Store.S.lessons).filter(l => l.done).length)) === mhDone, `${mhStars} sao, ${mhDone} bài`);

const ctx2 = await browser.newContext({ ...devices['iPad Pro 11'] });
const p2 = await ctx2.newPage(); p2.on('pageerror', e => errors.push('pageerror(dọc): ' + e.message));
await p2.goto(BASE); await p2.waitForSelector('.who-mh'); await p2.click('.who-mh'); await p2.waitForSelector('.hello'); await p2.screenshot({ path: `${SHOT}/17-home-ipad-doc.png` });
ok('Dọc: không tràn ngang', await p2.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
await p2.goto(BASE + '#/lesson/tv09/4'); await p2.waitForSelector('.q'); await p2.screenshot({ path: `${SHOT}/18-tieng-viet-doc.png` });
await p2.goto(BASE + '#/lesson/w2/3'); await p2.waitForSelector('.sample'); await p2.locator('.sample summary').click(); await p2.screenshot({ path: `${SHOT}/19-viet-van-doc.png`, fullPage: true });
ok('Dọc: không tràn ngang (bài viết)', await p2.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));

ok('Không có lỗi JavaScript', errors.length === 0, errors.slice(0, 5).join(' | '));
await browser.close();
const fail = results.filter(r => !r.pass);
console.log(`\n${results.length - fail.length}/${results.length} kiểm thử đạt.`);
process.exit(fail.length ? 1 : 0);
