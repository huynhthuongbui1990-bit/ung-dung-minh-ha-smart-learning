// Bài học Khoa học, Lịch sử – Địa lí, Công nghệ lớp 5 – bộ sách "Kết nối tri thức với cuộc sống" (HK I).
// Chỉ gồm các bài cô giáo giao ôn: KH Bài 1, 9, 11, 14 · LS–ĐL Bài 2, 3, 8, 10 · CN Bài 2, 3, 5, 6.
// Tên bài đã đối chiếu mục lục SGK. Nội dung là phần TÓM TẮT do ứng dụng biên soạn lại bằng lời văn riêng,
// dựa trên kiến thức của bài (đối chiếu loigiaihay.com và vietjack.com). Không chép nguyên văn hay hình ảnh SGK.
// Khi học, mẹ và con nên mở SGK (bản in hoặc bản điện tử chính thức của NXB Giáo dục Việt Nam) để đối chiếu.
window.MH = window.MH || {};
(function () {
  const NXB = { n: 'SGK điện tử chính thức – Hành trang số (NXB Giáo dục Việt Nam)', u: 'https://hanhtrangso.nxbgd.vn/' };
  const LGH = (p) => ({ n: 'Tham khảo đối chiếu: Loigiaihay', u: 'https://loigiaihay.com' + p });
  const VJ = (p) => ({ n: 'Tham khảo đối chiếu: VietJack', u: 'https://vietjack.com/' + p });
  const ul = (a) => '<ul>' + a.map(x => `<li>${x}</li>`).join('') + '</ul>';

  MH.lessonsKhac = [
    // ======================= KHOA HỌC =======================
    {
      id: 'kh01', s: 'kh', slot: 1, icon: '🌱', pages: 'trang 5–8',
      title: 'Bài 1. Thành phần và vai trò của đất đối với cây trồng',
      explore: `<p><b>Đất gồm những gì?</b></p>${ul(['<b>Chất khoáng</b> – chiếm nhiều nhất', '<b>Mùn</b>', '<b>Nước</b>', '<b>Không khí</b>', 'và một số thành phần khác'])}
        <p>🔬 <b>Thí nghiệm:</b> thả đất vào cốc nước thấy có bọt khí nổi lên → trong đất có <b>không khí</b>. Đun nóng đất trong ống nghiệm thấy hơi nước bám phía trên → trong đất có <b>nước</b>.</p>
        <p><b>Vai trò của đất với cây trồng:</b></p>${ul(['Giữ cho cây <b>đứng vững</b> (rễ cây bám sâu vào đất)', 'Cung cấp <b>chất dinh dưỡng</b> (chất khoáng, mùn), <b>nước</b> và <b>không khí</b> để cây sống và phát triển'])}
        <p>🌽 Ở vùng cao nguyên đá, ngô được trồng trong <b>khe đá</b> vì trong khe có đất.</p>
        <p><b>Việc làm giúp đất “làm việc” tốt hơn:</b> cày, xới đất (đất tơi xốp, thoáng khí, diệt bớt cỏ dại); vun đất vào gốc (cây đứng vững, giữ ẩm, rễ phát triển); bón phân hữu cơ (tăng chất dinh dưỡng).</p>`,
      remember: { keys: ['Chất khoáng nhiều nhất', 'Mùn, nước, không khí', 'Giữ cây đứng vững', 'Cung cấp dinh dưỡng, nước, không khí', 'Xới đất – vun gốc – bón phân'], map: ['Đất trồng', ['Thành phần: khoáng, mùn, nước, không khí', 'Vai trò: giữ cây, nuôi cây', 'Chăm đất: xới, vun, bón phân']] },
      examples: [
        { q: 'Vì sao cây ngô trên cao nguyên đá chỉ mọc được trong khe đá?', steps: ['Cây cần đất để bám rễ và lấy nước, chất khoáng.', 'Mặt đá không có đất, còn khe đá có đất.'], a: 'Vì trong khe đá có đất giữ cây và nuôi cây.' },
        { q: 'Xới đất quanh gốc cây có tác dụng gì?', steps: ['Đất tơi xốp, thoáng khí → rễ dễ phát triển, dễ hút nước và chất khoáng.', 'Diệt bớt cỏ dại → cây ít bị tranh chất dinh dưỡng.'], a: 'Giúp cây lớn nhanh, khỏe hơn.' }],
      cards: [['Thành phần chiếm nhiều nhất trong đất', 'Chất khoáng'], ['4 thành phần chính của đất', 'Chất khoáng, mùn, nước, không khí'], ['Đất giúp cây những gì?', 'Đứng vững; có chất dinh dưỡng, nước, không khí'], ['Vun đất vào gốc cây để làm gì?', 'Cây đứng vững, giữ ẩm, rễ phát triển tốt'], ['Bón phân hữu cơ để làm gì?', 'Tăng chất dinh dưỡng cho đất, cây phát triển hơn']],
      src: [NXB, LGH('/giai-bai-1-sgk-khoa-hoc-5-ket-noi-tri-thuc-a167124.html'), VJ('khoa-hoc-5-kn/bai-1-thanh-phan-va-vai-tro-cua-dat-doi-voi-cay-trong.jsp')],
    },
    {
      id: 'kh09', s: 'kh', slot: 9, icon: '💡', pages: 'trang 34–36',
      title: 'Bài 9. Mạch điện đơn giản. Vật dẫn điện và vật cách điện',
      explore: `<p><b>Mạch điện thắp sáng đơn giản</b> gồm: <b>pin</b> (nguồn điện), <b>bóng đèn</b>, <b>công tắc</b> (khóa K), nối với nhau bằng <b>dây dẫn điện</b>.</p>
        ${ul(['Công tắc <b>đóng</b> → mạch <b>kín</b> → có dòng điện chạy qua → đèn <b>sáng</b>.', 'Công tắc <b>mở</b> hoặc có chỗ dây bị tuột → mạch <b>hở</b> → đèn <b>không sáng</b>.'])}
        <p>🔦 Đèn pin cũng có các bộ phận: pin, bóng đèn, công tắc, dây dẫn.</p>
        <p><b>Thử vật dẫn điện:</b> kẹp vật vào chỗ hở của mạch rồi đóng công tắc. Đèn sáng → vật <b>dẫn điện</b>; đèn không sáng → vật <b>cách điện</b>.</p>
        ${ul(['<b>Vật dẫn điện:</b> đồng, sắt, thiếc… (kim loại) → làm lõi dây điện, chân phích cắm, dây tóc bóng đèn.', '<b>Vật cách điện:</b> nhựa, cao su, thủy tinh, da, gỗ khô, bìa… → làm vỏ bọc dây điện, vỏ phích cắm, vỏ đồ dùng điện.'])}
        <p>⚠️ Phần cần cho điện chạy qua làm bằng vật dẫn điện; phần tay người chạm vào làm bằng vật cách điện để <b>tránh bị điện giật</b>.</p>`,
      visual: `<svg viewBox="0 0 320 150" class="fig" role="img" aria-label="Sơ đồ mạch điện: pin, công tắc, bóng đèn nối bằng dây dẫn thành mạch kín"><g fill="none" stroke="#6b5b95" stroke-width="3"><path d="M40 40 H140 M180 40 H280 V110 H200 M120 110 H40 V40"/></g><rect x="120" y="98" width="80" height="24" rx="6" fill="#bfe3d0" stroke="#6b5b95" stroke-width="2"/><text x="160" y="115" text-anchor="middle" font-size="13">Pin</text><circle cx="280" cy="75" r="16" fill="#fde68a" stroke="#6b5b95" stroke-width="2"/><text x="280" y="80" text-anchor="middle" font-size="14">💡</text><circle cx="140" cy="40" r="4" fill="#6b5b95"/><circle cx="180" cy="40" r="4" fill="#6b5b95"/><path d="M140 40 L178 38" stroke="#e86a9c" stroke-width="4"/><text x="160" y="28" text-anchor="middle" font-size="12">Công tắc (đóng)</text><text x="160" y="145" text-anchor="middle" font-size="12">Mạch kín → đèn sáng</text></svg>`,
      remember: { keys: ['Pin – bóng đèn – công tắc – dây dẫn', 'Mạch kín: đèn sáng', 'Mạch hở: đèn tắt', 'Kim loại dẫn điện', 'Nhựa, cao su, thủy tinh cách điện'], map: ['Mạch điện', ['Bộ phận: pin, đèn, công tắc, dây', 'Kín → sáng · Hở → tắt', 'Dẫn điện: kim loại', 'Cách điện: nhựa, cao su, thủy tinh, gỗ']] },
      examples: [
        { q: 'Mắc mạch điện xong nhưng đèn không sáng. Em kiểm tra những gì?', steps: ['Công tắc đã đóng chưa?', 'Các đầu dây đã nối chặt vào pin, bóng đèn chưa (mạch có bị hở không)?', 'Pin còn điện không, bóng đèn có hỏng không?'], a: 'Tìm chỗ làm mạch bị hở rồi nối lại cho mạch kín.' },
        { q: 'Vì sao dây điện có lõi bằng đồng nhưng bên ngoài bọc nhựa?', steps: ['Lõi đồng dẫn điện để điện chạy tới đồ dùng.', 'Vỏ nhựa cách điện, giúp người cầm không bị điện giật.'], a: 'Để vừa dẫn được điện vừa an toàn.' }],
      cards: [['4 bộ phận của mạch điện thắp sáng đơn giản', 'Pin, bóng đèn, công tắc, dây dẫn điện'], ['Khi nào đèn sáng?', 'Khi mạch điện kín (công tắc đóng)'], ['Vật dẫn điện – ví dụ', 'Đồng, sắt, thiếc (kim loại)'], ['Vật cách điện – ví dụ', 'Nhựa, cao su, thủy tinh, gỗ khô, bìa'], ['Vì sao vỏ phích cắm làm bằng nhựa?', 'Nhựa cách điện, giúp tránh bị điện giật']],
      src: [NXB, LGH('/giai-bai-9-sgk-khoa-hoc-5-ket-noi-tri-thuc-a169616.html'), VJ('khoa-hoc-5-kn/bai-9-mach-dien-don-gian-vat-dan-dien-va-vat-cach-dien.jsp')],
    },
    {
      id: 'kh11', s: 'kh', slot: 11, icon: '🌬️', pages: 'trang 42–45',
      title: 'Bài 11. Sử dụng năng lượng mặt trời, năng lượng gió, năng lượng nước chảy',
      explore: `<p>☀️ <b>Năng lượng mặt trời</b> cần cho sự sống của mọi sinh vật. Con người dùng để: phơi quần áo, phơi lúa, làm muối, làm nóng nước, sưởi ấm, chiếu sáng…</p>
        <p>Tấm <b>pin mặt trời</b> biến năng lượng mặt trời thành <b>điện</b> để thắp đèn, chạy máy bơm nước, camera… → giúp tiết kiệm tiền điện.</p>
        <p>🌬️ <b>Năng lượng gió:</b> đẩy thuyền buồm, rê thóc (thổi bay bụi, hạt lép), thả diều, làm khô quần áo, làm quay tua-bin <b>phát điện gió</b>.</p>
        <p>💧 <b>Năng lượng nước chảy:</b> làm quay bánh xe nước (guồng nước) đưa nước lên cao, chở bè gỗ, hàng hóa xuôi dòng, làm quay tua-bin ở <b>nhà máy thủy điện</b>.</p>
        <p>⛵ Thuyền buồm đi <b>ngược chiều gió</b> thì phải hạ buồm để buồm không bị gió cản lại.</p>`,
      remember: { keys: ['Mặt trời: phơi, làm muối, đun nước, pin mặt trời', 'Gió: thuyền buồm, rê thóc, điện gió', 'Nước chảy: guồng nước, bè gỗ, thủy điện', 'Ngược gió thì hạ buồm'], map: ['Năng lượng từ thiên nhiên', ['Mặt trời → nhiệt, ánh sáng, điện', 'Gió → chuyển động, điện gió', 'Nước chảy → guồng nước, thủy điện']] },
      examples: [
        { q: 'Bè gỗ trôi được trên sông nhờ nguồn năng lượng nào?', steps: ['Dòng nước chảy đẩy bè trôi xuôi dòng – đây là nguồn chính.', 'Gió cũng có thể góp phần đẩy bè.'], a: 'Chủ yếu nhờ năng lượng nước chảy (gió góp thêm).' },
        { q: 'Dùng điện từ pin mặt trời có lợi gì?', steps: ['Ánh nắng có sẵn, dùng không mất tiền.', 'Gia đình bớt dùng điện lưới → tiết kiệm tiền điện.'], a: 'Tiết kiệm chi phí, tận dụng nguồn năng lượng sẵn có.' }],
      cards: [['Năng lượng mặt trời dùng để…', 'Phơi lúa, phơi quần áo, làm muối, đun nóng nước, tạo điện'], ['Năng lượng gió dùng để…', 'Đẩy thuyền buồm, rê thóc, thả diều, phát điện gió'], ['Năng lượng nước chảy dùng để…', 'Quay guồng nước, chở bè gỗ, phát thủy điện'], ['Thuyền buồm đi ngược gió thì làm gì?', 'Hạ buồm xuống để không bị gió cản'], ['Pin mặt trời biến ánh nắng thành…', 'Điện']],
      src: [NXB, LGH('/giai-bai-11-sgk-khoa-hoc-5-ket-noi-tri-thuc-a169647.html'), VJ('khoa-hoc-5-kn/bai-11-su-dung-nang-luong-mat-troi-nang-luong-gio-nang-luong-nuoc.jsp')],
    },
    {
      id: 'kh14', s: 'kh', slot: 14, icon: '🌿', pages: 'trang 52–54',
      title: 'Bài 14. Sự phát triển của cây con',
      explore: `<p>🌰 <b>Cây con mọc lên từ hạt</b> (ngô, lúa, đậu, đu đủ, mít, nhãn…).</p>
        ${ul(['Hạt (ví dụ hạt đậu) gồm: <b>vỏ hạt</b>, <b>phôi</b>, <b>chất dinh dưỡng dự trữ</b>.', '<b>Phôi</b> là bộ phận sẽ mọc thành cây con.', 'Các giai đoạn: <b>nảy mầm → cây con → cây trưởng thành</b> (ra hoa, tạo quả).', 'Khi nảy mầm: <b>rễ mầm</b> đâm xuống đất, <b>chồi mầm</b> vươn lên cao.'])}
        <p>🥔 <b>Cây con mọc lên từ bộ phận của cây mẹ</b>: từ <b>rễ</b>, <b>thân</b> hoặc <b>lá</b>.</p>
        ${ul(['Cây dâu tây: cây con mọc từ <b>thân</b> cây mẹ – nảy chồi → cây con → cây trưởng thành.', 'Cây khoai tây: mọc lên từ <b>củ</b>; chồi và rễ mới mọc ra, cây lớn lên, ra hoa và tạo nhiều củ.', 'Cây mía: trồng bằng đoạn <b>thân</b>.'])}`,
      remember: { keys: ['Vỏ hạt – phôi – chất dinh dưỡng dự trữ', 'Phôi mọc thành cây', 'Nảy mầm → cây con → cây trưởng thành', 'Mọc từ rễ, thân, lá của cây mẹ'], map: ['Cây con mọc lên từ…', ['Hạt: phôi nảy mầm', 'Thân: dâu tây, mía', 'Củ: khoai tây', 'Rễ, lá của cây mẹ']] },
      examples: [
        { q: 'Kể các giai đoạn phát triển của cây đậu mọc lên từ hạt.', steps: ['Hạt nảy mầm: rễ mầm đâm xuống, chồi mầm vươn lên.', 'Cây con ra thêm lá, rễ mới.', 'Cây trưởng thành ra hoa, tạo quả.'], a: 'Nảy mầm → cây con → cây trưởng thành.' },
        { q: 'Cây khoai tây có thể mọc lên từ bộ phận nào?', steps: ['Đặt củ khoai tây xuống đất ẩm.', 'Từ củ mọc ra chồi và rễ mới.'], a: 'Từ củ khoai tây.' }],
      cards: [['Hạt đậu gồm những bộ phận nào?', 'Vỏ hạt, phôi, chất dinh dưỡng dự trữ'], ['Bộ phận nào của hạt mọc thành cây?', 'Phôi'], ['3 giai đoạn của cây mọc từ hạt', 'Nảy mầm → cây con → cây trưởng thành'], ['Cây dâu tây con mọc lên từ đâu?', 'Từ thân cây mẹ'], ['Cây khoai tây mọc lên từ đâu?', 'Từ củ']],
      src: [NXB, LGH('/giai-bai-14-sgk-khoa-hoc-5-ket-noi-tri-thuc-a169687.html'), VJ('khoa-hoc-5-kn/bai-14-su-phat-trien-cua-cay-con.jsp')],
    },

    // ======================= LỊCH SỬ – ĐỊA LÍ =======================
    {
      id: 'ls02', s: 'lsdl', slot: 2, icon: '⛰️', pages: 'trang 9–15',
      title: 'Bài 2. Thiên nhiên Việt Nam',
      explore: `<p>⛰️ <b>Địa hình:</b> trên đất liền, <b>đồi núi chiếm 3/4</b> diện tích, chủ yếu là đồi núi thấp; các dãy núi có hai hướng chính: <b>tây bắc – đông nam</b> và <b>vòng cung</b>. <b>Đồng bằng chiếm 1/4</b>, thấp và khá bằng phẳng.</p>
        <p>⛏️ <b>Khoáng sản:</b> than, dầu mỏ, khí tự nhiên, sắt, đồng, bô-xít, a-pa-tít… → nguyên liệu, nhiên liệu cho công nghiệp và để xuất khẩu.</p>
        <p>🌦️ <b>Khí hậu nhiệt đới ẩm gió mùa:</b> nhiệt độ trung bình năm trên 20°C (trừ vùng núi cao), mưa nhiều (khoảng 1 500 – 2 000 mm/năm), hai mùa gió chính. Dãy <b>Bạch Mã</b> là ranh giới khí hậu: <b>miền Bắc</b> có mùa hạ nóng, mưa nhiều và mùa đông lạnh; <b>miền Nam</b> nóng quanh năm, có mùa mưa và mùa khô.</p>
        <p>➕ Thuận lợi: cây trồng phát triển quanh năm, nông sản đa dạng. ➖ Khó khăn: bão, lũ lụt, hạn hán.</p>
        <p>🏞️ <b>Sông, hồ:</b> nhiều sông, chủ yếu sông nhỏ; sông lớn như sông Hồng, sông Cửu Long; nước sông thay đổi theo mùa (mùa lũ, mùa cạn). Có hồ tự nhiên (như hồ Ba Bể) và hồ nhân tạo. Sông hồ cung cấp nước, thủy sản, giao thông, du lịch, thủy điện.</p>
        <p>🌾 <b>Đất:</b> đất <b>phe-ra-lít</b> ở vùng đồi núi (chua, nghèo mùn – hợp trồng rừng, cây công nghiệp, cây ăn quả); đất <b>phù sa</b> ở đồng bằng (tơi xốp, màu mỡ – hợp trồng lúa nước, rau đậu).</p>
        <p>🌳 <b>Rừng:</b> rừng nhiệt đới và rừng ngập mặn; cung cấp gỗ, dược liệu, hạn chế xói mòn đất và lũ lụt.</p>
        <p>🛡️ <b>Bảo vệ thiên nhiên, phòng chống thiên tai:</b> khai thác hợp lí, tiết kiệm; trồng và bảo vệ rừng; dự báo, cảnh báo sớm thiên tai; dùng năng lượng mặt trời, gió; xây công trình thủy lợi.</p>`,
      remember: { keys: ['Đồi núi 3/4 – đồng bằng 1/4', 'Nhiệt đới ẩm gió mùa', 'Ranh giới: dãy Bạch Mã', 'Đất phe-ra-lít (đồi núi) – phù sa (đồng bằng)', 'Rừng nhiệt đới, rừng ngập mặn'], map: ['Thiên nhiên Việt Nam', ['Địa hình & khoáng sản', 'Khí hậu', 'Sông, hồ', 'Đất & rừng', 'Bảo vệ, phòng chống thiên tai']] },
      examples: [
        { q: 'So sánh khí hậu miền Bắc và miền Nam nước ta.', steps: ['Ranh giới là dãy Bạch Mã.', 'Miền Bắc: mùa hạ nóng, mưa nhiều; mùa đông lạnh, mưa ít.', 'Miền Nam: nóng quanh năm, có mùa mưa và mùa khô.'], a: 'Miền Bắc có mùa đông lạnh; miền Nam nóng quanh năm.' },
        { q: 'Vì sao đồng bằng thích hợp trồng lúa nước?', steps: ['Đồng bằng có đất phù sa.', 'Đất phù sa tơi xốp, màu mỡ, địa hình bằng phẳng, gần sông.'], a: 'Nhờ đất phù sa màu mỡ và địa hình bằng phẳng.' }],
      cards: [['Đồi núi chiếm bao nhiêu diện tích đất liền?', '3/4 (chủ yếu đồi núi thấp)'], ['Khí hậu nước ta', 'Nhiệt đới ẩm gió mùa'], ['Ranh giới khí hậu Bắc – Nam', 'Dãy núi Bạch Mã'], ['Đất ở đồng bằng', 'Đất phù sa – tơi xốp, màu mỡ'], ['Đất ở đồi núi', 'Đất phe-ra-lít – chua, nghèo mùn'], ['Hai hướng chính của các dãy núi', 'Tây bắc – đông nam và vòng cung']],
      src: [NXB, LGH('/bai-2-thien-nhien-viet-nam-sgk-lich-su-va-dia-li-5-ket-noi-tri-thuc-a167150.html'), VJ('lich-su-va-dia-li-5-kn/bai-2-thien-nhien-viet-nam.jsp')],
    },
    {
      id: 'ls03', s: 'lsdl', slot: 3, icon: '🏝️', pages: 'trang 16–19',
      title: 'Bài 3. Biển, đảo Việt Nam',
      explore: `<p>🌊 <b>Vùng biển Việt Nam là một phần của Biển Đông</b>, có <b>hàng nghìn đảo</b> như Bạch Long Vĩ, Cát Bà, Cồn Cỏ, Lý Sơn, Côn Sơn, Phú Quốc… Nhiều đảo hợp thành quần đảo; lớn nhất là <b>quần đảo Hoàng Sa</b> và <b>quần đảo Trường Sa</b>.</p>
        <p>🛡️ <b>Bảo vệ chủ quyền biển, đảo qua các thời kì:</b></p>
        ${ul(['<b>Các chúa Nguyễn (thế kỉ XVII):</b> lập <b>đội Hoàng Sa</b>, sau đó là <b>đội Bắc Hải</b>, ra đảo khai thác sản vật và từng bước thực thi chủ quyền ở Hoàng Sa, Trường Sa.', '<b>Triều Nguyễn:</b> cắm cờ, dựng cột mốc trên Hoàng Sa; vua <b>Minh Mạng</b> cho vẽ <b>Đại Nam nhất thống toàn đồ</b>, thể hiện Hoàng Sa, Trường Sa thuộc Việt Nam.', '<b>Thời Pháp thuộc:</b> dựng bia chủ quyền.', '<b>Nhà nước Cộng hòa xã hội chủ nghĩa Việt Nam:</b> thành lập các đơn vị hành chính ở Hoàng Sa, Trường Sa; ban hành văn bản pháp luật khẳng định chủ quyền; phát triển kinh tế biển gắn với quốc phòng.'])}
        <p>🎐 Trên đảo <b>Lý Sơn</b> có lễ <b>Khao lề thế lính Hoàng Sa</b> để tưởng nhớ những người lính Hoàng Sa năm xưa đã vượt biển giữ đảo.</p>`,
      remember: { keys: ['Biển Việt Nam là một phần Biển Đông', 'Quần đảo lớn nhất: Hoàng Sa, Trường Sa', 'Chúa Nguyễn: đội Hoàng Sa, đội Bắc Hải', 'Minh Mạng: Đại Nam nhất thống toàn đồ', 'Lý Sơn: Khao lề thế lính Hoàng Sa'], map: ['Biển, đảo Việt Nam', ['Vị trí: Biển Đông, hàng nghìn đảo', 'Chúa Nguyễn → Triều Nguyễn', 'Thời Pháp thuộc', 'Nhà nước ta ngày nay']] },
      examples: [
        { q: 'Kể tên hai quần đảo lớn nhất của Việt Nam.', steps: ['Trong vùng biển nước ta có hàng nghìn đảo.', 'Hai quần đảo lớn nhất nằm ngoài khơi Biển Đông.'], a: 'Quần đảo Hoàng Sa và quần đảo Trường Sa.' },
        { q: 'Các chúa Nguyễn đã làm gì để thực thi chủ quyền ở Hoàng Sa, Trường Sa?', steps: ['Thế kỉ XVII, chúa Nguyễn lập đội Hoàng Sa, sau đó là đội Bắc Hải.', 'Các đội ra đảo thu lượm sản vật, đánh bắt hải sản và quản lí đảo.'], a: 'Lập đội Hoàng Sa và đội Bắc Hải.' }],
      cards: [['Vùng biển Việt Nam thuộc biển nào?', 'Là một phần của Biển Đông'], ['Hai quần đảo lớn nhất', 'Hoàng Sa và Trường Sa'], ['Ai lập đội Hoàng Sa, đội Bắc Hải?', 'Các chúa Nguyễn (thế kỉ XVII)'], ['Đại Nam nhất thống toàn đồ do vua nào cho vẽ?', 'Vua Minh Mạng'], ['Lễ Khao lề thế lính Hoàng Sa tổ chức ở đâu?', 'Đảo Lý Sơn']],
      src: [NXB, LGH('/bai-3-bien-dao-viet-nam-sgk-lich-su-va-dia-li-5-ket-noi-tri-thuc-a167156.html'), VJ('lich-su-va-dia-li-5-kn/bai-3-bien-dao-viet-nam.jsp')],
    },
    {
      id: 'ls08', s: 'lsdl', slot: 8, icon: '⚔️', pages: 'trang 36–39',
      title: 'Bài 8. Đấu tranh giành độc lập thời kì Bắc thuộc',
      explore: `<p>Hơn một nghìn năm bị phong kiến phương Bắc đô hộ, nhân dân ta liên tục đứng lên đấu tranh. Điều đó thể hiện <b>tinh thần yêu nước, ý chí bất khuất</b> chống giặc ngoại xâm.</p>
        <p><b>Một số cuộc đấu tranh tiêu biểu:</b></p>
        ${ul(['<b>Khởi nghĩa Hai Bà Trưng</b> (năm 40) – chống ách đô hộ của Thái thú Tô Định; Trưng Trắc được tôn lên làm vua.', '<b>Khởi nghĩa Bà Triệu</b> (năm 248).', '<b>Khởi nghĩa Lý Bí</b> (năm 542).', 'Khởi nghĩa Mai Thúc Loan, khởi nghĩa Phùng Hưng.', '<b>Khúc Thừa Dụ</b> giành quyền tự chủ (năm 905).', '<b>Chiến thắng Bạch Đằng</b> của <b>Ngô Quyền</b> (năm 938).'])}
        <p>🌊 <b>Ngô Quyền và trận Bạch Đằng (938):</b> cho đóng cọc gỗ lớn đầu bịt sắt dưới lòng sông Bạch Đằng; khi nước triều lên, nhử thuyền giặc Nam Hán vào; khi nước triều rút, thuyền giặc va vào bãi cọc, vỡ, đắm → quân ta đại thắng. Chiến thắng này <b>chấm dứt hơn một nghìn năm Bắc thuộc</b>, mở ra thời kì độc lập lâu dài.</p>`,
      remember: { keys: ['Hai Bà Trưng – năm 40', 'Bà Triệu – năm 248', 'Lý Bí – năm 542', 'Khúc Thừa Dụ – năm 905', 'Ngô Quyền, Bạch Đằng – năm 938'], map: ['Đấu tranh thời Bắc thuộc', ['Hai Bà Trưng (40)', 'Bà Triệu (248)', 'Lý Bí (542)', 'Khúc Thừa Dụ (905)', 'Bạch Đằng – Ngô Quyền (938)']] },
      examples: [
        { q: 'Ngô Quyền đã dùng mưu kế gì để thắng quân Nam Hán?', steps: ['Đóng cọc gỗ đầu bịt sắt xuống lòng sông Bạch Đằng.', 'Lúc nước triều lên, nhử thuyền giặc vào trận địa cọc.', 'Lúc nước triều rút, thuyền giặc mắc cọc, vỡ đắm; quân ta tấn công.'], a: 'Lợi dụng thủy triều và bãi cọc ngầm trên sông Bạch Đằng.' },
        { q: 'Vì sao nói chiến thắng Bạch Đằng năm 938 có ý nghĩa rất to lớn?', steps: ['Đánh tan quân xâm lược Nam Hán.', 'Kết thúc hơn một nghìn năm Bắc thuộc.'], a: 'Mở ra thời kì độc lập, tự chủ lâu dài cho dân tộc.' }],
      cards: [['Khởi nghĩa Hai Bà Trưng nổ ra năm nào?', 'Năm 40'], ['Khởi nghĩa Bà Triệu', 'Năm 248'], ['Khởi nghĩa Lý Bí', 'Năm 542'], ['Chiến thắng Bạch Đằng của Ngô Quyền', 'Năm 938 – đánh tan quân Nam Hán'], ['Ý nghĩa chiến thắng Bạch Đằng 938', 'Chấm dứt hơn 1 000 năm Bắc thuộc']],
      src: [NXB, LGH('/bai-8-dau-tranh-gianh-doc-lap-thoi-ki-bac-thuoc-sgk-lich-su-va-dia-li-5-ket-noi-tri-thuc-a167175.html'), VJ('lich-su-va-dia-li-5-kn/bai-8-dau-tranh-gianh-doc-lap-thoi-ki-bac-thuoc.jsp')],
    },
    {
      id: 'ls10', s: 'lsdl', slot: 10, icon: '🏯', pages: 'trang 44–49',
      title: 'Bài 10. Triều Trần xây dựng đất nước và kháng chiến chống quân Mông – Nguyên xâm lược',
      explore: `<p>🏯 <b>Xây dựng đất nước thời Trần:</b></p>
        ${ul(['<b>Chính trị:</b> bộ máy nhà nước chặt chẽ; thực hiện chế độ <b>Thái thượng hoàng</b> (vua cha cùng con trông coi việc nước).', '<b>Quân đội:</b> tổ chức quy củ; chính sách <b>“ngụ binh ư nông”</b> (gửi binh ở nhà nông); nhiều tướng giỏi.', '<b>Giáo dục, khoa cử:</b> được chú trọng, mở trường học ở nhiều nơi; kì thi Thái học sinh, danh hiệu <b>“Tam khôi”</b> cho 3 người đỗ cao nhất.', 'Thầy giáo <b>Chu Văn An</b> nổi tiếng cương trực, học rộng, đứng đầu Quốc Tử Giám, có công lớn với giáo dục.'])}
        <p>⚔️ <b>Ba lần kháng chiến chống quân Mông – Nguyên</b> (1258, 1285, 1288) đều thắng lợi, với các trận Đông Bộ Đầu, Chương Dương, Tây Kết, Hàm Tử… và đặc biệt là <b>chiến thắng Bạch Đằng năm 1288</b>.</p>
        <p>🌊 <b>Bạch Đằng 1288:</b> <b>Hưng Đạo Đại Vương Trần Quốc Tuấn</b> cho đóng cọc gỗ dưới sông. Ngày 9-4-1288, lúc nước triều lên, quân ta khiêu chiến rồi giả thua; nước triều xuống, thuyền giặc sa vào bãi cọc, quân mai phục đổ ra đánh – quân Nguyên bị tiêu diệt.</p>
        <p>🍊 <b>Trần Quốc Toản</b> còn nhỏ tuổi nhưng đến hội nghị Bình Than xin đánh giặc; được vua ban quả cam, vì căm giận giặc mà bóp nát lúc nào không biết. Ông lập đội quân, giương lá cờ thêu sáu chữ vàng <b>“Phá cường địch, báo hoàng ân”</b>.</p>`,
      remember: { keys: ['Chế độ Thái thượng hoàng', 'Ngụ binh ư nông', 'Tam khôi – Chu Văn An', '3 lần thắng Mông – Nguyên: 1258, 1285, 1288', 'Bạch Đằng 1288 – Trần Quốc Tuấn', 'Trần Quốc Toản – cờ sáu chữ vàng'], map: ['Triều Trần', ['Xây dựng: chính trị, quân đội, giáo dục', 'Kháng chiến chống Mông – Nguyên', 'Nhân vật: Trần Quốc Tuấn, Trần Quốc Toản, Chu Văn An']] },
      examples: [
        { q: 'So sánh hai trận Bạch Đằng năm 938 và năm 1288.', steps: ['Năm 938: Ngô Quyền đánh quân Nam Hán.', 'Năm 1288: Trần Quốc Tuấn đánh quân Nguyên.', 'Điểm giống: đều đóng cọc dưới lòng sông và lợi dụng thủy triều.'], a: 'Cùng dùng bãi cọc và thủy triều trên sông Bạch Đằng.' },
        { q: '“Ngụ binh ư nông” nghĩa là gì?', steps: ['Lúc bình thường, binh lính luân phiên về quê làm ruộng.', 'Khi có giặc thì tập trung lại chiến đấu.'], a: 'Gửi binh ở nhà nông – vừa có lính đánh giặc, vừa có người sản xuất.' }],
      cards: [['Ba lần kháng chiến chống Mông – Nguyên', 'Năm 1258, 1285, 1288'], ['Chỉ huy trận Bạch Đằng năm 1288', 'Hưng Đạo Đại Vương Trần Quốc Tuấn'], ['Sáu chữ trên lá cờ của Trần Quốc Toản', '“Phá cường địch, báo hoàng ân”'], ['Danh hiệu cho 3 người đỗ cao nhất kì thi', 'Tam khôi'], ['Thầy giáo nổi tiếng thời Trần', 'Chu Văn An'], ['Chế độ vua cha cùng con trông coi việc nước', 'Thái thượng hoàng']],
      src: [NXB, LGH('/bai-10-trieu-tran-xay-dung-dat-nuoc-va-khang-chien-chong-quan-mong-nguyen-xam-luoc-sgk-lich-su-va-dia-li-5-ket-noi-tri-thuc-a167177.html'), VJ('lich-su-va-dia-li-5-kn/bai-10-trieu-tran-xay-dung-dat-nuoc-va-khang-chien-chong-mong-nguyen.jsp')],
    },

    // ======================= CÔNG NGHỆ =======================
    {
      id: 'cn02', s: 'cn', slot: 2, icon: '💡', pages: 'trang 9–13',
      title: 'Bài 2. Nhà sáng chế',
      explore: `<p><b>Vai trò của sáng chế trong đời sống:</b> cải tiến sản phẩm, tạo ra sản phẩm mới, giúp đời sống tiện nghi hơn và thúc đẩy công nghệ phát triển.</p>
        <p><b>Một số nhà sáng chế và sáng chế tiêu biểu:</b></p>
        <table class="tbl"><tr><th>Năm được cấp bằng</th><th>Sáng chế</th><th>Nhà sáng chế</th></tr>
        <tr><td>1784</td><td>Động cơ hơi nước</td><td>Giêm Oát (người Xcốt-len)</td></tr>
        <tr><td>1876</td><td>Điện thoại</td><td>A-lếch-xan-đơ Gra-ham Beo (người Xcốt-len)</td></tr>
        <tr><td>1879</td><td>Bóng đèn sợi đốt</td><td>Tô-mát Ê-đi-xơn (người Mỹ)</td></tr>
        <tr><td>1886</td><td>Ô tô</td><td>Các Ben (kĩ sư người Đức)</td></tr></table>
        <p><b>Đức tính cần có để trở thành nhà sáng chế:</b> ham học hỏi, tò mò khoa học, chịu khó quan sát, kiên trì, nhẫn nại, sáng tạo, có nghị lực, không ngại khó khăn và <b>không sợ thất bại</b>.</p>`,
      remember: { keys: ['Giêm Oát – động cơ hơi nước (1784)', 'Beo – điện thoại (1876)', 'Ê-đi-xơn – bóng đèn sợi đốt (1879)', 'Các Ben – ô tô (1886)', 'Kiên trì, tò mò, ham học hỏi, không sợ thất bại'], map: ['Nhà sáng chế', ['Vai trò của sáng chế', 'Sáng chế tiêu biểu', 'Đức tính cần có']] },
      examples: [
        { q: 'Sắp xếp các sáng chế theo năm được cấp bằng: ô tô, điện thoại, động cơ hơi nước, bóng đèn sợi đốt.', steps: ['Động cơ hơi nước: 1784', 'Điện thoại: 1876', 'Bóng đèn sợi đốt: 1879', 'Ô tô: 1886'], a: 'Động cơ hơi nước → điện thoại → bóng đèn sợi đốt → ô tô.' },
        { q: 'Vì sao nhà sáng chế cần “không sợ thất bại”?', steps: ['Một sáng chế thường phải thử nghiệm rất nhiều lần.', 'Mỗi lần chưa thành công giúp rút ra kinh nghiệm để làm tốt hơn.'], a: 'Vì có kiên trì sau thất bại mới đi tới thành công.' }],
      cards: [['Động cơ hơi nước', 'Giêm Oát – cấp bằng năm 1784'], ['Điện thoại', 'A-lếch-xan-đơ Gra-ham Beo – năm 1876'], ['Bóng đèn sợi đốt', 'Tô-mát Ê-đi-xơn – năm 1879'], ['Ô tô', 'Các Ben – năm 1886'], ['Vai trò của sáng chế', 'Cải tiến sản phẩm, tạo sản phẩm mới, đời sống tiện nghi, công nghệ phát triển']],
      src: [NXB, LGH('/bai-2-nha-sang-che-trang-9-1011-12-13-sgk-cong-nghe-5-ket-noi-tri-thuc-a176872.html'), VJ('cong-nghe-5-kn/bai-2-nha-sang-che.jsp')],
    },
    {
      id: 'cn03', s: 'cn', slot: 3, icon: '✏️', pages: 'trang 14–16',
      title: 'Bài 3. Tìm hiểu thiết kế',
      explore: `<p>Để có một sản phẩm công nghệ cần các hoạt động: <b>thiết kế → sản xuất → vận hành, sử dụng → bảo dưỡng, sửa chữa</b>.</p>
        <p>✏️ <b>Thiết kế là hoạt động đầu tiên</b> để tạo ra sản phẩm. Thiết kế quyết định <b>kiểu dáng, màu sắc</b> của sản phẩm – vì vậy cùng là đồng hồ nhưng có rất nhiều kiểu khác nhau.</p>
        <p><b>Các công việc chính của thiết kế (theo thứ tự):</b></p>
        <ol><li>Hình thành <b>ý tưởng</b> về sản phẩm.</li><li>Vẽ <b>phác thảo</b> sản phẩm và lựa chọn <b>vật liệu, dụng cụ</b>.</li><li>Làm <b>sản phẩm mẫu</b>.</li><li><b>Đánh giá</b> và <b>hoàn thiện</b> sản phẩm.</li></ol>`,
      remember: { keys: ['Thiết kế là hoạt động đầu tiên', 'Thiết kế → sản xuất → sử dụng → bảo dưỡng, sửa chữa', 'Ý tưởng → phác thảo, chọn vật liệu → làm mẫu → đánh giá, hoàn thiện'], map: ['Thiết kế', ['Vị trí: hoạt động đầu tiên', 'Tạo kiểu dáng, màu sắc', '4 bước: ý tưởng – phác thảo – mẫu – hoàn thiện']] },
      examples: [
        { q: 'Em muốn làm một hộp đựng bút. Hãy nêu các bước thiết kế.', steps: ['Ý tưởng: hộp có 2 ngăn – ngăn bút, ngăn thước.', 'Vẽ phác thảo, chọn vật liệu (bìa cứng, vải…) và dụng cụ (kéo, keo…).', 'Làm thử một chiếc hộp mẫu.', 'Dùng thử, nhận xét và sửa cho đẹp, chắc hơn.'], a: 'Ý tưởng → phác thảo, chọn vật liệu → làm mẫu → đánh giá, hoàn thiện.' },
        { q: 'Vì sao các chiếc đồng hồ có kiểu dáng, màu sắc khác nhau?', steps: ['Mỗi người thiết kế có ý tưởng riêng.', 'Thiết kế quyết định hình dáng và màu sắc sản phẩm.'], a: 'Do hoạt động thiết kế khác nhau.' }],
      cards: [['Hoạt động đầu tiên để tạo ra sản phẩm công nghệ', 'Thiết kế'], ['4 hoạt động tạo ra và dùng sản phẩm', 'Thiết kế → sản xuất → vận hành, sử dụng → bảo dưỡng, sửa chữa'], ['Bước 1 của thiết kế', 'Hình thành ý tưởng về sản phẩm'], ['Bước cuối của thiết kế', 'Đánh giá và hoàn thiện sản phẩm']],
      src: [NXB, LGH('/bai-3-tim-hieu-thiet-ke-trang-14-15-16-sgk-cong-nghe-5-ket-noi-tri-thuc-a176885.html'), VJ('cong-nghe-5-kn/bai-3-tim-hieu-thiet-ke.jsp')],
    },
    {
      id: 'cn05', s: 'cn', slot: 5, icon: '📱', pages: 'trang 19–25',
      title: 'Bài 5. Sử dụng điện thoại',
      explore: `<p>📱 <b>Tác dụng của điện thoại:</b> liên lạc, hỗ trợ học tập, giải trí (nghe nhạc…).</p>
        <p><b>Bộ phận cơ bản:</b> điện thoại cố định có loa, bàn phím…; điện thoại di động có loa, màn hình, camera, nút điều chỉnh âm lượng, cổng cắm nguồn (sạc).</p>
        <p><b>Biểu tượng thường gặp:</b> pin yếu, đang sạc pin, chế độ máy bay, mức sóng điện thoại, mức sóng wifi, danh bạ, máy ảnh, gọi điện, kết thúc cuộc gọi.</p>
        <p>📶 Muốn gọi được bình thường: máy phải <b>có sóng</b> và <b>không bật chế độ máy bay</b>.</p>
        <p>☎️ <b>Số điện thoại khẩn cấp:</b></p>
        <table class="tbl"><tr><td><b>111</b></td><td>Tổng đài bảo vệ trẻ em (trẻ bị bạo hành, nghi bị bắt cóc…)</td></tr><tr><td><b>112</b></td><td>Tìm kiếm, cứu nạn</td></tr><tr><td><b>113</b></td><td>Công an (mất trật tự, an ninh)</td></tr><tr><td><b>114</b></td><td>Cứu hỏa (khi có cháy)</td></tr><tr><td><b>115</b></td><td>Cấp cứu y tế (tai nạn, bệnh nặng)</td></tr></table>
        <p>Cần <b>nhớ số điện thoại của người thân</b> để liên lạc khi cần.</p>
        <p>🗣️ <b>Giao tiếp qua điện thoại:</b> chào hỏi, xưng tên, nêu mục đích cuộc gọi; thân thiện, lịch sự; giọng từ tốn, vừa phải; không đột ngột cúp máy. Chuẩn bị trước điều cần nói, nói ngắn gọn.</p>
        <p>⚠️ Dùng điện thoại <b>an toàn, tiết kiệm</b>: dùng vừa phải, giữ khoảng cách mắt, tắt máy/ứng dụng khi không dùng, không để máy gần nước hay nơi quá nóng.</p>`,
      remember: { keys: ['Liên lạc – học tập – giải trí', 'Có sóng, tắt chế độ máy bay mới gọi được', '111 trẻ em · 112 cứu nạn · 113 công an · 114 cứu hỏa · 115 cấp cứu', 'Chào hỏi, xưng tên, nêu mục đích'], map: ['Sử dụng điện thoại', ['Tác dụng', 'Bộ phận & biểu tượng', 'Gọi điện, số khẩn cấp', 'Giao tiếp lịch sự, dùng an toàn']] },
      examples: [
        { q: 'Nhà hàng xóm bốc cháy. Em gọi số nào và nói gì?', steps: ['Gọi 114 (cứu hỏa).', 'Nói rõ: có cháy, địa chỉ ở đâu, tình hình thế nào.', 'Giữ bình tĩnh, nghe hướng dẫn và báo người lớn.'], a: 'Gọi 114 và báo rõ địa chỉ nơi cháy.' },
        { q: 'Có người gọi đến tìm bố nhưng bố đi vắng. Em xử lí thế nào?', steps: ['Chào hỏi lễ phép, hỏi người gọi cần gặp ai.', 'Xin tên, số điện thoại hoặc lời nhắn; hoặc mời gọi lại sau.', 'Chuyển lời cho bố khi bố về.'], a: 'Lịch sự ghi lại lời nhắn hoặc hẹn gọi lại.' }],
      cards: [['Số gọi cứu hỏa', '114'], ['Số gọi cấp cứu y tế', '115'], ['Số gọi công an', '113'], ['Tổng đài bảo vệ trẻ em', '111'], ['Số tìm kiếm, cứu nạn', '112'], ['Vì sao không gọi được khi bật chế độ máy bay?', 'Chế độ máy bay tắt kết nối sóng điện thoại']],
      src: [NXB, LGH('/bai-5-su-dung-dien-thoai-trang-19-20-2122-23-24-25-sgk-cong-nghe-5-ket-noi-tri-thuc-a176892.html'), VJ('cong-nghe-5-kn/bai-5-su-dung-dien-thoai.jsp')],
    },
    {
      id: 'cn06', s: 'cn', slot: 6, icon: '🧊', pages: 'trang 26–30',
      title: 'Bài 6. Sử dụng tủ lạnh',
      explore: `<p>🧊 <b>Tác dụng của tủ lạnh:</b> bảo quản thực phẩm ở nhiệt độ thấp, giúp <b>kéo dài thời gian sử dụng</b>.</p>
        ${ul(['<b>Làm lạnh</b> (khoảng 1°C – 7°C): thịt, cá giữ được khoảng 3 – 5 ngày.', '<b>Đông lạnh</b> (dưới 0°C): giữ được từ vài tuần đến vài tháng.'])}
        <p><b>Các khoang của tủ lạnh:</b></p>
        ${ul(['<b>Khoang cấp đông</b>: làm đá và bảo quản đông lạnh thực phẩm (thịt, cá cần để lâu…).', '<b>Khoang làm lạnh</b>: bảo quản lạnh thực phẩm (rau, quả, trứng, sữa, đồ uống, thức ăn đã nấu…).'])}
        <p>✅ <b>Sắp xếp, bảo quản đúng cách:</b> bọc kín hoặc để trong hộp; xếp theo nhóm, gọn gàng, không nhồi quá nhiều; <b>để thức ăn nguội</b> rồi mới cho vào tủ; kiểm tra hạn sử dụng; vệ sinh tủ định kì.</p>
        <p>🔧 <b>Biểu hiện bất thường và cách xử lí:</b></p>
        <table class="tbl"><tr><th>Biểu hiện</th><th>Cách xử lí</th></tr>
        <tr><td>Kêu to hơn bình thường</td><td>Kiểm tra cửa tủ đã đóng kín chưa, bỏ vật cản quạt; nếu vẫn kêu thì gọi thợ.</td></tr>
        <tr><td>Bốc mùi</td><td>Bỏ thức ăn hỏng; lau tủ bằng nước ấm pha giấm hoặc xà phòng nhẹ; đặt chanh, vỏ cam, bã cà phê để khử mùi; bọc kín thực phẩm.</td></tr>
        <tr><td>Ngăn đông bị đóng đá dày</td><td>Tắt tủ, chờ đá tan, dùng khay hứng nước, lau sạch.</td></tr>
        <tr><td>Chảy nước ra ngoài</td><td>Kiểm tra ống thoát nước có bị tắc không; nếu vẫn chảy thì gọi thợ.</td></tr></table>
        <p>👧 Khi thấy tủ lạnh bất thường, con <b>báo ngay cho người lớn</b>.</p>`,
      remember: { keys: ['Bảo quản ở nhiệt độ thấp', 'Làm lạnh 1–7°C: 3–5 ngày', 'Đông lạnh dưới 0°C: vài tuần – vài tháng', 'Khoang cấp đông – khoang làm lạnh', 'Để nguội, bọc kín, xếp gọn'], map: ['Tủ lạnh', ['Tác dụng', 'Khoang cấp đông / làm lạnh', 'Sắp xếp, bảo quản đúng', 'Bất thường → xử lí, báo người lớn']] },
      examples: [
        { q: 'Mẹ mua cá về, một tuần sau mới nấu. Nên cất cá ở khoang nào?', steps: ['Khoang làm lạnh chỉ giữ thịt, cá khoảng 3 – 5 ngày.', 'Khoang cấp đông giữ được vài tuần đến vài tháng.'], a: 'Bọc kín rồi cất vào khoang cấp đông.' },
        { q: 'Tủ lạnh bốc mùi khó chịu. Em và mẹ làm gì?', steps: ['Tìm và bỏ thức ăn bị hỏng.', 'Lau tủ bằng nước ấm pha giấm hoặc xà phòng nhẹ.', 'Đặt vỏ cam, chanh hoặc bã cà phê để khử mùi; bọc kín thực phẩm.'], a: 'Bỏ đồ hỏng, vệ sinh tủ, khử mùi và bọc kín thức ăn.' }],
      cards: [['Tác dụng của tủ lạnh', 'Bảo quản thực phẩm ở nhiệt độ thấp, kéo dài thời gian sử dụng'], ['Khoang cấp đông dùng để…', 'Làm đá, bảo quản đông lạnh thực phẩm'], ['Khoang làm lạnh dùng để…', 'Bảo quản lạnh thực phẩm (rau, quả, sữa, đồ uống…)'], ['Thức ăn còn nóng có nên cho ngay vào tủ?', 'Không – để nguội rồi mới cho vào'], ['Ngăn đông đóng đá dày thì làm gì?', 'Tắt tủ, chờ đá tan, hứng nước, lau sạch']],
      src: [NXB, LGH('/bai-6-su-dung-tu-lanh-trang-26-27-28-29-30-sgk-cong-nghe-5-ket-noi-tri-thuc-a176896.html'), VJ('cong-nghe-5-kn/bai-6-su-dung-tu-lanh.jsp')],
    },
  ];
  MH.lessonsKhac.forEach(l => { l.qTopic = l.id; });
})();
