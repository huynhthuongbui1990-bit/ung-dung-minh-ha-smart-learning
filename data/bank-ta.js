// Ngân hàng câu hỏi Tiếng Anh lớp 5 – HK I (English · Maths in English · Science in English).
// Mỗi bài 15 câu: 6 Nhận biết (lv1) · 5 Kết nối (lv2) · 4 Vận dụng (lv3).
// Câu hỏi bám đúng tài liệu ôn tập cô giáo gửi (G5 English · G5 Maths & Science); nhiều câu lấy từ phần luyện tập
// có đáp án của cô, các câu còn lại do ứng dụng viết thêm theo cùng dạng. Đáp án mcq đặt đầu, ứng dụng tự xáo.
// Dạng fill: nhiều đáp án chấp nhận được viết cách nhau bằng dấu "|".
window.MH = window.MH || {};
(function () {
  const Q = []; const cnt = {}; let psg = null;
  const id = (t) => { cnt[t] = (cnt[t] || 0) + 1; return `${t}-${String(cnt[t]).padStart(2, '0')}`; };
  const base = (t, lv, o) => Q.push({ id: id(t), s: 'ta', t, lv, ...(psg ? { passage: psg } : {}), ...o });
  const M = (t, lv, q, opts, exp) => base(t, lv, { type: 'mcq', q, opts, ans: 0, exp });
  const T = (t, lv, q, ans, exp) => base(t, lv, { type: 'tf', q, ans, exp });
  const K = (t, lv, q, ans, extra, exp) => base(t, lv, { type: 'drag', q, ans, chips: [...ans, ...extra], exp });
  const F = (t, lv, q, ans, exp) => base(t, lv, { type: 'fill', q: q.includes('___') ? q : q + ' → ___', ans, exp });
  const Nm = (t, lv, q, ans, exp, unit) => base(t, lv, { type: 'number', q, ans, exp, ...(unit ? { unit } : {}) });
  const N = (t, lv, q, pairs, exp) => base(t, lv, { type: 'match', q, pairs, exp });
  const O = (t, lv, q, items, exp) => base(t, lv, { type: 'order', q, items, exp });
  const P = (t, lv, q, opts, ans, exp) => base(t, lv, { type: 'multi', q, opts, ans, exp });
  const E = (t, lv, q, rubric, exp) => base(t, lv, { type: 'essay', q, rubric, exp });

  // ======================= ENGLISH · Reading 1 =======================
  let t = 'en01'; psg = 'en1';
  M(t, 1, 'What time did Lucy finish school?', ['3 o\'clock', '12 o\'clock', '5 o\'clock', '8 o\'clock'], 'Paragraph 1: "…until 3 o\'clock, when she could leave school…"');
  M(t, 1, 'Who was waiting in the car for Lucy?', ['Grandma Kate', 'Lucy\'s dad', 'Lucy\'s mum', 'Her teacher'], 'Paragraph 2: "Her grandma was waiting in the car for her… Hi Grandma Kate".');
  Nm(t, 1, 'How old was Lucy turning? Write the number.', '12', 'Paragraph 3: "…a girl turning 12 years old."');
  M(t, 1, 'Whose idea was the space-themed party?', ['Her parents\'', 'Lucy\'s', 'Grandma Kate\'s', 'Her teacher\'s'], 'Paragraph 4: "…when her parents suggested a space-themed birthday party."');
  T(t, 1, 'True or false? Lucy asked her parents for a telescope for her birthday.', false, 'False. Paragraph 6: "She didn\'t ask for a telescope for her birthday, though."');
  M(t, 1, 'What did the sign say?', ['Happy Birthday!', 'Welcome home!', 'Lucy loves space!', 'Party time!'], 'Paragraph 7: "…a sign that said, \'Happy Birthday!\'"');
  P(t, 2, 'Lucy was waiting for 3 o\'clock. Choose the TWO things she could do at 3 o\'clock.', ['leave school', 'go home for her birthday party', 'go to the library', 'buy a telescope'], [0, 1], 'Paragraph 1: "…when she could leave school and go home for her birthday party." (1 mark each)');
  M(t, 2, 'Find the sentence that tells us the telescope was more important to Lucy than anything else.', ['It was the thing she wanted most in the world.', 'She loved everything about space.', 'They were fascinating.', 'Was it a telescope?'], 'Paragraph 6. In the test, copy the sentence exactly.');
  M(t, 2, 'How long did Lucy save her money?', ['more than a year', 'one week', 'since she was eight', 'one month'], 'Paragraph 6: "For more than a year, Lucy saved her money…"');
  M(t, 2, 'Why did Lucy pull the wrapping paper off the top of the box?', ['so that she could read the words on the box', 'because she wanted to make a hat', 'because the paper was broken', 'so that her dad could see the box'], 'Paragraph 15: read the words just after "wrapping paper".');
  P(t, 2, 'Find two adjectives that describe the box that Lucy\'s dad brought in.', ['large', 'heavy', 'colourful', 'small'], [0, 1], 'Paragraphs 13–14: "a large box… It looked heavy…" (tall is also correct).');
  M(t, 3, 'When Lucy gets her big telescope one day, what does she say she will do?', ['find new stars and name them all after her family', 'give it to her grandma', 'take it to school', 'sell it'], 'Paragraph 11: "…I will find new stars and name them all after you!"');
  M(t, 3, 'How did Lucy get home from school?', ['in Grandma Kate\'s car', 'on foot', 'by bus', 'on her bike'], 'Paragraphs 2 and 7: Grandma Kate drove her home.');
  M(t, 3, 'Who was the last present from?', ['her mum and dad', 'her cousins', 'Grandma Kate', 'her teacher'], 'Paragraph 12: "There is one more present… It\'s from us." – Lucy\'s dad and mum.');
  M(t, 3, 'Which sentence is the best summary of "Lucy loves space" (paragraphs 4–6)?', ['Lucy loves space, and she is saving her own money to buy a telescope.', 'Lucy does not like space very much, but her parents love it.', 'Lucy asks her parents for a telescope, because she wants one for her birthday.', 'Lucy goes to the library to buy a telescope.'], 'A summary tells the main idea of the whole chapter.');

  // ======================= ENGLISH · Reading 2 =======================
  t = 'en02';
  M(t, 1, '"…and squeezed her tight." Which word is closest in meaning to squeezed?', ['hugged', 'tickled', 'pushed', 'pulled'], 'squeeze + tight = hug hard.');
  M(t, 1, '"She would borrow books from the library…" Which is closest in meaning to borrow?', ['take and give back later', 'write', 'buy', 'throw away'], 'The library is a clue: you take books and bring them back.');
  M(t, 1, '"The snow was a white blanket." This is a…', ['metaphor', 'simile', 'question', 'idiom'], 'It says the snow WAS a blanket – no like / as → metaphor.');
  M(t, 1, '"Big brown bears bounce on blue beds." This is an example of:', ['alliteration', 'simile', 'metaphor', 'anagram'], 'The words start with the same sound (b).');
  M(t, 1, 'Which of these is a simile?', ['as bright as the sun', 'the classroom was a zoo', 'his eyes were stars', 'it\'s raining cats and dogs'], 'A simile uses like or as … as.');
  M(t, 1, '"…chuckled Lucy\'s mum…" Which is closest in meaning to chuckled?', ['laughed quietly', 'shouted', 'asked', 'cried'], 'chuckled = laughed quietly.');
  M(t, 2, '"Lucy\'s heart was a drum, beating fast." This is an example of:', ['metaphor', 'simile', 'alliteration', 'anagram'], 'It says her heart WAS a drum → metaphor.');
  M(t, 2, '"Take your coat – it\'s raining cats and dogs!" What does this idiom mean?', ['It is raining very hard.', 'It is a sunny day.', 'Cats and dogs are falling from the sky.', 'The pets are wet.'], 'An idiom has a special meaning – don\'t read it word by word!');
  M(t, 2, '"When Lucy saw her maths homework, she smiled. It was a piece of cake!" What does "a piece of cake" mean?', ['It was very easy.', 'She ate some cake.', 'It was very hard.', 'She was hungry.'], 'Idiom: a piece of cake = very easy.');
  K(t, 2, 'Which word makes a simile? The stars were as bright ___ diamonds.', ['as'], ['like', 'is'], 'as … as: as bright as diamonds.');
  M(t, 2, '"…as she dived into the back of the car…" Which is closest in meaning to dived?', ['jumped quickly', 'walked slowly', 'looked', 'fell asleep'], 'She was in a hurry – she jumped in quickly.');
  N(t, 3, 'Simile or metaphor? Match each phrase.', [['as busy as a bee', 'simile'], ['swam like a fish', 'simile'], ['his eyes were stars', 'metaphor'], ['the classroom was a zoo', 'metaphor']], 'like / as … as → simile; was / were → metaphor.');
  M(t, 3, '"The classroom was a zoo." What does this metaphor mean?', ['The classroom was very noisy and busy.', 'The classroom was empty.', 'There were animals in the classroom.', 'The classroom was very clean.'], 'There were no real animals – it was noisy like a zoo.');
  M(t, 3, '"When Tom saw the cake, his eyes were stars." What does this metaphor tell us?', ['Tom was very happy and excited.', 'It was night-time.', 'Tom\'s eyes hurt.', 'Tom was sleepy.'], 'Shining eyes like stars → very happy and excited.');
  P(t, 3, 'Find the TWO similes in The Present.', ['ran inside like lightning', 'balloons as colourful as a rainbow', 'Lucy\'s heart was a drum', 'over the moon'], [0, 1], '"like lightning" and "as colourful as a rainbow" use like / as … as. "heart was a drum" is a metaphor; "over the moon" is an idiom.');

  // ======================= ENGLISH · Reading 3 =======================
  t = 'en03';
  M(t, 1, 'When does the story happen?', ['after school', 'before school', 'at lunchtime', 'in the middle of the night'], 'Lucy leaves school at 3 o\'clock and goes home for the party.');
  M(t, 1, 'What is the setting at the start of the story?', ['Lucy\'s school', 'Grandma Kate\'s house', 'a space station', 'the library'], 'Lucy counts down the last seconds at school.');
  M(t, 1, 'Who said, "You are the best parents ever!"?', ['Lucy', 'Grandma Kate', 'Lucy\'s dad', 'Lucy\'s mum'], 'Paragraph 16: "…she exclaimed" – she = Lucy.');
  M(t, 1, 'Who said: "Yes, darling Lucy."?', ['Grandma Kate', 'Lucy\'s mum', 'Lucy\'s dad', 'Lucy'], 'Paragraph 3: "Grandma Kate laughed. \'Yes, darling Lucy…\'"');
  T(t, 1, 'At the end of the story, Lucy ran to give her mum and dad a hug.', true, 'True. Paragraph 16: "…as she ran to give them a hug."');
  M(t, 1, '"…and she never stopped asking questions about them." This shows that Lucy is:', ['curious', 'bored', 'scared', 'angry'], 'Asking lots of questions → curious.');
  M(t, 2, '"First, put the telescope on a table. Then, point it at the Moon." Why did the writer write this?', ['to instruct', 'to explain', 'to inform', 'to entertain'], 'It tells you what to do, step by step.');
  M(t, 2, '"The Moon is about 384,000 kilometres from Earth." Why did the writer write this?', ['to inform', 'to explain', 'to instruct', 'to entertain'], 'It gives facts.');
  M(t, 2, '"Why does the Moon seem to change shape? The Moon does not make its own light…" Why did the writer write this?', ['to explain', 'to inform', 'to entertain', 'to instruct'], 'It says why something happens.');
  M(t, 2, 'What does "One day, she thought, she would buy one all by herself" show about Lucy?', ['She is determined and patient.', 'She is angry with her family.', 'She is lazy.', 'She is bored.'], 'She keeps saving and waiting → determined and patient.');
  O(t, 2, 'Put these words in alphabetical order.', ['cousins', 'gates', 'library', 'seatbelt'], 'c → g → l → s.');
  O(t, 3, 'Put these events in order as they appear in the story.', ['Grandma Kate laughed.', 'She would borrow books from the library…', 'There\'s my little astronaut…', 'Was it a telescope?', 'Lucy pulled the wrapping paper off the top…'], 'Find each one in the story – the one nearest the top comes first.');
  O(t, 3, 'Put these words in alphabetical order (look at the second letter!).', ['paper', 'party', 'present', 'pulled'], 'All start with p: a, a (pap < par), r, u.');
  M(t, 3, 'Which is the best answer to: "Do you think Lucy\'s family loves her? Give a reason."', ['Yes, because they planned a party for her and gave her lots of presents.', 'Yes, because she is twelve.', 'Yes.', 'No, because they did not buy her a telescope.'], 'A good answer gives a reason from the story.');
  E(t, 3, 'How do you think Lucy felt when her family gave her presents about space? Give a reason for your answer. (3 marks) – Start: "I think Lucy felt…"', ['A feeling that fits the moment (happy, excited, grateful, joyful…)', 'A reason from the story, using "because"', 'A sentence that makes sense, with a capital letter and a full stop'], 'Example: I think Lucy felt happy and grateful because all her presents were about space, and the story says she was full of joy.');
  psg = null;

  // ======================= ENGLISH · Vocabulary =======================
  t = 'en04';
  M(t, 1, '"It\'s a very momentous occasion…" Which word is closest in meaning to momentous?', ['important', 'quiet', 'small', 'quick'], 'momentous = very important.');
  M(t, 1, '"They were fascinating." Which word is closest in meaning to fascinating?', ['very interesting', 'very boring', 'very old', 'very small'], 'fascinating = very, very interesting.');
  M(t, 1, '"Lucy grinned widely." Which word is closest in meaning to grinned?', ['smiled', 'slept', 'shouted', 'cried'], 'grinned = smiled a big smile.');
  M(t, 1, 'Which word means "took hold of something quickly"?', ['grabbed', 'dived', 'hopped', 'chuckled'], '…and grabbed the seatbelt.');
  M(t, 1, 'What are glow-in-the-dark stars?', ['stars that shine when the room is dark', 'stars made of chocolate', 'real stars in the sky', 'stars you can only see in the day'], 'glow-in-the-dark = gives out light when it is dark.');
  M(t, 1, 'Why does Mum call Lucy "my little astronaut"?', ['because Lucy loves space', 'because Lucy works in space', 'because Lucy is going to the moon', 'because Lucy is small'], 'An astronaut travels into space – Lucy loves space.');
  K(t, 2, 'Choose the best word: Minh got full marks on his test. He was ___!', ['over the moon'], ['dizzy', 'confused'], 'over the moon = very, very happy.');
  K(t, 2, 'Choose the best word: Nam didn\'t understand the instructions. He felt ___.', ['confused'], ['proud', 'excited'], 'confused = not sure what is happening.');
  K(t, 2, 'Choose the best word: Grandma ___ me tight and said goodbye.', ['squeezed'], ['grinned', 'beamed'], 'squeezed = held tightly.');
  K(t, 2, 'Choose the best word: The little rabbit ___ across the garden.', ['hopped'], ['pulled', 'squeezed'], 'hopped = jumped quickly and lightly.');
  N(t, 2, 'Match the word to its meaning.', [['momentous', 'very important'], ['occasion', 'a special event'], ['joyful', 'very happy'], ['delight', 'great happiness']], 'Vocabulary topic 1: A big day.');
  N(t, 3, 'Match the word to its Vietnamese meaning.', [['fascinating', 'hấp dẫn'], ['confused', 'bối rối'], ['dizzy', 'chóng mặt'], ['expensive', 'đắt tiền']], 'Topic 2: Feelings and describing words.');
  N(t, 3, 'Match the word to its meaning.', [['beamed', 'smiled a big, happy smile'], ['chuckled', 'laughed quietly'], ['exclaimed', 'said loudly with feeling'], ['squeezed', 'held tightly']], 'Topic 3: Ways to say "said".');
  N(t, 3, 'Match the word to its meaning.', [['astronaut', 'a person who travels into space'], ['spacecraft', 'a vehicle that travels into space'], ['telescope', 'used to see things far away'], ['wrapping paper', 'paper around a present']], 'Topic 4: Space and party words.');
  M(t, 3, '"She knew they were really expensive, and her family was not rich." Which is closest in meaning to expensive?', ['costs a lot of money', 'very old', 'easy to find', 'very small'], '"not rich" is the clue.');

  // ======================= ENGLISH · Grammar 1 =======================
  t = 'en05';
  M(t, 1, 'Change to the present simple: Lucy\'s mum squeezed her tight. → Lucy\'s mum ___ her tight.', ['squeezes', 'squeeze', 'squeezing', 'squeezed'], 'she / he / a name + -s or -es.');
  M(t, 1, 'Change to the present simple: Grandma Kate laughed. → Grandma Kate ___.', ['laughs', 'laugh', 'laughing', 'laughed'], 'Grandma Kate = she → laughs.');
  M(t, 1, 'Lucy felt great excitement on her birthday. What type of noun is excitement?', ['abstract', 'concrete', 'proper', 'verb'], 'You cannot see or touch excitement – it is a feeling.');
  M(t, 1, 'Which noun is concrete?', ['spacecraft', 'fear', 'happiness', 'love'], 'You can see and touch a spacecraft.');
  M(t, 1, 'The shiny telescope stood by the window. What word class is shiny?', ['adjective', 'noun', 'verb', 'determiner'], 'shiny describes the noun telescope.');
  M(t, 1, 'Which word is a determiner? Mum put some balloons in the kitchen.', ['some', 'balloons', 'put', 'kitchen'], 'some comes before a noun and tells us how many.');
  F(t, 2, 'Change to the present simple: Grandma Kate drove the car home. → Grandma Kate ___ the car home.', ['drives'], 'drove → drives.');
  M(t, 2, 'Rewrite in the present simple: Grandma Kate smiled and waved.', ['Grandma Kate smiles and waves.', 'Grandma Kate smile and wave.', 'Grandma Kate is smiling and waving.', 'Grandma Kate smiled and waves.'], 'Both verbs change: smiles, waves.');
  P(t, 2, 'Choose the words that are in the past simple tense: "Grandma Kate drove the car and sang a happy song."', ['drove', 'sang', 'car', 'happy', 'song'], [0, 1], 'drove (drive) and sang (sing) are irregular past simple verbs.');
  N(t, 2, 'Concrete or abstract?', [['balloon', 'concrete'], ['seatbelt', 'concrete'], ['happiness', 'abstract'], ['surprise', 'abstract']], 'Can I see, touch, hear, smell or taste it? Yes → concrete.');
  N(t, 2, 'Lucy opened the colourful presents. Match each word to its word class.', [['opened', 'verb'], ['the', 'determiner'], ['colourful', 'adjective'], ['presents', 'noun']], 'verb = action, determiner before a noun, adjective describes, noun = thing.');
  N(t, 3, 'Grandma drove an old car. Match each word to its word class.', [['drove', 'verb'], ['an', 'determiner'], ['old', 'adjective'], ['car', 'noun']], 'Same idea as "Lucy opened the colourful presents".');
  M(t, 3, 'Rewrite in the present simple: Lucy hugged her mum and laughed.', ['Lucy hugs her mum and laughs.', 'Lucy hug her mum and laugh.', 'Lucy hugs her mum and laughed.', 'Lucy is hugging her mum and laughing.'], 'Change BOTH verbs: hugs, laughs.');
  F(t, 3, 'Rewrite in the present simple: Grandma Kate drove the car and sang a song. → Grandma Kate ___ the car and ___ a song.', ['drives', 'sings'], 'drove → drives, sang → sings.');
  M(t, 3, 'Which noun is abstract?', ['happiness', 'wrapping paper', 'library', 'balloon'], 'Happiness is a feeling.');

  // ======================= ENGLISH · Grammar 2 =======================
  t = 'en06';
  M(t, 1, 'Which part is the subordinate clause? "When the bell rang, Lucy ran to the car."', ['When the bell rang', 'Lucy ran to the car', 'to the car', 'Lucy ran'], 'It starts with "when" and does not make sense on its own.');
  F(t, 1, 'What is the contraction of HE IS?', ["he's|he’s"], "he is → he's.");
  F(t, 1, 'What is the full form of HADN\'T?', ['had not'], "hadn't = had not.");
  M(t, 1, 'Where does the apostrophe go?', ["it's", "its'", "i'ts", "it,s"], "it is → it's.");
  M(t, 1, 'Write the name of the mark at the end of this sentence: Happy birthday!', ['exclamation mark', 'full stop', 'question mark', 'comma'], '! = exclamation mark.');
  M(t, 1, 'Write the name of the mark at the end of this sentence: Lucy opened the box.', ['full stop', 'comma', 'exclamation mark', 'speech marks'], '. = full stop.');
  M(t, 2, 'Choose the subordinate clause: "When Lucy opened the presents, she found books about space."', ['When Lucy opened the presents', 'she found books about space', 'books about space', 'When Lucy opened'], 'Take every word from "When" up to the comma – nothing more, nothing less.');
  M(t, 2, 'Choose the subordinate clause: "Lucy didn\'t ask for a telescope because telescopes were really expensive."', ['because telescopes were really expensive', 'Lucy didn\'t ask for a telescope', 'telescopes were really expensive', 'because telescopes'], 'From "because" to the end of the sentence.');
  F(t, 2, '"She didn\'t ask for a telescope…" Write the full form of didn\'t.', ['did not'], "didn't = did not.");
  F(t, 2, 'Write the contraction of WAS NOT.', ["wasn't|wasn’t"], "was not → wasn't. In the test, the apostrophe must be exactly right.");
  N(t, 2, 'Match the full form to the contraction.', [['I will', "I'll"], ['you are', "you're"], ['we are', "we're"], ['it is', "it's"]], 'The apostrophe shows where letters are missing.');
  M(t, 3, 'Write the name of the mark after "party": "Is everything ready for my party?"', ['question mark', 'speech marks', 'full stop', 'exclamation mark'], 'Right after "party" comes ? – a question mark.');
  M(t, 3, 'Write the name of the mark after "Lucy": "Yes, darling Lucy," said Grandma Kate.', ['comma', 'full stop', 'speech marks', 'exclamation mark'], 'After Lucy there is a comma (,) inside the speech marks.');
  O(t, 3, 'Put these words in alphabetical order.', ['dad', 'delight', 'dived', 'dizzy'], 'Same first letter d → second letter a, e, i, i → third letter v before z.');
  O(t, 3, 'Put these words in alphabetical order.', ['school', 'seconds', 'space', 'stars'], 's → c, e, p, t.');

  // ======================= ENGLISH · Writing =======================
  t = 'en07';
  M(t, 1, '"Last Saturday was my eleventh birthday, and my family had a party for me at our house." Which part of the story is this?', ['Beginning', 'Middle', 'End', 'Title'], 'It tells when, where and who.');
  M(t, 1, '"In the evening, after we had eaten cake and played games, all the guests went home." Which part of the story is this?', ['End', 'Beginning', 'Middle', 'Title'], 'How the party ended → End.');
  M(t, 1, '"After lunch, my grandparents gave me a huge box. Inside it was a bright red bicycle…" Which part of the story is this?', ['Middle', 'Beginning', 'End', 'Title'], 'The present and how you felt → Middle.');
  M(t, 1, 'Should you copy the example story in your test?', ['No – I will choose my own dream present and use my own words.', 'Yes – it is a good story.', 'Yes, but change "Lucy" to "I".', 'Yes, copy The Present.'], 'Copied sentences get no marks.');
  M(t, 1, 'Choose the sentence that is told as "I".', ['I opened the gate and ran to the beach.', 'She opened the gate and ran to the beach.', 'Lucy opened the gate and ran to the beach.', 'They opened the gate and ran to the beach.'], 'Write as "I": I, me, my, we.');
  M(t, 1, 'How many paragraphs must you write?', ['at least 3', 'only 1', 'exactly 2', 'at least 10'], 'At least 3 paragraphs: Beginning, Middle, End.');
  M(t, 2, 'Choose the sentence that stays in the past tense.', ['We swam in the sea and ate ice cream.', 'We swam in the sea and eat ice cream.', 'We swim in the sea and eat ice cream.', 'We swim in the sea and ate ice cream.'], 'Stay in the past: swam, ate.');
  M(t, 2, 'Choose the sentence that tells us how the writer felt.', ['I was so nervous that my hands were shaking.', 'I went onto the stage with my class.', 'I went onto the stage.', 'The stage was big.'], 'Feelings: nervous, hands shaking.');
  M(t, 2, 'Choose the sentence that tells us what other people did.', ['Grandpa sang a song and everyone danced.', 'I ate some cake.', 'I ate some cake and played a game.', 'I was happy.'], 'Other people: Grandpa, everyone.');
  M(t, 2, 'Choose the sentence with the more interesting adjectives.', ['We ate some delicious food on a huge colourful boat.', 'We ate some food on a boat.', 'We ate some good food on a big boat.', 'We ate food on a nice boat.'], 'delicious, huge, colourful are interesting adjectives.');
  M(t, 2, 'Choose the sentence that uses a joining word correctly.', ['I was tired, but I didn\'t want to go home.', 'I was tired. I didn\'t want to go home.', 'I was tired I didn\'t want to go home.', 'I was tired but. I didn\'t want to go home.'], 'Joining words: and, but, so, because, when.');
  M(t, 3, 'Choose the better way to write it.', ['We went to the beach. When we arrived, we swam. After that, we ate.', 'We went to the beach and then we swam and then we ate.', 'We went to the beach. We swam. We ate.', 'Beach. Swam. Ate.'], 'Use different sentence starters, not "and then… and then…".');
  M(t, 3, 'Choose the sentence with the correct speech marks.', ['“Look at the dolphins!” shouted my brother.', '“Look at the dolphins”! shouted my brother.', 'Look at the dolphins! “shouted my brother.”', '“Look at the dolphins! shouted my brother.”'], 'The spoken words AND their ! go inside the speech marks.');
  F(t, 3, 'This sentence has 8 mistakes. Write it again correctly: "yesterday i go to a partey and i eated some caik"', ['Yesterday I went to a party and I ate some cake.|Yesterday I went to a party and I ate some cake'], 'Capital Y and I (×2), went, party, ate, cake, full stop.');
  E(t, 3, 'Write a story about a birthday party where you got the gift you always dreamed about. Write at least 3 paragraphs in the past tense, as "I". Include your feelings about the present and what you and the other people did to celebrate. (Choose your own dream present – not a bike!)', ['3 or more paragraphs: Beginning (when, where, who) – Middle (the present and feelings) – End (celebrating, how it ended)', 'Told as "I", past tense all the way (speech can be in the present)', 'Feelings about the present + what other people did', 'At least 3 different adjectives, a joining word and correct speech marks', 'Own ideas – nothing copied; spelling, capital letters and full stops checked'], 'Mẹ chấm theo 5 tiêu chí của cô. Bài mẫu của cô ở bước 1 chỉ để tham khảo – con không chép.');

  // ======================= MATHS · Place value & rounding =======================
  t = 'em01';
  M(t, 1, 'In 1,382.647, what is the value of the digit 3?', ['300', '30', '3', '3,000'], '3 is in the hundreds place.');
  M(t, 1, 'In 1,382.647, which digit is in the tenths place?', ['6', '4', '7', '2'], 'Tenths = the first digit after the decimal point.');
  F(t, 1, 'In 1,382.647, what is the value of the digit 4? (write as a decimal)', ['0.04'], '4 hundredths = 0.04.');
  Nm(t, 1, 'Round 9.4 to the nearest whole number.', '9', 'The tenths digit is 4 → round down.');
  Nm(t, 1, 'Round 36.5 to the nearest whole number.', '37', 'The tenths digit is 5 → round up.');
  T(t, 1, 'When the tenths digit is 5, 6, 7, 8 or 9, we round up.', true, '0–4 round down; 5–9 round up.');
  F(t, 2, 'In 1,382.647, what is the value of the digit 7? (write as a decimal)', ['0.007'], '7 thousandths = 0.007.');
  Nm(t, 2, 'Round 12.8 to the nearest whole number.', '13', '8 → round up: 12 → 13.');
  Nm(t, 2, 'Round 45.3 to the nearest whole number.', '45', '3 → round down.');
  N(t, 2, 'Match each place to its value in 5,926.318.', [['thousands', '5,000'], ['tens', '20'], ['tenths', '0.3'], ['thousandths', '0.008']], 'Count the places from the decimal point.');
  M(t, 2, 'Which number has 7 hundredths?', ['2.375', '7.235', '2.753', '2.537'], '2.375: 3 tenths, 7 hundredths, 5 thousandths.');
  Nm(t, 3, 'Round 99.6 to the nearest whole number.', '100', '6 → round up: 99 → 100.');
  P(t, 3, 'Which numbers round to 8 (nearest whole number)?', ['7.5', '8.4', '7.9', '8.5', '7.4'], [0, 1, 2], '7.5 and 7.9 round up to 8; 8.4 rounds down to 8; 8.5 → 9; 7.4 → 7.');
  M(t, 3, 'A pencil is 14.49 cm long. Round it to the nearest whole centimetre.', ['14 cm', '15 cm', '14.5 cm', '13 cm'], 'Look only at the tenths digit: 4 → round down → 14.');
  O(t, 3, 'Order from smallest to largest.', ['0.007', '0.04', '0.6', '2'], 'thousandths < hundredths < tenths < ones.');

  // ======================= MATHS · BIDMAS, LCM, HCF =======================
  t = 'em02';
  Nm(t, 1, 'Calculate: 30 − (2 + 3) × 4', '10', 'B: 2 + 3 = 5 → M: 5 × 4 = 20 → S: 30 − 20 = 10.');
  M(t, 1, 'What does the B in BIDMAS stand for?', ['Brackets', 'Big numbers', 'Bars', 'Before'], 'B = Brackets – always first.');
  Nm(t, 1, 'What is the LCM of 4 and 6?', '12', 'Multiples of 4: 4, 8, 12… of 6: 6, 12… → 12.');
  Nm(t, 1, 'What is the HCF of 20 and 30?', '10', 'Common factors 1, 2, 5, 10 → 10.');
  P(t, 1, 'Choose ALL the factors of 20.', ['1', '2', '4', '5', '10', '20', '3', '6'], [0, 1, 2, 3, 4, 5], 'Factor pairs: 1 × 20, 2 × 10, 4 × 5.');
  T(t, 1, 'Multiples go on forever.', true, 'Multiples never stop: 4, 8, 12, 16…');
  Nm(t, 2, 'Calculate: 5 + 3 × 2', '11', 'Multiply first: 3 × 2 = 6, then 5 + 6 = 11.');
  Nm(t, 2, 'Calculate: (5 + 3) × 2', '16', 'Brackets first: 8 × 2 = 16.');
  Nm(t, 2, 'Calculate: 20 − 12 ÷ 4', '17', 'Divide first: 12 ÷ 4 = 3, then 20 − 3 = 17.');
  Nm(t, 2, 'What is the LCM of 3 and 5?', '15', 'Multiples of 3: 3, 6, 9, 12, 15… of 5: 5, 10, 15 → 15.');
  Nm(t, 2, 'What is the HCF of 12 and 18?', '6', '12: 1, 2, 3, 4, 6, 12 · 18: 1, 2, 3, 6, 9, 18 → 6.');
  Nm(t, 3, 'Calculate: 40 − (6 + 4) × 3', '10', '(6 + 4) = 10 → 10 × 3 = 30 → 40 − 30 = 10.');
  Nm(t, 3, 'What is the LCM of 6 and 8?', '24', '6, 12, 18, 24… · 8, 16, 24 → 24.');
  M(t, 3, 'Buns come in packs of 4 and juice in packs of 6. What is the smallest number of each you can buy to have the same number?', ['12', '24', '10', '2'], 'This is the LCM of 4 and 6 = 12.');
  M(t, 3, 'Which calculation equals 10?', ['30 − (2 + 3) × 4', '30 − 2 + 3 × 4', '(30 − 2 + 3) × 4', '30 − 2 × 3 + 4'], '30 − 5 × 4 = 30 − 20 = 10.');

  // ======================= MATHS · Sequences, nth term, coordinates =======================
  t = 'em03';
  M(t, 1, 'What is the rule? 7, 13, 19, 25…', ['+ 6', '+ 7', '× 2', '+ 5'], '13 − 7 = 6. Check: 19 + 6 = 25 ✓');
  F(t, 1, 'Find the next two terms: 7, 13, 19, 25, ___, ___', ['31', '37'], '25 + 6 = 31, 31 + 6 = 37.');
  M(t, 1, 'Each number in a sequence is called a…', ['term', 'rule', 'factor', 'axis'], 'Each number is a term.');
  M(t, 1, 'How do we write coordinates?', ['(x, y): x first, then y', '(y, x): y first, then x', 'x and y together', 'any order'], 'Across (x) first, then up/down (y).');
  M(t, 1, 'The x-axis and the y-axis make four parts called…', ['quadrants', 'terms', 'factors', 'polygons'], 'Four quadrants.');
  T(t, 1, 'Left of 0 and below 0 the numbers are negative.', true, 'Numbers left of 0 (x) and below 0 (y) are negative (−).');
  Nm(t, 2, 'The formula is 3n + 2. Find the 4th term.', '14', 'n = 4: 3 × 4 = 12, 12 + 2 = 14.');
  Nm(t, 2, 'The formula is 3n + 2. Find the 20th term.', '62', 'n = 20: 3 × 20 = 60, 60 + 2 = 62.');
  F(t, 2, 'Find the next term: 50, 45, 40, 35, ___', ['30'], 'The rule is − 5.');
  M(t, 2, 'Point A: go across to 4, then up to 3. What are its coordinates?', ['(4, 3)', '(3, 4)', '(−4, 3)', '(4, −3)'], 'x first: 4, then y: 3.');
  M(t, 2, 'Point B: go across to −3, then down to −2. What are its coordinates?', ['(−3, −2)', '(−2, −3)', '(3, 2)', '(−3, 2)'], 'x = −3, y = −2.');
  Nm(t, 3, 'The formula is 2n + 5. Find the 10th term.', '25', '2 × 10 = 20, 20 + 5 = 25.');
  M(t, 3, 'Which formula makes the sequence 5, 8, 11, 14…?', ['3n + 2', '2n + 3', 'n + 5', '5n'], 'n = 1: 3 + 2 = 5 ✓; n = 2: 6 + 2 = 8 ✓');
  M(t, 3, 'Which point is to the LEFT of the y-axis and ABOVE the x-axis?', ['(−2, 5)', '(2, 5)', '(−2, −5)', '(2, −5)'], 'Left → x negative; above → y positive.');
  Nm(t, 3, 'The rule is + 4. The 1st term is 3. What is the 5th term?', '19', '3, 7, 11, 15, 19.');

  // ======================= MATHS · 2D shapes, parallel sides =======================
  t = 'em04';
  M(t, 1, 'A polygon with 5 sides is a…', ['pentagon', 'hexagon', 'octagon', 'heptagon'], 'penta = 5.');
  M(t, 1, 'How many sides does an octagon have?', ['8', '6', '7', '10'], 'octagon = 8 sides.');
  M(t, 1, 'How many sides does a heptagon have?', ['7', '6', '8', '9'], 'heptagon = 7 sides.');
  M(t, 1, 'A quadrilateral is a 2D shape with…', ['4 sides', '3 sides', '5 sides', '6 sides'], 'quadrilateral = 4 sides.');
  M(t, 1, 'Parallel lines are…', ['always the same distance apart', 'always the same length', 'lines that cross', 'curved lines'], 'They never meet.');
  T(t, 1, 'A kite has no parallel sides.', true, 'Kite: no parallel sides.');
  N(t, 2, 'Match the shape to the number of sides.', [['hexagon', '6'], ['nonagon', '9'], ['decagon', '10'], ['pentagon', '5']], 'Count the sides to find the name.');
  N(t, 2, 'Match the quadrilateral to its parallel sides.', [['rectangle', '2 pairs'], ['parallelogram', '2 pairs'], ['trapezium', '1 pair'], ['kite', 'no parallel sides']], 'Feathers (arrows) mark parallel sides.');
  T(t, 2, 'A shape with 6 sides of different lengths is still a hexagon.', true, 'The sides of a polygon do not need to be the same length.');
  M(t, 2, 'Which quadrilateral has exactly 1 pair of parallel sides?', ['trapezium', 'rectangle', 'parallelogram', 'kite'], 'A trapezium has 1 pair.');
  M(t, 2, 'How do we mark parallel sides on a shape?', ['with feathers (arrows)', 'with dots', 'with a circle', 'with colours'], 'The second pair gets two feathers.');
  M(t, 3, 'A shape has 3 straight sides more than a hexagon. What is it?', ['nonagon', 'octagon', 'decagon', 'heptagon'], '6 + 3 = 9 sides → nonagon.');
  P(t, 3, 'Which shapes have 2 pairs of parallel sides?', ['rectangle', 'parallelogram', 'trapezium', 'kite'], [0, 1], 'Trapezium: 1 pair; kite: none.');
  T(t, 3, 'A circle is a polygon.', false, 'A polygon has 3 or more STRAIGHT sides. A circle has no straight sides.');
  M(t, 3, 'A decagon and a pentagon together have how many sides?', ['15', '13', '10', '18'], '10 + 5 = 15.');

  // ======================= MATHS · Money, time =======================
  t = 'em05';
  F(t, 1, 'Lan buys a notebook for £3.45, a pen for £6.28 and a book for £4.19. What is the total? £___', ['13.92'], 'Line up the decimal points: 3.45 + 6.28 + 4.19 = 13.92.');
  F(t, 1, 'Lan pays £13.92 with a £20 note. How much change does she get? £___', ['6.08'], '20.00 − 13.92 = 6.08. Check: 13.92 + 6.08 = 20.00 ✓');
  M(t, 1, 'Change 7.20 a.m. to 24-hour time.', ['07:20', '19:20', '7:20 a.m.', '17:20'], 'a.m.: the hour stays the same; add a 0 in front.');
  M(t, 1, 'Change 6.30 p.m. to 24-hour time.', ['18:30', '06:30', '16:30', '12:30'], 'p.m.: 6 + 12 = 18 → 18:30.');
  M(t, 1, 'What does p.m. mean?', ['after midday', 'before midday', 'midnight', 'morning'], 'a.m. = before midday; p.m. = after midday.');
  T(t, 1, 'We write a.m. or p.m. with 24-hour time.', false, 'We do not write a.m. or p.m. with 24-hour time.');
  M(t, 2, 'Change 9.15 p.m. to 24-hour time.', ['21:15', '09:15', '19:15', '22:15'], '9 + 12 = 21.');
  M(t, 2, 'Change 15:40 to 12-hour time.', ['3.40 p.m.', '3.40 a.m.', '5.40 p.m.', '1.40 p.m.'], '15 − 12 = 3 → 3.40 p.m.');
  F(t, 2, 'A ruler costs £1.75 and a rubber costs £0.60. What is the total? £___', ['2.35'], '1.75 + 0.60 = 2.35.');
  M(t, 2, 'Mia starts her homework at 13:47 and finishes at 16:25. How long did she work?', ['2 hours 38 minutes', '3 hours 22 minutes', '2 hours 22 minutes', '3 hours 38 minutes'], '13 min + 2 h + 25 min = 2 h 38 min.');
  Nm(t, 2, 'From 13:47 to 14:00 is how many minutes?', '13', 'Jump to the next hour: 60 − 47 = 13.');
  F(t, 3, 'Nam buys a book for £7.65 and pays with a £10 note. How much change? £___', ['2.35'], '10.00 − 7.65 = 2.35. Check: 7.65 + 2.35 = 10.00 ✓');
  M(t, 3, 'A film starts at 18:50 and ends at 20:15. How long is it?', ['1 hour 25 minutes', '2 hours 25 minutes', '1 hour 35 minutes', '2 hours 15 minutes'], '18:50 → 19:00 = 10 min; 19:00 → 20:00 = 1 h; 20:00 → 20:15 = 15 min → 1 h 25 min.');
  M(t, 3, 'A bus leaves at 11.45 a.m. and the trip takes 2 hours 30 minutes. When does it arrive (24-hour time)?', ['14:15', '13:15', '14:45', '02:15'], '11:45 + 2 h = 13:45; + 30 min = 14:15.');
  O(t, 3, 'Put these times in order from earliest to latest.', ['07:20', '11.30 a.m.', '13:05', '6.30 p.m.'], '11.30 a.m. = 11:30; 6.30 p.m. = 18:30.');

  // ======================= MATHS · Dual bar charts =======================
  t = 'em06';
  const CH = ' (Favourite Sport: football boys 8, girls 4 · swimming boys 4, girls 10 · badminton boys 6, girls 6 · basketball boys 10, girls 2)';
  M(t, 1, 'A dual bar chart shows…', ['two sets of data', 'one set of data', 'only pictures', 'a timeline'], 'For example: boys and girls.');
  M(t, 1, 'What tells you which bar is boys and which is girls?', ['the key', 'the title', 'the x-axis', 'the biggest bar'], 'Always look at the key.');
  Nm(t, 1, 'How many boys chose football?' + CH, '8', 'The white football bar stops at 8.');
  Nm(t, 1, 'How many girls chose swimming?' + CH, '10', 'The striped swimming bar stops at 10.');
  Nm(t, 1, 'How many girls chose basketball?' + CH, '2', 'The striped basketball bar stops at 2.');
  M(t, 1, 'Which sport did the most boys choose?' + CH, ['basketball', 'football', 'swimming', 'badminton'], 'Boys: basketball 10 is the tallest white bar.');
  M(t, 2, 'Which sport was the most popular altogether?' + CH, ['swimming', 'football', 'badminton', 'basketball'], 'swimming 4 + 10 = 14; the others are 12.');
  Nm(t, 2, 'How many students chose football altogether?' + CH, '12', '8 + 4 = 12.');
  Nm(t, 2, 'How many more boys than girls chose basketball?' + CH, '8', '10 − 2 = 8.');
  M(t, 2, 'In which sport did the same number of boys and girls choose it?' + CH, ['badminton', 'football', 'swimming', 'basketball'], 'badminton: 6 and 6.');
  Nm(t, 2, 'How many more girls than boys chose swimming?' + CH, '6', '10 − 4 = 6.');
  Nm(t, 3, 'How many boys were asked altogether?' + CH, '28', '8 + 4 + 6 + 10 = 28.');
  Nm(t, 3, 'How many girls were asked altogether?' + CH, '22', '4 + 10 + 6 + 2 = 22.');
  Nm(t, 3, 'How many students were asked altogether?' + CH, '50', '28 boys + 22 girls = 50.');
  P(t, 3, 'Choose ALL the sports where more boys than girls chose it.' + CH, ['football', 'basketball', 'swimming', 'badminton'], [0, 1], 'football 8 > 4; basketball 10 > 2; swimming 4 < 10; badminton equal.');

  // ======================= SCIENCE · Earth and Space =======================
  t = 'es01';
  M(t, 1, 'How long does the Earth take to spin once?', ['24 hours', '28 days', '365 ¼ days', '12 hours'], 'One spin = 24 hours = one day and night.');
  M(t, 1, 'How long does the Earth take to orbit the Sun?', ['365 ¼ days', '24 hours', 'about 28 days', '12 months and 1 week'], '365 ¼ days = one year.');
  M(t, 1, 'How long does the Moon take to orbit the Earth?', ['about 28 days', '24 hours', '365 ¼ days', '7 days'], 'About 28 days.');
  M(t, 1, 'In the heliocentric model, what is at the centre?', ['the Sun', 'the Earth', 'the Moon', 'Mars'], 'helio = Sun.');
  M(t, 1, 'In the geocentric model, what is at the centre?', ['the Earth', 'the Sun', 'the Moon', 'Venus'], 'geo = Earth.');
  T(t, 1, 'It is night when our side of the Earth faces away from the Sun.', true, 'Face the Sun → day; face away → night.');
  M(t, 2, 'Why do we have day and night?', ['because the Earth spins', 'because the Sun moves around the Earth', 'because the Moon blocks the Sun', 'because the Earth orbits the Moon'], 'The Earth spins once every 24 hours.');
  M(t, 2, 'Why do we have a year?', ['because the Earth orbits the Sun in 365 ¼ days', 'because the Earth spins in 24 hours', 'because the Moon orbits the Earth', 'because the Sun spins'], 'One orbit of the Sun = one year.');
  T(t, 2, 'The geocentric model is correct.', false, 'No – it is an old idea. The Earth orbits the Sun (heliocentric model).');
  N(t, 2, 'Match.', [['The Earth spins once', '24 hours'], ['The Earth orbits the Sun', '365 ¼ days'], ['The Moon orbits the Earth', 'about 28 days']], 'Spin = day; orbit = year; Moon = about a month.');
  M(t, 2, 'Which model is correct?', ['heliocentric – the Earth orbits the Sun', 'geocentric – the Sun orbits the Earth', 'both', 'neither'], 'The heliocentric model is correct.');
  M(t, 3, 'It is midday in Vietnam. Which is true?', ['Vietnam is facing the Sun.', 'Vietnam is facing away from the Sun.', 'The Earth has stopped spinning.', 'The Moon is blocking the Sun.'], 'Day → our side faces the Sun.');
  M(t, 3, 'Every 4 years we add one extra day to the calendar (29th February). Why?', ['because the Earth takes 365 ¼ days to orbit the Sun', 'because the Moon takes 28 days', 'because the Earth spins in 24 hours', 'because the Sun is very hot'], '¼ day × 4 years = 1 whole day.');
  Nm(t, 3, 'How many times does the Earth spin in one week?', '7', 'One spin every 24 hours = one day; 1 week = 7 days.');
  E(t, 3, 'Explain why we have day and night. Use the words: spins, faces, Sun.', ['The Earth spins (once every 24 hours)', 'Facing the Sun → day', 'Facing away from the Sun → night'], 'Example: The Earth spins once every 24 hours. When our side faces the Sun it is day; when it faces away it is night.');

  // ======================= SCIENCE · Light =======================
  t = 'es02';
  M(t, 1, 'Light travels in…', ['straight lines', 'circles', 'zigzags', 'curves'], 'Light travels in straight lines.');
  P(t, 1, 'Choose ALL the light sources.', ['the Sun', 'a torch', 'a lit candle', 'the Moon', 'a mirror'], [0, 1, 2], 'The Moon and a mirror do not make light – they reflect it.');
  T(t, 1, 'The Moon is a light source.', false, 'False. We see the Moon because it reflects light from the Sun.');
  M(t, 1, 'Reflection is when light…', ['bounces off a surface', 'goes through glass', 'makes a shadow', 'comes out of our eyes'], 'Reflection = light bounces off a surface.');
  M(t, 1, 'A material that lets ALL light go through is…', ['transparent', 'translucent', 'opaque', 'shiny'], 'Transparent: all light goes through, almost no shadow.');
  M(t, 1, 'A shadow is made when an object…', ['blocks light', 'makes light', 'reflects all light', 'is transparent'], 'An opaque object blocks light.');
  O(t, 2, 'Put the steps in order: how does Nam see the ball?', ['Light travels from the lamp to the ball.', 'The light reflects off the ball.', 'The light goes into Nam\'s eye.'], 'Light goes into our eyes. It never comes out of our eyes.');
  N(t, 2, 'Match each object to the word.', [['a window', 'transparent'], ['tissue paper', 'translucent'], ['a wooden door', 'opaque'], ['a thin curtain', 'translucent']], 'All / some / no light goes through.');
  M(t, 2, 'What happens when light hits a rough surface?', ['It scatters – the rays reflect at different angles.', 'All the rays reflect at the same angle.', 'It stops completely.', 'It makes more light.'], 'Smooth → same angle; rough → scatters.');
  M(t, 2, 'Which object makes a pale shadow?', ['tissue paper', 'a wooden door', 'a window', 'a cat'], 'Translucent → some light goes through → pale shadow.');
  T(t, 2, 'Light comes out of our eyes so we can see.', false, 'Light goes INTO our eyes. It never comes out.');
  M(t, 3, 'Torch 20 cm away → shadow 5 cm; 15 cm → 7 cm; 10 cm → 9 cm; 5 cm → 11 cm. What is the pattern?', ['The closer the torch, the bigger the shadow.', 'The closer the torch, the smaller the shadow.', 'The shadow does not change.', 'The further the torch, the bigger the shadow.'], 'Closer → bigger (larger) shadow.');
  M(t, 3, 'How can you make the robot\'s shadow bigger?', ['Move the torch closer to the robot.', 'Move the torch further away.', 'Use a transparent robot.', 'Turn off the torch.'], 'Or move the robot closer to the torch.');
  M(t, 3, 'Why does the robot make a dark shadow?', ['It is opaque – no light goes through it.', 'It is transparent.', 'It is translucent.', 'It is a light source.'], 'Opaque → no light goes through → dark shadow.');
  E(t, 3, 'Explain how you can see a book on your desk. Use the words: light, reflects, eye.', ['Light travels in straight lines from a light source (lamp/Sun) to the book', 'The light reflects off the book', 'The light goes into your eye'], 'Example: Light travels from the lamp to the book. It reflects off the book and goes into my eye, so I see the book.');

  // ======================= SCIENCE · States, changing state, water cycle =======================
  t = 'es03';
  M(t, 1, 'Which state of matter has a fixed shape?', ['solid', 'liquid', 'gas', 'water vapour'], 'A solid has a fixed shape.');
  M(t, 1, 'A gas…', ['spreads out to fill the space', 'has a fixed shape', 'takes the shape of the bottom of its container only', 'cannot move'], 'A gas spreads out to fill the space.');
  M(t, 1, 'Liquid → gas is called…', ['evaporation', 'condensation', 'melting', 'freezing'], 'Liquid → gas = evaporation.');
  M(t, 1, 'Gas → liquid is called…', ['condensation', 'evaporation', 'melting', 'freezing'], 'Gas → liquid = condensation.');
  Nm(t, 1, 'Water boils at ___ °C.', '100', 'Water boils at 100 °C.', '°C');
  Nm(t, 1, 'Ice melts at ___ °C.', '0', 'Ice melts and water freezes at 0 °C.', '°C');
  T(t, 2, 'Sand is a liquid because it pours.', false, 'Sand is a solid. Each grain keeps its own shape.');
  N(t, 2, 'Match the change to its name.', [['solid → liquid', 'melting'], ['liquid → solid', 'freezing'], ['liquid → gas', 'evaporation'], ['gas → liquid', 'condensation']], 'The four changes of state.');
  O(t, 2, 'Put the water cycle in order.', ['evaporation – water evaporates', 'condensation – it cools and makes clouds', 'precipitation – rain falls', 'collection – water goes back to the sea'], '1 evaporation → 2 condensation → 3 precipitation → 4 collection.');
  M(t, 2, 'Where does evaporation happen?', ['at the surface of the water, at any temperature', 'in all the water, only at 100 °C', 'only at 0 °C', 'only in the sea'], 'Boiling happens in all the water at 100 °C.');
  M(t, 2, 'In the water cycle, clouds are made by…', ['condensation', 'evaporation', 'precipitation', 'collection'], 'Water vapour cools and condenses → clouds.');
  P(t, 3, 'Choose ALL the things that make water evaporate faster.', ['a higher temperature', 'more wind', 'a bigger surface area', 'a narrow glass', 'a cold room'], [0, 1, 2], 'Higher temperature, more wind, bigger surface area.');
  M(t, 3, 'Which dries faster: water in a wide plate or in a narrow glass?', ['the wide plate – bigger surface area', 'the narrow glass – smaller surface area', 'both the same', 'neither will dry'], 'Evaporation happens at the surface.');
  M(t, 3, 'What is the difference between boiling and evaporation?', ['Boiling is at 100 °C in all the water and very fast; evaporation is at the surface at any temperature.', 'They are the same.', 'Evaporation only happens at 100 °C.', 'Boiling only happens at the surface.'], 'See Changing State: Evaporation.');
  E(t, 3, 'Explain the water cycle in 4 steps. Use: evaporation, condensation, precipitation, collection.', ['Evaporation: water from the sea evaporates (becomes water vapour)', 'Condensation: the water vapour cools and makes clouds', 'Precipitation: rain falls', 'Collection: water goes back to the sea'], 'The water cycle is how water becomes clouds and then rain.');

  // ======================= SCIENCE · Dissolving, separating, reversible =======================
  t = 'es04';
  M(t, 1, 'Sugar dissolves in water. Sugar is…', ['soluble', 'insoluble', 'opaque', 'a gas'], 'Soluble = it dissolves.');
  M(t, 1, 'Sand does not dissolve in water. Sand is…', ['insoluble', 'soluble', 'a solution', 'a solvent'], 'Insoluble = it does not dissolve.');
  N(t, 1, 'Sugar + water = sugar water. Match the key words.', [['sugar', 'the solute'], ['water', 'the solvent'], ['sugar water', 'a solution']], 'solute + solvent = solution.');
  M(t, 1, 'Which method separates iron from sand?', ['a magnet', 'a sieve', 'filtration', 'evaporation'], 'A magnet attracts iron.');
  M(t, 1, 'Which method separates rocks from sand?', ['sieving', 'a magnet', 'evaporation', 'by smell'], 'A sieve separates rocks from sand.');
  P(t, 1, 'Choose ALL the soluble materials.', ['sugar', 'salt', 'baking soda', 'sand'], [0, 1, 2], 'Sand is insoluble.');
  P(t, 2, 'How can a solid dissolve faster? Choose ALL.', ['use hotter water', 'stir it', 'crush it into smaller pieces', 'use colder water'], [0, 1, 2], 'Hotter water, stirring, smaller pieces.');
  M(t, 2, 'How can we get dissolved salt back from salt water?', ['evaporate the water', 'use a filter', 'use a magnet', 'use a sieve'], 'Evaporate the water – the salt stays behind.');
  T(t, 2, 'Filtration can separate dissolved salt from water.', false, 'Filtration only works for solids that do not dissolve. Dissolved salt goes through the filter paper.');
  N(t, 2, 'Reversible or irreversible?', [['melting', 'reversible'], ['dissolving', 'reversible'], ['burning', 'irreversible'], ['rusting', 'irreversible']], 'Irreversible: something new is made.');
  M(t, 2, 'Leo bakes a cake. Can it change back?', ['No – baking is irreversible. Something new is made.', 'Yes – it is reversible.', 'Yes, if you freeze it.', 'Yes, if you add water.'], 'Cooking is irreversible.');
  M(t, 3, 'You have a mixture of sand and water. Which method is best?', ['filtration', 'evaporation only', 'a magnet', 'by hand'], 'Sand is an insoluble solid → filtration.');
  O(t, 3, 'You have sand + salt + water. Put the steps in order to get the salt back.', ['Stir so the salt dissolves.', 'Filter to remove the sand.', 'Evaporate the water.', 'The salt stays behind.'], 'Filter the insoluble sand first, then evaporate to get the dissolved salt.');
  P(t, 3, 'Choose ALL the irreversible changes.', ['cooking an egg', 'burning paper', 'a nail rusting', 'ice melting', 'sugar dissolving'], [0, 1, 2], 'Melting and dissolving are reversible.');
  E(t, 3, 'Explain why you cannot use filter paper to get sugar back from sugar water. What should you do instead?', ['Sugar is soluble / it has dissolved', 'Dissolved sugar goes through the filter paper (filtration only works for insoluble solids)', 'Evaporate the water – the sugar stays behind'], 'Filtration only works for solids that do not dissolve.');

  // ======================= SCIENCE · Living things =======================
  t = 'es05';
  M(t, 1, 'In a food chain, the arrows show…', ['where the energy goes', 'who is the biggest', 'where the animals live', 'what colour they are'], 'Arrows show where the energy goes.');
  M(t, 1, 'Producers are…', ['plants', 'animals', 'mushrooms', 'rocks'], 'Plants make their own food using light.');
  M(t, 1, 'Herbivores eat…', ['only plants', 'only meat', 'plants and meat', 'dead things'], 'e.g. cow, rabbit.');
  M(t, 1, 'Which animal is a carnivore?', ['lion', 'cow', 'rabbit', 'bear'], 'Carnivores eat only meat: lion, eagle.');
  M(t, 1, 'Which animal is an omnivore?', ['bear', 'cow', 'lion', 'rabbit'], 'Omnivores eat plants and meat: bear, people.');
  P(t, 1, 'Choose ALL the decomposers.', ['mushrooms', 'mould', 'bacteria', 'rabbits', 'grass'], [0, 1, 2], 'Mushrooms, mould and bacteria are decomposers.');
  O(t, 2, 'Put the food chain in order.', ['grass', 'rabbit', 'eagle'], 'grass → rabbit → eagle.');
  N(t, 2, 'Match.', [['grass', 'producer'], ['rabbit', 'herbivore'], ['eagle', 'carnivore'], ['people', 'omnivore']], 'Producers are plants; consumers are animals.');
  M(t, 2, 'In grass → rabbit → eagle, which are consumers?', ['the rabbit and the eagle', 'only the grass', 'only the eagle', 'the grass and the rabbit'], 'Consumers are animals.');
  O(t, 2, 'Put the role of decomposers in order.', ['Decomposers break down dead plants and animals.', 'They put nutrients back into the soil.', 'New plants use the nutrients to grow.'], 'Decomposers have an important role.');
  T(t, 2, 'Consumers make their own food using light.', false, 'Producers (plants) do. Consumers eat plants or other animals.');
  M(t, 3, 'What would happen if there were no decomposers?', ['Dead plants and animals would not break down, and the soil would get fewer nutrients.', 'Plants would grow faster.', 'There would be more nutrients in the soil.', 'Nothing would change.'], 'Decomposers put nutrients back into the soil.');
  M(t, 3, 'In grass → rabbit → eagle, what might happen if all the rabbits disappeared?', ['The eagles would have less food.', 'The eagles would have more food.', 'The grass would disappear.', 'Nothing would change.'], 'The eagle eats the rabbit.');
  M(t, 3, 'Where does the energy in a food chain first come from?', ['the Sun (light)', 'the eagle', 'the soil only', 'water only'], 'Producers make their own food using light.');
  E(t, 3, 'Write a food chain with 3 living things. Label the producer and the consumers, and say what the arrows show.', ['A correct chain starting with a plant (e.g. grass → rabbit → eagle)', 'The producer (plant) and consumers (animals) are labelled', 'The arrows show where the energy goes'], 'Example: grass (producer) → rabbit (consumer) → eagle (consumer). The arrows show where the energy goes.');

  // ======================= SCIENCE · Investigations =======================
  t = 'es06';
  M(t, 1, 'A thermometer measures…', ['temperature', 'time', 'mass', 'force'], 'Temperature in °C.');
  M(t, 1, 'A stopwatch measures…', ['time', 'length', 'temperature', 'volume'], 'Time in seconds (s).');
  M(t, 1, 'Force is measured in…', ['newtons (N)', 'grams (g)', 'seconds (s)', 'centimetres (cm)'], 'A force meter measures force in newtons.');
  M(t, 1, 'Which equipment measures the volume of a liquid?', ['a measuring cylinder', 'a ruler', 'a stopwatch', 'a force meter'], 'In ml or cm³.');
  M(t, 1, 'A hazard is…', ['something that could hurt you', 'something that keeps you safe', 'a type of equipment', 'a variable'], 'A precaution keeps you safe.');
  M(t, 1, 'In a fair test, we change…', ['only one variable', 'all the variables', 'nothing', 'two variables'], 'Change one, keep the others the same.');
  N(t, 2, 'Match the equipment to what it measures.', [['weighing scale', 'mass (g, kg)'], ['tape measure', 'length (cm, m)'], ['thermometer', 'temperature (°C)'], ['force meter', 'force (N)']], 'See the Measuring Equipment table.');
  M(t, 2, 'Bảo puts sugar into water at different temperatures and times how long it takes to dissolve. What does he change?', ['the temperature of the water', 'temperature', 'the amount of sugar', 'the type of sugar'], 'Look for "different" and write the whole idea – not just "temperature".');
  P(t, 2, 'In Bảo\'s experiment, what must stay the same? Choose ALL.', ['the amount of water', 'the amount of sugar', 'the type of sugar', 'the temperature of the water'], [0, 1, 2], 'These are the variables he controls.');
  P(t, 2, 'Which equipment does Bảo need? Choose ALL.', ['a thermometer', 'a stopwatch', 'a force meter', 'a magnet'], [0, 1], 'Thermometer for temperature, stopwatch for time.');
  N(t, 2, 'Match the hazard to the precaution.', [['hot water', 'wear gloves and carry it carefully'], ['glass beakers', 'wear safety glasses; do not touch broken glass'], ['unknown substances', 'never eat or drink anything in an experiment']], 'A precaution keeps you safe.');
  M(t, 3, 'Why is hot water a hazard?', ['It could burn your skin.', 'It could make you ill.', 'It could break and cut you.', 'It is very heavy.'], 'Hot water could burn your skin.');
  M(t, 3, 'Hoa tests which ball bounces highest. She drops them from different heights. Is it a fair test?', ['No – she should drop all the balls from the same height.', 'Yes – it is fair.', 'Yes, if she uses a stopwatch.', 'No – she should use only one ball.'], 'Only the ball should change; the height must stay the same.');
  M(t, 3, 'Mai tests if salt dissolves faster in hot water. Which is the variable she changes?', ['the temperature of the water', 'the amount of salt', 'the type of salt', 'the size of the cup'], 'She changes the temperature of the water; keeps the rest the same.');
  E(t, 3, 'Plan a fair test: Does sugar dissolve faster in hot water? Write what you change, what you keep the same and the equipment you use.', ['Change: the temperature of the water', 'Keep the same: the amount of water, the amount of sugar, the type of sugar', 'Equipment: a thermometer and a stopwatch', 'A safety precaution (e.g. hot water – wear gloves)'], 'Follow the 5 steps of a fair test from the lesson.');

  MH.bankTA = Q;
})();
