# Finzaro V4.6.20 — Interaction Feedback & Responsive UX

> Current release: Finzaro V4.6.20. See [deployment notes](DEPLOY_V4.6.20.md). No new migration.


> **Previous release: Finzaro V4.6.19.** Sửa TS2322 tại route báo cáo tháng cũ. Không có migration mới. Xem [`DEPLOY_V4.6.19.md`](DEPLOY_V4.6.19.md).

> **Previous release: Finzaro V4.6.16.** Lịch sử nạp/rút từng quỹ, phân trang, hiển thị ngày giờ tạo giao dịch theo giờ Việt Nam. Không có migration mới. Xem [`DEPLOY_V4.6.16.md`](DEPLOY_V4.6.16.md).

> **Previous release: Finzaro V4.6.15.** Lưu giao dịch liên tục, 5 mục dùng nhiều nhất và 10 gần đây. Xem [`DEPLOY_V4.6.15.md`](DEPLOY_V4.6.15.md).

> **Previous release: Finzaro V4.6.14.** Mở rộng gợi ý nhập nhanh với 10 giao dịch gần đây và tối đa 3 giao dịch dùng nhiều nhất, tách hai hàng độc lập. Xem [`DEPLOY_V4.6.14.md`](DEPLOY_V4.6.14.md).

> **Historical release: Finzaro V4.6.12.** Sửa bàn phím che ô nhập trên iPhone và bổ sung xóa quỹ an toàn. Cần migration V4.6.12. Xem [`DEPLOY_V4.6.12.md`](DEPLOY_V4.6.12.md).

> **Current release: Finzaro V4.6.11.** Khai báo số dư quỹ gia đình đã có trước khi dùng ứng dụng (không tạo giao dịch giả), ẩn/hiện toàn bộ số tiền trên Dashboard qua nút cạnh Dark Mode, thiết kế mới biểu đồ Xu hướng tài chính. **Cần chạy migration V4.6.11** trước khi deploy. Xem [`DEPLOY_V4.6.11.md`](DEPLOY_V4.6.11.md).

> **Previous release: Finzaro V4.6.10 — Accounts Redeclaration Deploy Hotfix.** Sửa lỗi TS2451, không cần migration mới. Xem [`DEPLOY_V4.6.10.md`](DEPLOY_V4.6.10.md).

> **Previous release: Finzaro V4.6.9 — Dedicated Debts & Family Funds UX.** Tách **Công nợ** (`/debts`) và **Quỹ gia đình** (`/funds`) thành hai module riêng trong điều hướng desktop và mục **Thêm** trên mobile. Tạo, sửa, giải ngân/thu hồi nợ và gửi/rút quỹ đều mở trong modal toàn màn hình trên điện thoại, không còn form mở rộng bên dưới card. Bổ sung hai card tại Dashboard với số dư quỹ và công nợ phải thu/phải trả. Dữ liệu và RPC V4.6.6/V4.6.7 giữ nguyên, **không có migration mới**. Xem [`DEPLOY_V4.6.9.md`](DEPLOY_V4.6.9.md).

> **Previous release: Finzaro V4.6.8 — Personal Debt Deploy Hotfix.** Sửa lỗi ESLint `react-hooks/set-state-in-effect` tại `RequestKeyInput`, chuyển sang input ẩn không điều khiển và gán request key khi submit; giữ idempotency chống gửi trùng. Không đổi nghiệp vụ hay database, **không có migration mới**. Xem [DEPLOY_V4.6.8.md](DEPLOY_V4.6.8.md).

> **Previous release: Finzaro V4.6.7 — Personal Lending & Borrowing Management.** Công nợ cá nhân hai chiều trong Tài khoản & Ví: cho vay/đi vay, tách gốc khỏi Thu/Chi, ghi nhận lãi thực trả/nhận, thanh toán từng phần, nợ cũ không làm lệch ngân hàng, lịch sử và chống gửi trùng. **Cần migration V4.6.7 trước khi deploy.** Xem [DEPLOY_V4.6.7.md](DEPLOY_V4.6.7.md).

