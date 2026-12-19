# Minh Hạ Smart Learning 🦉

Ứng dụng web (PWA) ôn thi cuối học kỳ I lớp 5 dành cho bé Minh Hạ. Ứng dụng chạy ngoại tuyến, không cần đăng nhập và không gửi dữ liệu ra ngoài.

- Mở `index.html` qua một máy chủ HTTPS (GitHub Pages / Netlify) rồi chọn **Thêm vào Màn hình chính** trên iPad.
- Nội dung: Toán (17 nhóm kiến thức), Tiếng Việt, Khoa học, Lịch sử – Địa lí, Công nghệ (đúng các bài cô giáo yêu cầu, bộ Kết nối tri thức), Tiếng Anh song ngữ (theo tài liệu ôn tập của cô) · 889 câu hỏi.
- Nhiều bé học cùng (mỗi bé một hồ sơ trên máy, chỉ lưu tên gọi) · Xuất Excel kết quả học để bố mẹ tải lên Google Drive.
- Hướng dẫn đầy đủ: [docs/HUONG-DAN.md](docs/HUONG-DAN.md)
- Kiểm tra dữ liệu: `node tests/verify-data.mjs` · Kiểm thử giao diện: `python3 -m http.server 8123 & node tests/e2e.mjs`
