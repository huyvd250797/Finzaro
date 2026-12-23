## V4.6.21 — Clean Interaction Feedback

- Remove decorative press and pending navigation outlines; retain brightness, scale and keyboard focus.
- No database changes.

## V4.6.20 — Interaction Feedback & Responsive UX

- Global press acknowledgement and immediate pending navigation highlight.
- No database changes.

## V4.6.19 — Unified Report Ledger Build Fix

- Fix TS2322: legacy monthly error boundary uses statements navigation.
- Preserve legacy redirect and financial logic. No SQL migration.

## V4.6.18 — Unified Report Ledger (2026-12-23)

- Integrate monthly cashflow into statements with two view modes and three primary tabs. Legacy monthly URL redirects. No migration.

## V4.6.17 — Monthly Cashflow Overview (2026-12-23)

- Tab Thu – chi tháng: chọn năm, đủ 12 tháng, tổng thu/chi/ròng cả năm.
- Chi tiết giao dịch theo tháng, phân trang 30 dòng, thời điểm tạo giữ nguyên.
- Tái sử dụng standardFlowValue, không tính chuyển nội bộ, gốc công nợ, nạp/rút quỹ; không quy đổi tiền tệ.
- Không có migration mới.

## V4.6.16 — Fund Transaction History & Timestamps (2026-12-16)

- Lịch sử nạp/rút theo từng quỹ từ ledger, phân trang 30 giao dịch; không ghi nhận số dư đầu kỳ thành giao dịch.
- Hiển thị thời điểm tạo `dd/MM/yyyy - HH:mm` (Asia/Ho_Chi_Minh) ở góc dưới phải giao dịch thường, Dashboard, công nợ, lịch báo cáo, giao dịch đầu tư và lịch sử quỹ.
- Giữ nguyên nghiệp vụ và schema/RPC.

## V4.6.15 — Continuous Transaction Entry

- Tăng gợi ý thường dùng từ 3 lên 5; giữ 10 gần đây.
- Lưu thành công giữ modal mở, xóa số tiền, nội dung tùy chỉnh và ghi chú; giữ ngày, danh mục và tài khoản.
- Phản hồi thành công ở thanh lưu; khóa thao tác khi đang xử lý, không reset khi lỗi.
- Không đổi schema/RPC.

## V4.6.14 — Recent & Frequent Transaction Quick Picks (2026-11-25)

- Tách danh sách đề xuất nhập giao dịch thành 2 hàng cuộn ngang: tối đa 3 giao dịch dùng nhiều nhất và tối đa 10 giao dịch gần đây, tránh trùng giữa hai hàng.
- Đếm tần suất theo loại, nội dung, danh mục và tài khoản (không phụ thuộc số tiền); lấy số tiền từ lần thực tế gần nhất.
- Tăng phạm vi dữ liệu đề xuất khi thêm nhanh lên tối đa 160 giao dịch để đủ lịch sử; giữ thao tác chạm để điền tự động, không tạo giao dịch.
- Không thay đổi database, không cần migration SQL.

## V4.6.13 — Unified Money Entry UX (2026-11-22)

- Chuẩn hóa 6 trường nhập tiền/tỷ giá của module Tài sản thành `MoneyCalculatorInput` của Finzaro: giá mua, phí mua, giá dự phòng, giá giao dịch, phí giao dịch, tỷ giá USDT/VND.
- Hiển thị nhóm hàng nghìn bằng dấu chấm, phần thập phân bằng dấu phẩy, hỗ trợ nút máy tính, ký hiệu ₫ hoặc USDT sát với số tiền.
- Với VND, chỉ khi gửi form mới đổi phần thập phân sang dấu phẩy để `parseVndAmount` không nhầm `1.250` thành 1.250 ₫ trong khi người dùng định nhập 1,25 ₫.
- Với crypto, giữ giá/phí 8 chữ số phần thập phân; số lượng tài sản và lãi suất không đổi cơ chế nhập. Giá nhập từ cơ sở dữ liệu bỏ số 0 thập phân dư khi hiển thị nhưng không chỉnh sửa giá trị đã lưu.
- Không thay schema/RPC; không có migration SQL mới. Giữ nguyên 9 module và các chức năng V4.6.12.

## V4.6.12 — Keyboard-Safe Forms & Family Fund Deletion (2026-11-21)

- Fix iOS keyboard overlay on full-screen family/debt forms: responsive height bound to the actual VisualViewport; remove rigid 100dvh sizing, including on iPhone PWA.
- Scroll focused inputs, textareas, and comboboxes into the visible region above the keyboard in sheets and in the dashboard page.
- Avoid unwanted iOS input zoom with >=16px font size; keep modal scrolling independent from the background page.
- Add **Xóa quỹ** with explicit confirmation and user-scoped SECURITY DEFINER RPC. Untouched funds are deleted; zero-balance funds with history are archived; funded active history is protected.
- New migration: `20261121220000_family_fund_delete_v4612.sql`. No changes to transfers, receipts or spending rules.

## V4.6.11 — Family Opening Balance & Dashboard Privacy (2026-11-21)

- Quỹ gia đình: số dư đầu kỳ nhập ngay khi tạo hoặc một lần cho quỹ chưa phát sinh giao dịch; không tự tạo Thu/Chi/Chuyển.
- Thêm migration `20261121190000_family_fund_opening_v4611.sql` với RPC tạo mới và khai báo an toàn, khóa dòng và chặn ghi trùng.
- Nút con mắt được chuyển lên header cạnh Dark Mode; toàn bộ giá trị tiền trên Dashboard dùng cùng cơ chế che `******` trong phiên trình duyệt.
- Xu hướng tài chính: cột thu/chi, đường số dư tiền, hai trục đúng đơn vị, card kỳ đang chọn, biểu đồ phóng to và nhãn rõ phạm vi tiền.
- Giữ nguyên 9 module, Supabase RPC V4.6.6–V4.6.7 và các giao dịch hiện hữu.

## V4.6.10 — Accounts Redeclaration Deploy Hotfix (2026-11-21)
- Khắc phục lỗi deploy TypeScript **TS2451** tại `app/(dashboard)/accounts/page.tsx`: chỉ khai báo một lần `defaultMeta`, `activeAccounts` và `balances`; loại bỏ hai biến dư `regularAccounts`/`familyAccounts` không được sử dụng.
- Giữ nguyên 9 module, Công nợ, Quỹ gia đình, full-screen modal và card Dashboard của V4.6.9.
- Thêm bài kiểm thử hồi quy để phát hiện khai báo trùng biến top-level trong hàm `AccountsPage`.
- **Không có migration mới**; không thay đổi schema, RPC hoặc dữ liệu tài chính.

## V4.6.9 — Dedicated Debts & Family Funds UX (2026-11-21)
- Công nợ và Quỹ tiết kiệm gia đình được tách khỏi màn hình Tài khoản & Ví thành hai module riêng `/debts` và `/funds` — tổng cộng **9 module**.
- Thêm điều hướng trực tiếp ở sidebar desktop, menu **Thêm** mobile, liên kết từ Tài khoản & Ví.
- Modal **full-screen trên mobile** cho tạo/sửa công nợ, thu hồi/trả nợ, tạo/sửa quỹ và gửi/rút tiền. Không thêm các form bên dưới card; trạng thái đang lưu và chống gửi trùng được giữ nguyên.
- Dashboard thêm card Quỹ gia đình và card Công nợ với số dư phải thu/phải trả, và lối tắt tạo mới.
- Các RPC tài chính, bảng dữ liệu, chính sách RLS, sổ Thu/Chi và logic điều chuyển tiền giữ nguyên. **Không có migration mới.**

## V4.6.8 — Personal Debt Deploy Hotfix (2026-11-21)
- Fix build-blocking ESLint `react-hooks/set-state-in-effect` in `components/personal-debt-panel.tsx`.
- Remove the synchronous `useEffect` state update from `RequestKeyInput`. Keep the request key on an uncontrolled hidden input, initialized on the first real form submission; repeat submits reuse the same key to preserve idempotency.
- Retain personal loans, repayments, user balances, family savings, and existing V4.6.7 SQL unchanged.
- **No new SQL migration.** If V4.6.7 migration already ran, only deploy the new ZIP.

## V4.6.7 — Personal Lending & Borrowing Management (2026-11-21)
- Thêm **Công nợ cá nhân** (người khác nợ tôi / tôi đang nợ) tại Tài khoản & Ví, giữ nguyên 7 module.
- Tạo khoản vay mới bằng giao dịch tiền thực tế hoặc nhập dư nợ cũ không chạm đến ngân hàng. Luồng ghi tiền và dư nợ chạy nguyên tử bằng RPC user-scoped.
- Gốc cho vay/vay và hoàn trả là `transfer` có mục đích `personal_debt`, không phải khoản Thu/Chi. Lãi thực nhận/trả là giao dịch Thu/Chi chuẩn có danh mục riêng, được ghi đồng thời với trả gốc.
- Theo dõi nợ gốc, các lần trả từng phần, lãi đã thực nhận/trả, quá hạn và sắp đến hạn, sửa metadata, lưu trữ khi tất toán; chỉ cho xóa khoản nợ cũ chưa có dòng tiền.
- Bảo vệ RLS cho hai bảng mới, kiểm tra quyền sở hữu và tài khoản VND, khóa giao dịch đồng thời; chống gửi lại cùng request key, không xóa hay chuyển đổi dữ liệu vay cũ.
- Migration mới: `supabase/migrations/20261121150000_personal_lending_borrowing_v467.sql`. Không thêm tự động đồng bộ nền, cron hoặc nguồn giá thị trường mới.

## V4.6.6 — Family Savings Fund Management (2026-11-20)
- Quỹ gia đình trong Tài khoản & Ví: VND, mục tiêu, đóng góp tháng, kỳ hạn và lãi suất dự kiến. Quỹ không tính vào số dư khả dụng nhưng có trong tổng tiền đang quản lý.
- Tạo/cập nhật quỹ và gửi/rút quỹ qua RPC SECURITY DEFINER có kiểm tra auth.uid() và khóa tài khoản, ghi nhận chuyển khoản nội bộ có hai bút toán. Không phát sinh Thu/Chi khi chuyển tiền.
- Tổng quan: hiển thị thêm số dư Quỹ gia đình và Tổng tiền đang quản lý, không thay đổi cách tính Thu/Chi.
- Lịch sử giao dịch: vuốt trái để hiện Sửa/Xóa, giữ Nhân bản/Sao chép trong menu thay vì bốn nút luôn hiển thị.
- Sửa khoản Thu/Chi: useActionState trả lỗi trong form, không đóng sheet khi thất bại; khóa nút và thông báo đang cập nhật.
- Cần migration `20261120203000_family_savings_fund_v466.sql`. Không sửa dữ liệu savings cũ; không bật đồng bộ giá nền.

