# Finzaro V4.6.13 — Unified Money Entry UX

**Scope:** UI/form only; no new Supabase migration. Requires the prior migrations through V4.6.12 as before.

1. Upload source ZIP V4.6.13 through Zipverra to the repository currently on V4.6.12. No extra-file deletion required for a clean repository.
2. Deploy on Vercel and ensure `npm run check` passes (`lint`, `typecheck`, `test`, `build`).
3. On mobile, open Tài sản → Thêm/Sửa: verify Giá mua, Phí mua, Giá dự phòng show grouped thousands and the app's calculator, with ₫ or USDT as appropriate. The total-cost preview must match the chosen quantity × price + fee.
4. In Tài sản → Mua/Bán, verify Giá/đơn vị and Phí giao dịch use the calculator; check the saved cost basis and realized P&L. In Công cụ danh mục, verify the USDT/VND manual rate uses the same field.
5. Test Vietnamese integer prices (21.150), fractional VND prices (1,25 and 1,250), crypto decimals (0,00000001), fee=0, optional blank manual price, existing asset edit, and zero/large totals. Only the actual form submission may update the stored amounts.
6. All existing transactions, funds and debts remain unchanged. The V4.6.12 migration remains mandatory only if it was never applied.

**Important data contract:** Display `21.150 ₫` sends the canonical 21150 as input `21150`; display `1,250 ₫` sends `1,250` (1.25) and not `1.250` (which the legacy server interprets as 1250). The input component's currency-neutral `currentValue` remains canonical; the VND `submissionFormat` changes only the hidden FormData value.

**Verification limitation:** Production Vercel build and live Supabase must be checked in the target environment; local static/test checks do not prove these deployments.