> **Previous release: Finzaro V4.6.5 — Portfolio Mobile Layout & Save Feedback.** Tách nút **Làm mới/Thêm tài sản** xuống hàng riêng để tổng tiền hiển thị trọn vẹn; quy đổi mọi khoản tiền VND thành `số tiền ₫` (ký hiệu ngay sau, không xuống hàng), tối ưu card tài sản trên mobile và bổ sung phản hồi **Đang lưu thay đổi...** với spinner, khóa submit khi chờ server. **Không có migration mới**. Xem [`DEPLOY_V4.6.5.md`](DEPLOY_V4.6.5.md).
> **Current release: Finzaro V4.6.6 — Family Savings Fund Management.** Quỹ tiết kiệm gia đình trong Tài khoản & Ví, số dư khả dụng tách khỏi quỹ, gửi/rút quỹ bằng giao dịch chuyển nội bộ nguyên tử. Lịch sử giao dịch dùng vuốt trái để Sửa/Xóa, các thao tác sao chép/nhân bản trong menu. Cải thiện sửa khoản thu bằng thông báo lỗi trực tiếp và trạng thái lưu. **Cần migration V4.6.6**. Xem [`DEPLOY_V4.6.6.md`](DEPLOY_V4.6.6.md).



> **Previous release: Finzaro V4.6.4 — Portfolio UX & Snapshot Fix.** Thiết kế lại module Tài sản gọn và chuyên nghiệp hơn; số tiền tổng danh mục nằm trên một dòng riêng; bổ sung **xóa tài sản**; lưu snapshot chuyển sang RPC owner-scoped để tránh lỗi `permission denied for table portfolio_snapshots_v460`; tăng độ ổn định nguồn giá vàng PNJ bằng bảng giá chính thức `www.giavang.pnj.com.vn/home`. **Có migration mới V4.6.4** và phải chạy sau V4.6.0–V4.6.2. Xem [`DEPLOY_V4.6.4.md`](DEPLOY_V4.6.4.md).

> **Previous release: Finzaro V4.6.3 — Market Price Reliability Deploy Fix.** Giữ nguyên chức năng V4.6.2 và sửa lỗi Vercel test loader. Phiên bản ứng dụng và toàn bộ kiểm thử đã nâng lên V4.6.3. **Không có migration mới.** Xem [`DEPLOY_V4.6.3.md`](DEPLOY_V4.6.3.md).

> **Historical release: Finzaro V4.6.2 — Market Price Reliability Fix:** Sửa lỗi số nguyên cổ phiếu, nguồn PNJ bảng giá chính thức, Vietcap công khai theo yêu cầu khi mở trang, trạng thái lỗi giá và quy đổi vàng động; không đồng bộ nền. Xem `DEPLOY_V4.6.2.md`.

> **Historical release: Finzaro V4.6.1 — Asset Management UX & Edit.** Thiết kế lại màn hình Tài sản cho mobile, danh sách tài sản rõ ràng, nút Sửa riêng, sheet nhập/sửa/mua-bán; có thể chỉnh lại thông tin và giao dịch mua đầu tiên. Migration mới V4.6.1 bắt buộc chạy **sau V4.6.0** trước khi deploy. Xem [`DEPLOY_V4.6.1.md`](DEPLOY_V4.6.1.md).

> **Historical release: Finzaro V4.6.0 — Multi-Asset Portfolio.** Bổ sung module Tài sản (vàng 9999, cổ phiếu VN, crypto), giá vốn/lãi lỗ, thị trường Binance/SSI/PNJ khi có dữ liệu, FX USDT/VND CoinGecko/dự phòng thủ công, giao dịch mua/bán và snapshots; không trộn Thu/Chi sinh hoạt. **Chạy migration V4.6.0 trên Supabase trước khi deploy.** Xem [`DEPLOY_V4.6.0.md`](DEPLOY_V4.6.0.md).

> **Current release: Finzaro V4.5.8 — Comparison Icon Alignment Fix.** Chỉnh icon xu hướng tăng/giảm liền sát nhãn ngay trên cùng dòng, không tách rời khi số tiền hoặc phần trăm xuống hàng trên màn hình hẹp. Giữ nguyên quy tắc đối chiếu toàn bộ ngày/tháng/năm trước của V4.5.7. **Không có migration mới**; cần môi trường đã áp dụng migration V4.5.7. Xem [`DEPLOY_V4.5.8.md`](DEPLOY_V4.5.8.md).

> **Current release: Finzaro V4.5.7 — Full Previous Period Comparison.** Dashboard so sánh tổng Thu/Chi hiện tại với **toàn bộ ngày, tháng và năm liền trước**; icon TrendingUp/TrendingDown dạng đường gấp khúc theo ảnh mẫu, màu theo tác động tài chính; kỳ chưa kết thúc diễn giải **thấp hơn/vượt** thay vì kết luận đã giảm/tăng trọn kỳ. **Cần chạy SQL migration V4.5.7 trước khi deploy source.** Xem [`DEPLOY_V4.5.7.md`](DEPLOY_V4.5.7.md).