## V4.6.5 — Portfolio Mobile Layout & Save Feedback (2026-11-20)
- Tách hoàn toàn hàng nút **Làm mới / Thêm tài sản** khỏi vùng tổng giá trị, trả lại toàn bộ chiều ngang cho tổng tiền trên iPhone.
- Thống nhất mọi số tiền VND trong module Tài sản và card Tài sản ở Tổng quan: `số tiền ₫`, ký hiệu **₫** đứng ngay sau số tiền và không rớt dòng; hỗ trợ số âm và số tiền lớn, giữ nguyên `USDT` cho giá gốc crypto.
- Thu gọn hai KPI Giá vốn / Lãi lỗ và card tài sản trên mobile; mỗi KPI hiển thị một dòng tiền với ký hiệu kèm theo; các nhóm Vàng/Chứng khoán/Crypto thành dòng gọn.
- Form **Thêm/Sửa tài sản** dùng `useActionState` để hiển thị spinner/`Đang lưu thay đổi...` hoặc `Đang thêm tài sản...`, `aria-busy`, khóa nút Lưu/Hủy và chặn gửi lặp trong khi request đang xử lý, kể cả footer được render qua portal.
- Giữ nguyên giá thị trường PNJ/Vietcap/Binance, các RPC của V4.6.4 và lịch sử mua/bán. Không chạy Cron hoặc đồng bộ giá nền. **Không có SQL migration mới**.

## V4.6.4 — Portfolio UX & Snapshot Fix (2026-11-20)
- Thiết kế lại UI/UX module **Tài sản** theo hướng gọn hơn: khối tổng quan rõ ràng, giảm mô tả dài dòng, số tiền chính đứng riêng một dòng để không bị rớt dòng trên màn hình hẹp.
- Danh mục tài sản được tinh gọn lại card hiển thị; tiếp tục giữ bộ lọc, tìm kiếm, lãi/lỗ, giá hiện tại và thao tác **Sửa / Mua-Bán**.
- Bổ sung **xóa tài sản** bằng RPC owner-scoped mới `portfolio_delete_v464`; xóa cả vị thế và lịch sử mua/bán thuộc chính tài sản đó.
- Sửa lỗi **`permission denied for table portfolio_snapshots_v460`** khi bấm *Lưu thống kê hôm nay* bằng RPC owner-scoped mới `portfolio_save_snapshot_v464`, thay cho upsert trực tiếp từ action.
- Cải thiện nguồn giá vàng PNJ: ưu tiên bảng giá chính thức `https://www.giavang.pnj.com.vn/home`, có fallback URL cũ nếu cần.
- Migration mới: `supabase/migrations/20261120190000_portfolio_ux_snapshot_delete_v464.sql`. Chạy **sau V4.6.0 + V4.6.1 + V4.6.2** trước khi deploy source.

## V4.6.3 — Market Price Reliability Deploy Fix (2026-11-20)
- Phát hành lại bản sửa `npm run check` của V4.6.2 với **phiên bản mới** theo quy ước dự án; không phát hành hai source ZIP khác nhau cùng một version.
- Đồng bộ version tại `package.json`, `lib/app-version.ts`, giao diện và các assertion phiên bản của bài kiểm thử; giữ test loader `require('typescript')` để chạy trên Vercel không phụ thuộc đường dẫn Node.js cục bộ.
- Giữ nguyên module Tài sản, logic PNJ/Vietcap/SSI/Binance, giá vốn và giao dịch; không kích hoạt lại đồng bộ nền.
- **Không có migration mới**. Tiếp tục dùng migration V4.6.2 nếu đã áp dụng. Không cần chạy lại SQL.
- Các kiểm thử và kiểm tra cấu trúc phát hành được chạy lại cho bản V4.6.3; production build thực tế cần xác minh trên Vercel.

### V4.6.2 — Deploy Hotfix: Portable TypeScript Test Loader (2026-11-20)
- Khắc phục lỗi `npm run check` trên Vercel: `tests/v462-market-price-reliability.test.mjs` không còn import TypeScript từ đường dẫn tuyệt đối thuộc máy phát triển, mà dùng `require('typescript')` từ devDependencies.
- Không đổi logic PNJ/Vietcap, màn hình Tài sản, version ứng dụng, schema hoặc migration của V4.6.2. Không chạy lại SQL khi đã chạy migration V4.6.2.
- 340/340 bài test offline đạt; full lint/typecheck/Next production build cần Vercel xác minh do môi trường đóng gói chưa cài dependencies đầy đủ.

## V4.6.2 — Market Price Reliability Fix (2026-11-20)
- Fix regex integer quantity crash on stock create/edit/trade.
- PNJ official public board, strict bid-price parsing and VND/chi normalization; publisher timestamp when available.
- Public Vietcap via vnstock-js v2, optional SSI fallback, scoped SQL provider constraint update.
- Manual price provenance, missing-price reasons, incomplete totals, live gold conversion and capital preview.
- No background sync, cron, Supabase market cache or realtime.

## V4.6.1 — Asset Management UX & Edit (2026-11-20)
- Thiết kế lại giao diện Tài sản mobile-first: tổng quan giá trị, vốn, lãi/lỗ; bộ lọc + tìm kiếm; các card hiển thị giá thị trường, giá vốn, số lượng, nguồn giá và trạng thái định giá; nút **Sửa** và **Mua/Bán** rõ ràng.
- Chuyển thao tác Thêm/Sửa/Mua/Bán thành bottom sheet có form phân nhóm, sticky footer và thao tác thuận tiện trên iPhone; chuyển tỷ giá, lịch sử, snapshot và lưu trữ sang khu vực công cụ gọn nhẹ.
- **Sửa tài sản**: tên, mã, sàn/loại vàng, nguồn giá, giá thủ công; chỉnh số lượng, giá mua và phí của **giao dịch mua ban đầu**. SQL cập nhật theo owner, khóa vị thế và phát lại lịch sử mua/bán để tính lại giá vốn, số lượng còn lại, lãi/lỗ thực hiện; từ chối sửa nếu khiến lần bán lịch sử không hợp lệ.
- Migration V4.6.1 bổ sung `portfolio_edit_v461` và `portfolio_opening_trades_v461`; không xóa hoặc làm mất dữ liệu V4.6.0 và không đụng đến Thu/Chi/ví. Lịch sử snapshot đã lưu giữ nguyên.

## V4.6.0 — Multi-Asset Portfolio (2026-11-19)
- Thêm module Tài sản: vàng 24K/9999 (đổi chỉ, cây, phân), chứng khoán VN (SSI FastConnect khi có consumer credentials) và Crypto (giá Binance Spot USDT).
- Giá vốn bình quân sau nhiều lần mua; bán từng phần tính lãi/lỗ đã thực hiện; giao dịch portfolio độc lập với ledger Thu/Chi để tránh tính trùng.
- Tổng danh mục VND, tỷ trọng 3 nhóm, lãi/lỗ tạm tính; báo giá thiếu được đánh dấu, không tự ước lượng bằng 0. USDT/VND yêu cầu tỷ giá người dùng cung cấp; snapshots ghi thủ công khi đủ giá.
- Migration mới `supabase/migrations/20261119220000_multi_asset_portfolio_v460.sql` tạo 4 bảng riêng, RLS, và 3 RPC giao dịch atomic. Legacy `investment_assets` giữ nguyên.
- Khởi tạo giá ưu tiên PNJ bảng giá công khai (best-effort), SSI API có quyền truy cập, Binance public; hỗ trợ nhập giá thủ công khi không có giá xác thực.

## V4.5.8 — Comparison Icon Alignment Fix (2026-11-17)
- Dashboard: chỉnh bố cục dòng chênh lệch từ `inline-flex` tách icon và chuỗi dài sang văn bản inline. Nhóm icon và nhãn chiều biến động (`Tăng chi` / `Giảm chi` / `Tăng thu` / `Giảm thu` hoặc `Chi/Thu vượt/thấp hơn`) bằng `inline-flex` có khoảng cách đúng **2px**, `whitespace-nowrap` để luôn cùng một dòng; phần tiền và tỷ lệ có thể xuống dòng tự nhiên.
- Icon `TrendingUp`/`TrendingDown` giữ hình gấp khúc và màu theo tác động tài chính; text vẫn căn phải, icon ở sát nhãn không bị trôi sang khoảng trống của card khi màn hình hẹp.
- Giữ nguyên dữ liệu/công thức, UI các module khác và RPC `dashboard_period_comparison_v457`. **Không cần migration mới** cho V4.5.8.

## V4.5.7 — Full Previous Period Comparison (2026-11-17)
- Dashboard đối chiếu **toàn bộ ngày/tháng/năm trước**, không còn so sánh cùng ngày lũy kế tháng/năm trước. Kỳ hiện tại vẫn tính đến hôm nay.
- Icon chênh lệch chuyển thành `TrendingUp`/`TrendingDown` gấp khúc giống hình, màu dựa trên tác động tài chính; zero dùng `Minus`.
- Kỳ tháng/năm chưa kết thúc hiển thị "thấp hơn/vượt" so với tổng kỳ trước, tránh kết luận tăng/giảm trọn kỳ.
- Bổ sung RPC `dashboard_period_comparison_v457` (migration mới, read-only, RLS invoker), xác thực `v457` và range; giữ `v455` để rollback và fallback ledger đúng full period nếu thiếu RPC.

## V4.5.6 — Comparison Direction Icons (2026-11-17)
- Dashboard card so sánh Thu/Chi bổ sung icon/mũi tên trực quan đứng trước nội dung biến động: **Tăng chi, Giảm chi, Tăng thu, Giảm thu**. Mũi tên phản ánh hướng tăng/giảm thực tế; màu sắc vẫn phản ánh tác động tài chính theo quy tắc V4.5.5.
- Trường hợp không đổi hiển thị icon trung tính; trường hợp kỳ trước bằng 0 (`Mới phát sinh`) vẫn hiển thị biểu tượng tăng để nhấn mạnh có phát sinh mới.
- Không thay đổi công thức, RPC hay database schema. **Không có migration mới**; tiếp tục dùng migration V4.5.5.
- Bàn giao kèm `DEPLOY_V4.5.6.md`; V4.5.5 migration vẫn là điều kiện tiên quyết nếu môi trường chưa áp dụng.

## V4.5.5 — Financial Comparison Clarity Fix (2026-11-17)

- Công thức chênh lệch chuẩn `kỳ hiện tại - kỳ trước` cho Thu và Chi; dấu +/- thể hiện biến động, màu sắc chỉ phản ánh tác động tài chính. Hiển thị “Giảm chi 1.155.000 đ (−96,25%)” nếu 45.000 đ so với 1.200.000 đ.
- Kỳ trước 0: hiển thị “Mới phát sinh” thay vì phần trăm giả định; cả hai bằng 0: “Không phát sinh ở cả hai kỳ”.
- Đối chiếu ngày với **toàn bộ ngày hôm qua** (phương án B); tháng/năm đang diễn ra đối chiếu **từ đầu kỳ đến cùng ngày trong kỳ trước**, có xử lý tháng ngắn/năm nhuận. Nhãn và liên kết tra cứu giao dịch kỳ trước rõ ràng.
- Migration V4.5.5 cập nhật RPC `dashboard_snapshot_v450` để loại bỏ giao dịch tương lai khỏi Thu/Chi hiện tại và thêm RPC xác thực read-only `dashboard_period_comparison_v455` trả cả tổng Thu/Chi của kỳ hiện tại và kỳ so sánh. Dashboard đối soát 6 tổng hiện tại để tránh hiển thị số liệu sai.
- RPC v455 chưa triển khai: fallback ledger được dùng để tính đúng kỳ; lỗi DB thật vẫn bị báo thay vì âm thầm thay bằng 0. Không sửa/xóa dữ liệu giao dịch hay tài khoản.
- Số chênh lệch 1.254.000 đ từ trường hợp thực tế chưa thể xác minh nếu không có dữ liệu giao dịch của người dùng; cung cấp truy vấn đối soát read-only trong tài liệu triển khai.

