// Ngân hàng câu hỏi Khoa học, Lịch sử – Địa lí, Công nghệ lớp 5 (Kết nối tri thức) – HK I.
// Mỗi bài 20 câu: 8 Nhận biết (lv1) · 7 Kết nối (lv2) · 5 Vận dụng (lv3). Câu hỏi do ứng dụng biên soạn,
// chỉ dựa trên kiến thức của bài (xem data/lessons-khac.js). Đáp án đúng đặt đầu, ứng dụng tự xáo.
// M = 4 lựa chọn · T = đúng/sai · P = chọn nhiều · N = nối · O = sắp xếp · K = kéo thả · E = tự luận (mẹ chấm).
window.MH = window.MH || {};
(function () {
  const Q = []; const cnt = {};
  const SUB = { kh: 'kh', ls: 'lsdl', cn: 'cn' };
  const id = (t) => { cnt[t] = (cnt[t] || 0) + 1; return `${t}-${String(cnt[t]).padStart(2, '0')}`; };
  const base = (t, lv, o) => Q.push({ id: id(t), s: SUB[t.slice(0, 2)], t, lv, ...o });
  const M = (t, lv, q, opts, exp) => base(t, lv, { type: 'mcq', q, opts, ans: 0, exp });
  const T = (t, lv, q, ans, exp) => base(t, lv, { type: 'tf', q, ans, exp });
  const K = (t, lv, q, ans, extra, exp) => base(t, lv, { type: 'drag', q, ans, chips: [...ans, ...extra], exp });
  const N = (t, lv, q, pairs, exp) => base(t, lv, { type: 'match', q, pairs, exp });
  const O = (t, lv, q, items, exp) => base(t, lv, { type: 'order', q, items, exp });
  const P = (t, lv, q, opts, ans, exp) => base(t, lv, { type: 'multi', q, opts, ans, exp });
  const E = (t, lv, q, rubric, exp) => base(t, lv, { type: 'essay', q, rubric, exp });

  // ================= KHOA HỌC · Bài 1. Thành phần và vai trò của đất đối với cây trồng =================
  let t = 'kh01';
  M(t, 1, 'Thành phần nào chiếm nhiều nhất trong đất?', ['Chất khoáng', 'Mùn', 'Nước', 'Không khí'], 'Trong đất, chất khoáng chiếm nhiều nhất.');
  P(t, 1, 'Chọn TẤT CẢ các thành phần có trong đất:', ['Chất khoáng', 'Mùn', 'Nước', 'Không khí', 'Nhựa'], [0, 1, 2, 3], 'Đất gồm chất khoáng, mùn, nước, không khí và một số thành phần khác. Nhựa không phải thành phần tự nhiên của đất.');
  T(t, 1, 'Đất giúp cây đứng vững, không bị đổ.', true, 'Đúng. Rễ cây bám sâu vào đất nên cây đứng vững.');
  M(t, 1, 'Rễ cây lấy từ đất những gì?', ['Nước, chất khoáng, không khí', 'Ánh sáng', 'Hạt giống', 'Đá sỏi'], 'Rễ hút nước, chất khoáng và lấy không khí từ đất.');
  T(t, 1, 'Ở cao nguyên đá, cây ngô mọc được ngay trên mặt đá mà không cần đất.', false, 'Sai. Ngô được trồng trong khe đá vì trong khe có đất.');
  N(t, 1, 'Nối việc làm với tác dụng của nó:', [['Xới đất', 'Đất tơi xốp, thoáng khí'], ['Vun đất vào gốc', 'Cây đứng vững'], ['Bón phân hữu cơ', 'Tăng chất dinh dưỡng cho đất']], 'Xới đất làm đất tơi xốp; vun gốc giúp cây đứng vững; bón phân hữu cơ cung cấp thêm dinh dưỡng.');
  M(t, 1, 'Nhờ đâu cây đứng vững được trên mặt đất?', ['Nhờ bộ rễ bám sâu vào đất', 'Nhờ lá to', 'Nhờ có hoa', 'Nhờ ánh nắng'], 'Bộ rễ cắm sâu vào lòng đất giữ cho cây đứng vững.');
  T(t, 1, 'Mùn là một thành phần của đất, cung cấp chất dinh dưỡng cho cây.', true, 'Đúng. Mùn và chất khoáng là nguồn dinh dưỡng của cây.');
  M(t, 2, 'Thả một nắm đất vào cốc nước, thấy có bọt khí nổi lên. Điều đó chứng tỏ trong đất có:', ['Không khí', 'Mùn', 'Sỏi', 'Muối ăn'], 'Bọt khí nổi lên là không khí trong các khe hở của đất thoát ra.');
  M(t, 2, 'Đun nóng đất trong ống nghiệm, thấy hơi nước bám ở phía trên ống. Điều đó chứng tỏ trong đất có:', ['Nước', 'Không khí', 'Sắt', 'Đường'], 'Khi đun, nước trong đất bay hơi rồi đọng lại phía trên ống nghiệm.');
  P(t, 2, 'Chọn những việc làm giúp đất nuôi cây tốt hơn:', ['Cày, xới đất', 'Vun đất vào gốc cây', 'Bón phân hữu cơ', 'Vứt rác nhựa xuống đất', 'Nện chặt đất quanh gốc'], [0, 1, 2], 'Cày xới, vun gốc, bón phân hữu cơ giúp đất tơi xốp, giàu dinh dưỡng. Rác nhựa và nện chặt đất đều có hại.');
  K(t, 2, 'Điền từ: Đất giữ cho cây ___ và cung cấp ___, nước, không khí cho cây.', ['đứng vững', 'chất dinh dưỡng'], ['ánh sáng', 'bóng mát'], 'Đất giữ cây đứng vững và cung cấp chất dinh dưỡng (chất khoáng, mùn), nước, không khí.');
  T(t, 2, 'Xới đất giúp diệt bớt cỏ dại, nhờ đó cây trồng ít bị tranh chất dinh dưỡng.', true, 'Đúng. Đây là một tác dụng của việc xới đất.');
  M(t, 2, 'Làm cho đất tơi xốp có tác dụng chủ yếu gì?', ['Đất thoáng khí, rễ cây phát triển thuận lợi', 'Đất cứng hơn', 'Cây không cần nước nữa', 'Đất mất hết chất khoáng'], 'Đất tơi xốp, thoáng khí giúp rễ dễ phát triển và hút nước, chất khoáng.');
  T(t, 2, 'Bón phân hữu cơ làm tăng chất hữu cơ trong đất, giúp cây phát triển hơn.', true, 'Đúng. Phân hữu cơ cung cấp thêm chất dinh dưỡng cho cây.');
  M(t, 3, 'Chậu cây trên ban công có đất bị nén chặt, cây còi cọc. Em nên làm gì trước tiên?', ['Xới nhẹ đất quanh gốc cho tơi xốp', 'Nén đất chặt hơn nữa', 'Đổ thêm đá vào chậu', 'Cắt bớt rễ cây'], 'Đất bị nén chặt thiếu không khí, rễ khó phát triển. Xới nhẹ đất giúp đất thoáng khí trở lại.');
  M(t, 3, 'Vì sao người ta vun đất vào gốc cây ngô khi cây còn nhỏ?', ['Để cây đứng vững, giữ ẩm và rễ phát triển tốt', 'Để cây ra hoa ngay', 'Để đất mất nước', 'Để đuổi chim'], 'Vun gốc giúp cây không bị nghiêng đổ, giữ ẩm cho đất và rễ ăn sâu hơn.');
  P(t, 3, 'Vì sao cây ngô trồng trong khe đá vẫn sống được? Chọn các ý đúng.', ['Khe đá có đất để rễ bám vào', 'Đất trong khe cung cấp nước, chất khoáng', 'Mặt đá cung cấp nhiều mùn', 'Cây ngô không cần đất'], [0, 1], 'Cây sống được nhờ phần đất trong khe đá giữ rễ và nuôi cây.');
  T(t, 3, 'Chôn rác thải nhựa xuống đất sẽ làm đất có thêm mùn nuôi cây.', false, 'Sai. Nhựa rất lâu phân hủy, không tạo thành mùn mà còn làm hại đất.');
  E(t, 3, 'Em hãy viết 3 – 4 câu giải thích vì sao cần xới đất và vun đất vào gốc khi chăm sóc cây trồng.', ['Nêu được tác dụng của xới đất (tơi xốp, thoáng khí, diệt cỏ dại)', 'Nêu được tác dụng của vun gốc (cây đứng vững, giữ ẩm, rễ phát triển)', 'Câu văn rõ ràng, đúng chính tả'], 'Gợi ý: Xới đất giúp đất tơi xốp, thoáng khí, rễ dễ hút nước và chất khoáng, lại diệt bớt cỏ dại. Vun đất vào gốc giúp cây đứng vững, giữ ẩm và rễ phát triển tốt.');

  // ================= KHOA HỌC · Bài 9. Mạch điện đơn giản. Vật dẫn điện và vật cách điện =================
  t = 'kh09';
  P(t, 1, 'Chọn TẤT CẢ các bộ phận của mạch điện thắp sáng đơn giản:', ['Pin', 'Bóng đèn', 'Công tắc', 'Dây dẫn điện', 'Cục tẩy'], [0, 1, 2, 3], 'Mạch điện thắp sáng đơn giản gồm pin, bóng đèn, công tắc, nối với nhau bằng dây dẫn điện.');
  M(t, 1, 'Bộ phận nào là nguồn điện trong mạch điện thắp sáng đơn giản?', ['Pin', 'Bóng đèn', 'Công tắc', 'Vỏ dây điện'], 'Pin cung cấp điện cho mạch.');
  T(t, 1, 'Khi công tắc đóng, mạch điện kín thì bóng đèn sáng.', true, 'Đúng. Mạch kín có dòng điện chạy qua nên đèn sáng.');
  T(t, 1, 'Khi công tắc mở, đèn vẫn sáng bình thường.', false, 'Sai. Công tắc mở làm mạch hở, không có dòng điện nên đèn không sáng.');
  M(t, 1, 'Vật nào sau đây là vật dẫn điện?', ['Chiếc đinh sắt', 'Thước nhựa', 'Cục tẩy cao su', 'Cốc thủy tinh'], 'Sắt là kim loại nên dẫn điện.');
  M(t, 1, 'Vật nào sau đây là vật cách điện?', ['Ống hút nhựa', 'Dây đồng', 'Chiếc thìa sắt', 'Giấy bạc nhôm'], 'Nhựa là vật cách điện.');
  N(t, 1, 'Nối vật liệu với tính chất của nó:', [['Đồng', 'Dẫn điện'], ['Cao su', 'Cách điện'], ['Thiếc', 'Dẫn điện'], ['Thủy tinh', 'Cách điện']], 'Kim loại (đồng, thiếc) dẫn điện; cao su, thủy tinh cách điện.');
  T(t, 1, 'Đèn pin cũng có pin, bóng đèn, công tắc và dây dẫn.', true, 'Đúng. Đèn pin là một mạch điện thắp sáng đơn giản.');
  M(t, 2, 'Mắc mạch điện xong, đèn không sáng vì một đầu dây bị tuột khỏi bóng đèn. Mạch điện lúc đó là:', ['Mạch hở', 'Mạch kín', 'Mạch đủ điện', 'Mạch an toàn'], 'Dây bị tuột làm mạch bị hở, dòng điện không chạy được.');
  M(t, 2, 'Kẹp một miếng bìa vào chỗ hở của mạch rồi đóng công tắc, đèn không sáng. Kết luận:', ['Miếng bìa là vật cách điện', 'Miếng bìa là vật dẫn điện', 'Pin đã hết', 'Bóng đèn quá to'], 'Đèn không sáng chứng tỏ dòng điện không đi qua miếng bìa – bìa cách điện.');
  P(t, 2, 'Trong dây điện, bộ phận nào làm bằng vật dẫn điện?', ['Lõi dây bằng đồng', 'Vỏ bọc bằng nhựa', 'Lớp băng dính cách điện', 'Vỏ cao su'], [0], 'Chỉ lõi kim loại (đồng) dẫn điện; vỏ nhựa, cao su là vật cách điện.');
  K(t, 2, 'Điền từ: Chân phích cắm làm bằng ___ để dẫn điện; vỏ phích cắm làm bằng ___ để cách điện.', ['kim loại', 'nhựa'], ['giấy', 'nước'], 'Chân phích cắm cần dẫn điện nên bằng kim loại; vỏ cầm tay cần cách điện nên bằng nhựa.');
  T(t, 2, 'Trong mạch điện, dây tóc bóng đèn là bộ phận dẫn điện.', true, 'Đúng. Dòng điện chạy qua dây tóc làm bóng đèn phát sáng.');
  M(t, 2, 'Để thử một chiếc chìa khóa có dẫn điện không, em làm thế nào?', ['Kẹp chìa khóa vào chỗ hở của mạch, đóng công tắc xem đèn có sáng không', 'Ngâm chìa khóa vào nước', 'Đặt chìa khóa dưới nắng', 'Cân chìa khóa'], 'Nếu đèn sáng thì vật dẫn điện; đèn không sáng thì vật cách điện.');
  O(t, 2, 'Sắp xếp các bước thử vật dẫn điện:', ['Mắc mạch điện có một chỗ hở', 'Kẹp vật cần thử vào chỗ hở', 'Đóng công tắc', 'Quan sát đèn và kết luận'], 'Làm lần lượt: chuẩn bị mạch → kẹp vật → đóng công tắc → quan sát, kết luận.');
  M(t, 3, 'Vì sao thợ điện thường đeo găng tay cao su khi sửa điện?', ['Vì cao su cách điện, giúp tránh bị điện giật', 'Vì cao su dẫn điện tốt', 'Để tay ấm hơn', 'Để làm đẹp'], 'Cao su là vật cách điện nên bảo vệ người thợ.');
  M(t, 3, 'Bật công tắc nhưng đèn không sáng, dây nối chắc chắn, công tắc đã đóng. Nguyên nhân có thể là:', ['Pin đã hết điện hoặc bóng đèn bị hỏng', 'Dây đồng dẫn điện quá tốt', 'Vỏ nhựa quá dày', 'Phòng quá sáng'], 'Khi mạch đã kín mà đèn không sáng, cần kiểm tra pin và bóng đèn.');
  P(t, 3, 'Những việc làm nào AN TOÀN với điện?', ['Không chạm tay ướt vào ổ điện', 'Nhờ người lớn khi cần cắm, rút đồ điện', 'Dùng đinh sắt chọc vào ổ điện', 'Kéo dây điện để rút phích cắm'], [0, 1], 'Nước và kim loại dẫn điện nên rất nguy hiểm. Rút phích phải cầm vào vỏ phích, tốt nhất nhờ người lớn.');
  T(t, 3, 'Vỏ bọc dây điện bị hở, lộ lõi đồng thì vẫn có thể cầm vào an toàn.', false, 'Sai. Lõi đồng dẫn điện, chạm vào có thể bị điện giật. Cần báo người lớn thay dây.');
  E(t, 3, 'Quan sát một đồ dùng điện trong nhà (quạt, nồi cơm điện, máy sấy tóc…). Hãy nêu bộ phận làm bằng vật dẫn điện, bộ phận làm bằng vật cách điện và giải thích vì sao.', ['Kể đúng ít nhất 1 bộ phận dẫn điện (lõi dây, chân phích cắm…)', 'Kể đúng ít nhất 1 bộ phận cách điện (vỏ dây, vỏ nhựa, núm vặn…)', 'Giải thích được: dẫn điện để điện chạy tới máy, cách điện để an toàn'], 'Gợi ý: Quạt điện có chân phích cắm và lõi dây bằng kim loại để dẫn điện; vỏ quạt, vỏ dây, công tắc bằng nhựa để cách điện, giúp người dùng không bị điện giật.');

  // ================= KHOA HỌC · Bài 11. Năng lượng mặt trời, gió, nước chảy =================
  t = 'kh11';
  M(t, 1, 'Việc nào sau đây sử dụng năng lượng mặt trời?', ['Phơi lúa ngoài sân', 'Thả diều', 'Chèo thuyền buồm', 'Thả bè gỗ xuôi dòng'], 'Phơi lúa dùng sức nóng của ánh nắng mặt trời.');
  M(t, 1, 'Việc nào sau đây sử dụng năng lượng gió?', ['Thả diều', 'Phơi muối', 'Làm nóng nước bằng tấm thu nhiệt', 'Quay guồng nước'], 'Diều bay được nhờ gió.');
  M(t, 1, 'Nhà máy thủy điện sử dụng nguồn năng lượng nào để làm quay tua-bin?', ['Năng lượng nước chảy', 'Năng lượng gió', 'Năng lượng mặt trời', 'Năng lượng chất đốt'], 'Dòng nước chảy mạnh làm quay tua-bin máy phát điện.');
  T(t, 1, 'Pin mặt trời có thể biến năng lượng mặt trời thành điện.', true, 'Đúng. Điện từ pin mặt trời dùng để thắp đèn, chạy máy bơm…');
  N(t, 1, 'Nối hoạt động với nguồn năng lượng được sử dụng:', [['Làm muối', 'Mặt trời'], ['Rê thóc', 'Gió'], ['Guồng nước đưa nước lên cao', 'Nước chảy']], 'Làm muối nhờ nắng; rê thóc nhờ gió thổi bay hạt lép, bụi; guồng nước quay nhờ dòng nước.');
  T(t, 1, 'Năng lượng mặt trời cần cho sự sống của mọi sinh vật trên Trái Đất.', true, 'Đúng. Ánh sáng và sức nóng của Mặt Trời giúp sinh vật sống.');
  P(t, 1, 'Chọn TẤT CẢ các việc dùng năng lượng nước chảy:', ['Quay guồng nước', 'Chở bè gỗ xuôi dòng', 'Phát điện ở nhà máy thủy điện', 'Phơi quần áo'], [0, 1, 2], 'Phơi quần áo dùng năng lượng mặt trời (và gió), không dùng nước chảy.');
  M(t, 1, 'Thuyền buồm di chuyển được chủ yếu nhờ:', ['Gió thổi vào cánh buồm', 'Ánh nắng mặt trời', 'Điện từ pin', 'Than đá'], 'Gió đẩy cánh buồm làm thuyền chạy.');
  M(t, 2, 'Bè gỗ trôi trên sông chủ yếu nhờ nguồn năng lượng nào?', ['Năng lượng nước chảy', 'Năng lượng mặt trời', 'Năng lượng điện', 'Năng lượng chất đốt'], 'Dòng nước chảy đẩy bè trôi; gió có thể góp thêm một phần.');
  M(t, 2, 'Khi thuyền buồm đi ngược chiều gió, người ta thường:', ['Hạ buồm xuống', 'Kéo buồm lên cao hơn', 'Mở thêm buồm', 'Thả neo ngay'], 'Hạ buồm để buồm không bị gió cản lại.');
  T(t, 2, 'Dùng điện từ pin mặt trời giúp gia đình tiết kiệm tiền điện.', true, 'Đúng. Ánh nắng có sẵn, không phải trả tiền.');
  K(t, 2, 'Điền từ: Gió làm quay ___ để sản xuất điện; nước chảy làm quay tua-bin ở nhà máy ___.', ['tua-bin', 'thủy điện'], ['nhiệt điện', 'bóng đèn'], 'Điện gió dùng sức gió; thủy điện dùng sức nước chảy.');
  P(t, 2, 'Năng lượng gió được dùng vào những việc nào?', ['Đẩy thuyền buồm', 'Rê thóc, loại bỏ hạt lép', 'Làm quay tua-bin phát điện', 'Làm muối trên ruộng muối'], [0, 1, 2], 'Làm muối chủ yếu nhờ nắng (năng lượng mặt trời).');
  M(t, 2, 'Điện từ tấm pin mặt trời KHÔNG dùng được vào việc nào sau đây?', ['Làm cho trời mưa', 'Thắp sáng đèn', 'Chạy máy bơm nước', 'Cho camera hoạt động'], 'Điện có thể thắp đèn, chạy máy bơm, camera… nhưng không thể tạo ra mưa.');
  T(t, 2, 'Rê thóc là việc dùng năng lượng nước chảy.', false, 'Sai. Rê thóc dùng gió để thổi bay bụi và hạt lép.');
  M(t, 3, 'Gia đình em ở vùng nhiều nắng, muốn đun nước tắm mà tiết kiệm điện. Nên chọn cách nào?', ['Lắp máy nước nóng dùng năng lượng mặt trời', 'Đun bằng bếp điện cả ngày', 'Để nước trong tủ lạnh', 'Đun bằng củi đốt rừng'], 'Tận dụng nắng giúp tiết kiệm điện và bảo vệ môi trường.');
  M(t, 3, 'Một vùng ven biển có gió thổi mạnh quanh năm. Nên xây dựng loại nhà máy điện nào để tận dụng thiên nhiên?', ['Nhà máy điện gió', 'Nhà máy thủy điện trên núi cao', 'Bếp than', 'Nhà máy nước đá'], 'Nơi có nhiều gió thích hợp làm điện gió.');
  P(t, 3, 'Vì sao nên tăng cường dùng năng lượng mặt trời, gió, nước chảy? Chọn các ý đúng.', ['Có sẵn trong thiên nhiên', 'Giúp tiết kiệm chi phí', 'Ít gây ô nhiễm môi trường hơn đốt than, dầu', 'Không bao giờ cần máy móc'], [0, 1, 2], 'Muốn dùng vẫn cần thiết bị như pin mặt trời, tua-bin… nên ý cuối chưa đúng.');
  T(t, 3, 'Phơi quần áo vào ngày nắng có gió sẽ nhanh khô vì được dùng cả năng lượng mặt trời và năng lượng gió.', true, 'Đúng. Nắng làm nóng, gió làm nước bay hơi nhanh hơn.');
  E(t, 3, 'Hãy viết 3 – 4 câu kể về một việc ở gia đình hoặc địa phương em có sử dụng năng lượng mặt trời, gió hoặc nước chảy, và lợi ích của việc đó.', ['Nêu đúng nguồn năng lượng được dùng', 'Mô tả việc làm cụ thể', 'Nêu được ít nhất một lợi ích'], 'Gợi ý: Nhà em phơi quần áo trên sân thượng. Nắng và gió làm quần áo khô nhanh, nhà em không cần dùng máy sấy nên tiết kiệm điện.');

  // ================= KHOA HỌC · Bài 14. Sự phát triển của cây con =================
  t = 'kh14';
  P(t, 1, 'Hạt đậu gồm những bộ phận nào?', ['Vỏ hạt', 'Phôi', 'Chất dinh dưỡng dự trữ', 'Hoa', 'Quả'], [0, 1, 2], 'Hạt gồm vỏ hạt, phôi và chất dinh dưỡng dự trữ.');
  M(t, 1, 'Bộ phận nào của hạt sẽ mọc thành cây con?', ['Phôi', 'Vỏ hạt', 'Chất dinh dưỡng dự trữ', 'Cuống hạt'], 'Phôi phát triển thành cây con.');
  O(t, 1, 'Sắp xếp các giai đoạn phát triển của cây đậu mọc lên từ hạt:', ['Hạt nảy mầm', 'Cây con', 'Cây trưởng thành'], 'Hạt nảy mầm → cây con → cây trưởng thành (ra hoa, tạo quả).');
  M(t, 1, 'Cây nào sau đây thường được trồng bằng hạt?', ['Cây đu đủ', 'Cây mía', 'Cây khoai tây', 'Cây dâu tây'], 'Đu đủ mọc lên từ hạt; mía, khoai tây, dâu tây thường mọc từ thân hoặc củ của cây mẹ.');
  T(t, 1, 'Cây khoai tây có thể mọc lên từ củ.', true, 'Đúng. Từ củ khoai tây mọc ra chồi và rễ mới.');
  T(t, 1, 'Cây dâu tây con có thể mọc lên từ thân cây mẹ.', true, 'Đúng. Từ thân cây mẹ, chồi và rễ mới mọc ra thành cây con.');
  N(t, 1, 'Nối cây với bộ phận mà cây con mọc lên:', [['Cây đậu', 'Hạt'], ['Cây khoai tây', 'Củ'], ['Cây mía', 'Đoạn thân']], 'Đậu mọc từ hạt; khoai tây từ củ; mía trồng bằng đoạn thân.');
  T(t, 1, 'Cây con chỉ có thể mọc lên từ hạt.', false, 'Sai. Cây con còn có thể mọc lên từ rễ, thân, lá của cây mẹ.');
  M(t, 2, 'Khi hạt đậu nảy mầm, bộ phận nào đâm xuống đất?', ['Rễ mầm', 'Chồi mầm', 'Vỏ hạt', 'Lá non'], 'Rễ mầm đâm xuống đất, chồi mầm vươn lên cao.');
  M(t, 2, 'Khi hạt đậu nảy mầm, bộ phận nào vươn lên cao?', ['Chồi mầm', 'Rễ mầm', 'Vỏ hạt', 'Chất dinh dưỡng dự trữ'], 'Chồi mầm vươn lên, sau đó ra lá.');
  K(t, 2, 'Điền từ: Từ hạt, ___ mọc và đâm xuống đất, ___ mọc vươn lên cao.', ['rễ mầm', 'chồi mầm'], ['vỏ hạt', 'quả'], 'Đây là quá trình nảy mầm của hạt.');
  O(t, 2, 'Sắp xếp các giai đoạn phát triển của cây dâu tây mọc lên từ thân cây mẹ:', ['Nảy chồi', 'Cây con', 'Cây trưởng thành'], 'Từ thân cây mẹ nảy chồi → cây con → cây trưởng thành ra hoa, tạo quả.');
  M(t, 2, 'Ở giai đoạn cây trưởng thành, cây đậu có đặc điểm gì?', ['Ra hoa, tạo quả', 'Chỉ có rễ mầm', 'Còn nằm trong vỏ hạt', 'Chưa có lá'], 'Cây trưởng thành ra hoa, tạo quả có hạt.');
  T(t, 2, 'Chất dinh dưỡng dự trữ trong hạt nuôi cây con trong những ngày đầu nảy mầm.', true, 'Đúng. Khi chưa có rễ, lá đủ lớn, cây mầm dùng chất dinh dưỡng dự trữ trong hạt.');
  P(t, 2, 'Chọn những cây mọc lên từ hạt:', ['Cây ngô', 'Cây lúa', 'Cây nhãn', 'Cây khoai tây'], [0, 1, 2], 'Ngô, lúa, nhãn mọc từ hạt; khoai tây thường trồng bằng củ.');
  M(t, 3, 'Muốn có nhiều cây khoai tây, người nông dân thường làm gì?', ['Trồng các củ khoai tây đã mọc mầm', 'Gieo lá khoai tây', 'Cắm hoa khoai tây xuống đất', 'Chờ khoai tây ra quả'], 'Khoai tây mọc lên từ củ nên người ta trồng củ có mầm.');
  M(t, 3, 'Gieo hạt đậu vào chậu đất khô cằn, không tưới nước. Điều gì có thể xảy ra?', ['Hạt khó nảy mầm vì thiếu nước', 'Hạt nảy mầm nhanh hơn', 'Hạt biến thành củ', 'Cây ra hoa ngay'], 'Hạt cần đủ nước (độ ẩm) để nảy mầm.');
  T(t, 3, 'Trồng cây bằng một đoạn thân (như mía) giúp có cây con mà không cần chờ hạt.', true, 'Đúng. Cây mía con mọc lên từ mầm trên đoạn thân của cây mẹ.');
  P(t, 3, 'Bạn Lan làm thí nghiệm gieo hạt đậu. Những việc nào giúp hạt nảy mầm tốt?', ['Gieo hạt vào đất tơi xốp', 'Tưới nước vừa đủ, giữ ẩm', 'Chọn hạt chắc, không bị mọt', 'Ngâm hạt trong nước suốt nhiều tuần'], [0, 1, 2], 'Ngâm nước quá lâu làm hạt bị úng, thối.');
  E(t, 3, 'Em hãy vẽ sơ đồ (hoặc viết) các giai đoạn phát triển của một cây mọc lên từ hạt mà em biết, kèm một đặc điểm ở mỗi giai đoạn.', ['Nêu đúng tên cây mọc từ hạt', 'Sắp xếp đúng: nảy mầm → cây con → cây trưởng thành', 'Mô tả được đặc điểm mỗi giai đoạn'], 'Gợi ý: Cây đu đủ – hạt nảy mầm (rễ mầm, chồi mầm) → cây con (ra lá, rễ mới) → cây trưởng thành (ra hoa, kết quả).');

  // ================= LỊCH SỬ – ĐỊA LÍ · Bài 2. Thiên nhiên Việt Nam =================
  t = 'ls02';
  M(t, 1, 'Trên phần đất liền nước ta, đồi núi chiếm khoảng bao nhiêu diện tích?', ['3/4', '1/4', '1/2', '1/3'], 'Đồi núi chiếm 3/4, đồng bằng chiếm 1/4 diện tích phần đất liền.');
  M(t, 1, 'Khí hậu nước ta là:', ['Nhiệt đới ẩm gió mùa', 'Ôn đới lạnh giá', 'Hoang mạc khô hạn', 'Hàn đới băng giá'], 'Việt Nam có khí hậu nhiệt đới ẩm gió mùa.');
  M(t, 1, 'Dãy núi nào là ranh giới khí hậu giữa miền Bắc và miền Nam?', ['Dãy Bạch Mã', 'Dãy Hoàng Liên Sơn', 'Dãy Trường Sơn Bắc', 'Dãy Tam Điệp'], 'Dãy Bạch Mã là ranh giới khí hậu hai miền.');
  T(t, 1, 'Đồng bằng nước ta thường thấp và tương đối bằng phẳng.', true, 'Đúng.');
  P(t, 1, 'Chọn TẤT CẢ các khoáng sản có ở nước ta:', ['Than', 'Dầu mỏ', 'Sắt', 'A-pa-tít', 'Kim cương nhân tạo'], [0, 1, 2, 3], 'Nước ta có than, dầu mỏ, khí tự nhiên, sắt, đồng, bô-xít, a-pa-tít…');
  N(t, 1, 'Nối loại đất với nơi phân bố chủ yếu:', [['Đất phù sa', 'Đồng bằng'], ['Đất phe-ra-lít', 'Đồi núi']], 'Đất phù sa ở đồng bằng; đất phe-ra-lít ở vùng đồi núi.');
  T(t, 1, 'Nước ta có rất nhiều sông, nhưng chủ yếu là sông nhỏ.', true, 'Đúng. Ngoài ra có một số sông lớn như sông Hồng, sông Cửu Long.');
  M(t, 1, 'Hai loại rừng chiếm diện tích lớn ở nước ta là:', ['Rừng nhiệt đới và rừng ngập mặn', 'Rừng lá kim và rừng tre', 'Rừng ôn đới và rừng thông', 'Rừng sa mạc và rừng băng'], 'Rừng nhiệt đới và rừng ngập mặn chiếm diện tích lớn.');
  M(t, 2, 'Đặc điểm nào đúng với khí hậu miền Bắc nước ta?', ['Có mùa hạ nóng, mưa nhiều và mùa đông lạnh', 'Nóng quanh năm, có mùa mưa và mùa khô', 'Lạnh quanh năm', 'Không bao giờ có mưa'], 'Miền Bắc có mùa đông lạnh; miền Nam nóng quanh năm.');
  M(t, 2, 'Đặc điểm nào đúng với khí hậu miền Nam nước ta?', ['Nóng quanh năm, có mùa mưa và mùa khô', 'Có mùa đông lạnh giá', 'Có tuyết rơi thường xuyên', 'Mát mẻ quanh năm'], 'Miền Nam nóng quanh năm, có hai mùa rõ rệt: mùa mưa và mùa khô.');
  K(t, 2, 'Điền từ: Đất ___ tơi xốp, màu mỡ, thích hợp trồng lúa nước; đất ___ chua, nghèo mùn, thích hợp trồng rừng, cây công nghiệp.', ['phù sa', 'phe-ra-lít'], ['cát', 'sét'], 'Đây là hai nhóm đất chính của nước ta.');
  P(t, 2, 'Sông, hồ có vai trò gì đối với đời sống và sản xuất?', ['Cung cấp nước sinh hoạt và sản xuất', 'Nuôi trồng, đánh bắt thủy sản', 'Giao thông đường thủy, du lịch, thủy điện', 'Làm cho khí hậu lạnh giá quanh năm'], [0, 1, 2], 'Sông hồ cung cấp nước, thủy sản, giao thông, du lịch, thủy điện.');
  T(t, 2, 'Lượng nước sông ở nước ta thay đổi theo mùa: có mùa lũ và mùa cạn.', true, 'Đúng. Mùa lũ nước dâng cao, mùa cạn nước hạ thấp.');
  M(t, 2, 'Khí hậu nhiệt đới ẩm gió mùa mang lại thuận lợi gì cho nông nghiệp?', ['Cây trồng phát triển quanh năm, nông sản đa dạng', 'Không bao giờ có thiên tai', 'Cây trồng chỉ ra quả một lần', 'Không cần tưới nước'], 'Nhiệt và ẩm dồi dào giúp cây phát triển quanh năm.');
  M(t, 2, 'Các dãy núi nước ta có hai hướng chính là:', ['Tây bắc – đông nam và vòng cung', 'Bắc – nam và đông – tây', 'Đông bắc – tây nam và thẳng đứng', 'Vòng tròn và hình sao'], 'Hai hướng chính: tây bắc – đông nam và vòng cung.');
  P(t, 3, 'Chọn các biện pháp bảo vệ tài nguyên thiên nhiên và phòng, chống thiên tai:', ['Trồng rừng và bảo vệ rừng', 'Dự báo, cảnh báo sớm thiên tai', 'Khai thác khoáng sản hợp lí, tiết kiệm', 'Chặt phá rừng đầu nguồn'], [0, 1, 2], 'Chặt phá rừng đầu nguồn làm tăng lũ lụt, xói mòn.');
  M(t, 3, 'Vì sao cần bảo vệ rừng đầu nguồn?', ['Rừng giúp hạn chế xói mòn đất và lũ lụt', 'Rừng làm khí hậu lạnh hơn ôn đới', 'Rừng tạo ra khoáng sản', 'Rừng làm sông cạn hết nước'], 'Rừng giữ đất, giữ nước, hạn chế lũ lụt và xói mòn.');
  M(t, 3, 'Khí hậu nhiệt đới ẩm gió mùa gây ra khó khăn nào cho đời sống, sản xuất?', ['Bão, lũ lụt, hạn hán', 'Tuyết phủ quanh năm', 'Thiếu ánh nắng mặt trời', 'Không có gió'], 'Nước ta chịu nhiều thiên tai như bão, lũ lụt, hạn hán.');
  T(t, 3, 'Đồng bằng có địa hình bằng phẳng, đất phù sa màu mỡ nên thuận lợi cho dân cư tập trung và trồng lúa.', true, 'Đúng.');
  E(t, 3, 'Viết 3 – 4 câu giới thiệu một thành phần thiên nhiên (khí hậu, sông hồ, đất, rừng…) ở nơi em sống và vai trò của nó.', ['Nêu đúng tên thành phần thiên nhiên', 'Mô tả được đặc điểm', 'Nêu được vai trò với đời sống, sản xuất'], 'Gợi ý: Gần nhà em có một con sông. Nước sông lên cao vào mùa lũ và cạn vào mùa khô. Sông cung cấp nước tưới ruộng và người dân còn đánh bắt cá trên sông.');

  // ================= LỊCH SỬ – ĐỊA LÍ · Bài 3. Biển, đảo Việt Nam =================
  t = 'ls03';
  M(t, 1, 'Vùng biển Việt Nam là một phần của biển nào?', ['Biển Đông', 'Biển Đỏ', 'Biển Đen', 'Biển Bắc'], 'Vùng biển nước ta là một phần của Biển Đông.');
  M(t, 1, 'Hai quần đảo lớn nhất của Việt Nam là:', ['Hoàng Sa và Trường Sa', 'Cát Bà và Côn Sơn', 'Phú Quốc và Lý Sơn', 'Cô Tô và Bạch Long Vĩ'], 'Quần đảo Hoàng Sa và quần đảo Trường Sa là hai quần đảo lớn nhất.');
  P(t, 1, 'Chọn TẤT CẢ tên các đảo của Việt Nam:', ['Phú Quốc', 'Lý Sơn', 'Cát Bà', 'Cồn Cỏ', 'Ha-oai'], [0, 1, 2, 3], 'Phú Quốc, Lý Sơn, Cát Bà, Cồn Cỏ đều là đảo của nước ta.');
  T(t, 1, 'Trong vùng biển Việt Nam có hàng nghìn hòn đảo.', true, 'Đúng.');
  M(t, 1, 'Ai đã lập đội Hoàng Sa vào thế kỉ XVII?', ['Các chúa Nguyễn', 'Vua Lý Thái Tổ', 'Vua Trần Nhân Tông', 'Hai Bà Trưng'], 'Thế kỉ XVII, các chúa Nguyễn lập đội Hoàng Sa, sau đó là đội Bắc Hải.');
  M(t, 1, 'Vua nào cho vẽ “Đại Nam nhất thống toàn đồ”, thể hiện Hoàng Sa, Trường Sa thuộc Việt Nam?', ['Vua Minh Mạng', 'Vua Quang Trung', 'Vua Lê Lợi', 'Vua Lý Công Uẩn'], 'Vua Minh Mạng (Triều Nguyễn) cho vẽ bản đồ này.');
  T(t, 1, 'Lễ Khao lề thế lính Hoàng Sa được tổ chức trên đảo Lý Sơn.', true, 'Đúng. Lễ tưởng nhớ những người lính Hoàng Sa năm xưa.');
  N(t, 1, 'Nối thời kì với hoạt động bảo vệ chủ quyền biển, đảo:', [['Các chúa Nguyễn', 'Lập đội Hoàng Sa, đội Bắc Hải'], ['Triều Nguyễn', 'Cắm cờ, dựng cột mốc, vẽ bản đồ'], ['Thời Pháp thuộc', 'Dựng bia chủ quyền']], 'Các thời kì nối tiếp nhau khẳng định chủ quyền của Việt Nam.');
  O(t, 2, 'Sắp xếp các thời kì theo thứ tự thời gian:', ['Các chúa Nguyễn lập đội Hoàng Sa', 'Triều Nguyễn cắm cờ, dựng cột mốc', 'Thời Pháp thuộc dựng bia chủ quyền', 'Nhà nước ta ngày nay thành lập các đơn vị hành chính'], 'Từ thế kỉ XVII đến nay, các thế hệ người Việt đều bảo vệ chủ quyền biển, đảo.');
  M(t, 2, 'Đội Hoàng Sa thời chúa Nguyễn có nhiệm vụ gì?', ['Ra đảo khai thác sản vật và thực thi chủ quyền', 'Xây kinh thành Huế', 'Đánh quân Mông – Nguyên', 'Trồng lúa ở đồng bằng'], 'Đội Hoàng Sa ra quần đảo thu lượm sản vật, đánh bắt hải sản, từng bước thực thi chủ quyền.');
  P(t, 2, 'Nhà nước Cộng hòa xã hội chủ nghĩa Việt Nam đã làm gì để bảo vệ chủ quyền biển, đảo?', ['Thành lập các đơn vị hành chính ở Hoàng Sa, Trường Sa', 'Ban hành văn bản pháp luật khẳng định chủ quyền', 'Phát triển kinh tế biển gắn với quốc phòng', 'Lập đội Bắc Hải'], [0, 1, 2], 'Đội Bắc Hải do các chúa Nguyễn lập ra từ thế kỉ XVII.');
  T(t, 2, 'Bản đồ “Đại Nam nhất thống toàn đồ” là bằng chứng lịch sử về chủ quyền của Việt Nam ở Hoàng Sa, Trường Sa.', true, 'Đúng. Bản đồ thể hiện rõ hai quần đảo thuộc Việt Nam.');
  K(t, 2, 'Điền từ: Thế kỉ XVII, các chúa Nguyễn lập đội ___ và sau đó là đội ___.', ['Hoàng Sa', 'Bắc Hải'], ['Trường Sơn', 'Thăng Long'], 'Hai đội này ra khai thác sản vật và thực thi chủ quyền trên các quần đảo.');
  M(t, 2, 'Lễ Khao lề thế lính Hoàng Sa có ý nghĩa gì?', ['Tưởng nhớ, tri ân những người lính Hoàng Sa đã vượt biển giữ đảo', 'Mừng năm mới', 'Mừng mùa lúa chín', 'Đón khách du lịch'], 'Lễ thể hiện lòng biết ơn những người có công bảo vệ biển, đảo.');
  T(t, 2, 'Bảo vệ chủ quyền biển, đảo chỉ mới bắt đầu từ thế kỉ XX.', false, 'Sai. Từ thế kỉ XVII các chúa Nguyễn đã thực thi chủ quyền ở Hoàng Sa, Trường Sa.');
  M(t, 3, 'Học sinh lớp 5 có thể làm gì để góp phần bảo vệ biển, đảo quê hương?', ['Tìm hiểu, chia sẻ về biển đảo và giữ gìn vệ sinh bãi biển', 'Vứt rác xuống biển', 'Bẻ san hô làm kỉ niệm', 'Không cần làm gì'], 'Tìm hiểu, tuyên truyền và bảo vệ môi trường biển là việc làm thiết thực.');
  P(t, 3, 'Chọn những việc làm thể hiện tình yêu biển, đảo:', ['Viết thư, gửi quà động viên chiến sĩ hải quân', 'Giữ sạch bãi biển khi đi du lịch', 'Tìm hiểu bản đồ biển, đảo Việt Nam', 'Xả rác nhựa xuống biển'], [0, 1, 2], 'Rác nhựa làm ô nhiễm biển, hại sinh vật biển.');
  M(t, 3, 'Vì sao những người lính Hoàng Sa năm xưa đáng được tôn vinh?', ['Họ vượt biển bằng thuyền nhỏ, chịu nhiều hiểm nguy để giữ chủ quyền', 'Họ đi du lịch nước ngoài', 'Họ xây cầu qua sông', 'Họ trồng lúa giỏi'], 'Với phương tiện thô sơ, nhiều người đã hi sinh để thực thi chủ quyền trên biển.');
  T(t, 3, 'Quần đảo Hoàng Sa và quần đảo Trường Sa là một phần lãnh thổ thiêng liêng của Việt Nam.', true, 'Đúng. Các thế hệ người Việt đã khai phá, xác lập và bảo vệ chủ quyền ở đây.');
  E(t, 3, 'Viết 3 – 4 câu kể lại ngắn gọn một câu chuyện hoặc giới thiệu một bài hát, bài thơ về biển, đảo Việt Nam mà em biết.', ['Nêu đúng tên câu chuyện/bài hát/bài thơ', 'Nội dung liên quan đến biển, đảo', 'Thể hiện cảm xúc, tình yêu biển, đảo'], 'Gợi ý: Em biết câu chuyện về đội Hoàng Sa. Thời chúa Nguyễn, những người lính dùng thuyền nhỏ vượt biển ra Hoàng Sa. Nhiều người không trở về. Người dân Lý Sơn tổ chức lễ Khao lề thế lính để tưởng nhớ họ.');

  // ================= LỊCH SỬ – ĐỊA LÍ · Bài 8. Đấu tranh giành độc lập thời kì Bắc thuộc =================
  t = 'ls08';
  M(t, 1, 'Khởi nghĩa Hai Bà Trưng nổ ra vào năm nào?', ['Năm 40', 'Năm 248', 'Năm 542', 'Năm 938'], 'Khởi nghĩa Hai Bà Trưng nổ ra năm 40.');
  M(t, 1, 'Khởi nghĩa Bà Triệu nổ ra vào năm nào?', ['Năm 248', 'Năm 40', 'Năm 905', 'Năm 1288'], 'Khởi nghĩa Bà Triệu nổ ra năm 248.');
  M(t, 1, 'Ai lãnh đạo nhân dân đánh tan quân Nam Hán trên sông Bạch Đằng năm 938?', ['Ngô Quyền', 'Lý Bí', 'Trần Quốc Tuấn', 'Khúc Thừa Dụ'], 'Ngô Quyền chỉ huy trận Bạch Đằng năm 938.');
  T(t, 1, 'Khởi nghĩa Lý Bí nổ ra năm 542.', true, 'Đúng.');
  N(t, 1, 'Nối cuộc đấu tranh với năm diễn ra:', [['Hai Bà Trưng', 'Năm 40'], ['Bà Triệu', 'Năm 248'], ['Lý Bí', 'Năm 542'], ['Ngô Quyền – Bạch Đằng', 'Năm 938']], 'Ghi nhớ các mốc: 40 – 248 – 542 – 938.');
  T(t, 1, 'Hai Bà Trưng khởi nghĩa chống ách đô hộ của Thái thú Tô Định.', true, 'Đúng.');
  P(t, 1, 'Chọn những cuộc đấu tranh tiêu biểu thời kì Bắc thuộc:', ['Khởi nghĩa Hai Bà Trưng', 'Khởi nghĩa Bà Triệu', 'Khởi nghĩa Phùng Hưng', 'Kháng chiến chống quân Mông – Nguyên'], [0, 1, 2], 'Kháng chiến chống Mông – Nguyên diễn ra thời nhà Trần, sau thời Bắc thuộc.');
  M(t, 1, 'Ngô Quyền đánh tan quân xâm lược nào?', ['Quân Nam Hán', 'Quân Mông – Nguyên', 'Quân Pháp', 'Quân Minh'], 'Năm 938, Ngô Quyền đánh tan quân Nam Hán.');
  O(t, 2, 'Sắp xếp các sự kiện theo thứ tự thời gian:', ['Khởi nghĩa Hai Bà Trưng', 'Khởi nghĩa Bà Triệu', 'Khởi nghĩa Lý Bí', 'Khúc Thừa Dụ giành quyền tự chủ', 'Chiến thắng Bạch Đằng của Ngô Quyền'], 'Năm 40 → 248 → 542 → 905 → 938.');
  M(t, 2, 'Ngô Quyền cho đóng gì dưới lòng sông Bạch Đằng?', ['Cọc gỗ lớn, đầu nhọn bịt sắt', 'Thuyền đá', 'Lưới đánh cá', 'Cầu tre'], 'Bãi cọc ngầm làm thuyền giặc bị vỡ, đắm khi nước triều rút.');
  K(t, 2, 'Điền từ: Khi nước triều ___, Ngô Quyền nhử thuyền giặc vào; khi nước triều ___, thuyền giặc va vào bãi cọc.', ['lên', 'rút'], ['đóng băng', 'sôi'], 'Ngô Quyền đã lợi dụng thủy triều để thắng giặc.');
  T(t, 2, 'Chiến thắng Bạch Đằng năm 938 đã chấm dứt hơn một nghìn năm Bắc thuộc.', true, 'Đúng. Mở ra thời kì độc lập lâu dài cho dân tộc.');
  M(t, 2, 'Việc nhân dân ta liên tục đứng lên đấu tranh thời Bắc thuộc thể hiện điều gì?', ['Tinh thần yêu nước, ý chí bất khuất', 'Nhân dân thích chiến tranh', 'Nước ta rất giàu', 'Giặc rất yếu'], 'Nhân dân ta không chịu khuất phục, luôn muốn giành lại độc lập.');
  M(t, 2, 'Sau khi khởi nghĩa thắng lợi, ai được tôn lên làm vua?', ['Trưng Trắc', 'Bà Triệu', 'Tô Định', 'Ngô Quyền'], 'Trưng Trắc được tôn lên làm vua sau khởi nghĩa Hai Bà Trưng.');
  T(t, 2, 'Trận Bạch Đằng năm 938 diễn ra trên sông Hồng.', false, 'Sai. Trận đánh diễn ra trên sông Bạch Đằng.');
  M(t, 3, 'Điểm tài giỏi nhất trong cách đánh giặc của Ngô Quyền là gì?', ['Biết lợi dụng thủy triều và địa hình sông để đặt bãi cọc', 'Có nhiều voi chiến', 'Có súng thần công', 'Đánh giặc trên núi cao'], 'Ngô Quyền đã kết hợp bãi cọc ngầm với lúc nước lên, nước xuống.');
  M(t, 3, 'Nhiều đường phố, trường học mang tên Hai Bà Trưng, Ngô Quyền… để làm gì?', ['Ghi nhớ, tôn vinh công lao của các anh hùng dân tộc', 'Để dễ tìm nhà', 'Vì tên ngắn gọn', 'Để quảng cáo'], 'Đặt tên đường, trường là cách tưởng nhớ những người có công với đất nước.');
  P(t, 3, 'Từ các cuộc đấu tranh thời Bắc thuộc, em học được những đức tính nào?', ['Lòng yêu nước', 'Dũng cảm, không khuất phục', 'Mưu trí, sáng tạo', 'Ích kỉ, lười biếng'], [0, 1, 2], 'Các anh hùng để lại tấm gương yêu nước, dũng cảm và mưu trí.');
  T(t, 3, 'Phụ nữ Việt Nam cũng đóng góp lớn trong đấu tranh giành độc lập, ví dụ Hai Bà Trưng, Bà Triệu.', true, 'Đúng. Đây là những nữ anh hùng tiêu biểu.');
  E(t, 3, 'Kể lại ngắn gọn (4 – 5 câu) câu chuyện về một nhân vật lịch sử tiêu biểu trong cuộc đấu tranh chống Bắc thuộc và điều em học được.', ['Nêu đúng tên nhân vật và sự kiện', 'Kể được diễn biến chính', 'Nêu được điều em học tập'], 'Gợi ý: Năm 938, quân Nam Hán sang xâm lược. Ngô Quyền cho đóng cọc đầu bịt sắt dưới sông Bạch Đằng, nhử giặc vào lúc nước lên. Khi nước rút, thuyền giặc mắc cọc, vỡ đắm. Em học được sự mưu trí và lòng yêu nước của ông.');

  // ================= LỊCH SỬ – ĐỊA LÍ · Bài 10. Triều Trần =================
  t = 'ls10';
  M(t, 1, 'Quân dân nhà Trần đã mấy lần đánh thắng quân xâm lược Mông – Nguyên?', ['Ba lần', 'Một lần', 'Hai lần', 'Bốn lần'], 'Ba lần: năm 1258, 1285 và 1288.');
  M(t, 1, 'Ai chỉ huy trận Bạch Đằng năm 1288?', ['Hưng Đạo Đại Vương Trần Quốc Tuấn', 'Ngô Quyền', 'Lý Thường Kiệt', 'Trần Quốc Toản'], 'Trần Quốc Tuấn (Hưng Đạo Đại Vương) chỉ huy trận Bạch Đằng 1288.');
  M(t, 1, 'Lá cờ của Trần Quốc Toản thêu sáu chữ vàng nào?', ['Phá cường địch, báo hoàng ân', 'Sát Thát', 'Nam quốc sơn hà', 'Đánh cho để dài tóc'], '“Phá cường địch, báo hoàng ân” nghĩa là phá giặc mạnh, báo ơn vua.');
  T(t, 1, 'Thời Trần thực hiện chế độ Thái thượng hoàng.', true, 'Đúng. Vua cha cùng vua con trông coi việc nước.');
  M(t, 1, 'Thầy giáo nổi tiếng thời Trần, từng đứng đầu Quốc Tử Giám là:', ['Chu Văn An', 'Mạc Đĩnh Chi', 'Nguyễn Trãi', 'Lê Quý Đôn'], 'Chu Văn An là người thầy cương trực, học rộng, có công lớn với giáo dục.');
  T(t, 1, 'Thời Trần, giáo dục và khoa cử được chú trọng.', true, 'Đúng. Trường học được mở ở nhiều nơi.');
  N(t, 1, 'Nối nhân vật với đóng góp:', [['Trần Quốc Tuấn', 'Chỉ huy chiến thắng Bạch Đằng 1288'], ['Trần Quốc Toản', 'Cờ thêu sáu chữ vàng'], ['Chu Văn An', 'Thầy giáo, đứng đầu Quốc Tử Giám']], 'Mỗi nhân vật có đóng góp riêng cho đất nước thời Trần.');
  P(t, 1, 'Chọn các năm diễn ra kháng chiến chống quân Mông – Nguyên:', ['1258', '1285', '1288', '938'], [0, 1, 2], 'Năm 938 là trận Bạch Đằng của Ngô Quyền đánh quân Nam Hán.');
  M(t, 2, '“Ngụ binh ư nông” thời Trần có nghĩa là:', ['Gửi binh ở nhà nông: lúc bình thường làm ruộng, khi có giặc thì đánh giặc', 'Lính chỉ ở trong kinh thành', 'Không cần quân đội', 'Thuê lính nước ngoài'], 'Chính sách này vừa đảm bảo sản xuất, vừa có lực lượng đánh giặc.');
  M(t, 2, '“Tam khôi” là danh hiệu dành cho ai?', ['Ba người đỗ cao nhất kì thi', 'Ba vị tướng giỏi nhất', 'Ba vị vua nhà Trần', 'Ba người giàu nhất'], 'Danh hiệu Tam khôi tôn vinh 3 người xuất sắc nhất kì thi.');
  K(t, 2, 'Điền từ: Trận Bạch Đằng năm 1288, khi nước triều ___ quân ta khiêu chiến rồi giả thua; khi nước triều ___ thuyền giặc sa vào bãi cọc.', ['lên', 'xuống'], ['đóng băng', 'cạn khô mãi'], 'Trần Quốc Tuấn đã lợi dụng thủy triều giống cách của Ngô Quyền năm 938.');
  T(t, 2, 'Hai trận Bạch Đằng năm 938 và 1288 đều dùng bãi cọc ngầm và lợi dụng thủy triều.', true, 'Đúng. Đây là nét giống nhau nổi bật.');
  M(t, 2, 'Vì sao Trần Quốc Toản bóp nát quả cam vua ban?', ['Vì căm giận quân giặc mà không được dự bàn việc nước', 'Vì không thích ăn cam', 'Vì quả cam bị hỏng', 'Vì muốn làm nước cam'], 'Còn nhỏ tuổi chưa được dự họp, Trần Quốc Toản căm giận giặc đến mức bóp nát quả cam lúc nào không biết.');
  O(t, 2, 'Sắp xếp các lần kháng chiến chống quân Mông – Nguyên theo thời gian:', ['Lần thứ nhất – năm 1258', 'Lần thứ hai – năm 1285', 'Lần thứ ba – năm 1288'], 'Ba lần kháng chiến đều thắng lợi.');
  P(t, 2, 'Những tướng giỏi thời Trần là:', ['Trần Quốc Tuấn', 'Trần Quang Khải', 'Trần Nhật Duật', 'Ngô Quyền'], [0, 1, 2], 'Ngô Quyền sống ở thế kỉ X, trước nhà Trần.');
  M(t, 3, 'Điểm giống nhau giữa chiến thắng Bạch Đằng năm 938 và năm 1288 là:', ['Đều dùng bãi cọc ngầm trên sông Bạch Đằng và lợi dụng thủy triều', 'Đều đánh quân Nam Hán', 'Đều do Ngô Quyền chỉ huy', 'Đều diễn ra trên núi'], 'Năm 938 đánh quân Nam Hán (Ngô Quyền), năm 1288 đánh quân Nguyên (Trần Quốc Tuấn).');
  M(t, 3, 'Theo em, vì sao nhà Trần đánh thắng được quân Mông – Nguyên hùng mạnh?', ['Nhờ vua tôi đoàn kết, quân đội mạnh, tướng giỏi, cách đánh mưu trí', 'Nhờ giặc tự rút về', 'Nhờ trời mưa to', 'Nhờ có súng hiện đại'], 'Sự đoàn kết và tài chỉ huy là nguyên nhân quan trọng.');
  T(t, 3, 'Tấm gương Chu Văn An nhắc chúng ta coi trọng việc học và sống ngay thẳng.', true, 'Đúng. Ông là người thầy mẫu mực, học rộng, cương trực.');
  P(t, 3, 'Em có thể học tập điều gì ở Trần Quốc Toản?', ['Lòng yêu nước dù còn nhỏ tuổi', 'Ý chí quyết tâm, dám làm', 'Biết nhận việc phù hợp sức mình để góp sức', 'Giận dữ với mọi người xung quanh'], [0, 1, 2], 'Trần Quốc Toản thể hiện lòng yêu nước và ý chí lớn từ khi còn nhỏ.');
  E(t, 3, 'Viết 4 – 5 câu giới thiệu một nhân vật thời Trần (Trần Quốc Tuấn, Trần Quốc Toản, Chu Văn An…) và đóng góp của nhân vật đó.', ['Nêu đúng tên và thời đại của nhân vật', 'Kể được việc làm/đóng góp chính', 'Nêu cảm nghĩ hoặc điều em học tập'], 'Gợi ý: Trần Quốc Tuấn là vị tướng tài của nhà Trần. Ông chỉ huy quân dân đánh thắng quân Nguyên, nổi bật là trận Bạch Đằng năm 1288. Ông cho đóng cọc dưới sông và lợi dụng thủy triều. Em rất khâm phục tài năng và lòng yêu nước của ông.');

  // ================= CÔNG NGHỆ · Bài 2. Nhà sáng chế =================
  t = 'cn02';
  M(t, 1, 'Ai là người sáng chế ra điện thoại?', ['A-lếch-xan-đơ Gra-ham Beo', 'Tô-mát Ê-đi-xơn', 'Giêm Oát', 'Các Ben'], 'A-lếch-xan-đơ Gra-ham Beo được cấp bằng sáng chế điện thoại năm 1876.');
  M(t, 1, 'Tô-mát Ê-đi-xơn nổi tiếng với sáng chế nào?', ['Bóng đèn sợi đốt', 'Ô tô', 'Động cơ hơi nước', 'Máy bay'], 'Ê-đi-xơn được cấp bằng sáng chế bóng đèn sợi đốt năm 1879.');
  M(t, 1, 'Giêm Oát gắn với sáng chế nào?', ['Động cơ hơi nước', 'Điện thoại', 'Bóng đèn', 'Ô tô'], 'Giêm Oát được cấp bằng sáng chế động cơ hơi nước năm 1784.');
  N(t, 1, 'Nối nhà sáng chế với sáng chế của họ:', [['Giêm Oát', 'Động cơ hơi nước'], ['Các Ben', 'Ô tô'], ['A-lếch-xan-đơ Gra-ham Beo', 'Điện thoại'], ['Tô-mát Ê-đi-xơn', 'Bóng đèn sợi đốt']], 'Đây là bốn nhà sáng chế tiêu biểu trong bài.');
  T(t, 1, 'Các Ben là người được cấp bằng sáng chế ô tô.', true, 'Đúng. Các Ben (kĩ sư người Đức) được cấp bằng sáng chế ô tô năm 1886.');
  P(t, 1, 'Chọn những đức tính cần có của nhà sáng chế:', ['Kiên trì', 'Tò mò khoa học', 'Chịu khó quan sát', 'Không sợ thất bại', 'Nhanh nản chí'], [0, 1, 2, 3], 'Nhà sáng chế cần kiên trì, tò mò, chịu khó quan sát và không sợ thất bại.');
  T(t, 1, 'Sáng chế giúp đời sống con người tiện nghi hơn.', true, 'Đúng. Đó là một vai trò của sáng chế.');
  M(t, 1, 'Sáng chế ô tô được cấp bằng vào năm nào?', ['Năm 1886', 'Năm 1784', 'Năm 1876', 'Năm 1879'], 'Ô tô của Các Ben được cấp bằng năm 1886.');
  O(t, 2, 'Sắp xếp các sáng chế theo năm được cấp bằng (từ sớm đến muộn):', ['Động cơ hơi nước (1784)', 'Điện thoại (1876)', 'Bóng đèn sợi đốt (1879)', 'Ô tô (1886)'], '1784 → 1876 → 1879 → 1886.');
  P(t, 2, 'Sáng chế có những vai trò nào trong đời sống?', ['Cải tiến sản phẩm', 'Tạo ra sản phẩm mới', 'Thúc đẩy công nghệ phát triển', 'Làm đời sống kém tiện nghi'], [0, 1, 2], 'Sáng chế giúp đời sống tiện nghi hơn chứ không làm kém đi.');
  M(t, 2, 'Bóng đèn sợi đốt ra đời đã mang lại thay đổi lớn nào?', ['Con người có ánh sáng điện để sinh hoạt, làm việc vào ban đêm', 'Con người đi lại nhanh hơn bằng ô tô', 'Con người nói chuyện từ xa', 'Con người chạy máy bằng hơi nước'], 'Bóng đèn điện giúp chiếu sáng thuận tiện, an toàn hơn đèn dầu.');
  T(t, 2, 'Giêm Oát và A-lếch-xan-đơ Gra-ham Beo đều là người Xcốt-len.', true, 'Đúng theo thông tin trong bài.');
  K(t, 2, 'Điền từ: Tô-mát Ê-đi-xơn là người ___; Các Ben là kĩ sư người ___.', ['Mỹ', 'Đức'], ['Pháp', 'Anh'], 'Ê-đi-xơn là người Mỹ; Các Ben là kĩ sư người Đức.');
  M(t, 2, 'Chiếc điện thoại ra đời giúp con người:', ['Nói chuyện với nhau dù ở xa', 'Đi lại bằng xe', 'Chiếu sáng ban đêm', 'Nấu ăn nhanh hơn'], 'Điện thoại giúp liên lạc từ xa.');
  T(t, 2, 'Nhà sáng chế thường thành công ngay từ lần thử đầu tiên.', false, 'Sai. Thường phải thử nghiệm nhiều lần, rút kinh nghiệm sau mỗi lần chưa thành công.');
  M(t, 3, 'Bạn Minh làm mô hình cối xay gió nhưng cánh quạt chưa quay. Theo tinh thần của nhà sáng chế, Minh nên:', ['Tìm nguyên nhân, sửa lại và thử tiếp', 'Bỏ ngay vì quá khó', 'Đổ lỗi cho bạn', 'Vứt mô hình đi'], 'Kiên trì, không sợ thất bại là đức tính quan trọng của nhà sáng chế.');
  P(t, 3, 'Những thói quen nào giúp em rèn luyện để sau này có thể sáng chế?', ['Hay đặt câu hỏi “vì sao”, “làm thế nào”', 'Quan sát kĩ đồ vật xung quanh', 'Đọc sách, tìm hiểu khoa học', 'Ngại thử những điều mới'], [0, 1, 2], 'Tò mò, quan sát và ham học hỏi là nền tảng của sáng tạo.');
  M(t, 3, 'Quạt tích điện dùng năng lượng mặt trời là một sáng chế có lợi vì:', ['Làm mát mà không cần điện lưới, tiết kiệm và thân thiện môi trường', 'Chạy bằng than đá', 'Làm nóng căn phòng', 'Chỉ dùng được dưới nước'], 'Sáng chế giúp đời sống tiện nghi, tiết kiệm và bảo vệ môi trường.');
  T(t, 3, 'Sáng chế có thể là cải tiến một sản phẩm đã có để nó tốt hơn.', true, 'Đúng. Cải tiến sản phẩm là một vai trò của sáng chế.');
  E(t, 3, 'Viết 3 – 4 câu giới thiệu một sáng chế em biết (tên sáng chế, người sáng chế nếu biết, vai trò trong đời sống) và một đức tính của nhà sáng chế em muốn học tập.', ['Nêu đúng tên và vai trò của sáng chế', 'Nêu được một đức tính của nhà sáng chế', 'Câu văn rõ ràng, mạch lạc'], 'Gợi ý: Bóng đèn sợi đốt do Tô-mát Ê-đi-xơn sáng chế. Nhờ có đèn điện, mọi người có thể học tập, làm việc buổi tối. Em muốn học tính kiên trì của ông vì ông đã thử nghiệm rất nhiều lần.');

  // ================= CÔNG NGHỆ · Bài 3. Tìm hiểu thiết kế =================
  t = 'cn03';
  M(t, 1, 'Hoạt động nào được thực hiện đầu tiên để tạo ra một sản phẩm công nghệ?', ['Thiết kế', 'Sản xuất', 'Vận hành, sử dụng', 'Bảo dưỡng, sửa chữa'], 'Thiết kế là hoạt động đầu tiên.');
  O(t, 1, 'Sắp xếp các hoạt động liên quan đến sản phẩm công nghệ:', ['Thiết kế', 'Sản xuất', 'Vận hành, sử dụng', 'Bảo dưỡng, sửa chữa'], 'Thiết kế → sản xuất → vận hành, sử dụng → bảo dưỡng, sửa chữa.');
  M(t, 1, 'Công việc đầu tiên của thiết kế là gì?', ['Hình thành ý tưởng về sản phẩm', 'Làm sản phẩm mẫu', 'Đánh giá, hoàn thiện sản phẩm', 'Bán sản phẩm'], 'Thiết kế bắt đầu từ ý tưởng.');
  T(t, 1, 'Hoạt động thiết kế tạo nên sự khác nhau về kiểu dáng, màu sắc của các sản phẩm.', true, 'Đúng. Vì vậy cùng là đồng hồ nhưng có nhiều kiểu khác nhau.');
  M(t, 1, 'Công việc cuối cùng của thiết kế là:', ['Đánh giá và hoàn thiện sản phẩm', 'Hình thành ý tưởng', 'Vẽ phác thảo', 'Chọn vật liệu'], 'Sau khi làm mẫu, cần đánh giá và hoàn thiện sản phẩm.');
  T(t, 1, 'Làm sản phẩm mẫu là một công việc của thiết kế.', true, 'Đúng. Sản phẩm mẫu giúp kiểm tra ý tưởng có làm được không.');
  P(t, 1, 'Chọn TẤT CẢ các công việc chính của thiết kế:', ['Hình thành ý tưởng', 'Vẽ phác thảo, chọn vật liệu, dụng cụ', 'Làm sản phẩm mẫu', 'Đánh giá và hoàn thiện', 'Vứt bỏ sản phẩm'], [0, 1, 2, 3], 'Thiết kế gồm 4 công việc chính.');
  M(t, 1, 'Sửa chiếc xe đạp bị hỏng phanh thuộc hoạt động nào?', ['Bảo dưỡng, sửa chữa', 'Thiết kế', 'Sản xuất', 'Hình thành ý tưởng'], 'Sửa đồ dùng bị hỏng là bảo dưỡng, sửa chữa.');
  O(t, 2, 'Sắp xếp các công việc chính của thiết kế theo thứ tự hợp lí:', ['Hình thành ý tưởng về sản phẩm', 'Vẽ phác thảo và lựa chọn vật liệu, dụng cụ', 'Làm sản phẩm mẫu', 'Đánh giá và hoàn thiện sản phẩm'], 'Ý tưởng → phác thảo, chọn vật liệu → làm mẫu → đánh giá, hoàn thiện.');
  N(t, 2, 'Nối việc làm với hoạt động tương ứng:', [['Vẽ kiểu dáng chiếc hộp bút', 'Thiết kế'], ['Nhà máy làm ra hàng nghìn hộp bút', 'Sản xuất'], ['Em dùng hộp bút để đựng bút', 'Vận hành, sử dụng'], ['Dán lại nắp hộp bị bong', 'Bảo dưỡng, sửa chữa']], 'Mỗi việc làm thuộc một hoạt động khác nhau.');
  K(t, 2, 'Điền từ: Sau khi vẽ phác thảo và chọn vật liệu, em làm ___; cuối cùng ___ và hoàn thiện sản phẩm.', ['sản phẩm mẫu', 'đánh giá'], ['quảng cáo', 'vứt bỏ'], 'Hai công việc cuối của thiết kế là làm mẫu và đánh giá, hoàn thiện.');
  T(t, 2, 'Có thể sản xuất hàng loạt sản phẩm trước rồi mới thiết kế.', false, 'Sai. Phải thiết kế trước thì mới biết sản xuất như thế nào.');
  M(t, 2, 'Vì sao cần làm sản phẩm mẫu trước khi hoàn thiện?', ['Để kiểm tra và phát hiện điểm cần sửa', 'Để bán ngay', 'Để khỏi phải vẽ phác thảo', 'Để tốn thêm vật liệu'], 'Sản phẩm mẫu giúp đánh giá xem ý tưởng có tốt không, cần sửa gì.');
  M(t, 2, 'Khi vẽ phác thảo hộp đựng đồ dùng học tập, em cần chọn thêm điều gì?', ['Vật liệu và dụng cụ phù hợp', 'Giá bán', 'Tên cửa hàng', 'Ngày khai giảng'], 'Bước vẽ phác thảo đi kèm lựa chọn vật liệu, dụng cụ.');
  T(t, 2, 'Hai chiếc đồng hồ có cùng chức năng xem giờ nhưng có thể khác nhau về kiểu dáng, màu sắc.', true, 'Đúng. Đó là kết quả của các bản thiết kế khác nhau.');
  M(t, 3, 'Em thiết kế hộp bút bằng bìa. Dùng thử thấy nắp hay bị bung. Em đang ở bước nào và nên làm gì?', ['Bước đánh giá – sửa lại nắp cho chắc rồi hoàn thiện', 'Bước hình thành ý tưởng – bỏ hộp', 'Bước sản xuất – làm thêm 100 hộp', 'Bước sử dụng – không cần sửa'], 'Đánh giá giúp phát hiện lỗi để hoàn thiện sản phẩm.');
  P(t, 3, 'Thiết kế một chiếc giá để sách nhỏ, những việc nào hợp lí?', ['Nghĩ xem giá cần để bao nhiêu quyển sách', 'Vẽ phác thảo và đo kích thước', 'Chọn vật liệu như bìa cứng, que kem', 'Làm luôn mà không cần ý tưởng'], [0, 1, 2], 'Làm theo các bước giúp sản phẩm đúng ý và chắc chắn hơn.');
  M(t, 3, 'Vì sao nói thiết kế rất quan trọng?', ['Vì thiết kế quyết định sản phẩm sẽ trông thế nào, làm từ gì và có dùng tốt không', 'Vì thiết kế không cần suy nghĩ', 'Vì thiết kế làm sản phẩm đắt hơn', 'Vì thiết kế là bước cuối cùng'], 'Thiết kế là bước đầu tiên, định hướng cho cả quá trình làm sản phẩm.');
  T(t, 3, 'Sau khi đánh giá sản phẩm mẫu, có thể quay lại sửa ý tưởng hoặc bản phác thảo cho tốt hơn.', true, 'Đúng. Thiết kế thường phải điều chỉnh nhiều lần.');
  E(t, 3, 'Em hãy trình bày ý tưởng thiết kế một sản phẩm em thích (ví dụ hộp đựng bút, giá sách nhỏ…): sản phẩm dùng để làm gì, hình dạng thế nào, làm bằng vật liệu gì. Có thể vẽ phác thảo kèm theo.', ['Nêu rõ tên và công dụng của sản phẩm', 'Mô tả hình dạng/kích thước hoặc có hình vẽ phác thảo', 'Nêu vật liệu, dụng cụ phù hợp'], 'Gợi ý: Em thiết kế hộp đựng bút bằng vải có 2 ngăn: một ngăn đựng bút, một ngăn đựng thước. Hộp hình chữ nhật, có khóa kéo. Em dùng vải, kim chỉ, kéo.');

  // ================= CÔNG NGHỆ · Bài 5. Sử dụng điện thoại =================
  t = 'cn05';
  M(t, 1, 'Khi có cháy, em gọi số điện thoại nào?', ['114', '113', '115', '111'], '114 là số gọi cứu hỏa.');
  M(t, 1, 'Khi có người bị tai nạn cần cấp cứu, em gọi số nào?', ['115', '114', '113', '112'], '115 là số cấp cứu y tế.');
  M(t, 1, 'Số điện thoại 113 dùng để báo cho:', ['Công an khi có mất trật tự, an ninh', 'Cứu hỏa', 'Cấp cứu y tế', 'Hỏi giờ'], '113 là số gọi công an.');
  N(t, 1, 'Nối số khẩn cấp với tình huống:', [['111', 'Trẻ em bị bạo hành, nghi bị bắt cóc'], ['112', 'Tìm kiếm, cứu nạn (chìm tàu…)'], ['113', 'Mất trật tự, an ninh'], ['114', 'Có cháy'], ['115', 'Cấp cứu y tế']], 'Ghi nhớ: 111 trẻ em · 112 cứu nạn · 113 công an · 114 cứu hỏa · 115 cấp cứu.');
  P(t, 1, 'Điện thoại có những tác dụng nào?', ['Liên lạc', 'Hỗ trợ học tập', 'Giải trí như nghe nhạc', 'Nấu cơm'], [0, 1, 2], 'Điện thoại dùng để liên lạc, học tập, giải trí.');
  P(t, 1, 'Chọn các bộ phận của điện thoại di động:', ['Màn hình', 'Loa', 'Camera', 'Cổng cắm sạc', 'Ống khói'], [0, 1, 2, 3], 'Điện thoại di động có màn hình, loa, camera, nút âm lượng, cổng cắm nguồn…');
  T(t, 1, 'Khi bật chế độ máy bay, điện thoại vẫn gọi điện bình thường.', false, 'Sai. Chế độ máy bay tắt sóng điện thoại nên không gọi được.');
  T(t, 1, 'Em nên ghi nhớ số điện thoại của bố mẹ, người thân.', true, 'Đúng. Để liên lạc được khi cần, kể cả khi không có điện thoại của mình.');
  M(t, 2, 'Trường hợp nào điện thoại có thể gọi được bình thường?', ['Máy có sóng tốt, không bật chế độ máy bay', 'Máy đang bật chế độ máy bay', 'Máy mất sóng hoàn toàn', 'Máy đã hết pin và tắt nguồn'], 'Cần có sóng điện thoại và tắt chế độ máy bay.');
  M(t, 2, 'Khi bắt đầu một cuộc gọi, cách nói nào lịch sự nhất?', ['“Cháu chào bác ạ, cháu là Hạ, bạn của Lan. Cháu xin gặp Lan ạ.”', '“Lan đâu?”', '“Alô, ai đấy?” rồi im lặng', '“Gọi Lan ra đây!”'], 'Cần chào hỏi, xưng tên, nêu mục đích cuộc gọi.');
  P(t, 2, 'Những quy tắc giao tiếp nào cần nhớ khi gọi điện?', ['Chào hỏi, xưng tên, nêu mục đích', 'Giọng nói từ tốn, vừa phải', 'Thân thiện, lịch sự', 'Đang nói thì tắt máy đột ngột'], [0, 1, 2], 'Không nên kết thúc cuộc gọi đột ngột.');
  M(t, 2, 'Có người gọi đến tìm mẹ nhưng mẹ đi vắng. Em nên:', ['Lễ phép hỏi tên, số điện thoại hoặc lời nhắn, rồi chuyển lại cho mẹ', 'Tắt máy ngay', 'Nói “không biết” rồi cúp máy', 'Đọc mật khẩu nhà cho người lạ'], 'Lịch sự ghi lời nhắn hoặc mời gọi lại sau; không cung cấp thông tin riêng tư cho người lạ.');
  T(t, 2, 'Trước khi gọi để hỏi việc gì, em nên chuẩn bị trước nội dung để nói ngắn gọn, đúng trọng tâm.', true, 'Đúng. Như vậy cuộc gọi hiệu quả và tiết kiệm.');
  N(t, 2, 'Nối biểu tượng/trạng thái với ý nghĩa:', [['Hình cục pin gần cạn', 'Pin yếu'], ['Hình máy bay', 'Chế độ máy bay'], ['Các vạch sóng', 'Mức sóng điện thoại'], ['Hình quạt sóng wifi', 'Mức sóng wifi']], 'Quan sát biểu tượng giúp biết tình trạng của máy.');
  M(t, 2, 'Bạn nhỏ bị một người lạ đe dọa, nghi có người định bắt cóc. Số nào có thể gọi để được giúp đỡ?', ['111', '114', '115', '1080'], '111 là tổng đài bảo vệ trẻ em; cũng có thể gọi 113 báo công an.');
  M(t, 3, 'Thấy nhà bên cạnh bốc khói, lửa cháy to. Việc làm đúng nhất là:', ['Tránh xa nơi cháy, báo người lớn và gọi 114, nói rõ địa chỉ', 'Chạy vào nhà cháy lấy đồ', 'Đứng xem rồi quay video', 'Gọi 115 hỏi đường'], 'Giữ an toàn cho bản thân, báo người lớn và gọi 114.');
  P(t, 3, 'Những việc nào là dùng điện thoại an toàn, tiết kiệm?', ['Tắt ứng dụng, tắt màn hình khi không dùng', 'Không để điện thoại gần nước hoặc nơi quá nóng', 'Dùng vừa phải, giữ khoảng cách mắt', 'Vừa đi qua đường vừa chơi điện thoại'], [0, 1, 2], 'Vừa đi đường vừa dùng điện thoại rất nguy hiểm.');
  T(t, 3, 'Gọi điện trêu đùa vào các số khẩn cấp (113, 114, 115) là việc làm sai.', true, 'Đúng. Gọi trêu làm mất thời gian của lực lượng cứu hộ, ảnh hưởng người đang cần giúp đỡ thật.');
  M(t, 3, 'Bạn Hà gọi cho ông bà nhưng thấy biểu tượng máy bay trên màn hình. Hà nên làm gì?', ['Tắt chế độ máy bay rồi gọi lại', 'Bật thêm wifi rồi gọi', 'Tắt nguồn máy', 'Chờ đến hôm sau'], 'Chế độ máy bay chặn sóng điện thoại; tắt đi là gọi được.');
  E(t, 3, 'Đóng vai và viết lại đoạn hội thoại ngắn (4 – 6 câu) khi em gọi điện hỏi bạn bài tập về nhà, thể hiện cách giao tiếp lịch sự qua điện thoại.', ['Có lời chào và xưng tên', 'Nêu rõ mục đích cuộc gọi, nói ngắn gọn', 'Có lời cảm ơn, chào khi kết thúc'], 'Gợi ý: “Cháu chào cô ạ, cháu là Hạ, bạn cùng lớp của Mai. Cô cho cháu gặp Mai với ạ.” – “Mai ơi, bài Toán về nhà làm những bài nào vậy?” – “Cảm ơn Mai nhé! Chào Mai, tớ cúp máy đây.”');

  // ================= CÔNG NGHỆ · Bài 6. Sử dụng tủ lạnh =================
  t = 'cn06';
  M(t, 1, 'Tác dụng chính của tủ lạnh là:', ['Bảo quản thực phẩm ở nhiệt độ thấp, kéo dài thời gian sử dụng', 'Nấu chín thức ăn', 'Làm nóng nước', 'Phơi khô quần áo'], 'Tủ lạnh giữ thực phẩm ở nhiệt độ thấp để lâu hỏng hơn.');
  M(t, 1, 'Khoang nào của tủ lạnh dùng để làm đá?', ['Khoang cấp đông', 'Khoang làm lạnh', 'Ngăn rau', 'Cánh cửa tủ'], 'Khoang cấp đông dùng để làm đá và bảo quản đông lạnh.');
  N(t, 1, 'Nối khoang tủ lạnh với vai trò:', [['Khoang cấp đông', 'Làm đá, bảo quản đông lạnh thực phẩm'], ['Khoang làm lạnh', 'Bảo quản lạnh thực phẩm']], 'Hai khoang chính của tủ lạnh có vai trò khác nhau.');
  T(t, 1, 'Thức ăn còn nóng nên cho ngay vào tủ lạnh.', false, 'Sai. Cần để thức ăn nguội rồi mới cho vào tủ.');
  T(t, 1, 'Thực phẩm cho vào tủ lạnh nên được bọc kín hoặc đựng trong hộp.', true, 'Đúng. Giúp tránh vi khuẩn, giữ mùi vị, không ám mùi sang đồ khác.');
  M(t, 1, 'Với phương pháp làm lạnh (khoảng 1°C – 7°C), thịt, cá giữ được khoảng:', ['3 – 5 ngày', 'Vài tháng', 'Vài giờ', 'Vài năm'], 'Làm lạnh giữ thịt, cá khoảng 3 – 5 ngày.');
  M(t, 1, 'Đông lạnh (dưới 0°C) giữ được thịt, cá trong khoảng:', ['Vài tuần đến vài tháng', '1 ngày', '3 giờ', 'Mãi mãi'], 'Đông lạnh giữ được lâu hơn nhiều so với làm lạnh.');
  P(t, 1, 'Chọn những thực phẩm thường để ở khoang làm lạnh:', ['Rau, quả', 'Sữa, đồ uống', 'Trứng', 'Đá viên'], [0, 1, 2], 'Đá viên được làm trong khoang cấp đông.');
  M(t, 2, 'Mẹ mua thịt về, khoảng hai tuần sau mới nấu. Nên cất ở đâu?', ['Bọc kín, để khoang cấp đông', 'Để ngoài bếp', 'Để khoang làm lạnh không bọc', 'Ngâm trong nước'], 'Cần để lâu thì đông lạnh ở khoang cấp đông.');
  N(t, 2, 'Nối biểu hiện bất thường với cách xử lí:', [['Tủ bốc mùi', 'Bỏ đồ hỏng, lau tủ, khử mùi'], ['Ngăn đông đóng đá dày', 'Tắt tủ, chờ đá tan, lau sạch'], ['Tủ chảy nước ra ngoài', 'Kiểm tra ống thoát nước, gọi thợ nếu cần'], ['Tủ kêu to bất thường', 'Kiểm tra cửa tủ, vật cản, gọi thợ nếu cần']], 'Gặp bất thường, con báo người lớn để cùng xử lí.');
  P(t, 2, 'Những cách sắp xếp nào là ĐÚNG?', ['Xếp thực phẩm theo nhóm, gọn gàng', 'Bọc kín hoặc dùng hộp đựng', 'Không nhồi nhét quá nhiều', 'Để thức ăn nóng vào ngay'], [0, 1, 2], 'Thức ăn nóng cần để nguội trước khi cho vào tủ.');
  K(t, 2, 'Điền từ: Có thể đặt vỏ ___ hoặc bã ___ trong tủ lạnh để khử mùi.', ['cam', 'cà phê'], ['xà phòng', 'nhựa'], 'Chanh, vỏ cam quýt, bã cà phê giúp khử mùi hôi.');
  T(t, 2, 'Nên lau tủ lạnh định kì bằng nước ấm pha xà phòng nhẹ hoặc giấm.', true, 'Đúng. Hạn chế dùng chất tẩy rửa mạnh.');
  M(t, 2, 'Vì sao không nên nhồi quá nhiều thực phẩm vào tủ lạnh?', ['Hơi lạnh khó lưu thông, thực phẩm nhanh hỏng và khó tìm', 'Vì tủ sẽ nóng lên mãi', 'Vì thực phẩm sẽ biến mất', 'Vì tủ sẽ tự tắt vĩnh viễn'], 'Xếp gọn gàng giúp tủ làm lạnh đều và dễ lấy đồ.');
  T(t, 2, 'Trước khi dùng thực phẩm trong tủ, cần kiểm tra hạn sử dụng.', true, 'Đúng. Dùng thực phẩm trước ngày hết hạn để đảm bảo an toàn.');
  M(t, 3, 'Mở tủ lạnh thấy có mùi hôi và một hộp canh đã hỏng. Em nên làm gì đầu tiên?', ['Báo mẹ, bỏ hộp canh hỏng ra khỏi tủ', 'Đóng tủ lại và quên đi', 'Xịt nước hoa vào tủ', 'Ăn thử xem còn ngon không'], 'Phải bỏ thức ăn hỏng trước, rồi vệ sinh và khử mùi.');
  M(t, 3, 'Ngăn đông bị đóng một lớp đá rất dày. Cách xử lí an toàn là:', ['Tắt tủ, chờ đá tan, dùng khay hứng nước rồi lau sạch', 'Dùng dao nhọn đục đá', 'Đổ nước sôi vào ngăn đông', 'Để nguyên, không cần xử lí'], 'Dùng vật nhọn có thể làm thủng, hỏng tủ; nên tắt tủ cho đá tan tự nhiên.');
  P(t, 3, 'Gia đình em muốn dùng tủ lạnh tiết kiệm điện. Việc nào phù hợp?', ['Đóng cửa tủ ngay sau khi lấy đồ', 'Để thức ăn nguội rồi mới cho vào', 'Không mở tủ quá nhiều lần không cần thiết', 'Mở cửa tủ thật lâu để chọn đồ'], [0, 1, 2], 'Mở tủ lâu làm hơi lạnh thoát ra, tủ phải chạy nhiều hơn, tốn điện.');
  T(t, 3, 'Khi tủ lạnh chảy nước hoặc kêu to mãi không hết, cần nhờ người lớn gọi thợ sửa chữa.', true, 'Đúng. Không tự ý tháo, sửa tủ lạnh.');
  E(t, 3, 'Viết 4 – 5 câu chia sẻ với người thân về cách sắp xếp, bảo quản thực phẩm trong tủ lạnh đúng cách, an toàn.', ['Nêu được cách sắp xếp (theo nhóm, đúng khoang)', 'Nêu được cách bảo quản (bọc kín, để nguội, kiểm tra hạn dùng)', 'Có ý vệ sinh tủ định kì'], 'Gợi ý: Thịt, cá để lâu thì bọc kín cho vào ngăn đông. Rau, quả, sữa để ở ngăn mát. Thức ăn phải để nguội và đựng trong hộp có nắp. Nhà mình nên kiểm tra hạn dùng và lau tủ thường xuyên.');

  MH.bankKhac = Q;
})();