> **Previous release: Finzaro V4.5.6 — Comparison Direction Icons.** Bổ sung icon/mũi tên trực quan đứng trước các trạng thái **Tăng chi, Giảm chi, Tăng thu, Giảm thu** trên Dashboard; giữ nguyên logic tài chính của V4.5.5. **Không có migration DB mới**; chỉ cần đã chạy migration V4.5.5 trước khi deploy source. Xem [`DEPLOY_V4.5.6.md`](DEPLOY_V4.5.6.md).

> **Historical release: Finzaro V4.5.3 — Financial Comparison Logic Fix.** So sánh Thu nhập tăng là dương/xanh; Chi tiêu tăng là âm/đỏ. Hôm qua không chi, hôm nay chi 25.000 đ → **−25.000 đ (−100%)** theo quy ước 100% khi kỳ trước bằng 0. Giữ nguyên Quản lý danh mục V4.5.2. **Không cần SQL migration mới.** Xem [`DEPLOY_V4.5.3.md`](DEPLOY_V4.5.3.md) và [`docs/V4.5.3_QA.md`](docs/V4.5.3_QA.md). Cần xác nhận `npm run check` trên Vercel.

> **Previous release: Finzaro V4.5.2 — Category Management UX Polish.** Quản lý danh mục có tab **Chi tiêu / Thu nhập**; chạm card mở modal sửa; nhấn giữ để sắp xếp kéo thả với rung/animation; lưu xong cập nhật ngay, lỗi hoàn tác. Bỏ hướng dẫn dài không cần thiết trên các màn hình chính. **Không có migration SQL mới.** Xem [`DEPLOY_V4.5.2.md`](DEPLOY_V4.5.2.md) và [`docs/V4.5.2_QA.md`](docs/V4.5.2_QA.md). Cần xác nhận Vercel `npm run check` trước production.

> **Historical release: Finzaro V4.5.1 — Dashboard Period Comparison.** Ba card Hôm nay / Tháng này / Năm nay hiển thị mức chênh lệch **tiền + %** so với hôm qua / tháng trước / năm trước, áp dụng đồng thời cho Thu và Chi. Số chênh lệch ở phía phải, nhỏ hơn số chính; tăng xanh lá, giảm đỏ. **Có migration read-only `dashboard_period_comparison_v451`**. Chạy migration V4.5.0 trước V4.5.1; xem [`DEPLOY_V4.5.1.md`](DEPLOY_V4.5.1.md) và [`docs/V4.5.1_QA.md`](docs/V4.5.1_QA.md). Vercel production build cần nghiệm thu.

> **Previous release: Finzaro V4.5.0 — Mobile Finance UX & Reporting Layout.** Tối ưu bảng Thu/Chi 4 cột trên iPhone, chi tiết giao dịch dạng hàng nhiều dòng, icon/màu danh mục Thường dùng, nút ẩn/hiện số dư và chuyển Chi/Thu trong ba card hôm nay/tháng/năm. Splash đồng bộ icon app. **Có migration RPC mới `dashboard_snapshot_v450`**; xem [`DEPLOY_V4.5.0.md`](DEPLOY_V4.5.0.md) và [`docs/V4.5.0_QA.md`](docs/V4.5.0_QA.md). Full Vercel build cần xác nhận.

> **Historical release: Finzaro V4.4.0 — Reporting Trust & UX.** Loại bỏ Mẫu giao dịch; đưa Nội dung giao dịch ngay dưới số tiền; danh mục Thường dùng cuộn ngang; ô tìm kiếm không chồng icon; hiển thị tối đa 4 hàng danh mục trên iPhone. Đối soát báo cáo Thu/Chi/Ròng trước khi hiển thị Sổ báo cáo hoặc in/xuất, hiển thị trạng thái đối soát ở Báo cáo Tổng quan. Không thêm migration. Xem [`DEPLOY_V4.4.0.md`](DEPLOY_V4.4.0.md) và [`docs/V4.4.0_QA.md`](docs/V4.4.0_QA.md). Chưa xác nhận full production build trên Vercel.