## V4.5.4 — Category Drag Lint Deploy Hotfix (2026-11-15)

- Sửa lỗi deploy ESLint `react-hooks/immutability` tại `components/category-manager-grid.tsx`: thay `scroller.scrollTop += delta` bằng API DOM `scroller.scrollBy(0, delta)` trong handler kéo thả; giữ nguyên tự cuộn vùng danh mục.
- Sửa hai cảnh báo: sử dụng tham số `type` để xác thực loại giao dịch trong `parseQuickEntryState`, xóa import `createRequire` không dùng trong test danh mục.
- Giữ nguyên các cải tiến Quản lý danh mục V4.5.2 và công thức so sánh Thu/Chi V4.5.3. Không sửa SQL, không cần migration.
- Đồng bộ phiên bản 4.5.4, thêm test hồi quy. Giữ strict release gate đầy đủ, không tắt ESLint hoặc TypeScript.

## V4.5.3 — Financial Comparison Logic Fix (2026-11-15)

- **Chi tiêu:** Chênh lệch = kỳ trước − kỳ hiện tại; chi nhiều hơn hiển thị âm/đỏ, chi ít hơn hiển thị dương/xanh ở cả Hôm nay, Tháng này và Năm nay.
- **Thu nhập:** Chênh lệch = kỳ hiện tại − kỳ trước; tăng xanh lá, giảm đỏ. Đổi Thu/Chi cập nhật đồng thời cả dấu, % và màu.
- **Kỳ trước bằng 0:** Theo quy ước UI đã yêu cầu, có phát sinh mới hiển thị ±100% theo chiều Thu/Chi; cả hai kỳ bằng 0 hiển thị 0%. Có tooltip nói rõ đây là quy ước hiển thị, không phải tăng trưởng toán học từ 0.
- **Bố cục:** Giữ phần so sánh nhỏ và căn phải cùng hàng số tiền; tỷ lệ phần trăm tròn không in thêm hai chữ số thập phân. Chuẩn hóa `-0` thành 0 trung tính.
- **Compatibility:** Xây dựng trên **V4.5.2**, giữ Quản lý danh mục mới và toàn bộ nghiệp vụ báo cáo. Không sửa RPC hay DB. **Không có migration SQL mới.**
- **QA:** Thêm 12 trường hợp kiểm thử hành vi (income/expense, zero, equal, error inputs, sign/color, V4.5.2 regressions). Full production build cần xác nhận trên Vercel.

## V4.5.2 — Category Management UX Polish (2026-11-15)

- **Category management:** show one tab at a time (Chi tiêu / Thu nhập), defaulting to Chi tiêu; filtered category counts and archive mode stay within the same screen.
- **Card interaction:** remove four edit/archive/arrow buttons from every card. Tapping a card opens an accessible iOS-friendly bottom-sheet modal for name, parent, icon and color; archiving/restoring requires confirmation. Creation also occurs in the modal.
- **Live updates:** category mutations return validated server responses; only after confirmed success do changed/new cards update locally and the modal close. On failure keep the edited form and show a recoverable error. Revalidation updates other screens without manual page reload.
- **iPhone-style sorting:** long press ~420ms to enable jiggle mode, drag between positions; adjacent tiles move with a FLIP animation. Persist complete order on drop; roll back on server rejection, and exit mode with Xong or tapping outside. Alternative Alt+Arrow keyboard sorting and reduced-motion support remain.
- **Compact copy:** remove nonessential instructional paragraphs from primary screens and settings cards; retain financial warnings, reconciliation/error states, user identity and operation-critical limits.
- **Release policy:** keep all six modules, all 95 existing SQL files (including 28 migrations), Supabase RLS/ownership checks and strict `lint → typecheck → test → build`. No SQL migration or new npm dependency.
- **Validation:** 280 Node tests passed including 10 V4.5.2 regressions; TS/TSX syntax and CSS parsing passed. Full npm lint/typecheck/Next production build must be checked on Vercel if dependencies unavailable in the packaging environment.

## V4.5.1 — Dashboard Period Comparison (2026-11-15)

- **Daily:** both income and expense cards show the amount and signed percentage relative to the entire previous day.
- **Monthly:** compare current calendar month's total to the **complete previous calendar month**.
- **Yearly:** compare current calendar year's total to the **complete previous calendar year**, even when it is older than the 365-day trend-chart window.
- **Presentation:** place smaller comparison metrics to the right of the main amount; negative values red, positive values green, unchanged values neutral. Locale `vi-VN` formats percentages to two decimals. When the prior total is zero and the current total is positive, show `—%` instead of a misleading +100%.
- **Data:** add authenticated read-only invoker RPC `dashboard_period_comparison_v451`, fetching six totals in one request parallel to existing V4.5.0 snapshot. Strictly validate RPC date, currency and all six amounts. Only `standard` income/expense entries in selected currency are included; no transfers, loan or FX leakage. If the migration has not been applied, fall back to ledger over the complete previous year; real database failures are not concealed.
- **Release:** patch bump V4.5.0 → V4.5.1. Retain all existing 6 modules, UX, reports and prior SQL. Add one new migration and 12 regression tests. No changes to existing transactions, database tables or account balances.

## V4.5.0 — Mobile Finance UX & Reporting Layout (2026-11-14)

- **Reports mobile:** changed four-column category/account summaries to adaptive fixed-width tables with wrapped category names and amounts; mobile transaction detail now shows all five fields in legible stacked rows without sideways scrolling.
- **Quick Add:** frequent category chips now show each category's actual icon and saved color, retaining one horizontal swipe row.
- **Dashboard privacy:** new Eye/EyeOff control beside Available Balance; masks only the balance with five asterisks and restores exact value.
- **Dashboard dual-flow:** added Chi/Thu toggle independently to Today/This Month/This Year cards. Each mode shows correct total, count, categories, recent transactions and link filters, excluding transfers, debt-purpose transactions and other currencies.
- **Fast RPC:** new read-only, user-scoped `dashboard_snapshot_v450` aggregates income and expense per 3 periods, preserving chart and balance fields; ledger fallback if RPC not installed. Preserves all 93 historical SQL files; adds one migration.
- **PWA:** use actual `finzaro-v0012-192.png` logo on both React startup splash and `/pwa`, matching header and installed app icon.
- **Quality:** 258/258 automated tests, including 10 new V4.5 regressions; TypeScript AST syntax, CSS syntax and isolated strict typecheck pass. Full lint/Next production build not locally verified due missing npm packages (`EAI_AGAIN`); keep strict Vercel release gate.

## V4.4.0 — Reporting Trust & UX (2026-11-14)

- Removed Quick Add transaction templates and deprecated device-local template payloads; kept user-isolated saved account/category preferences and single-tap actions.
- Frequently used category chips now swipe horizontally on one line. Moved transaction title directly beneath the amount field.
- Increased iPhone category grid to four full rows (336px) before vertical scrolling; corrected magnifier/placeholder spacing with dedicated input padding.
- Added a visible reconciled-status indicator for Report Overview after a fully loaded period. Financial Statements and Print now refuse to show unverified totals and suppress export/print controls when reconciliation fails, using the same policy as Excel/CSV export.
- Preserved six modules, financial flow calculations, transaction RPCs and all 93 existing SQL files; **no new migration**.
- Added ten V4.4-specific regression tests (248/248 Node tests pass). Full ESLint/typecheck/Next production build requires Vercel because npm registry unavailable in packaging environment (`EAI_AGAIN`).

## V4.3.0 — One-Tap Transaction UX (2026-11-14)

- One-tap mobile quick add with remembered type; smart account/category defaults after server-confirmed save.
- Transaction templates per user/device (create/apply/delete), category search and frequently selected chips.
- Fast transaction save with pending lock, server-confirmed feedback and RSC refresh.
- Duplicate-to-draft and bottom-sheet quick edit; existing batch copy unchanged.
- iOS footer actions for editing, quick-add paint telemetry; no SQL migration.
- Keep six modules, strict release quality gate and all financial RPC validations.

## V4.2.2 — Report RPC Type Safety & Deploy Hotfix (2026-11-14)

- **Fix Vercel TypeScript TS18046:** `features/reports/load-period-snapshot.ts` was reading `.data` / `.error` on `summaryResult` inferred as `unknown`, because the optional `report_period_summary_v412` RPC is not part of the current generated Supabase `Database` types. Added a runtime RPC response-envelope type guard before reading its properties, retaining strict TypeScript rather than bypassing the release gate.
- **Preserve report correctness:** successful RPC still supplies rows to `snapshotFromSummaryRows`; only `42883`/`PGRST202` (missing RPC) use the existing ledger compatibility path; malformed responses and genuine database errors raise errors rather than returning misleading totals.
- **Regression coverage:** added isolated strict TypeScript tests reproducing TS18046 without narrowing and verifying the guarded version; runtime tests for success, missing-RPC fallback, malformed response and database errors.
- **Version/packaging:** bump active app/package metadata to `4.2.2`; update historical release-name/version assertions. No functional UI changes, SQL changes, npm dependency changes or Supabase migration; keep 6 modules and strict `lint → typecheck → test → build` Vercel gate.
- **Validation:** node regression tests and release source checks pass. Full project `npm run check`/Next.js production build are **not locally verified** because npm registry DNS fails in the packaging environment (`EAI_AGAIN`); final CI/Vercel verification remains required.

## V4.2.1 — React Error Boundary & Release Gate Hotfix (2026-11-14)

- **Fix Vercel lint errors `react-hooks/error-boundaries`:** render Dashboard and Reports JSX *after* `try/catch`, not inside it. The catch handles only authenticated snapshot-loading failures. This keeps the current authenticated Supabase data pipeline, spending cards, trend chart and financial reconciliation untouched.
- **Clean two lint warnings:** capture the trend-modal expand button ref in effect setup before its cleanup, and remove an unused variable from a regression test.
- **Preserve behavior:** no change to financial calculations, report period filters, transaction mutations, SQL/RPC, active 6-module structure or the V4.2.0 migration.
- **Release discipline:** bump package/runtime version to `4.2.1`, keep the full `lint → typecheck → tests → build` Vercel gate, add four TypeScript-AST regression tests that prevent JSX inside data-loading try blocks.
- **QA:** 221/221 node tests pass, 149 source files parse, CSS parses and all 93 SQL files match V4.2.0 byte-for-byte. Full ESLint/typecheck/Next production build **not verified** because npm dependency installation timed out in this environment. Run the complete gate on Vercel/staging before production approval.

## V4.2.0 — Unified Fast Data Layer (2026-11-13)

- Replaced duplicated Dashboard KPI/trend/spend loaders with authenticated DB `dashboard_snapshot_v420` (one grouped response, currency-scoped; bounded recent list separate).
- Added Chi tiêu tháng này and Chi tiêu năm nay cards matching Chi tiêu hôm nay, expandable by default-collapsed transaction details; removed Phân bổ ngân sách.
- Rebuilt chart for 7 ngày, 1 tháng, 3 tháng, 6 tháng (default), 1 năm; blue historical liquid-account position, dual money y axes and full-screen interactive modal; removed Analyze CTA and Report Analysis tab.
- Unified Reports first SSR request and subsequent period API with `loadPeriodSnapshot`, date/category targeted drilldown, bounded prefetch and 90-second in-view cache; invalidated after server transactions mutations.
- Added RLS-respecting, authenticated, read-only Dashboard aggregation migration and supporting index; added optional per-process perf p50/p95 instrumentation (static operation names only).
- No business-table data migrations, no changes to six modules. Financial totals exclude non-standard purposes and FX conversions; blue net position is NOT complete balance-sheet net worth.
- Regression suite 217/217 passed at packaging; production lint/typecheck/build, SQL execution and iOS QA still need verification on staging.

