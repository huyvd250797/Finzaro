# Finzaro V4.6.15 — Continuous Transaction Entry

Không có migration mới. Deploy ZIP từ V4.6.14, không cần xóa file thừa nếu repository đồng bộ sạch. Giữ nguyên `npm run check` trên Vercel.

Nghiệm thu: kiểm tra tối đa 5 thường dùng + 10 gần đây; lưu Thu/Chi/Chuyển liên tiếp, toast/thông báo thành công trong sheet, số tiền về trống, giữ ngày/tài khoản/danh mục, không đóng sheet, lỗi giữ nội dung và cho thử lại, chạm lưu liên tục chỉ tạo một giao dịch đang xử lý. Đóng sheet bằng Hủy hoặc X để trở về lịch sử hoặc lịch báo cáo.