> **V4.3.0 — One-Tap Transaction UX:** Tối ưu form Thu/Chi/Chuyển tiền, mẫu giao dịch trên thiết bị, ghi nhớ lựa chọn sau khi lưu, tìm danh mục, nhân bản và sửa nhanh. Xem [DEPLOY_V4.3.0.md](DEPLOY_V4.3.0.md).

> **Historical release: Finzaro V4.2.2 — Report RPC Type Safety & Deploy Hotfix.** Vá lỗi deploy TypeScript `TS18046` tại `features/reports/load-period-snapshot.ts`: kiểm tra phản hồi RPC chưa được khai báo trong Supabase generated types trước khi truy cập `data/error`. Giữ nguyên báo cáo Thu/Chi, đối soát, fallback RPC và SQL. Không cần migration mới. Xem [`DEPLOY_V4.2.2.md`](DEPLOY_V4.2.2.md) và [`docs/V4.2.2_QA.md`](docs/V4.2.2_QA.md). Cần xác nhận `npm run check` thành công trên Vercel.

> **Historical release: Finzaro V4.2.1 — React Error Boundary & Release Gate Hotfix.** Sửa lỗi deploy V4.2.0 do Dashboard (`overview/page.tsx`) và Reports (`reports/page.tsx`) tạo JSX trong `try/catch`, bị ESLint `react-hooks/error-boundaries` chặn. Giữ nguyên toàn bộ nghiệp vụ và migration V4.2.0, bổ sung test chống tái diễn, sửa hai cảnh báo lint. **Không cần SQL mới cho V4.2.1.** Xem [`DEPLOY_V4.2.1.md`](DEPLOY_V4.2.1.md) và [`docs/V4.2.1_QA.md`](docs/V4.2.1_QA.md). Chưa xác nhận build Vercel/Next.js production tại môi trường đóng gói.

> **Historical release: Finzaro V4.2.0 — Unified Fast Data Layer.** Dashboard một snapshot cho KPI/3 card chi tiêu/chart 5 kỳ, có đường vị thế tiền mặt-ngân hàng-ví màu xanh và modal biểu đồ toàn màn hình; bỏ Phân bổ ngân sách và tab Phân tích Báo cáo. Báo cáo lần đầu dùng RPC giống chuyển kỳ; cache/prefetch và đo thời gian có kiểm soát. **Cần chạy SQL migration V4.2.0 trước khi bật tối ưu đầy đủ.** Xem [`DEPLOY_V4.2.0.md`](DEPLOY_V4.2.0.md) và [`docs/V4.2.0_QA.md`](docs/V4.2.0_QA.md). Chưa xác nhận production build/Supabase thật.

> **Historical release: Finzaro V4.1.7 — Portable Test Runner CI Hotfix.** Sửa lỗi 2 suite kiểm thử V4.1.2/V4.1.3 tải TypeScript bằng đường dẫn cài Node tuyệt đối. Đã tái hiện đúng `201 tests / 199 pass / 2 fail` và xác nhận sau sửa `209/209` test đạt trong môi trường mô phỏng Node path khác. Giữ nguyên nghiệp vụ, SQL và các bước Release Quality Gate. Xem [`DEPLOY_V4.1.7.md`](DEPLOY_V4.1.7.md). Cần xác nhận Next.js production build trên Vercel.

> **Historical release: Finzaro V4.1.6 — Financial Snapshot Type Safety Hotfix.** Sửa lỗi Vercel `TS2345` trong đối soát báo cáo do `DonutSlice.id` có thể `undefined`; giữ nguyên dữ liệu, công thức và Release Quality Gate. Không cần SQL migration. Xem [`DEPLOY_V4.1.6.md`](DEPLOY_V4.1.6.md). Cần xác nhận build đầy đủ trên Vercel.

> **Historical release: Finzaro V4.1.5 — Release Gate Lint Compatibility.** Vá lint failure xuất hiện sau khi sửa `eslint/config` trên V4.1.4; giữ nguyên tính toán tài chính, 6 module và DB. Không tắt Quality Gate. Xem [`DEPLOY_V4.1.5.md`](DEPLOY_V4.1.5.md). Lint/typecheck/build production vẫn cần xác nhận trên Vercel.

> **Historical release: Finzaro V4.1.4 — Financial Accuracy & Release Gate.** Chuẩn hóa số liệu Thu/Chi/Ròng; sửa tỷ trọng Top 5 và Excel/PDF theo bộ lọc; đối soát báo cáo; cấu hình Vercel chỉ deploy sau khi ESLint, TypeScript, tests và production build đều đạt. **Không cần SQL migration V4.1.4.** Xem [`DEPLOY_V4.1.4.md`](DEPLOY_V4.1.4.md). Chưa xác nhận build production trong môi trường đóng gói.