## [4.1.7] — 2026-11-13 · Portable Test Runner CI Hotfix

- **Vercel test-stage repair:** fixed `tests/v412-compact-fast-periods.test.mjs` and `tests/v413-report-period-typescript-hotfix.test.mjs`, which attempted to load TypeScript from a hardcoded global Node installation derived from `process.execPath` instead of the installed project `devDependency`.
- **Verified exact reproduction:** on V4.1.6, running Node from an alternative installation directory reproduced the reported `201 tests / 199 pass / 2 fail` (both files fail to load before their 7 combined subtests are registered). After the fix and three added portability regression tests, the same Node setup passed `209/209` tests.
- **Clean release metadata:** updated package/app version to `4.1.7`, adjusted historical release-assertion fixtures, and added portable TypeScript-loader coverage.
- **No app behavior change:** all financial calculations, Supabase RPCs, six application modules and existing SQL files remain unchanged. All CI gates remain mandatory: `lint → typecheck → test → build`.
- **Verification limits:** ESLint/Next.js production build still require a complete dependency installation and target environment. Passing source tests does not prove a complete deploy; verify all stages of `npm run check` on Vercel.

## [4.1.6] — 2026-11-13 · Financial Snapshot Type Safety Hotfix

- **Vercel TS2345 fix:** `features/reports/reconcile-snapshot.ts` now narrows optional `DonutSlice.id` to a nonempty string before `Map<string, ...>.get()`, rather than passing `string | undefined` to `Map.get`.
- **Accuracy preserved:** reject a snapshot with missing/empty slice identifiers instead of coercing a value or allowing an unmatched category to be reconciled.
- **Type regression coverage:** new isolated strict TypeScript semantic check reproduces the original TS2345 and proves the guarded implementation passes; additional runtime fixtures check missing, empty, mismatched IDs and incorrect amounts.
- Bump all active release metadata to **4.1.6**. Retain all 6 modules, unchanged financial/RPC logic, V4.1.5 scoped ESLint configuration, existing SQL and mandatory `lint → typecheck → test → build` Vercel gate.
- QA: source regression tests and isolated typecheck pass. Full Next.js typecheck/production build require npm packages unavailable in the offline packaging environment; verify on Vercel before production approval.

## [4.1.5] — 2026-11-13 · Release Gate Lint Compatibility

- Fix the second-stage Vercel lint failures surfaced after resolving the ESLint 9.17 `eslint/config` import incompatibility.
- Retain Next.js/TypeScript strict ESLint baseline while using narrow, explicit legacy React Hooks exceptions; annotate dynamic Supabase casts per line rather than disabling no-explicit-any globally.
- Remove accidental Next.js app-only rule from test/benchmark fixtures; fix source lint issues including render purity, `prefer-const`, unused symbols and ref capture.
- Keep 6 modules, financial reconciliation, all transactions/RPC logic, SQL, Node 22 and mandatory `npm run check`.
- QA: local source and regression tests, TypeScript syntax AST and release validation; real lint/typecheck/production build require npm dependencies unavailable in packaging runtime.

## [4.1.4] — 2026-11-13 · Financial Accuracy & Release Gate

- **Accurate top-category shares:** Dashboard category bars use all spending categories as the denominator before Top 5 is displayed; remove the fake minimum bar share.
- **Correct exports:** Excel category/account sheets separate Thu and Chi and respect current type filters; CSV and print report preserve the same scope and currency.
- **Canonical flow calculation:** new `standardFlowValue()` is used by Overview, Reporting, Drilldown and statements, excluding transfers, nonstandard finance transactions and other currencies.
- **Reconciliation:** block export when KPI/month/category/account aggregates conflict; reject inconsistent Report Overview and period-snapshot responses instead of showing wrong figures.
- **Integrity and filters:** unify valid income/expense scope, account/currency role, child/uncategorized category selection and strict date parsing; leave Supabase RPCs untouched.
- **Release gate:** Vercel invokes `npm run check` (lint → strict TypeScript → test → Next.js build), no failure bypass. No SQL/dependency changes.
- **QA:** 195/195 source tests PASS including new independently expected numeric fixtures. Full build, typecheck, lint and Safari/Vercel still require a network-enabled staging environment.

## [4.1.3] — 2026-11-13 · Period Snapshot TypeScript Deploy Hotfix

- Fix two `TS2345` build errors in `app/api/reports/period-snapshot/route.ts` by narrowing `mode` to `CategoryDrilldownMode` (`month | year`).
- Verify the assembled period arguments with `satisfies Parameters<typeof snapshotFromSummaryRows>[1]` to catch future type regressions at the source.
- Preserve V4.1.2 fast-report RPC, fallback behavior, six core modules, and all database migrations. No SQL migration required for this patch.
- Source tests, release gate, isolated TypeScript route validation; full Next.js build pending npm dependencies.

## [4.1.2] — 2026-11-13 · Compact Reports & Instant Period Navigation

- **Báo cáo gọn:** bỏ CTA Phân tích nâng cao ở đầu Tổng quan và card Hiệu quả dòng tiền/Tỷ lệ giữ lại; giữ 3 KPI cốt lõi, biểu đồ donut và nhóm danh mục.
- **Điều hướng kỳ không tải lại RSC:** chuyển Tháng/Năm và kỳ trước/sau ngay trên client; cập nhật URL bằng History API, giữ loại Thu/Chi.
- **RPC tổng hợp:** thêm `report_period_summary_v412` chỉ trả về các tổng hợp theo danh mục/ngày/tháng đã lọc user + loại + currency, thay cho chuyển toàn bộ ledger khi đổi kỳ; có fallback trên DB chưa nâng migration.
- **Cache phiên:** 12 kỳ, TTL 90 giây; prefetch theo hover/focus có kiểm soát, loading từng vùng, lỗi/Thử lại.
- **Bảo toàn:** 6 module, modal phân tích danh mục V4.1.1, Splash, taskbar, thông tin giao dịch; không sửa schema bảng và không thêm npm dependency.
- **QA:** 183/183 test source đạt; cần typecheck/build và chạy RPC staging trên Supabase thật trước production.

## [4.1.1] — 2026-11-13 · Full-screen Category Analytics & Instant Details

- **Modal toàn màn hình:** chọn một danh mục ở Báo cáo → Tổng quan sẽ mở modal React Portal riêng, có nút X / Escape, khóa cuộn nền, safe area cho iPhone và focus trap. Không còn biểu đồ mở rộng dưới danh sách.
- **Màu biểu đồ theo danh mục:** cột ngày/tháng dùng `icon_color` đúng của danh mục; cột không phát sinh màu trung tính.
- **Fast details:** các cột có ít giao dịch được preload đầy đủ từ ledger đã tải (ngân sách tối đa 300 dòng Chi + 180 dòng Thu, 60 dòng/bucket) và hiển thị tức thời mà không gọi API. Các cột còn lại dùng truy vấn Supabase trực tiếp được lọc server-side theo danh mục/kỳ/loại và user; fallback tương thích vẫn có nếu schema cũ lỗi.
- **Bảo toàn:** 6 module, 91 file SQL, RPC Thu/Chi, taskbar/Splash và các fix iPhone không đổi; không migration/dependency mới.
- **Kiểm thử:** 178 bài regression, logic preload, mock query và cấu trúc modal; phải chạy production build, typecheck đầy đủ, UI Safari và đo p95 ở staging.

## [4.1.0] — 2026-11-13 · Category Drill-down Reports & Today Spending Disclosure

- **Chi tiêu hôm nay:** vẫn hiện tổng tiền và phân bổ theo danh mục, nhưng phần “Các khoản đã chi” dùng nút mở rộng/thu gọn, mặc định đóng khi truy cập Dashboard. Giữ số ngày theo múi giờ cài đặt và liên kết xem toàn bộ.
- **Báo cáo → Tổng quan:** thay danh sách 8 giao dịch gần nhất bằng **tổng hợp Thu/Chi theo danh mục** trong kỳ; mỗi dòng có tên, số giao dịch, tổng tiền và tỷ trọng. Trạng thái Thu/Chi vẫn chuyển tức thời trên client, không gọi lại toàn bộ báo cáo.
- **Khoan sâu theo tháng:** chọn một danh mục mở biểu đồ cột theo toàn bộ ngày của tháng (28–31 ngày, kể cả ngày 0). Chọn cột sẽ tải danh sách từng giao dịch đúng **ngày + danh mục + loại Thu/Chi**.
- **Khoan sâu theo năm:** chọn danh mục mở 12 cột theo tháng của năm; chọn cột sẽ tải danh sách giao dịch đúng **tháng + danh mục + loại Thu/Chi**.
- **Hiệu năng và bảo mật:** cả hai loại Thu/Chi và các cột tổng hợp đều được tính bằng một lần tải ledger phía server; chỉ tải giao dịch chi tiết khi nhấn cột qua `/api/reports/category-entries`, kiểm tra phiên đăng nhập, phạm vi user, kỳ hợp lệ, loại nghiệp vụ và tiền tệ; kết quả không cache công khai. Client có cache phiên, hủy request cũ khi chuyển cột và hiển thị giao dịch thành từng đợt 40 dòng.
- **Không thay đổi dữ liệu:** giữ 6 module, nghiệp vụ số dư, giao dịch và 91 file SQL; không migration, không dependency mới. Giữ mobile fixed taskbar / sheet action / Splash từ V4.0.3.
- **Kiểm chứng:** 174/174 bài test tự động gồm 5 ca cho V4.1.0; source parse và kiểm tra module/import. Build production, typecheck đầy đủ và nghiệm thu mobile Safari cần thực hiện trên CI/staging.

## [4.0.3] — 2026-11-13 · Instant Launch Splash, Clean Sheet Grip & Today Spending

- **PWA startup without pre-splash blank redirect:** `/pwa` is now a minimal, standalone HTML splash response with inline critical CSS and SVG. It paints the Finzaro brand before any Supabase auth work, then navigates to the existing authenticated Overview/Login flow. `proxy.ts` bypasses expensive auth on this *public-only* bootstrap route. The service worker caches only the anonymous `/pwa` splash for subsequent starts; authenticated HTML remains network-only. The root layout also has critical splash CSS to reduce CSS/JS loading flashes on normal direct URLs.
- **Bottom sheet green frame:** the swipe handle is no longer the initial focused element; focus is placed on the labelled dialog panel. The full-width grip is excluded from keyboard tab order while swipe-to-close and Escape/close controls remain intact. Remove the oversized focus outline only for the grip/panel, not for other form controls.
- **Today's expenses on Overview:** a new card presents the current date (according to the user's configured timezone), total spent, expense categories and up to five actual purchases. The “Xem tất cả” link filters Expense transactions exactly to that date. Reuses the monthly ledger and currency. Transfers/legacy-special entries/other currencies are excluded; no extra database request or balance mutation.
- **Safety:** preserves 6 modules, existing finance RPCs, fixed bottom taskbar and sticky bottom-sheet actions from V4.0.2. No database migration or dependency change.
- **QA:** 169/169 source tests, TypeScript AST parse and CSS parsing passed; screenshot of anonymous startup shell in Chromium. Full Next.js production build, first-start network timing and Safari iOS PWA testing remain required before production signoff.

