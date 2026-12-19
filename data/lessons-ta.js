// Tiếng Anh lớp 5 – HK I (chương trình song ngữ của trường): English · Maths in English · Science in English.
// Nội dung lấy theo TÀI LIỆU ÔN TẬP CÔ GIÁO GỬI (tháng 12/2026):
//   "G5 – File in – English (có đáp án)": Reading Review (truyện The Present), Vocabulary, Grammar & Punctuation, Writing.
//   "G5 – File in – Maths & Science": Science Review (5 chủ đề), Maths Review (4 phần).
// Ứng dụng chỉ sắp xếp lại thành bài 6 bước; ví dụ, thẻ ghi nhớ và câu hỏi luyện thêm viết theo đúng các mục trong tài liệu.
window.MH = window.MH || {};
(function () {
  const SRC_EN = (part, pages) => ({ n: `Tài liệu ôn tập của cô · G5 English – ${part}${pages ? ', ' + pages : ''}` });
  const SRC_MS = (part, pages) => ({ n: `Tài liệu ôn tập của cô · G5 Maths & Science – ${part}${pages ? ', ' + pages : ''}` });
  const ul = (a) => '<ul>' + a.map(x => `<li>${x}</li>`).join('') + '</ul>';
  const tbl = (head, rows) => `<div class="tbl-wrap"><table class="tbl"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const vi = (s) => `<span class="muted small">${s}</span>`;

  MH.groupsTA = [
    { id: 'en', name: 'English – Reading, Vocabulary, Grammar, Writing' },
    { id: 'em', name: 'Maths in English' },
    { id: 'es', name: 'Science in English' },
  ];

  // ---------- Bài đọc của cô: The Present ----------
  MH.passages = MH.passages || {};
  MH.passages.en1 = { s: 'ta', title: 'The Present', chuDiem: 'Reading Review', text: `THE COUNTDOWN
1. Five, four, three, two, one… Lucy counted down the last seconds until 3 o'clock, when she could leave school and go home for her birthday party.
2. When the teacher said goodbye to the class, Lucy hopped out of her seat and ran out of the door. Her grandma was waiting in the car for her, just outside the school gates. "Hi Grandma Kate," said Lucy, as she dived into the back of the car and grabbed the seatbelt. "Is everything ready for my party?"
3. Grandma Kate laughed. "Yes, darling Lucy. It's a very momentous occasion, a girl turning 12 years old."
LUCY LOVES SPACE
4. Lucy grinned widely. She was over the moon when her parents suggested a space-themed birthday party. She loved everything about space. She first learned about the planets when she was eight years old, and she never stopped asking questions about them.
5. Lucy used to learn about space every chance she got. She would borrow books from the library about the stars and space travel. She watched interesting videos online about NASA's spacecraft. They were fascinating.
6. For more than a year, Lucy saved her money to buy a special telescope. It was the thing she wanted most in the world. She didn't ask for a telescope for her birthday, though. She knew they were really expensive, and her family was not rich. One day, she thought, she would buy one all by herself.
THE PARTY BEGINS
7. When Grandma Kate stopped the car outside their house, Lucy ran inside like lightning. There were balloons as colourful as a rainbow everywhere, and a sign that said, 'Happy Birthday!' Lucy's mum was standing in the kitchen with the rest of Lucy's family. The party had begun!
8. "Mum, this looks fantastic!" beamed Lucy, running to give her mum a hug.
9. "There's my little astronaut," chuckled Lucy's mum, and squeezed her tight.
10. "Now," said Lucy's dad, "how about some presents?"
THE PRESENTS
11. Lucy opened presents from her grandparents, aunties, uncles and cousins. There were books about space, glow-in-the-dark stars and a video game about space travel. "Thank you all so much," said Lucy, full of joy. "One day, when I get my big telescope, I will find new stars and name them all after you!"
12. Lucy's dad looked at Lucy's mum and smiled. "There is one more present," he said. "It's from us."
13. Lucy's dad left the kitchen and came back with a large box. "I think you will really, really like this one!" he laughed.
THE BIG SURPRISE
14. It looked heavy, and it was nearly as tall as Lucy. Lucy's heart was a drum, beating fast. Was it a telescope?
15. Lucy pulled the wrapping paper off the top so that she could read the words on the box. Slowly, her face changed from confused to joyful. She was so happy that she felt dizzy. She looked at her mum and dad with delight and surprise.
16. "You are the best parents ever!" she exclaimed, as she ran to give them a hug. "I will name the first star I find after both of you."` };

  const STORY = `<details class="passage"><summary>📄 Read the story: <b>The Present</b> (chạm để mở)</summary><div class="ptext">${MH.passages.en1.text.split('\n').map(p => /^[A-Z ]+$/.test(p) ? `<b>${p}</b>` : p).join('<br><br>')}</div></details>`;

  // ---------- Hình minh họa ----------
  const barChart = (() => {
    const d = [['football', 8, 4], ['swimming', 4, 10], ['badminton', 6, 6], ['basketball', 10, 2]];
    const y = (v) => 190 - v * 14; let s = '';
    for (let v = 0; v <= 12; v += 2) s += `<line x1="46" x2="390" y1="${y(v)}" y2="${y(v)}" stroke="#e6e0f0"/><text x="38" y="${y(v) + 4}" font-size="11" text-anchor="end">${v}</text>`;
    d.forEach(([n, b, g], i) => {
      const x = 64 + i * 84;
      s += `<rect x="${x}" y="${y(b)}" width="26" height="${b * 14}" rx="3" fill="#fff" stroke="#3b3355" stroke-width="2"/><text x="${x + 13}" y="${y(b) - 5}" font-size="12" font-weight="700" text-anchor="middle">${b}</text>`;
      s += `<rect x="${x + 30}" y="${y(g)}" width="26" height="${g * 14}" rx="3" fill="url(#taHatch)" stroke="#3b3355" stroke-width="2"/><text x="${x + 43}" y="${y(g) - 5}" font-size="12" font-weight="700" text-anchor="middle">${g}</text>`;
      s += `<text x="${x + 28}" y="208" font-size="11" text-anchor="middle">${n}</text>`;
    });
    return `<svg viewBox="0 0 400 250" class="fig" role="img" aria-label="Dual bar chart Favourite Sport: football boys 8 girls 4; swimming boys 4 girls 10; badminton boys 6 girls 6; basketball boys 10 girls 2">
      <defs><pattern id="taHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#c9d6ef"/><line x1="0" y1="0" x2="0" y2="6" stroke="#3b3355" stroke-width="2"/></pattern></defs>
      <text x="220" y="16" font-size="14" font-weight="700" text-anchor="middle">Favourite Sport</text>${s}
      <line x1="46" x2="390" y1="190" y2="190" stroke="#3b3355" stroke-width="2"/>
      <text x="12" y="110" font-size="11" transform="rotate(-90 12 110)" text-anchor="middle">Number of students</text>
      <rect x="130" y="226" width="14" height="14" fill="#fff" stroke="#3b3355" stroke-width="2"/><text x="150" y="238" font-size="12">boys</text>
      <rect x="210" y="226" width="14" height="14" fill="url(#taHatch)" stroke="#3b3355" stroke-width="2"/><text x="230" y="238" font-size="12">girls</text></svg>`;
  })();
  const coordFig = (() => {
    const c = (v) => 130 + v * 18, r = (v) => 130 - v * 18; let s = '';
    for (let v = -6; v <= 6; v++) { s += `<line x1="${c(v)}" x2="${c(v)}" y1="${r(6)}" y2="${r(-6)}" stroke="#eee8f5"/><line y1="${r(v)}" y2="${r(v)}" x1="${c(-6)}" x2="${c(6)}" stroke="#eee8f5"/>`; if (v) s += `<text x="${c(v)}" y="${r(0) + 13}" font-size="9" text-anchor="middle">${v}</text><text x="${c(0) - 5}" y="${r(v) + 3}" font-size="9" text-anchor="end">${v}</text>`; }
    return `<svg viewBox="0 0 260 260" class="fig" style="max-width:300px" role="img" aria-label="Coordinate grid with four quadrants; A at (4, 3), B at (−3, −2)">${s}
      <line x1="${c(-6)}" x2="${c(6)}" y1="${r(0)}" y2="${r(0)}" stroke="#3b3355" stroke-width="2"/><line x1="${c(0)}" x2="${c(0)}" y1="${r(6)}" y2="${r(-6)}" stroke="#3b3355" stroke-width="2"/>
      <text x="${c(6) + 4}" y="${r(0) + 4}" font-size="12" font-weight="700">x</text><text x="${c(0) + 5}" y="${r(6) - 2}" font-size="12" font-weight="700">y</text>
      <path d="M${c(0)} ${r(0)} H${c(4)} V${r(3)}" fill="none" stroke="#e07a9b" stroke-width="2" stroke-dasharray="4 3"/><circle cx="${c(4)}" cy="${r(3)}" r="5" fill="#e07a9b"/><text x="${c(4) + 7}" y="${r(3) - 6}" font-size="12" font-weight="700">A (4, 3)</text>
      <path d="M${c(0)} ${r(0)} H${c(-3)} V${r(-2)}" fill="none" stroke="#5b8bd9" stroke-width="2" stroke-dasharray="4 3"/><circle cx="${c(-3)}" cy="${r(-2)}" r="5" fill="#5b8bd9"/><text x="${c(-3) - 4}" y="${r(-2) + 18}" font-size="12" font-weight="700" text-anchor="middle">B (−3, −2)</text></svg>`;
  })();
  const quadFig = `<svg viewBox="0 0 400 120" class="fig" role="img" aria-label="Rectangle, parallelogram, trapezium and kite with parallel sides marked">
    <g fill="#f4eefb" stroke="#3b3355" stroke-width="2"><rect x="10" y="20" width="80" height="55"/><path d="M125 75 L145 20 H200 L180 75 Z"/><path d="M225 75 L245 20 H285 L305 75 Z"/><path d="M355 12 L385 40 L355 90 L325 40 Z"/></g>
    <g fill="#e07a9b" font-size="12"><text x="44" y="24">›</text><text x="44" y="80">›</text><text x="4" y="52">»</text><text x="86" y="52">»</text><text x="168" y="24">›</text><text x="148" y="80">›</text><text x="260" y="24">›</text><text x="260" y="80">›</text></g>
    <g font-size="11" text-anchor="middle"><text x="50" y="100">rectangle</text><text x="162" y="100">parallelogram</text><text x="265" y="100">trapezium</text><text x="355" y="108">kite</text></g>
    <g font-size="9.5" text-anchor="middle" fill="#6b5b95"><text x="50" y="113">2 pairs</text><text x="162" y="113">2 pairs</text><text x="265" y="113">1 pair</text><text x="355" y="119">no pairs</text></g></svg>`;
  const waterFig = `<svg viewBox="0 0 400 170" class="fig" role="img" aria-label="The water cycle: 1 evaporation, 2 condensation, 3 precipitation, 4 collection">
    <rect x="0" y="130" width="400" height="40" fill="#cfe3f7"/><text x="60" y="158" font-size="12">sea · biển</text>
    <circle cx="40" cy="30" r="18" fill="#ffd36b"/><g fill="#fff" stroke="#9aa7c7" stroke-width="2"><ellipse cx="220" cy="35" rx="50" ry="20"/><ellipse cx="260" cy="30" rx="35" ry="16"/></g>
    <path d="M330 60 L330 120 M345 60 L345 120 M360 60 L360 120" stroke="#5b8bd9" stroke-width="2" stroke-dasharray="5 5"/>
    <g fill="none" stroke="#e07a9b" stroke-width="2.5" marker-end="url(#taAr)"><path d="M110 125 C 120 90, 140 60, 165 45"/><path d="M275 45 C 300 40, 315 45, 325 58"/><path d="M340 130 C 300 140, 250 140, 200 140"/></g>
    <defs><marker id="taAr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#e07a9b"/></marker></defs>
    <g font-size="11.5" font-weight="700"><text x="36" y="102">1 evaporation</text><text x="150" y="80">2 condensation</text><text x="338" y="104" text-anchor="end">3 precipitation</text><text x="210" y="127">4 collection</text></g></svg>`;
  const foodFig = `<svg viewBox="0 0 400 90" class="fig" role="img" aria-label="Food chain: grass to rabbit to eagle">
    <g font-size="30" text-anchor="middle"><text x="50" y="45">🌿</text><text x="200" y="45">🐇</text><text x="350" y="45">🦅</text></g>
    <g stroke="#e07a9b" stroke-width="3" marker-end="url(#taAr2)"><line x1="85" y1="35" x2="160" y2="35"/><line x1="235" y1="35" x2="310" y2="35"/></g>
    <defs><marker id="taAr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#e07a9b"/></marker></defs>
    <g font-size="12" text-anchor="middle"><text x="50" y="68" font-weight="700">grass · cỏ</text><text x="50" y="84">producer</text><text x="200" y="68" font-weight="700">rabbit · thỏ</text><text x="200" y="84">consumer</text><text x="350" y="68" font-weight="700">eagle · đại bàng</text><text x="350" y="84">consumer</text></g></svg>`;
  const seeFig = `<svg viewBox="0 0 400 130" class="fig" role="img" aria-label="Light travels from the lamp to the ball, reflects off the ball and goes into Nam's eye">
    <text x="30" y="40" font-size="30">💡</text><text x="190" y="118" font-size="30">⚽</text><text x="330" y="50" font-size="30">👦</text>
    <g stroke="#f0a531" stroke-width="3" fill="none" marker-end="url(#taAr3)"><line x1="65" y1="45" x2="185" y2="95"/><line x1="225" y1="92" x2="330" y2="45"/></g>
    <defs><marker id="taAr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#f0a531"/></marker></defs>
    <g font-size="11.5" font-weight="700"><text x="70" y="90">1 light travels</text><text x="250" y="105">2 it reflects</text><text x="300" y="20">3 into Nam's eye</text></g></svg>`;

  const L = (o) => o;
  MH.lessonsTA = [
    // =============================== ENGLISH ===============================
    L({ id: 'en01', s: 'ta', grp: 'en', icon: '📖', pages: 'Reading Review, trang 1–4, 8–10',
      title: 'Reading 1 · The Present – read the story and find information',
      explore: `<p>Read the story <b>The Present</b> first. It has 5 parts (chapters). ${vi('Đọc kĩ truyện The Present – truyện có 5 phần.')}</p>${STORY}
        ${tbl(['Chapter', 'Summary · Tóm tắt'], [['1 The countdown (1–3)', 'On her birthday, Lucy hurries out of school to her grandma\'s car.'], ['2 Lucy loves space (4–6)', 'Lucy loves space, and she is saving her own money to buy a telescope.'], ['3 The party begins (7–10)', 'Lucy gets home to balloons, a sign and her family – the party has started.'], ['4 The presents (11–13)', 'Lucy gets space presents from her family, and then her parents have one more.'], ['5 The big surprise (14–16)', 'Lucy reads the words on the big box and is so happy that she hugs her parents.']])}
        <p><b>How to answer a finding question</b> ${vi('Cách trả lời câu hỏi tìm thông tin')}</p>${ul(['1 Find the <b>key word</b> from the question in the story. ' + vi('Tìm từ khóa của câu hỏi trong truyện.'), '2 Read that sentence carefully. ' + vi('Đọc kĩ câu đó.'), '3 Answer with the words from the story. ' + vi('Trả lời bằng từ ngữ trong truyện.')])}
        <p>💡 <b>"Find and copy"</b> = copy the words <b>exactly</b> as they are in the story. "Find and copy <b>two</b> things" gets 1 mark for each thing, in either order.</p>
        <p>💡 Questions about <b>"next"</b> or <b>"after"</b>: find the first part in the story, then read the words just after it.</p>`,
      remember: { keys: ['Key word → find it in the story', 'Find and copy = copy exactly', 'Two things = 2 marks', '"After" → read the words just after'], map: ['Finding information', ['Read the question', 'Find the key word', 'Read the sentence', 'Copy the words']] },
      examples: [
        { q: 'What time did Lucy finish school?', steps: ['Key word: finish school → paragraph 1.', '"…until 3 o\'clock, when she could leave school…"'], a: '3 o\'clock' },
        { q: 'Find and copy the sentence that tells us Lucy\'s family did not have a lot of money.', steps: ['Key words: money, family → paragraph 6.', 'Copy the whole sentence exactly, with the full stop.'], a: 'She knew they were really expensive, and her family was not rich.' },
        { q: 'Why did Lucy pull the wrapping paper off the top of the box?', steps: ['Find "wrapping paper" → paragraph 15.', 'Read the words just after: "so that she could read the words on the box".'], a: 'So that she could read the words on the box.' }],
      cards: [['Who was waiting in the car for Lucy?', 'Grandma Kate'], ['How old was Lucy turning?', '12'], ['Whose idea was the space-themed party?', 'Her parents\''], ['How long did Lucy save her money?', 'More than a year'], ['What did the sign say?', 'Happy Birthday!'], ['Who was the last present from?', 'Her mum and dad'], ['"Find and copy" means…', 'Copy the words exactly from the story']],
      src: [SRC_EN('Reading Review', 'trang 1–4, 8–10')] }),
    L({ id: 'en02', s: 'ta', grp: 'en', icon: '🌈', pages: 'Reading Review, trang 10–12',
      title: 'Reading 2 · Words in context, similes, metaphors and idioms',
      explore: `<p><b>Words in context</b> ${vi('Đoán nghĩa từ trong câu')}: if you don't know a word, read the whole sentence. Use the other words as clues. Then try each answer in the sentence. Which one makes sense?</p>
        ${ul(['…<b>squeezed</b> her tight → squeeze + tight = <b>hug hard</b>', 'She would <b>borrow</b> books from the library… → the library is a clue: you take books and bring them back'])}
        ${tbl(['Type', 'What is it?', 'Example'], [['<b>Simile</b> ' + vi('so sánh'), 'Compares two different things using <b>like</b> or <b>as … as</b>.', 'as quiet as a mouse · he swam like a fish · ran inside <i>like lightning</i>'], ['<b>Metaphor</b> ' + vi('ẩn dụ'), 'Says one thing <b>is</b> a different thing (no like / as).', 'The classroom was a zoo. · Lucy\'s heart was a drum.'], ['<b>Alliteration</b> ' + vi('điệp âm đầu'), 'Words close together start with the same sound.', 'Sam saw seven silly snakes.'], ['<b>Idiom</b> ' + vi('thành ngữ'), 'A group of words with a special meaning. Don\'t read it word by word!', 'It\'s raining cats and dogs = raining very hard · over the moon = very happy · a piece of cake = very easy']])}
        <p>💡 <b>TIP</b>: Does it compare using <b>like</b> or <b>as … as</b>? → simile. Does it say something <b>is / was</b> a different thing? → metaphor.</p>
        <p>In <i>The Present</i>: <b>like lightning</b> (simile), <b>as colourful as a rainbow</b> (simile), <b>her heart was a drum</b> (metaphor), <b>over the moon</b> (idiom).</p>`,
      remember: { keys: ['Read the whole sentence', 'like / as…as → simile', 'is / was → metaphor', 'Same first sound → alliteration', 'Idiom: special meaning'], map: ['Figurative language', ['Simile', 'Metaphor', 'Alliteration', 'Idiom']] },
      examples: [
        { q: '"Lucy\'s heart was a drum, beating fast." Simile or metaphor? What does it tell us?', steps: ['No "like" or "as … as" → it says her heart WAS a drum → metaphor.', 'A drum beats fast and hard → she was very excited.'], a: 'A metaphor. Lucy was very excited (and a little nervous).' },
        { q: '"…chuckled Lucy\'s mum…" Which is closest in meaning: shouted, asked, laughed quietly, cried?', steps: ['Mum is happy and says something kind: "There\'s my little astronaut".', 'Try each answer in the sentence → "laughed quietly" makes sense.'], a: 'laughed quietly' }],
      cards: [['Simile', 'Compares using like or as … as'], ['Metaphor', 'Says one thing IS a different thing'], ['Alliteration', 'Words start with the same sound'], ['Idiom', 'Words with a special meaning'], ['over the moon', 'very, very happy'], ['a piece of cake', 'very easy'], ['raining cats and dogs', 'raining very hard'], ['like lightning', 'very, very fast (simile)']],
      src: [SRC_EN('Reading Review', 'trang 10–12')] }),
    L({ id: 'en03', s: 'ta', grp: 'en', icon: '🧒', pages: 'Reading Review, trang 5–7, 12–16',
      title: 'Reading 3 · Characters, setting, purpose, order and who said it',
      explore: `<p><b>Characters and feelings.</b> Writers don't always tell us how a character feels. They <b>show</b> us with what the character does and says.</p>
        ${ul(['Lucy never stopped asking questions about the planets → she was very <b>curious</b> about space.', 'Lucy saved her money for more than a year → the telescope was very <b>important</b> to her.'])}
        <p>💡 Answer: <i>"I think … because the story says …"</i>. A 3-mark question needs: <b>a feeling</b>, <b>a reason from the story</b> (with <i>because</i>) and <b>a correct sentence</b> (capital letter, full stop).</p>
        <p><b>Setting</b> = where and when the story happens (a school, a car, a house…).</p>
        ${tbl(['Writer\'s purpose', 'What it does'], [['to <b>entertain</b>', 'a story to enjoy'], ['to <b>inform</b>', 'gives facts (numbers, names…)'], ['to <b>explain</b>', 'says <b>how</b> or <b>why</b> something happens'], ['to <b>instruct</b>', 'tells you what to do, step by step (First… Then…)']])}
        <p><b>Order of events</b>: find each one in the story – the one nearest the top comes first.</p>
        <p><b>Who said it?</b> Find the words in the story. Look next to the speech marks for <i>said, laughed, chuckled</i> and a name. If it says <i>he</i> or <i>she</i>, look back to find the name.</p>
        <p><b>Alphabetical order</b>: look at the first letter; if it is the same, look at the second letter, then the third (party, pencil, present).</p>`,
      remember: { keys: ['Show, not tell', 'I think … because …', 'Entertain · Inform · Explain · Instruct', 'Nearest the top comes first', 'Same first letter → 2nd letter'], map: ['Think about the story', ['Feelings', 'Setting', 'Purpose', 'Order', 'Who said it']] },
      examples: [
        { q: 'How do you think Lucy\'s parents felt when Lucy said, "You are the best parents ever!"? Give a reason. (3 marks)', steps: ['A feeling: happy and proud.', 'A reason from the story: Lucy loved their present and ran to give them a hug.', 'A correct sentence with "because", a capital letter and a full stop.'], a: 'I think Lucy\'s parents felt happy and proud because Lucy loved their present, and she ran to give them a hug.' },
        { q: '"Why do we have day and night? The Earth spins around…" Why did the writer write this?', steps: ['It says WHY something happens.', 'That is explaining.'], a: 'to explain' },
        { q: 'Put in alphabetical order: library, cousins, seatbelt, gates.', steps: ['First letters: l, c, s, g.', 'c → g → l → s.'], a: 'cousins, gates, library, seatbelt' }],
      cards: [['To inform', 'gives facts'], ['To explain', 'says how or why'], ['To instruct', 'tells you what to do, step by step'], ['To entertain', 'a story to enjoy'], ['Setting', 'where and when the story happens'], ['A 3-mark answer needs…', 'a feeling + a reason from the story + a correct sentence'], ['Who said "Yes, darling Lucy."?', 'Grandma Kate'], ['Who said "There\'s my little astronaut"?', 'Lucy\'s mum']],
      src: [SRC_EN('Reading Review', 'trang 5–7, 12–16')] }),
    L({ id: 'en04', s: 'ta', grp: 'en', icon: '🔤', pages: 'Vocabulary Review, trang 1–8',
      title: 'Vocabulary · Harder words from The Present',
      explore: `<p>Learn the harder words from <i>The Present</i>. Read the story sentence on each card – it helps you remember the meaning.</p>
        ${tbl(['Topic', 'Word → meaning · Tiếng Việt'], [
          ['1 A big day', '<b>momentous</b> very important · trọng đại<br><b>occasion</b> a special event · dịp<br><b>over the moon</b> very, very happy · vui sướng tột độ<br><b>delight</b> great happiness · niềm vui sướng<br><b>joyful</b> very happy · hân hoan<br><b>darling</b> a kind name for someone you love · con/cháu yêu'],
          ['2 Feelings and describing words', '<b>fascinating</b> very, very interesting · hấp dẫn<br><b>confused</b> not sure what is happening · bối rối<br><b>dizzy</b> feeling like everything is turning round · chóng mặt<br><b>expensive</b> costs a lot of money · đắt tiền<br><b>joy</b> a feeling of great happiness · niềm vui<br><b>fantastic</b> very, very good · tuyệt vời'],
          ['3 Ways to say "said"', '<b>beamed</b> said/smiled with a big, happy smile · cười rạng rỡ<br><b>grinned</b> smiled a big smile · cười toe toét<br><b>exclaimed</b> said suddenly and loudly, with strong feeling · reo lên<br><b>chuckled</b> laughed quietly · cười khẽ<br><b>laughed</b> made the sound of being happy · cười thành tiếng<br><b>squeezed</b> held tightly · ôm chặt'],
          ['4 Space and party words', '<b>telescope</b> used to see things far away · kính thiên văn<br><b>astronaut</b> a person who travels into space · phi hành gia<br><b>spacecraft</b> a vehicle that travels into space · tàu vũ trụ<br><b>glow-in-the-dark</b> gives out light when it is dark · phát sáng trong bóng tối<br><b>borrow</b> take something and give it back later · mượn<br><b>suggested</b> gave an idea · gợi ý<br><b>wrapping paper</b> pretty paper around a present · giấy gói quà'],
          ['5 Action words', '<b>hopped</b> jumped quickly and lightly · nhảy<br><b>dived</b> moved in quickly, head first · lao vào<br><b>grabbed</b> took hold of quickly · chộp lấy<br><b>pulled</b> held and moved towards you / off something · kéo']])}`,
      remember: { keys: ['momentous = very important', 'fascinating = very interesting', 'chuckled = laughed quietly', 'exclaimed = said loudly with feeling', 'borrow = take and give back later'], map: ['Vocabulary', ['A big day', 'Feelings', 'Ways to say "said"', 'Space & party', 'Action words']] },
      examples: [
        { q: 'Choose the best word: Minh got full marks on his test. He was ___! (dizzy / confused / over the moon)', steps: ['Full marks → a very happy moment.', 'over the moon = very, very happy.'], a: 'over the moon' },
        { q: 'Choose the best word: Grandma ___ me tight and said goodbye. (grinned / squeezed / beamed)', steps: ['"tight" goes with holding someone.', 'squeezed = held tightly.'], a: 'squeezed' }],
      cards: [['momentous', 'very important · trọng đại'], ['occasion', 'a special event · dịp'], ['delight', 'great happiness · niềm vui sướng'], ['fascinating', 'very, very interesting · hấp dẫn'], ['confused', 'not sure what is happening · bối rối'], ['dizzy', 'everything is turning round · chóng mặt'], ['expensive', 'costs a lot of money · đắt tiền'], ['beamed', 'smiled a big, happy smile'], ['chuckled', 'laughed quietly'], ['exclaimed', 'said loudly, with strong feeling'], ['telescope', 'used to see things far away · kính thiên văn'], ['astronaut', 'a person who travels into space'], ['spacecraft', 'a vehicle that travels into space'], ['borrow', 'take and give back later · mượn'], ['grabbed', 'took hold of quickly · chộp lấy'], ['hopped', 'jumped quickly and lightly']],
      src: [SRC_EN('Vocabulary Review', 'trang 1–8')] }),
    L({ id: 'en05', s: 'ta', grp: 'en', icon: '✍️', pages: 'Grammar Review, trang 1–3',
      title: 'Grammar 1 · Present and past simple, nouns, word classes',
      explore: `<p><b>1 Present simple and past simple</b></p>
        ${tbl(['', 'Regular', 'Irregular'], [['Present simple (habits and facts)', 'Lucy laughs.', 'Lucy takes a photo.'], ['Past simple (finished)', 'Lucy laughed.', 'Lucy took a photo.']])}
        <p>Present simple with <b>he / she / it</b> (or a name) adds <b>-s</b> or <b>-es</b>: she hops, she watches, he carries.</p>
        ${tbl(['past', 'present (she…)', 'past', 'present (she…)'], [['laughed', 'laughs', 'ran', 'runs'], ['hugged', 'hugs', 'felt', 'feels'], ['carried', 'carries', 'gave', 'gives'], ['said', 'says', 'took', 'takes'], ['drove', 'drives', 'sang', 'sings']])}
        <p><b>2 Concrete and abstract nouns.</b> A <b>concrete</b> noun is something you can see, touch, hear, smell or taste (balloon, car, kitchen, cake). An <b>abstract</b> noun is an idea or a feeling (happiness, surprise, love, fear, excitement).</p>
        <p>💡 Ask: Can I see, touch, hear, smell or taste it? Yes → concrete. No → abstract.</p>
        <p><b>3 Word classes</b></p>
        ${tbl(['Word class', 'Job', 'Examples'], [['noun', 'a person, place, thing or idea', 'kitchen, library, party'], ['verb', 'an action or state', 'laughed, borrowed, was'], ['adjective', 'describes a noun', 'colourful, fantastic, long'], ['determiner', 'comes before a noun and tells us which one / how many', 'a, an, the, some, every']])}`,
      remember: { keys: ['he/she/it + -s / -es', 'Past simple: finished', 'Concrete: see, touch, hear…', 'Abstract: idea or feeling', 'Determiner: a, an, the, some'], map: ['Grammar 1', ['Present ↔ past', 'Concrete / abstract', 'Noun · verb · adjective · determiner']] },
      examples: [
        { q: 'Rewrite in the present simple: Grandma Kate drove the car and sang a song.', steps: ['drove → drives (she/he + s)', 'sang → sings'], a: 'Grandma Kate drives the car and sings a song.' },
        { q: 'Lucy opened the colourful presents. Name the word class of each word.', steps: ['opened = action → verb', 'the = before a noun → determiner', 'colourful = describes → adjective', 'presents = thing → noun'], a: 'opened (verb), the (determiner), colourful (adjective), presents (noun)' }],
      cards: [['Present simple of "laughed" (she…)', 'laughs'], ['Present simple of "carried" (he…)', 'carries'], ['Past simple of "take"', 'took'], ['Concrete noun', 'you can see, touch, hear, smell or taste it'], ['Abstract noun', 'an idea or a feeling'], ['Is "happiness" concrete or abstract?', 'abstract'], ['Determiner', 'a, an, the, some, every'], ['Adjective', 'describes a noun']],
      src: [SRC_EN('Grammar and Punctuation Review', 'trang 1–3')] }),
    L({ id: 'en06', s: 'ta', grp: 'en', icon: '❗', pages: 'Grammar Review, trang 4–8',
      title: 'Grammar 2 · Clauses, contractions, punctuation, alphabetical order',
      explore: `<p><b>4 Main and subordinate clauses.</b> A <b>main clause</b> makes sense on its own. A <b>subordinate clause</b> does not make sense on its own ${vi('(mệnh đề phụ không thể đứng một mình)')}. It often starts with <b>when, because, as, if, so that, although</b>.</p>
        ${ul(['<u>When the party began</u>, Lucy hugged her mum.', 'Lucy pulled the wrapping paper off the top <u>so that she could read the words on the box</u>.'])}
        <p>💡 Look for the joining word and take every word up to the comma or the end of the sentence. In the test you underline <b>every word of the clause and nothing else</b>.</p>
        <p><b>5 Contractions.</b> A contraction joins two words. The apostrophe (') shows where letters are missing.</p>
        ${tbl(['Full form', 'Contraction', 'Full form', 'Contraction'], [['it is', "it's", 'had not', "hadn't"], ['there is', "there's", 'I will', "I'll"], ['did not', "didn't", 'you are', "you're"], ['was not', "wasn't", 'we are', "we're"], ['he is', "he's", '', '']])}
        <p>⚠️ In the test, spelling and the apostrophe must be exactly right: <b>it's</b> (not its', i'ts).</p>
        <p><b>6 Naming punctuation marks</b></p>
        ${tbl(['Mark', 'Name'], [['.', 'full stop'], [',', 'comma'], ['?', 'question mark'], ['!', 'exclamation mark'], ['" "', 'speech marks / quotation marks / inverted commas (all three names are correct)']])}
        <p>Example: <b>"</b> Well done <b>,</b> Lucy <b>!</b> <b>"</b> said Mum <b>.</b> → speech marks · comma · exclamation mark · speech marks · full stop</p>
        <p><b>7 Alphabetical order</b>: first letter → second letter → third letter (dad, delight, dived, dizzy).</p>`,
      remember: { keys: ['Subordinate: when, because, as, if, so that, although', 'Underline every word of the clause', "Apostrophe = missing letters", 'Speech marks = quotation marks = inverted commas'], map: ['Grammar 2', ['Clauses', 'Contractions', 'Punctuation names', 'ABC order']] },
      examples: [
        { q: 'Underline the subordinate clause: Lucy didn\'t ask for a telescope because telescopes were really expensive.', steps: ['Joining word: because.', 'Take every word from "because" to the end.'], a: 'because telescopes were really expensive' },
        { q: 'Write the name of the mark after "Lucy": "Yes, darling Lucy," said Grandma Kate.', steps: ['After Lucy there is a , inside the speech marks.'], a: 'comma' }],
      cards: [["he is", "he's"], ["hadn't", 'had not'], ["didn't", 'did not'], ["it's", 'it is'], ['was not', "wasn't"], ['I will', "I'll"], ['!', 'exclamation mark'], ['" "', 'speech marks (quotation marks / inverted commas)'], ['Subordinate clause', 'does not make sense on its own']],
      src: [SRC_EN('Grammar and Punctuation Review', 'trang 4–8')] }),
    L({ id: 'en07', s: 'ta', grp: 'en', icon: '🎂', pages: 'Writing Review, trang 1–11',
      title: 'Writing · A story about a birthday party and your dream gift',
      explore: `<p><b>Task</b>: Write a story about a birthday party. Imagine you have been given the gift you always dreamed about. Write <b>at least 3 paragraphs</b> in the <b>past tense</b>. Do not copy the text. You must include: ① a description of your <b>feelings about the present</b>; ② what you and the <b>other people</b> at the party did to celebrate.</p>
        ${tbl(['Part', 'What to write'], [['1 Beginning · Mở đầu', 'When, where and who'], ['2 Middle · Diễn biến', 'The present and how you felt about it'], ['3 End · Kết thúc', 'How everyone celebrated and how the party ended']])}
        <p>⚠️ Sentences copied from <i>The Present</i> get <b>no marks</b>. Don't just change "Lucy" to "I". Don't copy the example story either – choose your <b>own</b> dream present (not a bike!).</p>
        <p><b>8 story techniques</b></p>${ul(['<b>Write as "I"</b>: I, me, my, we.', '<b>Past tense</b> all the way (speech can be in the present: "Look!").', '<b>Feelings</b>: I was so nervous that my hands were shaking.', '<b>Other people</b>: Grandpa sang a song and everyone danced.', '<b>Interesting adjectives</b>: delicious, huge, colourful, shiny.', '<b>Joining words</b>: and, but, so, because, when.', '<b>Different sentence starters</b>: First, / Suddenly, / After that, / Finally, (not "and then… and then…").', '<b>Speech</b> inside speech marks: “Look at the dolphins!” shouted my brother.'])}
        <p><b>Plan</b> quickly (about 5 minutes, just a few words – the plan gets no marks), then spend most of your time writing.</p>
        <p><b>Useful words</b>: excited · surprised · delighted · thrilled · amazed · grateful · <i>I felt ___ when I saw…</i> · <i>I was so ___ that…</i> · huge · shiny · colourful · delicious · special · noisy · opened · saw · gave · hugged · ate · sang · played · danced · blew out.</p>
        <p>💡 <b>excited</b> = how I felt; <b>exciting</b> = what it was like.</p>
        <p><b>Check</b>: spelling · punctuation · grammar. Example: <i>yesterday i go to a partey and i eated some caik</i> → <b>Yesterday I went to a party and I ate some cake.</b></p>`,
      remember: { keys: ['"I" · past tense · 3+ paragraphs', 'Feelings about the present', 'What other people did', '3+ different adjectives', 'Joining word + speech marks', 'Own ideas – no copying'], map: ['Birthday story', ['Beginning: when, where, who', 'Middle: present + feelings', 'End: celebrate + how it ended']] },
      examples: [
        { q: 'Plan the Beginning (a few words for each question).', steps: ['When? last Saturday – my 11th birthday', 'Where? at my house', 'Who? Grandma, Grandpa, my cousins, my best friend', 'Feeling? so excited – jumping up and down'], a: 'Just a few words – then write!' },
        { q: 'Make it better: "We went to the beach and then we swam and then we ate."', steps: ['Avoid "and then… and then…".', 'Use different sentence starters.'], a: 'We went to the beach. When we arrived, we swam. After that, we ate.' }],
      cards: [['3 parts of a story', 'Beginning · Middle · End'], ['Beginning', 'When, where and who'], ['Middle', 'The present and how you felt'], ['End', 'How everyone celebrated and how the party ended'], ['Tense for the story', 'Past tense all the way'], ['Joining words', 'and, but, so, because, when'], ['Sentence starters', 'First, · Suddenly, · After that, · Finally,'], ['excited vs exciting', 'excited = how I felt · exciting = what it was like']],
      src: [SRC_EN('Writing Review', 'trang 1–11')] }),

    // =============================== MATHS ===============================
    L({ id: 'em01', s: 'ta', grp: 'em', icon: '🔢', pages: 'Maths Review, trang 1–2',
      title: 'Maths 1 · Place value and rounding',
      explore: `<p>Every digit has a <b>place</b> and a <b>value</b>. ${vi('Mỗi chữ số có một hàng và một giá trị.')} Example: <b>1,382.647</b></p>
        ${tbl(['thousands', 'hundreds', 'tens', 'ones', '.', 'tenths', 'hundredths', 'thousandths'], [['1', '3', '8', '2', '.', '6', '4', '7'], ['1,000', '300', '80', '2', '', '0.6', '0.04', '0.007']])}
        <p>The digits after the decimal point are decimals. ⚠️ In English maths, the <b>decimal point is a dot (.)</b> and the comma separates thousands: 1,382.647 ${vi('(trong sách Việt Nam viết 1 382,647)')}.</p>
        <p><b>Rounding to the nearest whole number</b> ${vi('Làm tròn đến số tự nhiên gần nhất')}</p>
        ${ul(['1 Circle the <b>ones</b> digit.', '2 Look at the digit to the right (the <b>tenths</b>). Underline it.', '3 <b>0, 1, 2, 3, 4</b>: round down. <b>5, 6, 7, 8, 9</b>: round up.', '4 A whole number has no decimals.'])}
        <p>9.4 → <b>9</b> (4 → round down) · 36.5 → <b>37</b> (36.5 is in the middle; when the digit to the right is 5, we round up).</p>`,
      remember: { keys: ['ones · tenths · hundredths · thousandths', 'Decimal point = dot', '0–4 round down', '5–9 round up'], map: ['Number', ['Place value', 'Value of a digit', 'Round to nearest whole number']] },
      examples: [
        { q: 'What is the value of the digit 4 in 1,382.647?', steps: ['4 is the 2nd digit after the decimal point → hundredths.', '4 hundredths = 0.04.'], a: '0.04' },
        { q: 'Round 36.5 to the nearest whole number.', steps: ['Ones digit: 6. Tenths digit: 5.', '5 → round up: 6 becomes 7.', 'No decimals in a whole number.'], a: '37' }],
      cards: [['The 1st digit after the decimal point', 'tenths'], ['The 2nd digit after the decimal point', 'hundredths'], ['The 3rd digit after the decimal point', 'thousandths'], ['Round 9.4', '9'], ['Round 36.5', '37'], ['Round down when the tenths digit is…', '0, 1, 2, 3, 4'], ['Round up when the tenths digit is…', '5, 6, 7, 8, 9']],
      src: [SRC_MS('Maths Review · Section 1', 'trang 1–2')] }),
    L({ id: 'em02', s: 'ta', grp: 'em', icon: '➗', pages: 'Maths Review, trang 3–4',
      title: 'Maths 2 · Order of operations (BIDMAS), LCM and HCF',
      explore: `<p>We must calculate in the correct order. <b>BIDMAS</b> helps us remember it.</p>
        ${tbl(['Letter', 'Meaning'], [['<b>B</b>', 'Brackets ( )'], ['<b>I</b>', 'Indices 2² (you will learn later this year)'], ['<b>D M</b>', 'Divide and Multiply ÷ × – from left to right'], ['<b>A S</b>', 'Add and Subtract + − – from left to right']])}
        <p>30 − (2 + 3) × 4 → 30 − 5 × 4 → 30 − 20 = <b>10</b></p>
        <p><b>Multiples and the LCM.</b> A multiple of 4 is the answer when you multiply 4 by a whole number: 4, 8, 12, 16, 20, 24… Multiples of 6: 6, 12, 18, 24… <b>Common multiples</b> are in both lists: 12, 24… The <b>lowest common multiple (LCM)</b> is the smallest one: LCM of 4 and 6 = <b>12</b>.</p>
        <p><b>Factors and the HCF.</b> Write factor pairs. 20: 1 × 20, 2 × 10, 4 × 5 → 1, 2, 4, 5, 10, 20. 30: 1 × 30, 2 × 15, 3 × 10, 5 × 6. <b>Common factors</b>: 1, 2, 5, 10. The <b>highest common factor (HCF)</b> of 20 and 30 = <b>10</b>.</p>`,
      remember: { keys: ['B · I · DM · AS', 'DM and AS: left to right', 'LCM = lowest common multiple', 'HCF = highest common factor', 'Factor pairs'], map: ['Calculating', ['BIDMAS', 'Multiples → LCM', 'Factors → HCF']] },
      examples: [
        { q: 'Calculate 30 − (2 + 3) × 4.', steps: ['B: (2 + 3) = 5', 'DM: 5 × 4 = 20', 'AS: 30 − 20 = 10'], a: '10' },
        { q: 'Find the HCF of 20 and 30.', steps: ['Factors of 20: 1, 2, 4, 5, 10, 20', 'Factors of 30: 1, 2, 3, 5, 6, 10, 15, 30', 'Common: 1, 2, 5, 10 → biggest is 10'], a: 'HCF = 10' }],
      cards: [['BIDMAS', 'Brackets, Indices, Divide & Multiply, Add & Subtract'], ['LCM', 'lowest common multiple · bội chung nhỏ nhất'], ['HCF', 'highest common factor · ước chung lớn nhất'], ['LCM of 4 and 6', '12'], ['HCF of 20 and 30', '10'], ['Factor pairs of 20', '1 × 20, 2 × 10, 4 × 5']],
      src: [SRC_MS('Maths Review · Section 1', 'trang 3–4')] }),
    L({ id: 'em03', s: 'ta', grp: 'em', icon: '📈', pages: 'Maths Review, trang 5–6',
      title: 'Maths 3 · Sequences, the nth term and coordinates',
      explore: `<p>A <b>sequence</b> is a number pattern. Each number is a <b>term</b>. Find the <b>rule</b>: 7, 13, 19, 25 → 13 − 7 = 6, so the rule is <b>+ 6</b>. Check: 13 + 6 = 19 ✓. Next two terms: <b>31, 37</b>.</p>
        <p><b>The nth term.</b> Each term has a number n (1st term n = 1…). A <b>formula</b> finds any term. Formula <b>3n + 2</b> = multiply n by 3, then add 2.</p>
        ${tbl(['n', '1st', '2nd', '3rd', '4th', '5th', '…', '20th'], [['term', '5', '8', '11', '14', '17', '…', '62']])}
        <p>20th term: 3 × 20 = 60, 60 + 2 = <b>62</b>.</p>
        <p><b>Coordinates.</b> The x-axis and the y-axis make four parts called <b>quadrants</b>. We always write <b>(x, y)</b>: x first (across), then y (up or down). Left of 0 and below 0 the numbers are <b>negative</b>.</p>`,
      visual: coordFig,
      remember: { keys: ['Find the rule, then check it', '3n + 2: × 3 then + 2', '(x, y): across first, then up', 'Left / below 0 → negative'], map: ['Sequences & coordinates', ['Rule', 'nth term formula', 'Four quadrants']] },
      examples: [
        { q: 'Formula 3n + 2. Find the 4th term.', steps: ['n = 4', '3 × 4 = 12', '12 + 2 = 14'], a: '14' },
        { q: 'Point B: go across to −3, then down to −2. Write its coordinates.', steps: ['x first: −3', 'then y: −2'], a: '(−3, −2)' }],
      cards: [['Term', 'each number in a sequence'], ['7, 13, 19, 25 – the rule', '+ 6'], ['3n + 2 means…', 'multiply n by 3, then add 2'], ['20th term of 3n + 2', '62'], ['Coordinates order', '(x, y): x first, then y'], ['Quadrants', 'the four parts made by the x-axis and y-axis']],
      src: [SRC_MS('Maths Review · Section 2', 'trang 5–6')] }),
    L({ id: 'em04', s: 'ta', grp: 'em', icon: '🔷', pages: 'Maths Review, trang 7–8',
      title: 'Maths 4 · 2D shapes and parallel sides',
      explore: `<p>A <b>polygon</b> is a 2D shape with 3 or more straight sides. <b>Count the sides</b> to find its name. The sides do not need to be the same length.</p>
        ${tbl(['Name', 'Sides', 'Tiếng Việt'], [['pentagon', '5', 'ngũ giác'], ['hexagon', '6', 'lục giác'], ['heptagon', '7', 'thất giác'], ['octagon', '8', 'bát giác'], ['nonagon', '9', 'cửu giác'], ['decagon', '10', 'thập giác']])}
        <p>A <b>quadrilateral</b> is a 2D shape with 4 sides. <b>Parallel</b> lines are always the same distance apart. We mark them with <b>feathers</b> (arrows); the second pair gets two feathers.</p>
        ${tbl(['Shape', 'Parallel sides'], [['rectangle', '2 pairs'], ['parallelogram', '2 pairs'], ['trapezium', '1 pair'], ['kite', 'no parallel sides']])}`,
      visual: quadFig,
      remember: { keys: ['Always count the sides', '5 penta · 6 hexa · 7 hepta · 8 octa · 9 nona · 10 deca', 'Parallel = same distance apart', 'Trapezium: 1 pair · Kite: none'], map: ['2D shapes', ['Polygons', 'Quadrilaterals', 'Parallel sides']] },
      examples: [
        { q: 'A shape has 6 sides of different lengths. What is it called?', steps: ['Count the sides: 6.', 'The sides do not need to be equal.'], a: 'a hexagon' },
        { q: 'Which quadrilateral has exactly 1 pair of parallel sides?', steps: ['rectangle, parallelogram: 2 pairs', 'kite: none'], a: 'a trapezium' }],
      cards: [['pentagon', '5 sides'], ['hexagon', '6 sides'], ['heptagon', '7 sides'], ['octagon', '8 sides'], ['nonagon', '9 sides'], ['decagon', '10 sides'], ['trapezium', '1 pair of parallel sides'], ['kite', 'no parallel sides'], ['parallelogram', '2 pairs of parallel sides']],
      src: [SRC_MS('Maths Review · Section 3', 'trang 7–8')] }),
    L({ id: 'em05', s: 'ta', grp: 'em', icon: '⏰', pages: 'Maths Review, trang 9–11',
      title: 'Maths 5 · Money, 12-hour and 24-hour time, elapsed time',
      explore: `<p><b>Money.</b> We add and subtract money like other decimals. Line up the decimal points.</p>
        <p>Lan buys £3.45 + £6.28 + £4.19 = <b>£13.92</b>. She pays with a £20 note. <b>Change</b> = money paid − total = 20.00 − 13.92 = <b>£6.08</b>. Check: 13.92 + 6.08 = 20.00 ✓. In a test, show your work.</p>
        <p><b>12-hour and 24-hour time.</b> A day has 24 hours. 12-hour time uses <b>a.m.</b> (before midday) and <b>p.m.</b> (after midday). 24-hour time goes from 00:00 to 23:59 and needs 4 digits.</p>
        ${ul(['a.m.: the hour stays the same; add a 0 in front if needed: 7.20 a.m. → <b>07:20</b>', 'p.m. (1 p.m.–11 p.m.): add 12 to the hour: 6.30 p.m. → 6 + 12 = 18 → <b>18:30</b>', 'The minutes always stay the same. We do not write a.m. or p.m. with 24-hour time.'])}
        <p><b>Elapsed time</b> = how much time passed between the start and the end. Use a timeline: 13:47 → 16:25</p>
        ${ul(['Jump to the next hour: 13:47 → 14:00 = 13 minutes', 'Jump the whole hours: 14:00 → 16:00 = 2 hours', 'Jump to the end: 16:00 → 16:25 = 25 minutes', 'Add the jumps: 2 hours and 13 + 25 = 38 minutes → <b>2 hours 38 minutes</b>'])}`,
      remember: { keys: ['Line up the decimal points', 'Change = paid − total', 'p.m. → + 12', 'a.m. → add 0 in front', 'Timeline: next hour, whole hours, end'], map: ['Money & time', ['Total and change', '12h ↔ 24h', 'Elapsed time']] },
      examples: [
        { q: 'Change 6.30 p.m. to 24-hour time.', steps: ['p.m. → add 12 to the hour: 6 + 12 = 18', 'Minutes stay the same: 30'], a: '18:30' },
        { q: 'Mia starts at 13:47 and finishes at 16:25. How long?', steps: ['13:47 → 14:00: 13 min', '14:00 → 16:00: 2 hours', '16:00 → 16:25: 25 min', '13 + 25 = 38 min'], a: '2 hours 38 minutes' }],
      cards: [['Change (money)', 'money paid − total'], ['a.m.', 'before midday'], ['p.m.', 'after midday'], ['7.20 a.m. in 24-hour time', '07:20'], ['6.30 p.m. in 24-hour time', '18:30'], ['Elapsed time', 'time between the start and the end'], ['Midnight in 24-hour time', '00:00']],
      src: [SRC_MS('Maths Review · Section 3', 'trang 9–11')] }),
    L({ id: 'em06', s: 'ta', grp: 'em', icon: '📊', pages: 'Maths Review, trang 12',
      title: 'Maths 6 · Dual bar charts',
      explore: `<p>A <b>dual bar chart</b> shows <b>two sets of data</b>. Look at the <b>key</b>: here white bars = boys, striped bars = girls.</p>
        ${ul(['How many boys chose football? The white football bar stops at <b>8</b>.', 'How many girls chose swimming? The striped swimming bar stops at <b>10</b>.', 'Which sport was the most popular altogether? Add the two bars for each sport: swimming 4 + 10 = <b>14</b>; the others are 12.'])}`,
      visual: barChart,
      remember: { keys: ['Two sets of data', 'Read the key first', 'Altogether → add the two bars', 'Read where the bar stops'], map: ['Dual bar chart', ['Title', 'Axes', 'Key', 'Compare / add']] },
      examples: [
        { q: 'How many more boys than girls chose basketball?', steps: ['Boys (white): 10', 'Girls (striped): 2', '10 − 2 = 8'], a: '8 more boys' },
        { q: 'How many students chose badminton altogether?', steps: ['Boys 6 + girls 6'], a: '12 students' }],
      cards: [['Dual bar chart', 'shows two sets of data'], ['Key', 'tells you which bar is which'], ['Most popular altogether', 'add the two bars for each sport'], ['Favourite Sport: most popular altogether', 'swimming (14)']],
      src: [SRC_MS('Maths Review · Section 4', 'trang 12')] }),

    // =============================== SCIENCE ===============================
    L({ id: 'es01', s: 'ta', grp: 'es', icon: '🌍', pages: 'Science Review, trang 1–2',
      title: 'Science 1 · Earth and Space',
      explore: `<p><b>The Earth spins</b> ${vi('Trái Đất tự quay')}: it takes <b>24 hours</b>. It is <b>day</b> when we face the Sun and <b>night</b> when we face away.</p>
        <p><b>The Earth orbits the Sun</b>: it takes <b>365 ¼ days</b>. That is one <b>year</b>.</p>
        <p><b>The Moon orbits the Earth</b>: it takes about <b>28 days</b>.</p>
        ${tbl(['Model', 'What is at the centre?', 'Correct?'], [['Geocentric model · mô hình địa tâm', 'The Earth', 'No – it is an old idea.'], ['Heliocentric model · mô hình nhật tâm', 'The Sun', 'Yes – the Earth orbits the Sun.']])}`,
      remember: { keys: ['Spin: 24 hours → day and night', 'Orbit the Sun: 365 ¼ days = 1 year', 'Moon orbits Earth: about 28 days', 'Heliocentric = Sun at the centre ✓'], map: ['Earth and Space', ['Spinning', 'Orbiting', 'Models of the Solar System']] },
      examples: [
        { q: 'Why do we have day and night?', steps: ['The Earth spins once every 24 hours.', 'Our side faces the Sun → day; faces away → night.'], a: 'Because the Earth spins: when we face the Sun it is day, when we face away it is night.' },
        { q: 'Is the geocentric model correct?', steps: ['Geocentric = the Earth at the centre.', 'The Earth really orbits the Sun.'], a: 'No, it is an old idea. The heliocentric model is correct.' }],
      cards: [['The Earth spins once in…', '24 hours'], ['The Earth orbits the Sun in…', '365 ¼ days (one year)'], ['The Moon orbits the Earth in…', 'about 28 days'], ['Geocentric model', 'the Earth at the centre – not correct'], ['Heliocentric model', 'the Sun at the centre – correct']],
      src: [SRC_MS('Science Review · 1 Earth and Space', 'trang 1–2')] }),
    L({ id: 'es02', s: 'ta', grp: 'es', icon: '🔦', pages: 'Science Review, trang 2–4',
      title: 'Science 2 · Light',
      explore: `<p>Light is a type of <b>energy</b>. It travels in <b>straight lines</b>.</p>
        <p><b>Light sources</b> make light: the Sun, a torch, a fire, a lit candle, a lamp, a TV, the stars. <b>Not light sources</b> (they <b>reflect</b> light): the Moon, a mirror, a cat's eyes, a bicycle reflector. We can see the Moon because it reflects light from the Sun.</p>
        <p><b>How we see</b>: ① light travels in straight lines from the lamp to the ball → ② it reflects off the ball → ③ it goes into Nam's eye. Light goes <b>into</b> our eyes. It never comes out of our eyes.</p>
        <p><b>Reflection</b> is when light bounces off a surface. A <b>smooth</b> surface (mirror): all the rays reflect at the same angle. A <b>rough</b> surface: the light <b>scatters</b> – the rays reflect at different angles.</p>
        ${tbl(['Transparent · trong suốt', 'Translucent · trong mờ', 'Opaque · không cho ánh sáng truyền qua'], [['All light goes through. Almost no shadow.', 'Some light goes through. The shadow is pale.', 'No light goes through. The shadow is dark.'], ['a window, a clear plastic bottle', 'tissue paper, a thin curtain', 'thick paper, a wooden door, a cat']])}
        <p>A <b>shadow</b> is made when an object blocks light. <b>The closer the torch is to the object, the bigger the shadow.</b></p>
        ${tbl(['Distance from the torch to the robot', '20 cm', '15 cm', '10 cm', '5 cm'], [['Height of the shadow', '5 cm', '7 cm', '9 cm', '11 cm']])}`,
      visual: seeFig,
      remember: { keys: ['Light travels in straight lines', 'Source makes light · Moon reflects', 'Light goes INTO our eyes', 'Smooth → same angle · rough → scatters', 'Closer torch → bigger shadow'], map: ['Light', ['Sources', 'How we see', 'Reflection', 'Transparent / translucent / opaque', 'Shadows']] },
      examples: [
        { q: 'How does Nam see the ball?', steps: ['Light travels in straight lines from the lamp to the ball.', 'The light reflects off the ball.', 'The light goes into Nam\'s eye.'], a: 'Light from the lamp reflects off the ball and goes into his eye.' },
        { q: 'How can you make the robot\'s shadow bigger?', steps: ['Look at the table: 5 cm away → 11 cm shadow.', 'Closer → bigger.'], a: 'Move the torch closer to the robot (or the robot closer to the torch).' }],
      cards: [['Light travels in…', 'straight lines'], ['Is the Moon a light source?', 'No – it reflects light from the Sun'], ['Reflection', 'light bounces off a surface'], ['Transparent', 'all light goes through'], ['Translucent', 'some light goes through – pale shadow'], ['Opaque', 'no light goes through – dark shadow'], ['Closer torch →', 'bigger shadow']],
      src: [SRC_MS('Science Review · 2 Light', 'trang 2–4')] }),
    L({ id: 'es03', s: 'ta', grp: 'es', icon: '💧', pages: 'Science Review, trang 5–6',
      title: 'Science 3 · States of matter, changing state and the water cycle',
      explore: `${tbl(['Solid · chất rắn', 'Liquid · chất lỏng', 'Gas · chất khí'], [['has a fixed shape', 'flows and takes the shape of its container', 'spreads out to fill the space']])}
        <p>🏖️ <b>Sand</b> pours like a liquid, but sand is a <b>solid</b>: each grain keeps its own shape.</p>
        ${tbl(['Change', 'Name'], [['solid → liquid', '<b>melting</b> · nóng chảy'], ['liquid → solid', '<b>freezing</b> · đông đặc'], ['liquid → gas', '<b>evaporation</b> · bay hơi'], ['gas → liquid', '<b>condensation</b> · ngưng tụ']])}
        <p>Ice melts at <b>0 °C</b>. Water freezes at <b>0 °C</b>. Water boils at <b>100 °C</b>.</p>
        <p><b>Evaporation</b> happens at the <b>surface</b> of the water, at <b>any temperature</b>. <b>Boiling</b> happens at 100 °C, in all the water, very fast. Water evaporates <b>faster</b> with a higher temperature, more wind or a bigger surface area (a wide plate, not a narrow glass).</p>
        <p><b>The water cycle</b>: ① <b>evaporation</b> – water evaporates → ② <b>condensation</b> – it cools and makes clouds → ③ <b>precipitation</b> – rain falls → ④ <b>collection</b> – water goes back to the sea.</p>`,
      visual: waterFig,
      remember: { keys: ['Solid · liquid · gas', 'Sand is a solid', 'Melting / freezing at 0 °C · boiling at 100 °C', 'Evaporation: surface, any temperature', 'Evaporation → condensation → precipitation → collection'], map: ['Materials 1', ['States of matter', 'Changing state', 'Evaporation', 'Water cycle']] },
      examples: [
        { q: 'Which dries faster: water on a wide plate or water in a narrow glass? Why?', steps: ['Evaporation happens at the surface.', 'A wide plate has a bigger surface area.'], a: 'The wide plate, because it has a bigger surface area.' },
        { q: 'Put the water cycle in order.', steps: ['Water evaporates.', 'It cools and makes clouds.', 'Rain falls.', 'Water goes back to the sea.'], a: 'evaporation → condensation → precipitation → collection' }],
      cards: [['solid → liquid', 'melting'], ['liquid → solid', 'freezing'], ['liquid → gas', 'evaporation'], ['gas → liquid', 'condensation'], ['Water boils at…', '100 °C'], ['Ice melts at…', '0 °C'], ['Is sand a solid or a liquid?', 'a solid – each grain keeps its shape'], ['Precipitation', 'rain, snow, hail falling']],
      src: [SRC_MS('Science Review · 3 Materials', 'trang 5–6')] }),
    L({ id: 'es04', s: 'ta', grp: 'es', icon: '🧂', pages: 'Science Review, trang 7–8',
      title: 'Science 4 · Dissolving, separating mixtures, reversible changes',
      explore: `<p><b>Dissolving.</b> Sugar is <b>soluble</b> – it dissolves. Sand is <b>insoluble</b> – it does not dissolve. Salt and baking soda are soluble too.</p>
        ${tbl(['Key word', 'Meaning'], [['solute · chất tan', 'sugar'], ['solvent · dung môi', 'water'], ['solution · dung dịch', 'sugar water']])}
        <p>A solid dissolves <b>faster</b> if we use <b>hotter water</b>, <b>stir</b> it or <b>crush</b> it into smaller pieces.</p>
        ${tbl(['Method', 'It separates…'], [['by hand', 'big things, like apples from bananas'], ['sieving · rây', 'rocks from sand'], ['magnet · nam châm', 'iron from sand'], ['filtration · lọc', 'an insoluble solid from water'], ['evaporation · làm bay hơi', 'dissolved salt from water']])}
        <p>⚠️ Filtration only works for solids that <b>do not dissolve</b>. A dissolved solid goes through the filter paper.</p>
        ${tbl(['Reversible · có thể đảo ngược', 'Irreversible · không thể đảo ngược'], [['It can change back.', 'It cannot change back. Something new is made.'], ['melting, freezing, evaporation, boiling, condensation, dissolving', 'burning, cooking, rusting, most chemical reactions']])}
        <p>Dissolved salt back? <b>Evaporate the water</b> – the salt stays behind. Leo bakes a cake: can it change back? <b>No</b> – baking is irreversible.</p>`,
      remember: { keys: ['Soluble dissolves · insoluble does not', 'solute + solvent = solution', 'Hotter, stir, crush → faster', 'Filter insoluble · evaporate dissolved', 'Burning, cooking, rusting: irreversible'], map: ['Materials 2', ['Dissolving', 'Separating mixtures', 'Reversible / irreversible']] },
      examples: [
        { q: 'How can you get salt back from salt water?', steps: ['Salt is dissolved – filtration will not work.', 'Evaporate the water.'], a: 'Evaporate the water. The salt stays behind.' },
        { q: 'How can you separate sand from water?', steps: ['Sand is insoluble.', 'Pour through filter paper.'], a: 'Filtration' }],
      cards: [['Soluble', 'it dissolves (sugar, salt)'], ['Insoluble', 'it does not dissolve (sand)'], ['Solute', 'the solid that dissolves (sugar)'], ['Solvent', 'the liquid (water)'], ['Solution', 'sugar water'], ['Iron from sand', 'a magnet'], ['Rocks from sand', 'a sieve'], ['Reversible', 'can change back'], ['Irreversible', 'cannot change back – something new is made']],
      src: [SRC_MS('Science Review · 3 Materials', 'trang 7–8')] }),
    L({ id: 'es05', s: 'ta', grp: 'es', icon: '🐇', pages: 'Science Review, trang 9',
      title: 'Science 5 · Living things: food chains and decomposers',
      explore: `<p>In a <b>food chain</b>, the <b>arrows show where the energy goes</b>: grass → rabbit → eagle.</p>
        ${ul(['<b>Producers</b> are plants. They make their own food using light.', '<b>Consumers</b> are animals. They eat plants or other animals.'])}
        ${tbl(['Herbivores', 'Carnivores', 'Omnivores'], [['eat only plants', 'eat only meat', 'eat plants and meat'], ['cow, rabbit', 'lion, eagle', 'bear, people']])}
        <p><b>Decomposers</b> have an important role: ① they break down dead plants and animals → ② they put <b>nutrients</b> back into the soil → ③ new plants use the nutrients to grow.</p>
        <p>Mushrooms, mould and bacteria are decomposers.</p>`,
      visual: foodFig,
      remember: { keys: ['Arrow = where the energy goes', 'Producer = plant', 'Consumer = animal', 'Herbivore · carnivore · omnivore', 'Decomposers: mushrooms, mould, bacteria'], map: ['Living things', ['Food chains', 'Producers & consumers', 'Herbivores / carnivores / omnivores', 'Decomposers']] },
      examples: [
        { q: 'In grass → rabbit → eagle, which is the producer?', steps: ['Producers are plants.', 'Grass is a plant.'], a: 'grass' },
        { q: 'Why are decomposers important?', steps: ['They break down dead plants and animals.', 'They put nutrients back into the soil.', 'New plants use the nutrients to grow.'], a: 'They put nutrients back into the soil so new plants can grow.' }],
      cards: [['Producer', 'a plant – makes its own food using light'], ['Consumer', 'an animal – eats plants or other animals'], ['Herbivore', 'eats only plants (cow, rabbit)'], ['Carnivore', 'eats only meat (lion, eagle)'], ['Omnivore', 'eats plants and meat (bear, people)'], ['The arrows in a food chain show…', 'where the energy goes'], ['Decomposers', 'mushrooms, mould, bacteria']],
      src: [SRC_MS('Science Review · 4 Living Things', 'trang 9')] }),
    L({ id: 'es06', s: 'ta', grp: 'es', icon: '🧪', pages: 'Science Review, trang 10–12',
      title: 'Science 6 · Investigations: equipment, fair tests, hazards',
      explore: `${tbl(['Equipment', 'It measures…', 'Unit'], [['measuring cylinder · ống đong', 'the volume of a liquid', 'ml or cm³'], ['thermometer · nhiệt kế', 'temperature', '°C'], ['tape measure / ruler', 'length and distance', 'cm or m'], ['weighing scale · cân', 'mass', 'g or kg'], ['stopwatch', 'time', 'seconds (s)'], ['force meter · lực kế', 'force', 'newtons (N)']])}
        <p><b>Fair tests.</b> A <b>variable</b> is something that can change. In a fair test, we change <b>only one variable</b> and keep the others the same.</p>
        ${ul(['1 Read the question: Bảo puts sugar into water at <b>different</b> temperatures (10 °C, 30 °C, 50 °C) and times how long it takes to dissolve.', '2 Find what changes – look for the word <b>"different"</b>: the temperature of the water.', '3 Write the whole idea: <b>"the temperature of the water"</b>, not just "temperature".', '4 Find what stays the same (the variables you control): the amount of water, the amount of sugar, the type of sugar.', '5 Choose the equipment: a <b>thermometer</b> for temperature and a <b>stopwatch</b> for time.'])}
        <p>A <b>hazard</b> is something that could hurt you. A <b>precaution</b> keeps you safe.</p>
        ${tbl(['Hazard', 'Why?', 'Precaution'], [['hot water', 'It could burn your skin.', 'Wear gloves and carry it carefully.'], ['glass beakers', 'They could break and cut you.', 'Wear safety glasses. Hold the beaker carefully. Do not touch broken glass.'], ['unknown substances', 'They could make you ill.', 'Never eat or drink anything in an experiment.']])}`,
      remember: { keys: ['Thermometer °C · stopwatch s · force meter N', 'Measuring cylinder ml · scale g/kg', 'Fair test: change ONE variable', '"different" → what changes', 'Hazard → precaution'], map: ['Investigations', ['Equipment & units', 'Fair tests', 'Hazards & precautions']] },
      examples: [
        { q: 'Bảo puts sugar into water at different temperatures. What does he change?', steps: ['Look for the word "different".', 'Write the whole idea.'], a: 'the temperature of the water' },
        { q: 'What must Bảo keep the same?', steps: ['Everything except the temperature of the water.'], a: 'the amount of water, the amount of sugar, the type of sugar' }],
      cards: [['Thermometer measures…', 'temperature (°C)'], ['Stopwatch measures…', 'time (seconds)'], ['Force meter measures…', 'force (newtons, N)'], ['Measuring cylinder measures…', 'volume of a liquid (ml, cm³)'], ['Weighing scale measures…', 'mass (g, kg)'], ['Variable', 'something that can change'], ['Fair test', 'change only one variable, keep the others the same'], ['Hazard', 'something that could hurt you'], ['Precaution', 'something that keeps you safe']],
      src: [SRC_MS('Science Review · 5 Investigations', 'trang 10–12')] }),
  ];
})();
