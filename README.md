# L'Éclat Beauté — Website Mỹ Phẩm Chính Hãng (Full Features)

## Cấu trúc thư mục (Tách riêng cho VS Code)
- `index.html` — Giao diện HTML (Trang chủ, Flash Sale cận date, Danh mục, Tư vấn Routine, Đăng nhập/Đăng ký, Giỏ hàng, So sánh, Yêu thích, Trang Quản trị).
- `styles.css` — CSS tùy chỉnh + hỗ trợ in phiếu giao hàng (`@media print`).
- `images/` — Trọn bộ 22 ảnh chụp studio sản phẩm (`p1.jpg` đến `p22.jpg`).
- `app.js` — Toàn bộ dữ liệu sản phẩm mẫu và logic ứng dụng.
- `firebase-config.example.js` — File mẫu để kết nối Firebase Auth (Google/Facebook thật) & Firestore khi triển khai thực tế.

## Tính năng nổi bật đã tích hợp
1. **Đặc thù ngành mỹ phẩm:** Cảnh báo xung đột hoạt chất trong giỏ hàng (Retinol + BHA / Vitamin C), So sánh tối đa 3 sản phẩm (tính giá/10ml), Danh sách yêu thích (Wishlist) kèm số ngày dùng dự kiến, Lọc & gửi đánh giá theo loại da.
2. **Tăng doanh thu & Giữ chân:** Đẩy lô hàng cận date (< 30 ngày) từ Admin lên Flash Sale -40% ngoài trang chủ, Tích điểm nâng hạng thành viên (Silver / Gold -3% / VIP -5%), Mã VietQR động theo tổng tiền & mã đơn.
3. **Quản trị & Vận hành:** Phân quyền Admin/Khách hàng, In phiếu giao hàng / Lưu PDF, Xuất file Excel (`.csv` UTF-8) cho đơn hàng & tồn kho, file cấu hình mẫu Firebase.

## Tài khoản thử nghiệm
- **Admin:** `admin@leclat.vn` / `Admin@123` (Mở toàn bộ trang Quản trị)
- **Khách hàng:** `khachhang@leclat.vn` / `123456` (hoặc Đăng ký / Google / Facebook)