## [4.0.2] — 2026-11-12 · Viewport-Locked Mobile Chrome & Keyboard Focus

- **Root cause of bouncing taskbar:** remove VisualViewport-scroll-derived `--fin-mobile-nav-bottom`; taskbar is fixed at CSS bottom 0, independent of focus, route refresh and overscroll.
- **Isolated mobile scrolling:** lock document scroll and bound dashboard to `100dvh`; `fin-main-region` becomes the only page scrollport, with disabled scroll chaining at boundaries. NavigationMemory stores/restores the main scroll offset on mobile.
- **Stable modal Save/Cancel:** retain the non-scrolling footer action slot; suppress overscroll chaining within the BottomSheet scroller; do not move the overlay on VisualViewport scroll unless there is an actual focused keyboard.
- **Keyboard visibility:** after focus and viewport changes, auto-reveal transaction title/notes fields inside the sheet, above its fixed action footer; preserve typing cursor and data.
- **Safety:** no changes to 6 modules, business RPCs, SQL migrations, dependencies or stored financial data.
- **QA:** 166/166 source tests; Chromium viewport fixture 390×844/320×568/390×420 for overscroll, DOM mutation and keyboard-like shrinking. Production build and Safari iPhone remain required staging checks. See `DEPLOY_V4.0.2.md`.

## [4.0.1] — 2026-11-12 · Fixed Mobile Chrome & Sheet Actions

- **Fix gap and moving action buttons on mobile:** replaced sticky Hủy/Lưu inside the transaction form scroller with a dedicated action slot at the bottom of the BottomSheet; only contents scroll. Native external form submit and pending state preserved.
- **Navigation pinned to viewport:** moved mobile taskbar into a body portal, synchronized VisualViewport bottom offset, disabled inherited transform, and hid the background tabbar while a sheet or mobile keyboard is open.
- **Cross-app form audit:** anchored Copy, Account/Category create/edit and Calculator Xong actions using the same shared action-slot pattern; updated focus trapping and error scrolling.
- **UX invariants:** safe-area, inner scrolling, existing transaction drafts and six modules preserved. No database migration or new dependency; 91/91 SQL files unchanged.
- **QA:** 161/161 source tests, 136 file syntax transpilation, 3 Chromium static layout scenarios. Full Next.js build/real iPhone Safari remain staging checks. See `DEPLOY_V4.0.1.md` and `docs/V4.0.1_QA.md`.

## [4.0.0] — 2026-11-12 · Premium UX Release

- **Transaction UX hardening:** kiểm tra nhanh số tiền trống/0 trước khi gửi RPC; server tiếp tục xác thực chính thức. Khi form lỗi, focus và cuộn tới thông báo trong vùng sheet thay vì cuộn trang nền; hỗ trợ native invalid input. Không thay đổi cách hạch toán.
- **Mobile-First:** nâng nút Copy/Sửa/Xóa lên 40px, cải thiện bố cục 320–390px tránh tràn ngang, giữ sticky Save/Cancel, safe area và cuộn độc lập.
- **Bottom Sheet:** giữ khóa cuộn nền cho cả thời gian đóng animation; VisualViewport, portal, focus trap, Escape và reduced motion tiếp tục hoạt động.
- **Intelligent Loading:** skeleton riêng Tài khoản, Danh mục, Giao dịch, Cài đặt và Sổ báo cáo. Splash không coi skeleton là hoàn thành tải dữ liệu.
- **Light/Dark Mode:** theo thay đổi chế độ hệ điều hành trước khi người dùng tự lựa chọn, cập nhật trạng thái khi thay đổi giữa các tab; không tạo thêm dependency.
- **Motion:** hiệu ứng vào trang tinh chỉnh không mờ số liệu, vẫn giữ keypad scale 1.14; tập trung tương tác và khả năng truy cập.
- **Error/Empty & Calendar:** mở nhanh giao dịch mới từ danh sách trống, xử lý đường lui khi không có dữ liệu; hỗ trợ phím mũi tên, Home/End để chọn ngày trong Lịch. Giữ những cải tiến ở Dashboard, Reports, Calendar, Smart Navigation của V3.5/V3.6.
- **Stability:** 6 module, toàn bộ SQL nguyên trạng (91 tệp), không migration mới, không thêm dependency. Cần chạy build và E2E trên staging trước production.

## [3.6.0] — 2026-11-12 · Fluid Motion & Navigation

- **Smart Navigation:** nhớ các bộ lọc hợp lệ của Giao dịch/Báo cáo, kỳ và ngày Lịch; đường dẫn thanh tab mobile/desktop và khu vực Báo cáo sử dụng lại trạng thái đã chọn trong cùng phiên đăng nhập. Nhớ vị trí cuộn theo URL (bộ nhớ tạm thời, không lưu dữ liệu tài chính vào storage); hủy khôi phục nếu người dùng tự cuộn.
- **Fluid Page Transitions:** hiệu ứng xuất hiện 180 ms nhẹ bằng opacity/transform, nav progress trì hoãn 180 ms để không nhấp nháy khi dữ liệu tải nhanh; có đo thời gian điều hướng khi bật debug.
- **Micro-interactions 2.0:** thống nhất trạng thái nhấn/chọn/focus cho button, tab, card danh mục, ô lịch và các hành động giao dịch.
- **Premium Bottom Sheet:** cải thiện kéo-thả grip với ngưỡng khoảng cách/tốc độ, không đóng do `pointercancel`; giữ Portal + VisualViewport + sticky Save iPhone từ V3.4.0, chặn đóng/đổi tab khi server đang lưu.
- **Intelligent Loading:** giữ skeleton theo màn của V3.5.0 và delay progress; ưu tiên dữ liệu đã render và trạng thái client hiện có; không thêm tải nền hoặc RPC mới.
- **Optimistic Transaction UX:** danh sách giao dịch ẩn dòng khi xác nhận xóa, chờ kết quả server; nếu server lỗi dòng hiện lại cùng thông báo. Lưu/sửa có trạng thái pending thông qua form status. Không thao tác số dư tại client.
- **Scroll & Gesture:** duy trì cuộn dọc tự nhiên khi vuốt ngang giao dịch, giới hạn scroll trong sheet, giữ scroll position khi quay lại URL; hỗ trợ nút Lưu có safe-area.
- **Accessibility & keypad:** phím máy tính tiền scale 1.14 khi nhấn; giữ phản hồi 95 ms cho thao tác chạm nhanh, hỗ trợ pointer/keyboard/focus và Reduced Motion. Tăng focus-visible cho control, không thêm animation layout nặng.
- **Phạm vi:** 6 module cơ bản, RPC tài chính không đổi, toàn bộ SQL migration giữ nguyên; không thêm dependency.

## [3.5.0] — 2026-11-12 · Premium Overview & Reports

- **Tổng quan:** hero số dư/Thu/Chi/Ròng mới, phân cấp số liệu, card danh mục và hoạt động gần đây, bố cục responsive có đủ vùng an toàn mobile.
- **Biểu đồ dòng tiền:** chọn tháng bằng cảm ứng/bàn phím, xem giá trị Thu/Chi ngay, SVG animation nhẹ và Reduced Motion.
- **Báo cáo:** KPI dùng chung theo tone, dòng tiền và tỷ lệ giữ lại, thiết kế lại thanh chọn kỳ, giữ chuyển Thu/Chi nội bộ không phát sinh request RSC cùng kỳ.
- **Biểu đồ danh mục:** donut có trung tâm hiển thị danh mục/tỷ lệ đang chọn, legend và chi tiết giao dịch hoạt động như cũ. Biểu đồ cột có thể chọn kỳ.
- **Lịch:** hiển thị ngày hôm nay/ngày chọn/ngày có số liệu phân biệt rõ, ô hai dòng Thu/Chi, danh sách giao dịch với cuộn dọc và thao tác vuốt ngang Sửa/Xóa; bỏ prefetch ba form trên mỗi lần mở lịch.
- **Loading:** skeleton riêng Tổng quan/Báo cáo/Lịch/Phân tích, tôn trọng reduced motion; Light/Dark palette báo cáo thống nhất.
- **Giới hạn:** chỉ UI/UX, không thay đổi nghiệp vụ giao dịch, không đổi SQL migration, không thêm dependency. Cần kiểm tra build Next.js, typecheck, mobile thực tế trên staging trước deploy production.

## [3.4.0] — 2026-11-12 · Mobile-First Transaction UX

- **Fix lỗi iPhone không cuộn đến Lưu:** BottomSheet dùng portal ra `document.body` để tránh lớp điều hướng mobile che form; tách vùng cuộn trong sheet, đưa footer Hủy/Lưu thành sticky và bổ sung safe-area.
- **Visual viewport:** sheet co giãn theo kích thước vùng hiển thị trên Safari/PWA khi bàn phím ảo mở, không cố định chiều cao vượt khỏi màn hình.
- Danh mục giữ tối đa bốn hàng, giới hạn thêm theo 32dvh với iPhone màn hình ngắn, vẫn cuộn danh mục độc lập và cho phép cuộn form tại biên.
- Tab Chi/Thu/Chuyển giữ bản nháp cũ và tự cuộn lại đầu form khi đổi loại giao dịch; thao tác bàn phím và máy tính tiền được giữ nguyên.
- Không bổ sung SQL migration/dependency; giữ nguyên 6 module và các hàm RPC giao dịch. Xem `DEPLOY_V3.4.0.md` và `docs/V3.4.0_QA.md`.

## [3.3.0] — 2026-11-12 · Premium Visual Foundation

- Thiết kế hệ token Light/Dark thống nhất cho nền ứng dụng, surface, text, border, semantic Thu/Chi/Chuyển, radius và shadow.
- Nâng cấp typography system-first, hierarchy tiêu đề và số liệu tabular; không bổ sung font/network dependency.
- Bổ sung shared `Button` variants, `Input`, `Select`, `Textarea`; sử dụng trực tiếp tại Cài đặt.
- Làm mới header, sidebar, mobile tabbar, theme toggle, bottom sheet, auth shell, Tổng quan và KPI Báo cáo.
- Bổ sung skip-to-main, nâng tương phản cơ bản, focus, reduced motion, high contrast, mobile hit area.
- Giữ nguyên sáu module, nghiệp vụ tài chính và toàn bộ SQL migrations; không cần chạy SQL mới. `DEPLOY_V3.3.0.md` và `docs/V3.3.0_QA.md`.

## V3.2.1 — TypeScript Deploy Hotfix (2026-11-11)

- Sửa lỗi TS2352 ở Report snapshot và period links bằng đối tượng `income`/`expense` được kiểm tra kiểu tường minh.
- Sửa lỗi TS18046 ở Batch Copy bằng runtime guard cho phản hồi RPC `unknown`, đồng thời từ chối kết quả receipt trả về bị trùng ngày.
- Không thay đổi SQL migration, Supabase schema, nghiệp vụ và UI; giữ nguyên 6 module của V3.2.0.
- Chi tiết: `DEPLOY_V3.2.1.md`.

## [3.2.0] — 2026-11-11 · Instant Reports, Fast Copy & Splash