> **Historical release: V4.1.3 — Period Snapshot TypeScript Deploy Hotfix.** Sửa hai lỗi TS2345 của `/api/reports/period-snapshot` khi chuyển Tháng/Năm; không thay đổi nghiệp vụ hoặc SQL. Xem `DEPLOY_V4.1.3.md`.

> **Historical release: V4.1.2 — Compact Reports & Instant Period Navigation.** Báo cáo Tổng quan gọn hơn, bỏ hiệu quả dòng tiền và CTA Phân tích nâng cao. Chuyển Tháng/Năm và kỳ trước/sau bằng API tổng hợp nhanh, cache kỳ đã xem; SQL mới chỉ thêm hàm tổng hợp, không sửa dữ liệu. Xem `DEPLOY_V4.1.2.md`.

> **Historical release: V4.1.1 — Full-screen Category Analytics & Instant Details.** Chi tiêu hôm nay mặc định thu gọn danh sách giao dịch; Báo cáo Tổng quan nhóm theo danh mục, cho phép chọn danh mục rồi chọn cột ngày (khi xem tháng) hoặc cột tháng (khi xem năm) để tải giao dịch đúng kỳ. Không yêu cầu SQL migration. Xem `DEPLOY_V4.1.1.md`.

> **Historical release: V4.0.3 — Instant Launch Splash, Clean Sheet Grip & Today Spending.** Khởi động PWA bằng Splash HTML ngay khi nhận được phản hồi, không chờ redirect xác thực; xử lý viền focus thanh kéo bottom sheet; thêm Chi tiêu hôm nay trên Tổng quan. Không cần chạy SQL mới. Xem `DEPLOY_V4.0.3.md`.

> **Phiên bản hiện tại: Finzaro V4.0.2 — Viewport-Locked Mobile Chrome & Keyboard Focus.** Bản vá V4.0.1 xử lý nguyên nhân taskbar bị đẩy lên sau lưu/xóa hoặc khi kéo quá cuối danh sách: bỏ phép tính VisualViewport bottom, cô lập vùng cuộn chính, cố định Hủy/Lưu ngoài vùng cuộn và tự đưa ô Nội dung vào tầm nhìn khi bàn phím iPhone mở. Không thay đổi 6 module, SQL, dữ liệu hoặc nghiệp vụ. Xem [`DEPLOY_V4.0.2.md`](DEPLOY_V4.0.2.md) và [`docs/V4.0.2_QA.md`](docs/V4.0.2_QA.md).

> **Phiên bản hiện tại: Finzaro V4.0.1 — Fixed Mobile Chrome & Sheet Actions.** Bản vá từ V4.0.0 xử lý thanh điều hướng mobile và thanh Hủy/Lưu bị trôi khi cuộn iPhone. Thanh thao tác tách khỏi vùng cuộn, cố định ở đáy bottom sheet; Copy, tài khoản, danh mục và máy tính tiền sử dụng cùng nền tảng. Không thay đổi dữ liệu hay SQL. Xem [`DEPLOY_V4.0.1.md`](DEPLOY_V4.0.1.md) và [`docs/V4.0.1_QA.md`](docs/V4.0.1_QA.md).

> **Phiên bản hiện tại: Finzaro V4.0.0 — Premium UX Release.** Giai đoạn hoàn thiện UI/UX, không bổ sung nghiệp vụ tài chính. Bổ sung kiểm tra số tiền trước khi lưu và tự đưa lỗi vào vùng nhìn thấy, skeleton theo module, tối ưu list trên iPhone hẹp, Scroll/Focus bottom sheet và đồng bộ theme hệ điều hành. Giữ 6 module và 91 migration SQL. Xem [`DEPLOY_V4.0.0.md`](DEPLOY_V4.0.0.md) và [`docs/V4.0.0_QA.md`](docs/V4.0.0_QA.md).

> **Phiên bản hiện tại: Finzaro V3.6.0 — Fluid Motion & Navigation.** Nâng cấp điều hướng nhớ bộ lọc/kỳ và vị trí cuộn, loading ít nhấp nháy, chuyển cảnh và bottom sheet mượt, phản hồi phím số phóng lớn 14%, và xóa giao dịch phản hồi tức thời có khôi phục khi server lỗi. Giữ 6 module, không thay đổi SQL. Xem [`DEPLOY_V3.6.0.md`](DEPLOY_V3.6.0.md) và [`docs/V3.6.0_QA.md`](docs/V3.6.0_QA.md).

