# Minh Hạ Smart Learning 🦉

Ứng dụng web (PWA) ôn thi cuối học kỳ I lớp 5 dành cho bé Minh Hạ. Ứng dụng chạy ngoại tuyến, không cần đăng nhập và không gửi dữ liệu ra ngoài.

- Mở `index.html` qua một máy chủ HTTPS (GitHub Pages / Netlify) rồi chọn **Thêm vào MH chính** trên iPad.
- Hướng dẫn đầy đủ: [docs/HUONG-DAN.md](docs/HUONG-DAN.md)
- Kiểm tra dữ liệu: `node tests/verify-data.mjs` · Kiểm thử giao diện: `python3 -m http.server 8123 & node tests/e2e.mjs`