### V3.1.0 — Instant Reports & Navigation
- Báo cáo tính đồng thời hai snapshot Thu/Chi từ đúng một lần tải ledger trong kỳ, đổi tab client-side không fetch lại server.
- Đồng bộ URL, browser Back/Forward và các nút kỳ trước/kỳ sau/Tháng/Năm với loại báo cáo hiện tại; prefetch theo ý định sử dụng thay vì hàng loạt.
- Giữ KPI và thông tin tổng hợp chính xác; tiếp tục không cộng chuyển tiền và giao dịch chuyên biệt vào Thu/Chi.

### V3.2.0 — Instant Copy & Batch Engine
- Copy từ Lịch và Lịch sử mở bottom sheet tại chỗ, không reload danh sách; deep-link Copy chỉ truy vấn bản ghi nguồn.
- Một RPC PostgreSQL nguyên tử cho tối đa 20 ngày. Ràng buộc idempotency qua receipt, transaction advisory lock để chống gửi đồng thời/lặp lại, không tự copy giao dịch legacy.
- Cải thiện splash khởi động dựa trên readiness của nội dung thực (Overview đợi KPI cốt lõi), không áp đặt thời gian chờ cố định; fail-open 4 giây.
- Migration mới **bắt buộc** trước deploy: `20261111180000_instant_copy_batch_v320.sql`.
- Kiểm tra cú pháp TypeScript/TSX và suite hồi quy; chưa chạy production build hoặc Supabase live DB ở môi trường này.

## [3.0.0] — 2026-11-11 · Professional Release (combined V2.6 + V3.0)

### V2.6.0 — Scale, Motion & Accessibility
- Progressive interactive transaction history (80 rows at first render, subsequent batches) and stable `id` ordering; list caps remain clear to users and filters provide date scoping.
- Trend-chart visual aggregation for long reporting ranges; retain full underlying data for financial totals and exports. Limit initial rendered bar count, keep accurate drill-down dates.
- O(N+E) category subtree expansion with a parent adjacency index and cycle protection.
- Tactile calculator keys: 7.5% scale-up while pressed, spring-out on release, pointer/keyboard support, `prefers-reduced-motion` compliance.
- Modal focus trapping, Escape handling, focus restoration, improved focus visibility and high-contrast support.

### V3.0.0 — Final UX/Stability consolidation
- Short GPU-friendly navigation press micro-interactions; no page-wide motion overhead.
- Central application version 3.0.0, six-module release gate, separate V3.0 smoke tests and QA/deploy documentation.
- No database migration or changes to Supabase transaction RPCs; ordinary income/expense accounting logic retained.
- Verification: 109/109 source tests, 114 source syntax checks, synthetic cashflow aggregation validated at 1k/5k/10k rows; full production build not confirmed in this environment.

## V2.5.0 — Financial Dashboard, Advanced Analytics & Professional Statements (2026-11-11)

Combined production source release integrating three roadmap milestones on Finzaro V2.2.0:

- **V2.3.0 — Financial Dashboard & Reports 2.0:** summary retention rate on main Reports dashboard, detailed KPI cards, interactive monthly chart with accessible month selection and transaction drill-down, integrated report navigation.
- **V2.4.0 — Advanced Financial Analytics:** same-length adjacent-period comparisons, income/expense/net delta, retention percentage-point movement, category movement, account spending, contextual insights, calendar-month aggregation in one pass and correct multi-month totals without a silent 24-month truncation; custom date changes switch to Custom range.
- **V2.5.0 — Professional Financial Statements & Export:** consolidated financial statement page, monthly income/expense/net table, category/account breakdown, transaction listing, filtered Excel (.xlsx) workbook with five sheets, UTF-8 CSV, browser print / Save as PDF, Vietnamese print layout and clear accounting scope warnings.
- Preserved all six core Finzaro modules and the existing authenticated Supabase transaction model, RPCs, light/dark theme and PWA. No database migration or new npm dependencies.
- QA: source release gate passed; 103/103 source/runtime tests passed, including XLSX payload check and accounting exclusions. Full lint/typecheck/build pending an environment with installable dependencies.

# V2.2.0 — Performance, Premium Fintech Design & Fluid Transactions (2026-11-11)

- Gộp V2.0.4 + V2.1.0 + V2.2.0 trong một bản phát hành, nâng cấp từ V2.0.3.
- Đo chỉ số trình duyệt có kiểm soát (opt-in, không log nội dung giao dịch), loại splash chờ cố định; tăng ổn định navigation progress.
- Gộp dòng tiền 6 tháng trong một lượt, thêm filter loại và danh mục ở query thay vì sau khi tải (với màn hình danh sách).
- Semantic UI tokens Light/Dark; chuẩn hóa card/inputs/buttons/filter/sidebar/mobile/sheets xuyên suốt 6 module.
- Form nhập Thu/Chi/Chuyển giữ dữ liệu từng tab khi chuyển qua lại; lazy mount các tab chưa mở, hỗ trợ bàn phím.
- Search mở bộ lọc; category picker hỗ trợ keyboard; body touch-action auto giúp gesture lịch ngang + cuộn dọc.
- Bổ sung regression tests, benchmark synthetic ledger, DEPLOY_V2.2.0.md. Không SQL migration và không sửa RPC hạch toán.

## V2.0.3 — Splash & Calendar Interaction Fixes (2026-11-11)

- **Splash restored:** mount existing Finzaro branded splash at the root, visible immediately on a fresh browser/PWA load; close after hydration with a bounded 650 ms reveal. Route-to-route navigation retains lightweight loading and avoids replaying splash on every tap.
- **Copy-date clarity:** start on the original transaction's month; mark original date violet (purple border retained if also selected), prospective destinations sky, and completed copies green, with text legend and accessible date labels. Retain 20-day limit and idempotent RPC/state.
- **Category input:** show at most four category rows (4 × 78px + three 8px gaps); scroll the category grid internally on desktop/touch. Maintain single selection and long-press reorder.
- **Transaction history:** independent native day accordions, all expanded initially, with the existing day headers, counts and transaction actions preserved.
- **Scroll UX:** calendar swipe-action rows accept vertical page scrolling as well as horizontal swipe; sheet/category scroll containers have explicit touch and overscroll behavior; installed PWA allows vertical chaining.
- **Scope:** no database changes, no new services, no retired finance modules; source remains compatible with existing Supabase RPCs.

## V2.0.2 – Mobile Navigation TypeScript Deploy Fix

- Fixed `TS2345` in `components/mobile-nav.tsx`: `item.style` inferred as `unknown` after an `in`-operator guard on a union of navigation item shapes.
- Gave each module shortcut an explicit string `style`, shared across both module shortcuts and transaction shortcuts; retained green income, red expense, blue transfer, and unchanged module appearance.
- Preserved V2.0.1 features (multi-day transaction copy, grouped ledger, bottom sheets, calendar, and entry speed optimizations).
- Added a regression guard against reintroducing the unsafe mixed-shape `style` access.
- No database migration required. Full production build remains subject to CI/Vercel dependency installation.

## V2.0.1 — Performance & Transaction Experience (2026-11-11)

- Faster perceived initial loading: removed forced splash delay; streamed monthly summary, six-month trends and recent history independently; deferred profile enrichment and disabled eager main-nav prefetch.
- Calendar cells made smaller without removing the two colored daily totals.
- Transaction launchers use consistent red/green/blue for Expense/Income/Transfer.
- Transaction history explicitly grouped by the transaction's effective date.
- Multi-date transaction duplication via existing simple-transaction RPC with owner validation and partial-success retry safety; calendar and history include duplicate entrypoints.
- Reusable slide-up/slide-down bottom sheets with drag-to-close handle; applied to main mobile overlays and calculator.
- Brand header and sidebar show Finzaro name and V2.0.1 next to logo.
- No SQL migration or legacy-finance module reactivation.

## V2.0.0 — Finzaro UX Release (2026-11-11)

Three UI/UX phases are delivered together in **one V2.0.0 source ZIP**: V1.8.0 Accounts & Categories UX; V1.9.0 Speed, Motion & Accessibility; and V2.0.0 Finzaro UX Release. Baseline V1.7.1.

- **Accounts & Wallets:** new compact responsive account cards; client-side instant search, account-type tabs and name/balance sorting; one-tap account transaction history; clear active/archived statuses. Existing balances are read from the same ledger without recalculation or data mutations.
- **Categories:** client-side search; long-press pointer-capture drag with stable optimistic order; left/right accessible buttons; explicit saving/error feedback. Failure triggers refresh, with best-effort server compensation for a partially saved order. Archived view now only shows archived categories.
- **Speed & motion:** filter/sort locally with deferred text input rather than round-tripping to Supabase on every key; minimize re-renders; isolate visual animations to hover-capable devices and obey reduced-motion preferences. No performance claims without production measurements.
- **Accessibility & PWA:** modal focus entry, keyboard Tab trapping, Escape close, focus restoration; mobile More dialog labelling; native pinch zoom permitted on installed iOS PWA; service-worker install no longer fails entirely when an offline fallback or optional icon is unavailable. Authenticated navigation remains network-only.
- **Version visible:** `V2.0.0` shown on mobile and desktop header, desktop sidebar, mobile More sheet and Settings, all from `lib/app-version.ts`. `/api/version` and SW registration refer to the same current version.
- **Deploy hardening:** keep V1.7.1 source-sync gate before build, six-module release verification, strict TypeScript checking in CI, no `ignoreBuildErrors` escape hatch. Removed a diagnostic-only ambient shim file that could corrupt semantic type checking when real React/Next types are installed.
- **Financial safety:** no database migration; no change to the constrained V1.2.0 RPCs or archived financial records. Legacy module source remains retired.
- **Release verification caveat:** Node regression tests, source/import checks and TS/TSX parse/transpile are distinct from the full Next.js production build. That build must pass in CI/Vercel with all npm dependencies installed.

## V1.7.1 — GitHub Overlay Deploy Stability Fix (2026-11-11)

- Root cause confirmed from Vercel build logs, and live `huyvd250797/Finzaro` main: a ZIP-overwrite push did **not delete 13 discontinued dashboard route directories** (plus retired components, feature services and old root-level tests). The `prebuild` source gate correctly failed with `Unexpected active routes`. This was not a TypeScript or Supabase environment error.
- Added `scripts/sync-retired-source.mjs` and `npm run source:sync`. It deterministically removes only obsolete application source paths: retired route directories, specialized feature folders, the SSI refresh endpoint/service, replaced UI components and redundant root tests. All surviving six modules, financial SQL migrations and original database data remain untouched. It is idempotent and safe on a clean V1.7.1 checkout.
- `prebuild`, `release:check`, `prelint`, `pretypecheck` and `pretest` now reconcile those retired paths **before** source/type checks. `check-release` remains strict about the six-route invariant and supplies remediation when it fails.
- Added an automated overlay regression test that simulates the same stale GitHub file layout and verifies preservation of active routes and migration files.
- No new SQL migration, no financial accounting logic change and no UI redesign beyond the V1.7.0 scope. Retains Next 16.4.6 / React 19.3.1.
- Caveat: cleaning in Vercel's temporary build checkout is not a GitHub commit. For a permanently clean repository, remove the same retired paths in Git (see `DEPLOY_V1.7.1.md`) or upload with a mirror/sync tool that records deletes.

## V1.7.0 — Calendar, Reports & Overview UX Redesign (2026-11-10)

Combined implementation of three approved phases: V1.5.0 Smart Calendar Experience, V1.6.0 Reports & Charts Redesign, and V1.7.0 Overview & Navigation Redesign. Published source version is **V1.7.0** only.

