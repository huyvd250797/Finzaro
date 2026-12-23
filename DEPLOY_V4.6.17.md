# Finzaro V4.6.17 — Monthly Cashflow Overview

Baseline: V4.6.16. Không có migration SQL mới, không reset database.

1. Giải nén source, đồng bộ repository bằng Zipverra (giữ env hiện tại).
2. Vercel giữ `npm run check` (lint, typecheck, test, build), Node 22/npm 10 như baseline.
3. Sau deploy: Báo cáo → Thu – chi tháng. Chọn năm, xem tổng năm và 12 tháng; chạm tháng để xem giao dịch, tối đa 30 dòng/trang.
4. Đối chiếu tổng thu/chi với Tổng quan cùng năm và tiền tệ; thử năm trống, năm có chuyển khoản, quỹ và công nợ, tháng có lãi, đổi light/dark, màn hình nhỏ.

Dữ liệu: đọc đầy đủ ledger của người đăng nhập theo ngày giao dịch, giới hạn an toàn 100.000 giao dịch/năm từ loader hiện hữu. Chỉ tính standard income/expense trong tiền tệ ưu tiên; khoản gốc nợ, chuyển tiền, quỹ không tính. Lãi được tính nếu ledger ghi nhận thu/chi standard. Ngày giờ tạo dùng component V4.6.16. Lỗi tải dữ liệu không hiển thị tổng bằng 0 giả. Chuyển tháng hoặc trang đọc lại dữ liệu năm phía server để giữ tổng và chi tiết nhất quán trong cùng lượt tải.

Không thay đổi RPC, schema, RLS, dữ liệu giao dịch, hay ba tab báo cáo hiện hữu.