> **Nâng cấp:** Áp dụng trên source V3.5.0. Giữ nguyên tính năng Tổng quan/Báo cáo/Lịch, bản vá nút Lưu trên iPhone và Batch Copy V3.2.x. Không cần SQL migration mới; không thêm dependency. Các chỉ số hiệu năng thực tế phải kiểm chứng sau deploy.

# Finzaro V3.2.0 — Instant Reports & Fast Copy

**Bản phát hành hiện tại**, nâng cấp từ source V3.0.0 do người dùng cung cấp, kết hợp hai giai đoạn V3.1.0 + V3.2.0. Giữ nguyên 6 module: Tổng quan, Giao dịch, Tài khoản & Ví, Danh mục, Báo cáo & Lịch, Cài đặt.

**Quan trọng:** Phiên bản này **có migration SQL mới**. Trước khi deploy frontend, áp dụng `supabase/migrations/20261111180000_instant_copy_batch_v320.sql` trên staging và production theo `DEPLOY_V3.2.0.md`. Không reset database, không sửa dữ liệu giao dịch hiện tại.

- **Báo cáo:** Đổi Thu/Chi cùng kỳ ngay trên client, không tải lại RSC; period navigation duy trì loại đang chọn, prefetch theo tương tác.
- **Sao chép giao dịch:** Mở bottom sheet tại Lịch/Giao dịch, không cần chuyển sang trang khác. SQL batch 1 RPC cho tối đa 20 ngày và idempotency chống gửi trùng/thử lại.
- **Splash:** Tự đóng khi nội dung đầu tiên đã sẵn sàng, overview đợi dữ liệu cốt lõi; không dùng thời gian chờ cố định.
- **Chẩn đoán tốc độ:** Trên thiết bị test, chạy `sessionStorage.setItem('finzaro-perf','1')` trong DevTools để xem `reports.flow.toggle` và `transactions.copy.open` click-to-paint (không log dữ liệu riêng tư). Server có thể bật `FINZARO_PERF_LOG=1` trên staging.
- **QA:** Các kiểm thử source hiện có và kiểm thử chuyên biệt V3.2.0. Chưa xác nhận build, kiểm thử E2E/trình duyệt và PostgreSQL RPC thật trong môi trường đóng gói. Xem `docs/V3.2.0_QA.md`.

## Lịch sử phát hành

> **Previous release: Finzaro V3.0.0 — Professional Release (V2.6.0 + V3.0.0).** Source upgraded from the user-provided V2.5.0 ZIP. See [`DEPLOY_V3.0.0.md`](DEPLOY_V3.0.0.md) and [`docs/V3.0.0_QA.md`](docs/V3.0.0_QA.md). V3.0.0 itself did not need SQL migration.

**V3.0.0 highlights:** Staged history with 80 records per view; scalable reports with grouped but total-preserving trend bars; faster category tree traversal; tactile money keypad; focus trapping, reduced motion and contrast. Six modules. The prior release validated 109 source tests, but did not verify production build in its packaging environment.

---

> **Historical release: Finzaro V2.5.0 — Financial Dashboard, Advanced Analytics & Professional Statements.** This single source package combines V2.3.0 + V2.4.0 + V2.5.0 on top of V2.2.0. See [`DEPLOY_V2.5.0.md`](DEPLOY_V2.5.0.md). No SQL migration.

**V2.5.0 highlights:** financial KPIs (Thu/Chi/Ròng/tỷ lệ giữ lại), interactive monthly drill-down to transaction history, comparable-period insights, category and account breakdowns, professional financial-statement tables, native ZIP-based XLSX and CSV downloads, plus browser Print / Save as PDF with Vietnamese labels. Same filters and currency govern all exports. Transfers and legacy finance transactions are excluded from ordinary income/expense aggregates.

**QA:** `npm run release:check`; `npm test` (103/103); and TypeScript/TSX isolated syntax transpilation. Full `npm run check` (ESLint, TypeScript typecheck, Next.js production build) is **not yet verified** because this environment cannot install dependencies from npm registry. Before deploying, install dependencies in a network-enabled environment and run `npm run check`. See [`docs/V2.5.0_QA.md`](docs/V2.5.0_QA.md).

