# Thiệp Cưới Online — Xuân Giang & Kiều Chinh (27 – 28.12.2026)

Ứng dụng thiệp cưới online phong cách **Hỷ Đỏ Nền Trắng**.

## Hướng dẫn thêm ảnh cưới

1. Chép các ảnh cưới của Xuân Giang & Kiều Chinh vào thư mục `public/photos/` (ví dụ: `anh-1.jpg`, `anh-2.jpg`, ...).
2. Mở file `src/config/weddingData.js` và thêm các đường dẫn ảnh vào mảng `gallery` (theo hướng dẫn trong comment).
3. Nếu muốn gắn mã QR mừng cưới, thêm ảnh QR vào `public/assets/` và cập nhật `qrUrl`, `bank`, `accountNumber` trong `src/config/weddingData.js`.

## Kết nối Database Google Sheets (Lưu RSVP & Lời chúc)

1. Tạo một bảng tính mới tại [Google Sheets](https://sheets.google.com).
2. Chọn **Tiện ích mở rộng (Extensions) → Apps Script**.
3. Xoá code mặc định, dán toàn bộ nội dung file `google-apps-script/Code.gs` vào và bấm **Lưu (Ctrl+S / Cmd+S)**.
4. Bấm **Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment)**:
   - Loại: **Ứng dụng web (Web app)**
   - Thực thi dưới dạng (**Execute as**): **Tôi (Me)**
   - Ai có quyền truy cập (**Who has access**): **Bất kỳ ai (Anyone)**
5. Cấp quyền cho script và copy đường dẫn **Web app URL** (`https://script.google.com/macros/s/.../exec`) dán vào trường `wishesScriptUrl` trong `src/config/weddingData.js`.

## Lệnh chạy

- `npm start`: Chạy bản phát triển tại `http://localhost:3000`.
- `npm run build`: Đóng gói bản production vào thư mục `build/`.
# xuangiangkieuchinh
# xuangiangkieuchinh
