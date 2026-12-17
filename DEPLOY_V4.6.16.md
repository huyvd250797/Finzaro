# Finzaro V4.6.16 — Fund Transaction History & Timestamps

- Nâng cấp trực tiếp từ V4.6.15; không cần migration mới.
- Push source vào GitHub, giữ nguyên `npm run check` khi deploy Vercel.
- Vào Thêm → Quỹ gia đình → Lịch sử nạp/rút. Kiểm tra nhiều quỹ, giao dịch nạp/rút cũ, tài khoản đối ứng, ghi chú, chuyển trang và ngày giờ tạo.
- Kiểm tra Thu/Chi/Chuyển, giao dịch gần đây trên Dashboard lịch sử công nợ, lịch báo cáo và giao dịch đầu tư; tạo giao dịch có ngày hạch toán khác hôm nay để xác nhận thời điểm tạo lấy từ `created_at`, hiển thị UTC+7.
- Số dư đầu kỳ không phải giao dịch, chỉ hiển thị riêng. Lịch sử chỉ đọc, không làm thay đổi số dư.
