// Cấu hình môn học, huy hiệu, lời nhắn mặc định của mẹ Thương.
window.MH = window.MH || {};
MH.APP_VERSION = '1.4.0';
// Bộ sách thống nhất toàn quốc từ năm học 2026–2027
MH.textbook = 'Kết nối tri thức với cuộc sống (NXB Giáo dục Việt Nam)';
// Lịch kiểm tra định kì cuối học kì I – Khối 5, năm học 2026–2027 (theo thông báo của nhà trường).
// Tiếng Anh, Tin học thi trong các ngày 28–31/12/2026: lấy ngày đầu tiên để ưu tiên ôn trước.
MH.defaultExams = { ta: '2026-12-28', tin: '2026-12-28', cn: '2026-12-31', tv: '2027-01-05', toan: '2027-01-06', kh: '2027-01-07', lsdl: '2027-01-08' };
MH.examNote = 'Tiếng Anh, Tin học: các ngày 28–31/12/2026 (T2–T5)';
MH.examSource = 'lich-ckI-2026-2027-khoi5';
// Hạn mẹ muốn con ôn xong lượt 1 (trước ngày thi thật); sau hạn, lộ trình chuyển sang ôn lượt 2 – củng cố phần còn yếu.
MH.defaultDeadlines = { tv: '2026-12-21', toan: '2026-12-22' };
MH.deadlineSource = 'han-on-luot1-2026-12';
MH.subjects = [
  { id: 'toan', name: 'Toán', icon: '📐', color: 'pink', status: 'ready', note: '17 nhóm kiến thức · 204 câu hỏi' },
  { id: 'tv', name: 'Tiếng Việt', icon: '📖', color: 'lavender', status: 'ready', note: 'Luyện từ và câu · Đọc hiểu · 7 dạng viết · 160 câu hỏi' },
  // Ba môn dưới: chỉ các bài cô giáo giao ôn. Tên bài đã đối chiếu mục lục SGK Kết nối tri thức; nội dung là tóm tắt do app biên soạn.
  { id: 'kh', name: 'Khoa học', icon: '🔬', color: 'mint', status: 'ready', slots: [1, 9, 11, 14], note: 'Bài 1, 9, 11, 14 · 80 câu hỏi' },
  { id: 'lsdl', name: 'Lịch sử – Địa lí', icon: '🗺️', color: 'sky', status: 'ready', slots: [2, 3, 8, 10], note: 'Bài 2, 3, 8, 10 · 80 câu hỏi' },
  { id: 'cn', name: 'Công nghệ', icon: '🛠️', color: 'cream', status: 'ready', slots: [2, 3, 5, 6], note: 'Bài 2, 3, 5, 6 · 80 câu hỏi' },
  { id: 'ta', name: 'Tiếng Anh', icon: '🔤', color: 'pink', status: 'ready', slots: [], note: 'English · Maths · Science (song ngữ) · 19 bài · 285 câu hỏi' },
  { id: 'tin', name: 'Tin học', icon: '💻', color: 'sky', status: 'empty', slots: [], note: 'Khu vực mở – bổ sung khi có tài liệu' },
  { id: 'dd', name: 'Đạo đức', icon: '🤝', color: 'mint', status: 'empty', slots: [], note: 'Khu vực mở – bổ sung khi có tài liệu' },
];

MH.badges = [
  { id: 'toan', name: 'Nhà toán học nhí', icon: '🧮', desc: 'Hoàn thành 5 bài Toán hoặc trả lời đúng 60 câu Toán' },
  { id: 'but', name: 'Cây bút sáng tạo', icon: '✏️', desc: 'Hoàn thành 3 bài viết (tự luận) và gửi mẹ đọc' },
  { id: 'kh', name: 'Nhà khoa học tí hon', icon: '🔬', desc: 'Hoàn thành 2 bài Khoa học' },
  { id: 'ls', name: 'Nhà khám phá lịch sử', icon: '🏯', desc: 'Hoàn thành 2 bài Lịch sử – Địa lí' },
  { id: 'cn', name: 'Chuyên gia công nghệ nhí', icon: '🤖', desc: 'Hoàn thành 2 bài Công nghệ' },
  { id: 'kientri', name: 'Chiến binh kiên trì', icon: '🛡️', desc: 'Học 5 ngày khác nhau hoặc sửa đúng 15 câu từng làm sai' },
  { id: 'sieusao', name: 'Siêu sao học tập', icon: '🌟', desc: 'Tích lũy 300 ngôi sao hoặc đạt 4 huy hiệu khác' },
];

MH.defaultMessages = [
  'Minh Hạ của mẹ, con đã rất cố gắng hôm nay. Mẹ tự hào về con!',
  'Điểm số không quyết định giá trị của con. Điều mẹ yêu nhất là con luôn cố gắng.',
  'Sai một câu cũng không sao, vì con vừa có thêm một cơ hội để học.',
  'Mẹ yêu nụ cười, sự thông minh và cả những điều chưa hoàn hảo của con.',
  'Con không cần giỏi hơn bất kỳ ai, chỉ cần tiến bộ hơn chính mình.',
  'Dù hôm nay kết quả thế nào, mẹ vẫn luôn yêu con.',
  'Cảm ơn con vì đã kiên trì. Hãy nghỉ ngơi một chút nhé, công chúa của mẹ!',
  'Mỗi ngày nhìn con trưởng thành, mẹ lại thấy mình thật may mắn.',
  'Con chính là món quà tuyệt vời của mẹ.',
];
// Lời nhắn mặc định cho các bạn học cùng Minh Hạ ({ten} = tên bé). Bố mẹ bé sửa trong Góc phụ huynh.
MH.friendMessages = [
  '{ten} ơi, hôm nay con đã rất cố gắng. Bố mẹ tự hào về con!',
  'Điểm số không quyết định giá trị của con. Điều bố mẹ quý nhất là con luôn cố gắng.',
  'Sai một câu cũng không sao, vì con vừa có thêm một cơ hội để học.',
  'Con không cần giỏi hơn bất kỳ ai, chỉ cần tiến bộ hơn chính mình.',
  'Dù hôm nay kết quả thế nào, bố mẹ vẫn luôn yêu con.',
  'Cảm ơn con vì đã kiên trì. Nghỉ ngơi một chút nhé!',
];
MH.defaultRewards = [
  { id: 'r1', title: 'Một buổi tối cùng mẹ đọc truyện', cost: 50 },
  { id: 'r2', title: 'Được chọn món ăn cho bữa tối cuối tuần', cost: 80 },
  { id: 'r3', title: 'Một chuyến đi công viên cùng cả nhà', cost: 200 },
];
MH.cheer = {
  correct: ['Giỏi quá!', 'Chính xác rồi!', 'Tuyệt vời!', 'Con làm đúng rồi!', 'Xuất sắc!'],
  retry: ['Chưa đúng rồi, mình thử lại nhé!', 'Gần được rồi! Con nghĩ thêm chút nữa nha.', 'Không sao đâu, sai là để học. Thử lại nhé!'],
  fixed: ['Con đã sửa được lỗi rồi – giỏi lắm!', 'Biết sửa sai là rất đáng khen!'],
  high: ['Kết quả thật tuyệt! Mẹ và Cú Bông rất tự hào về con!'],
  mid: ['Con làm tốt lắm! Ôn thêm một chút nữa là siêu luôn!'],
  low: ['Con đã hoàn thành bài – thế là giỏi rồi! Mình cùng xem lại những câu chưa đúng nhé, lần sau con sẽ làm tốt hơn.'],
};
