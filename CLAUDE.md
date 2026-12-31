# dtcl-meta-web: web dtclmeta.vn

Next.js. Gồm trang chủ, trang giới thiệu + pháp lý của từng app/game, và web TFT. Bản đồ các dự án khác: `../CLAUDE.md`.

## Cần làm gì → vào đâu

| Việc | File |
|---|---|
| Trang của một app: giới thiệu / privacy / support / terms | `src/app/games/<app>/page.tsx`, `privacy/`, `support/`, `terms/page.tsx` |
| Tên, email, link store, ngày cập nhật, khung trang của app | `src/app/games/<app>/_components/<App>Shell.tsx` |
| Danh sách app trên trang chủ | `src/app/games/_registry.ts` |
| Ảnh, icon của app | `public/images/<app>/` |
| `app-ads.txt` (AdMob) | `public/app-ads.txt` |
| Chuyển hướng link cũ | `next.config.ts`, phần `redirects()` |
| Web TFT (tướng, đội hình, trang bị) | `src/app/tft/`, chữ ở `src/i18n/` |

Link công khai: `https://dtclmeta.vn/games/<app>`, thêm `/privacy`, `/support`, `/terms`.

## Thêm app mới

1. Chép cấu trúc `src/app/games/brickly/` (mẫu gọn, đủ 4 trang) thành `<app>/`, đổi Shell và toàn bộ nội dung.
2. Privacy phải khớp với app thật: quyền, dữ liệu, quảng cáo, mua hàng. Đối chiếu `../solo-app-dev/rule/APP_PRIVACY_ANSWERS.md`.
3. Thêm vào `_registry.ts`. App chưa lên store thì để link `""`, web tự hiện "Coming soon".
4. Chạy `npm run dev` xem các trang, rồi `npm run build`.
5. Cập nhật bảng app trong `../CLAUDE.md`.

## Lưu ý

- Không đổi hay xoá link đã khai trong app hoặc trên store. Bắt buộc đổi thì thêm redirect.
- App lên store rồi thì điền `appStoreUrl` / `playStoreUrl` trong Shell.
- Đẩy nhánh `main` lên GitHub là web **tự deploy**. Chạy `npm run build` sạch rồi mới push. Repo này công khai: không để khoá hay thông tin riêng.