- Calendar: compact readable Thu/Chi in each daily cell, flexible 4–6 week month height, immediate client-side date selection, double-tap quick-create, swipe row actions, and preservation of selected date after saving.
- Reports: full category-colored pie with keyboard/tap selection, integrated compact legend, item amount and percent, and one-tap category drill-down. Consolidated redundant legend cards.
- Overview: compact balance-and-3-KPI panel, responsive trends, category progress bars using configured colors, and shorter navigation to transaction/calendar screens.
- Mobile navigation: fully visible center Add button without negative positioning, safe-area-conscious fixed taskbar and compact header.
- Removed orphaned route/components/actions for the 13 discontinued advanced modules from the shipped app source. **Database tables, migrations and historical finance records are retained.**
- This is a UI/source release: **no new SQL migration**. Keep V1.2.0 DB RPCs for Thu/Chi/Chuyển.
- Security: bumped `next` and `eslint-config-next` to `16.4.6`, and React/React DOM to `19.3.1` based on November 2026 patched stable releases.
- Deployment gate: TypeScript strict + lint + regression tests + `next build` on dependency-complete CI/Vercel; do not mark production-ready without those checks.

## V1.4.1 — Transaction RPC TypeScript Deploy Fix (2026-11-10)

- Fix production type-check errors TS2339 at `features/transactions/actions.ts` on the create, delete, and update RPC calls. The generic `measureServerOperation` returns `unknown` for a callback where `.rpc` is accessed through an `any` cast; destructuring `.error` is invalid.
- Add `transactionRpcError(response: unknown)` to validate the Supabase RPC response envelope once, then inspect `.error` safely. Invalid response shapes now fail visibly rather than being accepted as successful transactions.
- Preserve the V1.4.0 transaction UI, 6-module scope, atomic V1.2.0 RPCs, and existing financial data. **No SQL migration**.
- Add regression tests for the RPC response and all three call sites.
- Production `next build` still requires dependencies and configured environment variables; not claimed as passed unless run.

## V1.4.0 — Stability, Modern Design System & Transaction UX 2.0 (2026-11-10)

Combined implementation of the approved V1.2.3, V1.3.0 and V1.4.0 stages:

- **Stability & performance:** fast transaction-entry route loads only 24 recent ledger rows, versus the previous 500; ordinary list is bounded to 160 rows (up to 1,000 when filtering) with clearly disclosed limits. Editing locates a historic transaction's date before loading just that day. A quick-entry route avoids fetching transfer-delete metadata. Development logs report non-sensitive loader timing; opt-in `FINZARO_PERF_LOG=1` measures Overview/Reports/Calendar read and transaction RPC latency without logging amounts or IDs.
- **Unified design system:** shared radius/surface/focus/card/button/input tokens in `app/globals.css`, accessible control targets, compact cards, responsive modal and standard error styling. Reduced motion remains respected.
- **Transaction UX 2.0:** money first in a prominent calculator field; category visual grid with auto-suggested title; recent account defaults and suggestion chips; a compact date/notes details section; a single same-currency transfer amount and a second receive amount only for cross-currency transfers; separate form state per transaction type.
- **Save reliability:** `useActionState` keeps entered values and displays server-side validation/RPC errors inline rather than redirecting away and discarding user input; pending save control prevents repeat submits. All inserts/updates/deletes still rely on V1.2.0 atomic RPCs with no client-side balance mutation.
- **Data safety:** the existing 6 modules, historical transaction classifications, Reports and CSV safety behavior stay intact. No database migration and no destructive schema change.
- **Release gate:** production lint/typecheck/build requires installing dependencies in CI/Vercel; parser/Node tests alone are not sufficient.

## V1.2.2 — Transaction TypeScript Deploy Fix (2026-11-10)

- Fixed `TS18047` in `features/transactions/actions.ts`: bind the validated account row to a local `account` constant before currency `.find()` callback, preserving non-null narrowing across the closure.
- Validate the currency query result before lookup; distinguish missing account/currency without changing existing validation messages or financial behavior.
- No SQL migration or transaction data changes. This patch is based on the complete V1.2.1 source and preserves its Reports loader/concurrency improvements.
- Adds a regression test for the precise type-narrowing regression that blocked Vercel deployment. Production build must still be confirmed with installed dependencies.

## V1.2.1 — Performance & Report Integrity (2026-11-10)

- Reports loader removes the extra initial schema-probe query and retries older projections only after a missing-column/schema-cache error on the first page.
- Ledger entry hydration now uses batches of 80 transaction IDs with a maximum of four concurrent requests, rather than one sequential request per 60 IDs; full-result safety limits remain in place.
- Independent category/account metadata requests run alongside entry loading, reducing round trips on report/navigation screens.
- Added a visible recovery warning when all report data sources are unavailable, instead of presenting a blank report as verified zero activity. The CSV endpoint now returns HTTP 503 rather than exporting an apparently valid empty file on total data-source failure.
- Hardens the date helpers against invalid or obsolete timezone preferences. No change to transaction balances, formulas, report inclusion rules, or the six-module navigation.
- Added behavioral regression tests for bounded concurrency, schema fallback, report export safety, and source-only release metadata.
- **No SQL migration for V1.2.1.** The V1.2.0 migration remains required for first-time migrations from V1.1.x.
- Production build must still be verified in the target Vercel environment; parser and Node regression tests do not replace semantic type-check/full Next.js build.

## V1.2.0 — Simple Expense Management (2026-11-10)

**Breaking product-scope change, non-destructive database rollout.**

- Removed 13 non-core modules from active UI/routes: Credit Cards, Loans, Debt Strategy, Deposits, Assets, Net Worth, Financial Health, Forecast, Cash Flow Planner, Goal Planner, Goals, Budgets, Recurring.
- Retained six areas: Overview, Transactions, Accounts & Wallets, Categories, Reports & Calendar, Settings. Mobile navigation remains compact.
- Rebuilt income/expense/transfer form without any borrowing, debt, deposit or goal input; retained money calculator, category grid, date picker, recent suggestions and safe return-to-calendar interaction.
- Rebuilt Overview for a three-KPI row, ordinary-account balance, monthly trends, category ranking and recent ordinary transactions; removed advanced data loaders.
- Simplified Reports Analysis, CSV exports and historical transaction classification; special historical financial flows are not relabeled as normal income/expense.
- Added restricted RPCs and markers (`create_simple_transaction_v120`, `update_simple_transaction_v120`, `delete_simple_transaction_v120`, `simple_transaction_ids_v120`) and revoked direct authenticated execution of older specialized transaction mutation endpoints. The SQL is additive; historic tables remain.
- Archived superseded advanced-module regression suites under `tests/legacy/` and added a V1.2.0-specific contract/regression suite.
- No existing transaction rows or balances are rewritten by the migration. See `DEPLOY_V1.2.0.md` for coordinated rollout, backup/reconciliation and limitations.

# V1.1.9 — Category Grid & Save Performance Fix

- Replaced the income/expense category dropdown with a visual 3–4 column block grid using each category's configured icon and color.
- Added hold-and-drag category ordering backed by the existing `sort_order` field.
- Updated Category Management to compact category blocks and removed the unexplained high-contrast Transactions shortcut.
- Parallelized create/edit transaction validation lookups to reduce Supabase round-trips before the atomic RPC.
- Scoped post-save route invalidation to the financial modules actually affected by the transaction.
- No database migration is required.

# V1.1.8 — Calendar Interaction & Performance Fix

- Calendar day selection is now client-side after the month loads, eliminating a full server/Supabase reload on every date tap.
- Increased mobile day-cell height and display space; calendar amounts are rounded to whole major currency units with no decimal fraction.
- Added double-tap/double-click quick entry on a date with Chi tiền / Thu tiền / Chuyển tiền choices and the selected transaction date prefilled.
- Added swipe-left actions for the selected day's transaction rows: Edit for ordinary Income/Expense and Delete with balance rollback.
- Calendar-originated create/edit/delete operations return to the same month, selected date and day-detail scroll position.
- Prefetches transaction entry routes and reduces ledger payload for calendar-originated transaction/edit flows.
- Keeps three compact monthly KPI blocks on one row and preserves V1.1.7 Category-color pie/report UI.
- No database migration is required.

# V1.1.7 — Reports UI & Calendar Polish

- Compacted Reports navigation and combined month/year selection with the period navigator to reduce vertical space.
- Kept Chi tiêu / Thu nhập / Ròng in one compact row on mobile and desktop.
- Changed pie slices and category progress indicators to use each Category's configured color instead of the Reports palette.
- Reduced pie size, removed redundant legend rows, preserved direct slice selection and large-slice labels, and moved category annotations into a compact two-column list.
- Removed the mobile 700px calendar canvas; all seven weekday columns now fit the viewport.
- Calendar cells show exact green income and red expense on two lines without `0đ` or a currency suffix, preventing amount clipping.
- Calendar KPI cards now remain three columns at every breakpoint.
- No database migration is required.

# V1.1.6 — Reports RSC Boundary Root Cause Fix

- Fixed the confirmed persistent Reports crash: the server-rendered `/reports` route was importing and invoking `reportSliceColor()` from `components/report-donut.tsx`, a `"use client"` module. Next.js React Server Components cannot execute client-module functions on the server.
- Moved `REPORT_SLICE_COLORS` and `reportSliceColor()` into the server-safe `features/reports/palette.ts` module.
- `ReportDonut` remains a Client Component, while the server-rendered category ranking now imports colors only from the shared server-safe palette.
- Added regression coverage for React Server Component boundary safety across all Reports routes.
- Preserved the V1.1.5 pie stability, V1.1.4 data recovery/PWA refresh and V1.1.2 Deposit → Goal transaction integrity.
- No database migration is required for V1.1.6.

# V1.1.5 — Reports Render & Pie Stability Fix

- Replaced the interactive SVG pie implementation introduced in V1.1.0 with a safer `conic-gradient` pie while preserving direct slice tap selection, large-slice labels and category detail display.
- Added `ReportVisualBoundary` so visualization failures are contained locally and cannot trigger the Reports route error screen.
- Hardened `formatMinorMoney` against malformed numeric/currency input and unsupported `Intl` currency values.
- Hardened Reports timezone parsing and transaction entry reads for legacy data.
- Preserved V1.1.4 force-dynamic Reports and the three-stage ledger recovery strategy.
- No database migration is required for V1.1.5.

# V1.1.4 — Reports Recovery & PWA Refresh Fix

- Added three-tier Reports recovery: direct ledger, canonical Transactions loader, then V0.0.4-compatible legacy core reader.
- Reports no longer throw the authenticated shell when a ledger read strategy fails; failures are retained in Runtime Logs and the next fallback is attempted.
- Marked all Reports routes force-dynamic with `revalidate = 0` to avoid stale authenticated RSC output.
- Added installed-PWA server-version hard refresh so an old bundle such as V1.1.2 cannot remain active after a newer deployment is available.
- No database migration is required for V1.1.4.

# V1.1.3 — Reports Runtime Reliability Fix

