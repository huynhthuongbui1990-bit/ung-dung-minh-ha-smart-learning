// Nội dung Tiếng Việt 5 – HK I: Luyện từ và câu, Đọc hiểu (bài đọc tự soạn), Viết (7 dạng theo định hướng kiểm tra).
// Bài tham khảo do app viết mới, chỉ để tham khảo cách làm – KHÔNG khuyến khích học thuộc.
window.MH = window.MH || {};
(function () {
  MH.chuDiemTV = ['Thế giới tuổi thơ', 'Thiên nhiên kì thú', 'Trên con đường học tập', 'Nghệ thuật muôn màu'];
  MH.topicsTV = [
    { id: 'LT', name: 'Luyện từ và câu', lessons: ['tv01', 'tv02', 'tv03', 'tv04', 'tv05', 'tv06', 'tv07', 'tv08', 'tv09'] },
    { id: 'DH', name: 'Đọc hiểu', lessons: ['tv10'] },
    { id: 'VI', name: 'Viết – 7 dạng bài kiểm tra', lessons: ['w1', 'w2', 'w3', 'w4', 'w5', 'w6', 'w7'] },
  ];

  MH.passages = {
    p1: { title: 'Cánh diều của Bống', chuDiem: 'Thế giới tuổi thơ', text: `Chiều chủ nhật, ông ngồi ở hiên nhà, tỉ mỉ chuốt từng thanh nan tre. Bống ngồi bên cạnh, mắt tròn xoe theo dõi đôi tay khéo léo của ông. Ông dán giấy báo cũ lên khung bằng hồ cơm nguội, rồi buộc thêm sợi dây dài.
Cánh diều vừa xong, Bống đã chạy ra bãi cỏ. Nhưng diều chỉ chao đảo mấy vòng rồi cắm đầu xuống đất. Bống mếu máo. Ông xoa đầu cháu, cười hiền: “Diều cần thêm cái đuôi cho cân. Mình sửa lại rồi thử lần nữa nhé!”
Hai ông cháu nối thêm chiếc đuôi bằng giấy. Lần này, Bống chạy ngược gió, tay giữ chặt cuộn dây. Cánh diều no gió, vươn mình lên cao, hát vi vu giữa trời xanh. Bống reo lên sung sướng. Em hiểu rằng: không thành công ngay cũng chẳng sao, quan trọng là mình biết sửa và thử lại.` },
    p2: { title: 'Rừng ngập mặn thức giấc', chuDiem: 'Thiên nhiên kì thú', text: `Bình minh, nước triều rút dần, để lộ ra những bộ rễ đước chằng chịt như những cánh tay khổng lồ cắm sâu xuống bùn. Chúng ôm chặt lấy đất, chắn sóng, che chở cho tôm cá đến trú ngụ.
Mặt trời nhô lên, rừng ngập mặn bắt đầu thức giấc. Từng đàn cò trắng sải cánh bay ra bãi kiếm ăn. Những chú cua bò lổm ngổm trên mặt bùn. Lũ cá thòi lòi nhảy tanh tách, đôi mắt lồi ngơ ngác nhìn quanh. Gió biển thổi qua, tán lá xào xạc như đang trò chuyện.
Rừng ngập mặn là “lá chắn xanh” bảo vệ làng ven biển trước gió bão. Mỗi chúng ta hãy cùng chung tay giữ gìn những cánh rừng quý giá ấy.` },
    p3: { title: 'Cuốn sổ của ông', chuDiem: 'Trên con đường học tập', text: `Năm nay ông đã bảy mươi tuổi. Tối nào, sau bữa cơm, ông cũng đeo kính, mở cuốn sổ nhỏ bìa xanh và nắn nót ghi từng chữ. Trong sổ là những từ mới, những câu hay và những điều ông học được mỗi ngày.
Một hôm, tôi tò mò hỏi: “Ông ơi, ông đâu còn đi học nữa, sao ông vẫn chăm chỉ ghi chép thế ạ?” Ông cười: “Học không bao giờ là muộn cháu ạ. Mỗi ngày biết thêm một điều là một ngày vui.”
Hôm sau, tôi xin mẹ một cuốn sổ nhỏ. Trang đầu tiên, tôi viết: “Điều hay hôm nay: Học không bao giờ là muộn.”` },
  };

  const L = (id, title, icon, explore, remember, examples, cards, extra = {}) => ({ id, title, icon, explore, remember, examples, cards, ...extra });
  MH.lessonsTV = [
    L('tv01', 'Danh từ, động từ, tính từ', '🏷️',
      `<p><b>Danh từ</b>: chỉ sự vật – người, vật, hiện tượng, thời gian, đơn vị (học sinh, cây bàng, cơn mưa, buổi sáng).</p><p><b>Động từ</b>: chỉ hoạt động, trạng thái (chạy, đọc, ngủ, vui mừng).</p><p><b>Tính từ</b>: chỉ đặc điểm, tính chất (xanh, cao, chăm chỉ, thơm ngát).</p><p>Mẹo: thử thêm “rất” trước từ – thêm được thì thường là tính từ (rất đẹp).</p>`,
      { keys: ['Sự vật → danh từ', 'Hoạt động → động từ', 'Đặc điểm → tính từ', 'Mẹo “rất”'], map: ['Từ loại', ['Danh từ', 'Động từ', 'Tính từ']] },
      [{ q: 'Xác định từ loại trong câu “Chú chim nhỏ hót líu lo.”', steps: ['“chú chim” → chỉ con vật → danh từ', '“hót” → hoạt động → động từ', '“nhỏ”, “líu lo” → đặc điểm → tính từ'], a: 'DT: chim · ĐT: hót · TT: nhỏ, líu lo' }],
      [['Danh từ là', 'Từ chỉ sự vật (người, vật, hiện tượng, thời gian…)'], ['Động từ là', 'Từ chỉ hoạt động, trạng thái'], ['Tính từ là', 'Từ chỉ đặc điểm, tính chất'], ['“Chăm chỉ” là từ loại gì?', 'Tính từ']]),
    L('tv02', 'Đại từ', '🙋',
      `<p><b>Đại từ</b> dùng để <b>xưng hô</b> (tôi, tớ, bạn, cậu, nó, họ, chúng ta…), để <b>hỏi</b> (ai, gì, nào, đâu, bao nhiêu…) hoặc <b>thay thế</b> cho từ ngữ khác cho khỏi lặp (vậy, thế, nó…).</p><p>Khi nói với người lớn, chọn từ xưng hô <b>lễ phép</b>: cháu – bà, con – mẹ, em – cô…</p>`,
      { keys: ['Xưng hô', 'Để hỏi', 'Thay thế', 'Lễ phép'], map: ['Đại từ', ['Xưng hô: tôi, bạn, nó', 'Để hỏi: ai, gì, đâu', 'Thay thế: vậy, thế']] },
      [{ q: 'Tìm đại từ: “Lan học giỏi, Hoa cũng vậy. Ai cũng quý hai bạn.”', steps: ['“vậy” thay cho “học giỏi” → đại từ thay thế', '“Ai” → đại từ để hỏi (dùng với nghĩa “mọi người”)'], a: 'vậy, ai' }],
      [['Đại từ xưng hô ngôi thứ nhất', 'tôi, tớ, mình, chúng tôi, chúng ta'], ['Đại từ thay thế', 'vậy, thế'], ['Đại từ để hỏi', 'ai, gì, nào, đâu, bao nhiêu'], ['Nói với ông bà, con xưng', 'cháu']]),
    L('tv03', 'Từ đồng nghĩa', '👯',
      `<p><b>Từ đồng nghĩa</b> là những từ có nghĩa <b>giống nhau hoặc gần giống nhau</b>: to – lớn – khổng lồ; siêng năng – chăm chỉ.</p><p>Từ đồng nghĩa <b>không hoàn toàn</b> có sắc thái khác nhau (ăn – xơi – chén), cần chọn từ <b>hợp với hoàn cảnh</b>.</p>`,
      { keys: ['Nghĩa giống / gần giống', 'Sắc thái khác nhau', 'Chọn từ hợp ngữ cảnh'], map: ['Từ đồng nghĩa', ['Hoàn toàn: máy bay – tàu bay', 'Không hoàn toàn: ăn – xơi – chén']] },
      [{ q: 'Chọn từ hợp: “Mời bà ___ nước ạ.” (uống, nốc, tu)', steps: ['Ba từ cùng chỉ hoạt động đưa nước vào miệng', '“nốc, tu” có sắc thái thô, vội', 'Mời người lớn cần lịch sự → “uống”'], a: 'uống' }],
      [['Từ đồng nghĩa với “đất nước”', 'tổ quốc, giang sơn, non sông'], ['Từ đồng nghĩa với “siêng năng”', 'chăm chỉ, cần cù'], ['Từ đồng nghĩa không hoàn toàn', 'Nghĩa gần giống nhưng sắc thái khác'], ['Từ đồng nghĩa với “xinh”', 'đẹp, xinh xắn, xinh đẹp']]),
    L('tv04', 'Từ đa nghĩa', '🌳',
      `<p><b>Từ đa nghĩa</b> có một <b>nghĩa gốc</b> và một hay nhiều <b>nghĩa chuyển</b>. Các nghĩa có <b>liên hệ</b> với nhau.</p><p>Ví dụ “chân”: chân người (gốc) → chân bàn, chân núi, chân tường (chuyển – đều là phần dưới cùng, để đỡ).</p><p>Khác với <b>từ đồng âm</b>: nghĩa hoàn toàn khác nhau (đường ăn – đường đi).</p>`,
      { keys: ['Nghĩa gốc', 'Nghĩa chuyển', 'Có liên hệ', '≠ đồng âm'], map: ['Chân', ['chân người (gốc)', 'chân bàn', 'chân núi', 'chân trời']] },
      [{ q: 'Từ “mắt” nào là nghĩa chuyển: mắt em bé, mắt na?', steps: ['Mắt em bé: bộ phận để nhìn → nghĩa gốc', 'Mắt na: chỗ lồi trên vỏ quả na, giống hình con mắt → nghĩa chuyển'], a: 'mắt na' }],
      [['Từ đa nghĩa', 'Có nghĩa gốc và nghĩa chuyển liên hệ với nhau'], ['“Đầu làng” là nghĩa gốc hay chuyển?', 'Nghĩa chuyển'], ['Nghĩa gốc của “ăn”', 'Đưa thức ăn vào miệng'], ['Từ đồng âm khác từ đa nghĩa ở', 'Nghĩa hoàn toàn khác nhau, không liên hệ']]),
    L('tv05', 'Sử dụng từ điển', '📖',
      `<p>Từ điển giúp ta biết <b>nghĩa của từ</b>, cách viết đúng, từ loại và ví dụ.</p><p>Các mục từ được xếp theo <b>thứ tự bảng chữ cái</b>: a ă â b c d đ e ê g h i k l m n o ô ơ p q r s t u ư v x y.</p><p>Từ có nhiều nghĩa được đánh số 1, 2, 3… – cần chọn nghĩa <b>hợp với câu văn</b>.</p>`,
      { keys: ['Thứ tự chữ cái', 'Mục từ', 'Giải nghĩa', 'Ví dụ'], map: ['Tra từ điển', ['Chữ cái đầu', 'Dò mục từ', 'Đọc nghĩa', 'Chọn nghĩa hợp']] },
      [{ q: 'Sắp xếp theo từ điển: em, đá, dừa', steps: ['So chữ cái đầu: e, đ, d', 'Thứ tự bảng chữ cái: d → đ → e'], a: 'dừa, đá, em' }],
      [['Bảng chữ cái: sau “a” là', 'ă, rồi â'], ['Sau “d” là', 'đ'], ['Từ điển xếp theo', 'Thứ tự bảng chữ cái'], ['Một mục từ thường có', 'Từ loại, giải nghĩa, ví dụ']]),
    L('tv06', 'Dấu gạch ngang', '➖',
      `<p>Dấu gạch ngang (–) dùng để:</p><p>① Đánh dấu chỗ bắt đầu <b>lời nói của nhân vật</b> trong đối thoại.<br>② Đánh dấu phần <b>chú thích</b> trong câu.<br>③ Đánh dấu các <b>ý liệt kê</b>.<br>④ <b>Nối các từ ngữ</b> trong một liên danh (tuyến Hà Nội – Hải Phòng).</p>`,
      { keys: ['Lời nói nhân vật', 'Chú thích', 'Liệt kê', 'Nối liên danh'], map: ['Dấu gạch ngang', ['Lời nói', 'Chú thích', 'Liệt kê', 'Liên danh']] },
      [{ q: 'Nêu tác dụng: “Bác Hồ – vị lãnh tụ kính yêu – rất yêu thiếu nhi.”', steps: ['Phần giữa hai dấu gạch ngang giải thích thêm cho “Bác Hồ”', 'Bỏ phần đó, câu vẫn đủ ý'], a: 'Đánh dấu phần chú thích' }],
      [['4 tác dụng của dấu gạch ngang', 'Lời nói nhân vật, chú thích, liệt kê, nối liên danh'], ['“Trận Việt Nam – Lào”', 'Nối các từ trong liên danh'], ['Dấu gạch ngang ở đầu dòng đối thoại', 'Bắt đầu lời nói nhân vật'], ['Gạch nối (-) dùng trong', 'Từ phiên âm: ki-lô-gam']]),
    L('tv07', 'Điệp từ, điệp ngữ', '🔁',
      `<p><b>Điệp từ, điệp ngữ</b> là lặp lại một từ hoặc một cụm từ <b>có chủ ý</b> để <b>nhấn mạnh</b>, tạo <b>nhịp điệu</b>, gây <b>ấn tượng</b> và bộc lộ cảm xúc.</p><p>Ví dụ: “Học, học nữa, học mãi.” · “Nhớ nhà, nhớ mẹ, nhớ cả tiếng gà trưa.”</p><p>Phân biệt với lặp từ vụng về (không cần thiết) – nên thay bằng đại từ.</p>`,
      { keys: ['Lặp có chủ ý', 'Nhấn mạnh', 'Nhịp điệu', 'Cảm xúc'], map: ['Điệp từ, điệp ngữ', ['Nhận biết từ lặp', 'Tác dụng', 'Phân biệt lặp vụng']] },
      [{ q: 'Tìm điệp ngữ: “Quê hương là cánh diều biếc, quê hương là con đò nhỏ.”', steps: ['Cụm “quê hương là” được lặp lại 2 lần', 'Tác dụng: nhấn mạnh tình yêu quê hương, tạo nhịp điệu'], a: '“quê hương là”' }],
      [['Điệp từ là', 'Lặp lại từ ngữ có chủ ý'], ['Tác dụng của điệp từ', 'Nhấn mạnh, tạo nhịp điệu, gây ấn tượng'], ['“Cố lên, cố lên!” dùng', 'Điệp ngữ'], ['Lặp từ vụng nên sửa bằng', 'Đại từ thay thế']]),
    L('tv08', 'Kết từ', '🔗',
      `<p><b>Kết từ</b> dùng để <b>nối</b> các từ ngữ hoặc các vế câu, thể hiện quan hệ giữa chúng: và, với, hay, hoặc, nhưng, mà, thì, của, ở, tại, bằng, như, để…</p><p><b>Cặp kết từ</b>: Vì… nên… (nguyên nhân – kết quả); Nếu… thì… (điều kiện – kết quả); Tuy… nhưng… (tương phản); Không những… mà còn… (tăng tiến).</p>`,
      { keys: ['và, với, nhưng, của…', 'Vì… nên…', 'Nếu… thì…', 'Tuy… nhưng…'], map: ['Kết từ', ['Nối từ ngữ', 'Cặp kết từ', 'Chọn đúng quan hệ']] },
      [{ q: 'Điền cặp kết từ: “___ trời mưa ___ đường trơn.”', steps: ['Trời mưa là nguyên nhân, đường trơn là kết quả', 'Quan hệ nguyên nhân – kết quả → Vì… nên…'], a: 'Vì trời mưa nên đường trơn.' }],
      [['Vì… nên…', 'Nguyên nhân – kết quả'], ['Nếu… thì…', 'Điều kiện – kết quả'], ['Tuy… nhưng…', 'Tương phản'], ['Không những… mà còn…', 'Tăng tiến']]),
    L('tv09', 'Biện pháp so sánh và nhân hóa', '🌈',
      `<p><b>So sánh</b>: đối chiếu sự vật này với sự vật khác có nét giống nhau, thường dùng từ <b>như, tựa, giống như, là…</b> (Mặt hồ sáng <b>như</b> tấm gương).</p><p><b>Nhân hóa</b>: gọi hoặc tả con vật, cây cối, đồ vật bằng từ ngữ <b>dùng cho người</b> (<b>Bác</b> bàng <b>dang tay</b> che mát).</p><p>Tác dụng: làm câu văn <b>sinh động, gợi hình, gợi cảm</b>.</p>`,
      { keys: ['So sánh: như, tựa, là', 'Nhân hóa: gọi/tả như người', 'Sinh động, gợi cảm'], map: ['Biện pháp tu từ', ['So sánh', 'Nhân hóa', 'Tác dụng']] },
      [{ q: 'Chỉ ra biện pháp: “Chị gió hát ru, cánh đồng lúa vàng óng như tấm thảm.”', steps: ['“Chị gió hát ru” → gọi và tả gió như người → nhân hóa', '“vàng óng như tấm thảm” → có từ “như” → so sánh'], a: 'Nhân hóa và so sánh' }],
      [['Từ so sánh thường gặp', 'như, tựa, giống như, là'], ['3 cách nhân hóa', 'Gọi như người; tả như người; trò chuyện như với người'], ['Tác dụng so sánh, nhân hóa', 'Sinh động, gợi hình, gợi cảm'], ['“Ông mặt trời mỉm cười” dùng', 'Nhân hóa']]),
    L('tv10', 'Kỹ năng đọc hiểu', '🔍',
      `<p>6 kỹ năng đọc hiểu cần luyện:</p><p>① Xác định <b>nội dung chính</b> · ② Tìm <b>thông tin, chi tiết</b> quan trọng · ③ <b>Nhận xét nhân vật</b> · ④ Giải thích <b>ý nghĩa từ ngữ</b> · ⑤ Rút ra <b>thông điệp, bài học</b> · ⑥ <b>Liên hệ thực tế</b>.</p><p>Cách làm: đọc lướt cả bài → đọc kĩ câu hỏi → quay lại tìm chi tiết trong bài → trả lời bằng câu đầy đủ.</p>`,
      { keys: ['Nội dung chính', 'Chi tiết', 'Nhân vật', 'Từ ngữ', 'Thông điệp', 'Liên hệ'], map: ['Đọc hiểu', ['Đọc lướt', 'Đọc kĩ câu hỏi', 'Tìm chi tiết', 'Trả lời đủ câu']] },
      [{ q: 'Câu hỏi: “Nhân vật ông có tính cách gì?” – làm thế nào?', steps: ['Tìm lời nói, việc làm của ông trong bài', 'Từ việc làm suy ra tính cách (VD: không mắng cháu, nhẹ nhàng khuyên → hiền hậu, kiên nhẫn)', 'Trả lời kèm dẫn chứng'], a: 'Ông hiền hậu, kiên nhẫn – vì ông nhẹ nhàng động viên cháu thử lại.' }],
      [['Muốn tìm nội dung chính', 'Trả lời: bài kể/tả về ai, việc gì, ý nghĩa gì?'], ['Nhận xét nhân vật dựa vào', 'Hình dáng, lời nói, việc làm, suy nghĩ'], ['Thông điệp là', 'Điều tác giả muốn nhắn gửi người đọc'], ['Liên hệ thực tế', 'Em sẽ làm gì / học được gì từ bài?']],
      { passages: ['p1', 'p2', 'p3'] }),
  ];

  // ===== 7 dạng bài viết =====
  const W = (id, title, icon, method, outline, questions, sample, rubric) => ({ id, title, icon, writing: true, method, outline, questions, sample, rubric, qids: [] });
  MH.lessonsWriting = [
    W('w1', 'Dạng 1. Kể lại câu chuyện đã đọc, đã nghe với chi tiết sáng tạo', '📚',
      ['Chọn câu chuyện con nhớ rõ và thích.', 'Giữ đúng các sự việc chính và ý nghĩa câu chuyện.', 'Sáng tạo bằng cách: thêm lời thoại, suy nghĩ của nhân vật, tả thêm cảnh, hoặc kể bằng lời một nhân vật, hoặc viết thêm đoạn kết mới.', 'Chi tiết sáng tạo phải hợp lí, không làm sai lệch câu chuyện.'],
      ['Mở bài: Giới thiệu câu chuyện (tên truyện, nghe/đọc ở đâu, nhân vật chính).', 'Thân bài: Kể lần lượt các sự việc theo trình tự: mở đầu – diễn biến – kết thúc; lồng chi tiết sáng tạo.', 'Kết bài: Nêu ý nghĩa câu chuyện hoặc cảm nghĩ của con.'],
      ['Câu chuyện tên là gì? Con đọc/nghe ở đâu?', 'Nhân vật chính là ai, có đặc điểm gì?', 'Những sự việc chính là gì?', 'Con muốn thêm chi tiết nào? (lời nói, suy nghĩ, cảnh vật, kết thúc mới)', 'Câu chuyện giúp con hiểu điều gì?'],
      'Hôm trước, em được đọc câu chuyện “Cánh diều của Bống”. Chuyện kể về hai ông cháu cùng làm diều. Chiều hôm ấy, ông ngồi chuốt nan tre, còn Bống háo hức ngồi bên. Khi diều hoàn thành, Bống chạy ngay ra bãi cỏ, nhưng diều chỉ chao đảo rồi rơi xuống. Bống nghĩ thầm: “Hay là mình vụng về quá?” (chi tiết sáng tạo: suy nghĩ nhân vật). Ông bảo diều cần thêm đuôi cho cân. Lần thứ hai, cánh diều bay vút lên. Bống ngước nhìn, thấy diều như một chú chim đang chở ước mơ của mình bay lên trời xanh. Câu chuyện giúp em hiểu: thất bại không đáng sợ, đáng sợ là bỏ cuộc.',
      ['Giới thiệu được câu chuyện', 'Kể đúng, đủ các sự việc chính', 'Có ít nhất 1 chi tiết sáng tạo hợp lí', 'Có lời kể sinh động (lời thoại, cảm xúc)', 'Kết bài nêu được ý nghĩa', 'Viết đúng chính tả, dấu câu']),
    W('w2', 'Dạng 2. Tả phong cảnh (có so sánh, nhân hóa, từ ngữ gợi tả)', '🏞️',
      ['Quan sát bằng nhiều giác quan: mắt (màu sắc, hình dáng), tai (âm thanh), mũi (mùi hương), da (nắng, gió).', 'Chọn trình tự tả: theo thời gian (sáng – trưa – chiều) hoặc theo không gian (gần – xa, trên – dưới).', 'Dùng so sánh, nhân hóa và từ gợi tả (xanh mướt, rì rào, thoang thoảng…).', 'Lồng tình cảm của con với cảnh vật.'],
      ['Mở bài: Giới thiệu cảnh định tả (ở đâu, vào lúc nào).', 'Thân bài: Tả bao quát → tả từng bộ phận/ chi tiết nổi bật theo trình tự → hoạt động của con người, con vật trong cảnh.', 'Kết bài: Nêu tình cảm, suy nghĩ của con về cảnh.'],
      ['Con tả cảnh gì, ở đâu, vào thời gian nào?', 'Nhìn bao quát, cảnh có gì nổi bật nhất?', 'Có những màu sắc, âm thanh, mùi hương nào?', 'Có thể so sánh sự vật nào với cái gì? Nhân hóa sự vật nào?', 'Con thích điều gì nhất ở cảnh này?'],
      'Mỗi sáng đến trường, em lại được ngắm cánh đồng lúa đầu làng. Từ xa nhìn lại, cánh đồng như tấm thảm xanh mênh mông trải dài tới chân trời. Những bông lúa non đung đưa, rì rào trò chuyện cùng chị gió. Trên bờ ruộng, mấy bụi cỏ may còn đọng sương lấp lánh như những hạt ngọc nhỏ. Thỉnh thoảng, một đàn cò trắng chấp chới bay qua, điểm vài nét trắng lên nền xanh. Mùi lúa non thơm dịu lan theo làn gió mát. Em yêu cánh đồng quê em, nơi mỗi sáng đều chào đón em bằng một vẻ đẹp bình yên.',
      ['Giới thiệu cảnh rõ ràng', 'Tả theo trình tự hợp lí', 'Có ít nhất 1 so sánh và 1 nhân hóa', 'Có từ gợi tả màu sắc, âm thanh, mùi hương', 'Có tình cảm của con', 'Đúng chính tả, câu văn mạch lạc']),
    W('w3', 'Dạng 3. Viết đoạn văn thể hiện cảm xúc về một bài thơ', '🎼',
      ['Đọc kĩ bài thơ nhiều lần, tìm hình ảnh, câu thơ con thích nhất.', 'Tự hỏi: hình ảnh đó gợi cho con cảm xúc gì? Vì sao?', 'Viết đoạn văn có câu mở đoạn – các câu phát triển – câu kết đoạn.', 'Cảm xúc phải chân thật, gắn với từ ngữ, hình ảnh cụ thể trong bài thơ.'],
      ['Câu mở đoạn: Giới thiệu tên bài thơ, tác giả và cảm xúc chung.', 'Các câu tiếp: Nêu hình ảnh/ câu thơ ấn tượng → cảm xúc của con → lí do.', 'Câu kết đoạn: Khẳng định tình cảm với bài thơ hoặc điều con học được.'],
      ['Bài thơ tên gì, của ai?', 'Đọc xong, con cảm thấy thế nào (vui, xúc động, tự hào…)?', 'Câu thơ/hình ảnh nào con thích nhất? Vì sao?', 'Bài thơ nhắc con nhớ đến ai, điều gì trong cuộc sống?'],
      '(Đoạn tham khảo về một bài thơ tưởng tượng tên “Mẹ của em”) Đọc bài thơ “Mẹ của em”, lòng em dâng lên một cảm xúc ấm áp. Em thích nhất câu thơ “Tay mẹ là bếp lửa / Sưởi ấm cả mùa đông”. Hình ảnh so sánh ấy làm em nhớ đến đôi bàn tay mẹ mỗi tối xoa lưng cho em ngủ. Bàn tay ấy có khi thô ráp vì làm việc nhiều, nhưng lúc nào cũng ấm áp. Bài thơ giúp em hiểu mẹ đã vất vả thế nào để chăm sóc em. Em tự nhủ sẽ ngoan hơn để mẹ vui lòng.',
      ['Giới thiệu được tên bài thơ (và tác giả nếu biết)', 'Nêu được hình ảnh/câu thơ cụ thể', 'Nói rõ cảm xúc và lí do', 'Có câu mở đoạn và câu kết đoạn', 'Cảm xúc chân thật, của riêng con', 'Đúng chính tả']),
    W('w4', 'Dạng 4. Viết đoạn văn thể hiện cảm xúc về một câu chuyện', '💗',
      ['Chọn câu chuyện để lại nhiều cảm xúc cho con.', 'Xác định chi tiết hoặc nhân vật làm con xúc động nhất.', 'Giải thích vì sao chi tiết đó làm con có cảm xúc như vậy.', 'Liên hệ bản thân: con học được điều gì?'],
      ['Câu mở đoạn: Giới thiệu câu chuyện và cảm xúc chung.', 'Các câu tiếp: Nêu chi tiết/nhân vật ấn tượng → cảm xúc → lí do.', 'Câu kết đoạn: Bài học, liên hệ bản thân.'],
      ['Câu chuyện tên là gì?', 'Chi tiết nào làm con nhớ nhất?', 'Khi đọc đến đó, con cảm thấy thế nào?', 'Câu chuyện dạy con điều gì?'],
      'Câu chuyện “Cuốn sổ của ông” để lại trong em nhiều suy nghĩ. Em xúc động nhất khi đọc đến chi tiết người ông bảy mươi tuổi vẫn đeo kính, nắn nót ghi từng chữ vào cuốn sổ nhỏ. Hình ảnh ấy khiến em vừa thương vừa kính phục ông. Câu nói “Học không bao giờ là muộn” như lời nhắc nhở em. Có những hôm em ngại học bài, nhưng nghĩ đến ông, em lại thấy mình cần cố gắng hơn. Từ nay, em cũng muốn mỗi ngày ghi lại một điều hay mình học được.',
      ['Giới thiệu được câu chuyện', 'Nêu được chi tiết hoặc nhân vật cụ thể', 'Nói rõ cảm xúc và lí do', 'Có liên hệ bản thân', 'Có câu mở đoạn, kết đoạn', 'Đúng chính tả']),
    W('w5', 'Dạng 5. Giới thiệu nhân vật trong một cuốn sách', '📕',
      ['Chọn nhân vật con hiểu rõ trong một cuốn sách đã đọc.', 'Nêu thông tin: tên sách, tác giả (nếu biết), nhân vật là ai.', 'Giới thiệu đặc điểm nổi bật: ngoại hình, tính cách.', 'Kể 1–2 việc làm tiêu biểu thể hiện tính cách đó; nêu tình cảm của con.'],
      ['Mở đoạn: Giới thiệu cuốn sách và nhân vật.', 'Thân đoạn: Đặc điểm ngoại hình → tính cách → việc làm tiêu biểu (dẫn chứng).', 'Kết đoạn: Tình cảm của con, điều con học được từ nhân vật.'],
      ['Cuốn sách tên gì? Nhân vật con chọn là ai?', 'Nhân vật trông như thế nào?', 'Nhân vật có tính cách gì nổi bật?', 'Việc làm nào chứng tỏ điều đó?', 'Con có muốn giống nhân vật không? Vì sao?'],
      'Trong tập truyện “Chuyện ở sân trường” (tên sách tưởng tượng), em ấn tượng nhất với cậu bé Tí. Tí có dáng người nhỏ nhắn, đôi mắt sáng và nụ cười lúc nào cũng tươi. Tuy nhỏ người nhưng Tí rất tốt bụng. Một lần thấy bạn mới bị lạc trong sân trường, Tí đã dắt bạn đến lớp và giới thiệu bạn với mọi người. Khi bạn bị ngã, Tí là người đầu tiên chạy đến đỡ dậy. Em rất quý Tí và mong mình cũng biết quan tâm tới mọi người như bạn ấy.',
      ['Giới thiệu đúng tên sách, nhân vật', 'Có đặc điểm ngoại hình hoặc tính cách', 'Có việc làm tiêu biểu làm dẫn chứng', 'Nêu tình cảm của con', 'Đoạn văn mạch lạc', 'Đúng chính tả']),
    W('w6', 'Dạng 6. Giới thiệu nhân vật trong phim hoạt hình', '🎬',
      ['Chọn nhân vật hoạt hình con yêu thích và nhớ rõ.', 'Chú trọng 4 điểm: HÌNH DÁNG – CỬ CHỈ – HÀNH ĐỘNG – NGÔN NGỮ (lời nói, câu cửa miệng).', 'Dùng từ ngữ gợi tả, có thể dùng so sánh cho sinh động.', 'Nêu lí do yêu thích, điều học được.'],
      ['Mở đoạn: Giới thiệu tên phim, tên nhân vật.', 'Thân đoạn: Hình dáng → cử chỉ → hành động tiêu biểu → lời nói đặc trưng.', 'Kết đoạn: Tình cảm, bài học từ nhân vật.'],
      ['Phim tên gì? Nhân vật con chọn là ai?', 'Nhân vật có hình dáng, màu sắc, trang phục như thế nào?', 'Nhân vật hay có cử chỉ gì (gãi đầu, nháy mắt…)?', 'Nhân vật đã làm việc gì đáng nhớ?', 'Nhân vật hay nói câu gì?'],
      'Trong bộ phim hoạt hình “Thỏ Mint phiêu lưu” (phim tưởng tượng), em thích nhất chú thỏ Mint. Mint có bộ lông trắng muốt như bông, đôi tai dài màu hồng phấn luôn dựng đứng mỗi khi tò mò. Chú hay nghiêng đầu, chớp chớp đôi mắt tròn xoe như hai hạt nhãn. Khi bạn bè gặp khó khăn, Mint lập tức xắn tay áo, nhảy tưng tưng đến giúp. Câu cửa miệng của Mint là: “Thử thêm lần nữa, chắc chắn làm được!”. Em yêu Mint vì chú lạc quan và không bao giờ bỏ cuộc.',
      ['Giới thiệu tên phim, nhân vật', 'Tả hình dáng nổi bật', 'Tả cử chỉ, hành động', 'Có lời nói/ ngôn ngữ đặc trưng', 'Nêu tình cảm, bài học', 'Từ ngữ sinh động, đúng chính tả']),
    W('w7', 'Dạng 7. Viết báo cáo công việc có sử dụng bảng biểu', '📊',
      ['Xác định: báo cáo về việc gì, trong thời gian nào, gửi ai.', 'Thu thập thông tin chính xác, trung thực.', 'Trình bày số liệu trong bảng: cột Công việc – Kết quả – Ghi chú.', 'Cuối báo cáo có nhận xét và đề xuất.'],
      ['Quốc hiệu/ tên đơn vị (nếu cần), tên báo cáo.', 'Kính gửi, người báo cáo, thời gian.', 'Nội dung: bảng thống kê công việc và kết quả.', 'Nhận xét chung, đề xuất.', 'Người báo cáo (kí tên).'],
      ['Báo cáo gửi ai? Về việc gì?', 'Thời gian báo cáo từ ngày nào đến ngày nào?', 'Đã làm được những việc gì? Kết quả ra sao?', 'Còn điều gì chưa tốt? Đề xuất gì?'],
      'BÁO CÁO KẾT QUẢ HỌC TẬP TUẦN 15 CỦA TỔ 2\nKính gửi: Cô giáo chủ nhiệm lớp 5A\nNgười báo cáo: Tổ trưởng tổ 2\n\n| Công việc | Kết quả | Ghi chú |\n| Làm bài tập về nhà | 8/8 bạn hoàn thành | Bạn Nam nộp muộn 1 lần |\n| Đọc sách ở thư viện | 6/8 bạn tham gia | |\n| Trực nhật | Đúng lịch, sạch sẽ | |\n\nNhận xét: Tổ đã cố gắng, cần nhắc nhau đọc sách đều hơn.\nĐề xuất: Tổ xin tổ chức buổi giới thiệu sách vào thứ Sáu.',
      ['Có tên báo cáo, người nhận, người báo cáo', 'Có bảng rõ ràng (công việc – kết quả – ghi chú)', 'Thông tin cụ thể, trung thực', 'Có nhận xét và đề xuất', 'Trình bày đúng hình thức', 'Đúng chính tả']),
  ];
  // Gắn câu hỏi luyện viết
  const map = { w1: ['tv-tv11-01', 'tv-tv11-06'], w2: ['tv-tv11-02', 'tv-tv11-07'], w3: ['tv-tv11-05', 'tv-tv11-08'], w4: ['tv-tv11-09'], w5: ['tv-tv11-10'], w6: ['tv-tv11-04', 'tv-tv11-11'], w7: ['tv-tv11-03', 'tv-tv11-12'] };
  MH.lessonsWriting.forEach(w => { w.qids = map[w.id] || []; });
})();
