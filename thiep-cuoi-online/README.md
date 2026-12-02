# Thiệp Cưới Online — L'Amour Éternel

Website thiệp cưới điện tử cao cấp theo phong cách **Haute Couture Editorial**, tương thích mượt mà cả điện thoại lẫn máy tính, không cần build phức tạp (chỉ cần HTML/CSS/JS thuần, dễ dàng deploy miễn phí lên GitHub Pages, Netlify hoặc Vercel).

## ✨ Điểm Nổi Bật
1. **Hiệu ứng Mở Phong Bì 3D & Niêm Phong Sáp**: Khách chạm vào con dấu sáp để mở phong bì giấy cotton với hiệu ứng pháo sáng ánh vàng champagne và thiệp mời trượt lên.
2. **Cá Nhân Hóa Tên Từng Khách Mời**: Gắn `?guest=Tên+Khách` vào cuối URL (hoặc dùng công cụ **Tạo link mời ghi tên riêng** ngay dưới chân trang) để hiển thị tên khách trang trọng trên phong bì, ảnh bìa và tự động điền vào form RSVP.
3. **Nhạc Nền Piano Lãng Mạn & Đĩa Than Xoay**: Tự động phát bản Piano tổng hợp ấm áp bằng Web Audio API (hoặc thay bằng file `.mp3` bài hát yêu thích của bạn).
4. **Thiệp Báo Hỷ, Đếm Ngược & Lưu Lịch (.ics)**: Đếm ngược thời gian thực đến giờ hôn lễ và nút tải lịch `.ics` lưu thẳng vào Apple Calendar / Google Calendar.
5. **Chuyện Tình Yêu, Lịch Trình, Dress Code & Album Lightbox**: Thiết kế kiểu tạp chí thời trang cưới với thanh tiến trình khi cuộn và trình xem ảnh toàn màn hình hỗ trợ vuốt tay + phím mũi tên.
6. **Xác Nhận Tham Dự (RSVP) & Sổ Lưu Bút Trực Tiếp**: Khách xác nhận tham dự, chọn số lượng khách, ghi chú ăn chay và gửi lời chúc hiển thị ngay lập tức kèm hiệu ứng ăn mừng.
7. **Hộp Mừng Cưới VietQR**: Tích hợp tab Mừng Chú Rể / Cô Dâu, tự động tạo mã VietQR và sao chép số tài khoản 1 chạm.

## 🛠 Hướng Dẫn Chỉnh Sửa Nhanh (5 Phút)
Mọi nội dung của thiệp đều nằm gọn trong duy nhất một tệp: **`js/config.js`**.
- **Đổi tên, ngày giờ, cha mẹ hai họ, địa điểm, link bản đồ, dress code**: Chỉnh sửa trực tiếp trong `js/config.js`.
- **Thay ảnh cưới của bạn**: Chép ảnh vào thư mục `assets/images/` (hoặc dán trực tiếp URL ảnh online) và cập nhật mục `images` & `loveStory` trong `js/config.js`.
- **Thay nhạc nền riêng**: Chép file `.mp3` vào `assets/audio/` và điền đường dẫn vào `music.audioUrl` trong `js/config.js`.
- **Thay mã QR Mừng Cưới**: Điền đúng `bankCode` (VD: `VCB`, `TCB`, `MB`, `ACB`, `TPB`...), `accountNumber`, `accountName` hoặc dán ảnh QR của bạn vào `qrImageUrl`.
- **Thu thập RSVP về Google Sheets**: Khi sẵn sàng, tạo 1 Google Apps Script Web App nhận POST JSON và dán URL vào `rsvp.webhookUrl` trong `js/config.js`.