---

> **Previous release: Finzaro V2.2.0 — Performance, Premium Fintech Design & Fluid Transactions.** This single release combines V2.0.4 + V2.1.0 + V2.2.0 on top of V2.0.3. See [`DEPLOY_V2.2.0.md`](DEPLOY_V2.2.0.md). No SQL migration.

**V2.2.0 highlights:** opt-in browser performance diagnostics; faster 6-month aggregation; semantic Light/Dark UI; warmed navigation; preserving Thu/Chi/Chuyển drafts when switching tabs; keyboard-accessible category selection and smoother calendar gestures.

Quick quality checks: `npm run release:check`, `npm run test`, `npm run benchmark:ledger` (TypeScript dependency required), then `npm run check` with dependencies and environment variables installed. Production deployment must pass full lint/typecheck/build; source-only tests are not a replacement. QA record: [`docs/V2.2.0_QA.md`](docs/V2.2.0_QA.md).

# Finzaro V2.0.0 — Finzaro UX Release

**V2.0.0 combines V1.8.0 Accounts & Categories, V1.9.0 Speed/Motion/Accessibility and V2.0.0 UX Release** on the V1.7.1 baseline. One final source package is distributed. The product remains six modules and 3 transaction types: Thu, Chi, Chuyển.

Current deployment: [`DEPLOY_V2.0.0.md`](DEPLOY_V2.0.0.md). Prior deploy fix: [`DEPLOY_V1.7.1.md`](DEPLOY_V1.7.1.md). Previous UI checklist: [`DEPLOY_V1.7.0.md`](DEPLOY_V1.7.0.md). QA evidence: [`docs/V1.7.0_QA.md`](docs/V1.7.0_QA.md).

## Product overview

Finzaro is now a **simple personal income, expense and account-balance tracker**. This release removes 13 advanced financial modules from the running product. Source base: V1.1.9. The original financial history is **not deleted**.

## Six modules in the app

| Module | Route | Purpose |
| --- | --- | --- |
| Tổng quan | `/overview` | Three KPIs (Thu / Chi / Ròng), cash balance, spending trends, recent ordinary transactions |
| Giao dịch | `/transactions` | Ordinary Thu / Chi / Chuyển between standard accounts; edit ordinary Thu/Chi, safely delete transactions |
| Tài khoản & Ví | `/accounts` | Cash, bank and e-wallet accounts, live balances |
| Danh mục | `/categories` | Color/icon, category grid, drag-to-reorder |
| Báo cáo & Lịch | `/reports`, `/reports/calendar`, `/reports/analysis` | Monthly/yearly summaries, daily calendar, category breakdown and CSV |
| Cài đặt | `/settings` | Profile, currency and app preferences |

Mobile navigation: **Tổng quan · Giao dịch · + Thêm GD · Báo cáo · Thêm**. The last menu offers Accounts, Categories and Settings. The 13 removed modules are not navigable; their old URLs redirect to `/overview`.

## Accounting safety and historical data

**V1.4.0 includes the V1.2.3 + V1.3.0 + V1.4.0 milestones in one source release.** The V1.2.0 restricted ledger RPC schema remains unchanged, so there is no new SQL migration.

**Do not delete tables or records from the former module set.** The V1.2.0 migration is additive: it creates a safe marker table and constrained transaction RPCs. Historical credit-card/loan/deposit/goal/investment/recurring records remain untouched and are no longer writable through the ordinary UI.

- Standard Income/Expense: selectable only against active `cash`, `bank`, `ewallet` accounts; category must match transaction type.
- Standard Transfer: only between those account types, never counted as Income or Expense. Same-currency transfers must balance exactly.
- Special historical transactions: excluded from normal cashflow totals, retained in the readonly historical list (`/transactions?legacy=1`) and database.
- Historical accounts of type `savings`: still visible for archival review, not editable/transferrable in the simplified app, and **excluded from the new regular-account balance total**. Reconciliation of any assets in those accounts requires a separate, explicitly approved migration.
- Database writes use `create_simple_transaction_v120`, `update_simple_transaction_v120` and `delete_simple_transaction_v120`; former financial creation/edit/deletion RPCs are revoked from direct use by authenticated clients. Transaction mutations are atomic via the existing ledger DB routines.
- The reports do not reclassify old borrowings, card advances, debt repayments or deposit funding as ordinary Income/Expense.

