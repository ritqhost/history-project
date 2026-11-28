# Gói dự án video "Sự ra đời của Liên bang Xô viết"
Mở `PROJECT_SUMMARY.md` trước (tóm tắt toàn bộ yêu cầu và trạng thái), rồi `STORYBOARD.md` (kế hoạch từng cảnh) và `catalog/IMAGE_CATALOG.md` (ảnh).

## Chạy lại
1. `npm install` (cần Node 22).
2. Chrome: `npm i @sparticuz/chromium` rồi lấy đường dẫn bằng `node get.mjs` (xem STATUS.md). Trên máy bạn có thể dùng Chrome thường.
3. Dựng một cảnh: `npx remotion render src/index.ts S03 out/S03.mp4 --gl=swangle --concurrency=1 --crf=20`
4. Phụ đề: `python3 make_subs.py` (dùng `scenes.json`, `cues.json`). Ghi vào hình: `ffmpeg -i in.mp4 -vf "subtitles=file.ass:fontsdir=public/fonts" out.mp4`
5. Ảnh "cũ": `python3 bake.py` (ảnh gốc ở `public/img`). Nền: `python3 bake_bg.py`. Bản đồ: `node gen_map2.mjs`.

## Lưu ý
- Code cảnh mới (`src/scenes/P1.tsx`, `src/kit.tsx`) mới viết, **chưa biên dịch**.
- Video đã dựng gửi riêng từng file; không nằm trong gói này (nặng).
- Ảnh đã phân loại nằm trong gói `assets_sorted.zip`.