- Removed the V1.1.2 report RPC from the default Reports runtime path; Overview, Calendar, Category Detail and Analysis now read the stable Transaction Ledger tables directly.
- Added schema-compatible transaction projection fallback so Reports can still load when optional newer columns are not yet present in the PostgREST schema cache.
- Made Category, Account and Currency metadata best-effort. Optional metadata failures no longer blank the entire Reports module.
- Reduced Transaction Entry IN-query chunk size and removed embedded PostgREST relations from the mandatory report path.
- Updated the Reports recovery message so V1.1.3 no longer incorrectly tells users that the report RPC migration is required.
- No V1.1.3 database migration is required. V1.1.2 remains required only for Account → Deposit funding / Goal rollback.

# V1.1.2 — Deposit Transfer & Reports Reliability Fix

- Fixed the Transfer data model: the Tiền gửi module is `public.deposits`, not an Account with `account_type = savings`. Active Deposit records now appear directly as Transfer destinations.
- Added atomic Account → Deposit funding with optional same-currency Savings Goal contribution and exact rollback metadata.
- Added `delete_financial_transaction_v112` so deleting Deposit funding reverses the source Account, Deposit principal and associated Goal entry.
- Replaced the failing Reports embedded-relation hydration path with paginated `report_flow_rows_v112`; added a relation-free fallback that works during migration rollout.
- Added a Reports-specific recovery boundary and regression coverage for Deposit destinations, Goal funding and report loading.
- Added the required V1.1.2 Supabase migration and read-only verification script.

# V1.1.1 — Transfer & Reports Reliability Fix

- Fixed Transfer destination UX so active Savings accounts are explicitly grouped first and exposed as quick-select chips on mobile.
- Restored the Goal selector flow after selecting a Savings destination; linked Goals are prioritized and protected against accidental double-goal updates.
- Reverted Reports transaction hydration to the production-proven `loadLedger(..., fetchAll: true)` path after the lighter V1.1.0 loader caused empty/failed reports on some Supabase deployments.
- Kept the V1.1.0 Reports Calendar, interactive pie, three-KPI overview row and design-system polish unchanged.
- No new database migration is introduced; the existing V1.1.0 Savings → Goal RPC migration is still required.

# V1.1.0 — UI Design System & Visual Polish

- Introduced centralized surface/radius/shadow/semantic UI tokens and refined shared Card/Button primitives for a more consistent visual system.
- Added optional **Thêm vào mục tiêu** when transferring into a Savings account. A new `create_transfer_with_goal_v110` RPC updates the transfer and Goal contribution atomically and avoids duplicate Goal progress when the Goal is already linked to the destination Savings account.
- Reworked Reports Calendar day cells for mobile readability with a wider scrollable grid, larger cells and non-truncated Income/Expense values; zero values remain hidden.
- Replaced the center-covered donut with an interactive full pie: slices/legend items are selectable, selection reveals category/percentage/amount, and large slices render labels inside the pie.
- Compacted Reports Overview so Expense, Income and Net sit on one three-card row.
- Added a report-specific paginated ledger loader and parallel supporting queries so overview/calendar/category/analysis no longer fetch unnecessary account/category data.
- Added Reports loading skeletons and retained the V1.0.2 Next.js 16.4.0 security stack.
- Added V1.1.0 migration + verification scripts and regression coverage for the new Savings/Goal and Reports/UI behavior.

# V1.0.2 — Next.js Security Patch

- Upgraded Next.js from `16.0.0` to `16.4.0` after Vercel blocked the vulnerable framework version.
- Upgraded `eslint-config-next` from `16.0.0` to `16.4.0` to keep lint tooling aligned with the framework.
- Kept React / React DOM / React types on the aligned `19.3.0` line.
- Removed the Vercel/npm `legacy-peer-deps` bypass; installs now resolve the declared peer graph normally while still skipping audit/fund network work.
- No database schema or financial-data changes.

# V1.0.1 — Production Deploy Fix

- Fixed Vercel dependency resolution that could backtrack between React 19.2 and React DOM 19.3 and exceed the build time limit.
- Aligned `react` and `react-dom` to 19.3.0 and aligned `@types/react` / `@types/react-dom` to 19.3.0.
- Updated TypeScript to 5.9.3 to match the resolved toolchain.
- Pinned the deployment runtime to Node 22.x / npm 10.x.
- Added deterministic Vercel install flags and project `.npmrc` to avoid peer-resolution loops, audit/fund network work, and unnecessary registry churn during deploy.
- No database schema or financial-data changes.

# V1.0.0 — Production Release

- Promoted the V0.8.0 Release Candidate to the first production baseline without adding a new finance module.
- Added root/dashboard/global error recovery and a custom 404 surface so transient rendering failures do not leave a blank app.
- Hardened response headers with anti-framing, COOP, HSTS in production, MIME-sniffing protection, referrer policy and restricted browser permissions.
- Added a `prebuild` environment validation gate and stricter placeholder/HTTPS checks for production deploys.
- Pinned application and build dependencies to exact versions in `package.json` to reduce deployment drift.
- Removed the silent 10,000-row ceiling from Reports/Calendar/category drill-down/CSV export by adding full-range pagination with a visible 100,000-row safety ceiling.
- Removed the silent 10,000-row ceiling from Category historical usage counting.
- Preserved the V0.8.0 Reports UX, 84-icon Category library, atomic liability funding and conservative authenticated-PWA cache strategy.
- Added a read-only V1.0.0 Supabase production verification script and pgTAP production smoke checks; no V1.0.0 schema migration is required.

# V0.8.0 — Release Candidate

- Reworked Reports into three focused surfaces: `Tổng quan`, `Lịch`, and `Phân tích` without adding a new top-level finance module.
- Added monthly/yearly overview with Income/Expense toggle, net cashflow summary, donut category breakdown and category drill-down.
- Added Transaction Calendar at `/reports/calendar`; every day can show both Income (green) and Expense (red), and `0đ` values are intentionally hidden.
- Added category detail trend views for 6-month and annual analysis with direct drill-down to transaction history.
- Preserved existing advanced report filters and insights under `/reports/analysis` and increased report-ledger read ceiling from 5,000 to 10,000 rows per selected range.
- Promoted Reports to the mobile taskbar; Recurring remains accessible from the module sheet.
- Expanded Category icons from 52 to 84 options, added Vietnamese labels and icon search.
- Added V0.8.0 database migration to expand the Category icon CHECK constraint so UI validation and Supabase validation remain aligned.
- Standard Income remains the only Income counted in Reports; debt funding from Loans/Credit Cards is still excluded from real income analytics.

# V0.7.5 — Release Stabilization

- Feature freeze: no new user-facing module or workflow.
- Fixed consecutive calculator operator handling so changing `+ / - / × / ÷` before the next operand replaces the pending operator instead of reapplying the previous amount.
- Made overlay scroll locking reference-counted to keep nested modal/bottom-sheet states stable on iPhone/PWA.
- Hardened service-worker installation: recovery pages remain required, optional icon caching cannot abort installation, and activation only deletes old Finzaro cache namespaces.
- Added user/date indexes for Loan Payments, Credit Card Payments and Asset Valuations to protect loading performance as history grows.
- Added V0.7.5 SQL Editor migration + verification files and release-stabilization regression tests.

# V0.7.4 — Money Thousands + Full Mobile Taskbar

- All `MoneyCalculatorInput` displays now group thousands with dots (for example `1.000.000`).
- Decimal money remains entered with the `.` calculator key and stored canonically; visible decimal money uses `1.234,56` so thousands and decimals are unambiguous.
- Numeric money placeholders are formatted with the same visible grouping.
- Reworked the mobile center `+` control so it no longer relies on a negative top margin.
- Removed CSS paint containment that clipped the floating `+` button.
- Added reserved top space plus safe-area bottom padding while keeping the taskbar fixed to the viewport bottom; dashboard content and the PWA update prompt now also clear the taller safe-area-aware bar.
- Added regression tests for money display formatting and taskbar clipping.
- No database migration required.

# V0.7.3 — Deploy TypeScript Fix 2

- Fixed LoanForm money inputs referencing undefined `code`; both now use the in-scope `selectedCurrency`.
- Added a regression test covering the Loans Vercel type-check failure.
- No database migration required.

# V0.7.2 — Deploy TypeScript Fix

- Fixed Transactions credit-card query typing when generated `Database` types do not yet include `credit_cards`, preventing `never` inference during Vercel type checking.
- Fixed Next.js 16 `revalidatePath` callback signature by wrapping it in a unary `forEach` callback.
- Added regression tests for both Vercel build failures.
- No database migration required.

# Finzaro Changelog

## V0.7.1 — Mobile Money UX + Debt Funding

### Added
- App-wide `MoneyCalculatorInput` bottom sheet for money-entry fields; **Xong** commits the displayed value and closes the calculator.
- Decimal-safe `%` / interest inputs that normalize iPhone comma input to canonical dot-decimal values.
- `Thu nhập → Lấy tiền từ thẻ tín dụng`: credits the receiving Account and increases the selected Credit Card debt atomically.
- `Thu nhập → Giải ngân khoản vay mới`: captures loan terms, creates the Loan and credits the receiving Account atomically.
- `liability_funding_events` audit linkage plus rollback-aware `delete_financial_transaction_v071`.

### Changed
- Mobile create/edit overlays now behave as bottom sheets and are capped to the real dynamic viewport.
- Mobile taskbar remains fixed against the viewport bottom; overlay scroll locking no longer fixes/repositions `<body>` on iOS/PWA.
- Form controls are width-hardened so long values cannot push past modal/bottom-sheet boundaries.
- Borrowed funds are excluded from real-income totals and monthly report cashflow.
- Transaction-page loading now parallelizes core requests, reads active Credit Cards directly, and reuses Ledger account/currency data instead of invoking the heavier full Loan loader.
- Money parsing accepts both `,` and `.` user input while storing canonical values according to currency precision.
- Version `0.7.0 → 0.7.1`.

### Database upgrade
- Run `supabase/sql-editor/V0.7.1_mobile_money_debt_funding.sql` after the V0.7.0 schema.
- Optional smoke verification: `supabase/sql-editor/V0.7.1_mobile_money_debt_funding_verify.sql`.

## V0.7.0 — Advanced Debt Strategy

### Added
- New `/debt-strategy` module.
- Debt Avalanche and Debt Snowball simulation across active Loan + Credit Card balances.
- Extra-monthly-payment calculator, baseline comparison, estimated debt-free month count, interest estimate and payoff order.
- Saved `debt_strategy_plans` preference per user/currency.
- Stock holding metadata on `investment_assets`: ticker, exchange, average buy price, market price, provider and auto-price flag.
- Official SSI Node SDK dependency `@ssi.developer/ssi-sdk@3.2.1`.
- Server-only SSI FastConnect market-data adapter and `/api/market/ssi/refresh` route.
- Automatic 30-second quote refresh while Assets page is visible, with manual refresh control.
- Daily coalescing of repeated SSI valuation updates to avoid excessive `asset_valuations` rows.
- SSI/Vietnam-equity quote normalization to VND/share before market-value and unrealized P/L calculations.

### Changed
- Stock Cost Basis can be derived from average buy price × quantity.
- Stock cards show ticker/exchange, market price, average buy price and SSI last-update time.
- Sidebar/mobile navigation and Overview include Advanced Debt Strategy.
- Version `0.6.0 → 0.7.0`.

### Security / architecture
- SSI API Key/Secret stay server-side and are never exposed as public env values.
- SSI integration is read-only Market Data; Finzaro does not place securities orders in V0.7.0.
- Existing V0.6.0 Transaction Core behavior for Credit Card/Loan payments and Goal-linked Savings remains intact.

### Next
- V0.8.0 — Credit Intelligence.