**Important:** This release changes what is included in the simplified visible account total. It does not rewrite saved balances. Compare opening/closing balances for each retained `cash/bank/ewallet` account before approving production rollout.

## Installation / migration

See [`DEPLOY_V1.2.2.md`](DEPLOY_V1.2.2.md) for the deploy fix and [`DEPLOY_V1.2.1.md`](DEPLOY_V1.2.1.md) for reporting improvements and [`DEPLOY_V1.2.0.md`](DEPLOY_V1.2.0.md) for the required baseline migration.

1. Back up the Supabase database and export a read-only transaction/account snapshot.
2. Ensure previous schema migrations through V1.1.2 have been applied.
3. Run `supabase/sql-editor/V1.2.0_simple_expense_management.sql` in Supabase SQL Editor.
4. Run `supabase/sql-editor/V1.2.0_simple_expense_management_verify.sql` to verify the marker table and RPCs.
5. Install dependencies (`npm install`), then run `npm run check` to test/lint/typecheck/build in an environment with network access and valid `.env` settings.
6. Deploy the V2.0.0 source ZIP root to Vercel and clear build cache once. Verify visible `V2.0.0` badge. Source sync removes GitHub-overlaid old application code during `prebuild`.
7. Smoke-test all three transaction types, deletion rollback, calendar/day edit, Reports, category icon/color, account balances and archived historical records.

This ZIP does not include `node_modules`, compiled `.next` output or a database backup. Migration has **not** been run against your real Supabase instance. No customer data was deleted by preparing this release.

## Environment

Copy `.env.example` to `.env.local` and fill in Supabase app keys. The `prebuild` validator checks required public variables. No SSI/market-data API keys are needed in V1.2.0.

## Testing

`npm run test` runs the V1.2.0/1.2.1/1.2.2 compatibility regression suites plus the V1.4.0 UX/performance regressions and still-valid PWA/auth/calculator tests. Historical advanced-module tests are preserved in `tests/legacy/` for traceability but are no longer part of the simplified product's active test contract.

See [`docs/VERSIONING.md`](docs/VERSIONING.md) for patch version policy. Increment the version for each later release; do not reuse a published version. See `DEPLOY_V3.2.0.md` for the current release.


## V1.4.1 TypeScript deployment patch

The three RPC actions for create, update, and delete now validate the RPC envelope before reading `.error`, resolving the TypeScript TS2339 `unknown` regression while preserving the atomic V1.2.0 SQL functions and all V1.4.0 functionality. See `DEPLOY_V1.4.1.md`. No new SQL migration.


## V1.7.0 UI/UX consolidation

- **Calendar:** 7 visible date columns, compact integer Thu/Chi (`+1,25tr`, `-850k`), no zero labels; tapping dates filters the existing month locally. Double-tap (or selected-day Add action) opens a date-prefilled transaction form. Swiping day items exposes Edit/Delete; saving returns to that month and date.
- **Reports:** category color is the source of truth for every pie segment and legend item. Select any slice or legend entry to see share and amount, then choose `Chi tiết` to drill down. No center overlay masks the pie.
- **Overview:** merged balance and 3 KPI cards, compressed headings and controls, compact top-5 categories and recent transactions. Navigation fixed to the bottom with a fully visible Add control.
- **Simplified scope:** exactly six active modules. Discontinued routes use safe redirects and their application code is no longer shipped. Financial history and SQL migrations are untouched.

See [`DEPLOY_V1.7.0.md`](DEPLOY_V1.7.0.md). No new SQL migration for V1.7.0. Run `npm run check` on a dependency-complete system with valid environment variables before deploying.

Security compatibility: Next.js / eslint-config-next `16.4.6` and React / React DOM `19.3.1` replace known-vulnerable pre-October versions in the source baseline. Keep dependency versions aligned and clear Vercel build cache when switching.

## V1.7.1 GitHub overlay deploy fix

`npm run source:sync` removes only known retired application source files that old GitHub ZIP-overwrite uploads may have left behind. `prebuild` runs it automatically, then enforces the six-module release gate. It does **not** modify database data/migrations or automatically delete tracked files on GitHub. To permanently clean remote source, follow `DEPLOY_V1.7.1.md`.

## V2.0.0 UX consolidation

Accounts search/filter and quick history, category drag-and-drop plus keyboard move, mobile-visible version, modal focus handling and resilient PWA updates. The application still has exactly six modules. See `DEPLOY_V2.0.0.md` and `docs/V2.0.0_UX_QA.md`. No new SQL migration is required.
