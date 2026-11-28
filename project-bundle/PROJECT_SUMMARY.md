# TÓM TẮT TOÀN BỘ DỰ ÁN (bản 1, cập nhật khi bạn thay đổi yêu cầu)

## 1. Mục tiêu và thông số
- Video tiếng Việt về sự ra đời của Liên bang Xô viết, dựng từ kịch bản `kịch_bản.docx` (6 phần, 50 đoạn).
- Phong cách: kịch tính, kiểu phim tài liệu, "bom tấn". **Không zoom chậm.**
- 1920x1080, 30 khung/giây, H.264. Độ dài đích: 5-7 phút.
- **Không** lời đọc, **không** nhạc (bạn thêm sau).
- Chia nhiều cảnh nhỏ 5-10 giây (để dựng nhẹ GPU và dễ theo dõi). Gửi từng cảnh khi xong. Cuối cùng dùng ffmpeg ghi phụ đề vào hình và ghép cảnh.
- Số cảnh thực tế: **52** = S01 (tiêu đề, 8 s) + S02-S51 (50 cảnh kịch bản, 402,5 s) + S52 (cảnh ghi công ảnh, 8 s). **Tổng 418,5 s = 6 phút 58 giây.**
  - Đính chính: trước đây tôi báo "50 cảnh, 6:50". Con số đúng là 52 cảnh, 6:58 (đã tính tiêu đề và ghi công).

## 2. Bảng yêu cầu của bạn
| # | Yêu cầu (nguồn: tin nhắn của bạn) | Trạng thái |
|---|---|---|
| R01 | Video tiếng Việt từ kịch bản, 1920x1080, 5-7 phút, phụ đề ghi vào hình, kịch tính, kiểu tài liệu | Đang làm (6:58) |
| R02 | Không lời đọc, không nhạc | Tuân thủ |
| R03 | Cảnh nhỏ 5-10 s; gửi từng cảnh khi xong; sau đó ffmpeg ghi phụ đề và ghép | Đang làm: 11/52 cảnh đã gửi |
| R04 | Dùng ảnh thật khi có thể; không bản quyền | Đang làm: 79 ảnh đã phân loại; còn kiểm tra giấy phép |
| R05 | Không zoom chậm; phải "bom tấn" | Tuân thủ (cắt nhanh, rung, lau ngang, vẽ nét) |
| R06 | Gợi ý thêm ảnh để bạn tìm | Xong (bạn đã gửi ~80 ảnh) |
| R07 | Có phụ đề để thấy khoảng đọc, tốc độ đọc, nội dung | Xong cho Phần 1 (bản xem thử). Bản nháp toàn bộ: `subtitles/` |
| R08 | Thêm hoạt họa kể chuyện, không chỉ chữ trên ảnh nền tĩnh | Đang làm: S03 và 2 bản đồ xong; S02, S04-S09 đã viết code |
| R09 | Bản đồ: điểm gặp có ý nghĩa thì giữ nhưng làm mềm; nếu không thì chọn điểm thoáng | Xong: giữ Mát-xcơ-va (kịch bản nói Đại hội họp tại đó), làm mềm |
| R10 | Thêm motion graphic khi không có ảnh thật | Đang làm (kế hoạch ở `STORYBOARD.md`) |
| R11 | Manim cho biểu tượng tĩnh: bạn nói phần vẽ nét đã tốt, bỏ qua và phát huy | Tuân thủ: không dùng Manim, giữ kiểu vẽ nét của S03 |
| R12 | Sửa chữ bị đè lên nhau (S11 và một số đoạn) | Một phần: S11 đã sửa; cảnh mới chia vùng bố cục; **chưa có công cụ kiểm tra tự động**, tôi kiểm tra bằng khung hình mẫu |
| R13 | Bỏ kiểu "chữ đập vào ảnh nền" lặp lại; nền không lặp | Một phần: đã tạo 7 nền và 6 kiểu hoạt họa; chưa dựng lại S02, S04-S09 |
| R14 | S03 giữ nguyên và phát huy | Tuân thủ |
| R15 | Bản đồ: tách chữ "NGA" và "MÁT-XCƠ-VA" | **Chưa làm** (cần dựng lại S10, S11) |
| R16 | Gửi TẤT CẢ file mỗi khi sửa/thêm bớt (file làm việc, kế hoạch, phụ đề, nội dung, code từng cảnh...) | Đang làm: gói này |
| R17 | Tóm tắt LẠI TOÀN BỘ yêu cầu mỗi khi bạn thay đổi | Đang làm: file này |
| R18 | Gộp ảnh trùng, phân loại theo nhóm, được bỏ ảnh, chỉ dùng ảnh khi kể chuyện tốt hơn | Xong: `catalog/` |
| R19 | Dùng bao nhiêu ảnh cũng được | Tuân thủ |

## 3. Quy tắc định dạng câu trả lời (từ hướng dẫn cá nhân của bạn)
Vai trò: giáo viên. Giải bài rồi nêu 5 câu hỏi (cái gì, tại sao, như thế nào, khi nào, ở đâu). Ngôn ngữ ngắn, đơn giản. Sửa nhanh ngữ pháp câu của bạn. Mỗi câu trả lời có điểm tin cậy (1-100%), điều kiện để đạt 100%, và điều gì đau nhất ở quy mô 100 lần. Chia việc nhỏ, mỗi bước có điều kiện "xong". Giữ STATUS.md và nhật ký. Hoài nghi kết quả của chính mình, nói rõ cách kiểm tra. Cuối mỗi câu trả lời có mục "80/20".

## 4. Quyết định thiết kế
- **Bảng màu:** đen, đỏ (#d4151d), kem (#f1e6cf). Font: Oswald (tiêu đề), Be Vietnam Pro (phụ đề). Cả hai hiển thị đúng chữ Việt (đã kiểm tra glyph).
- **Vùng bố cục (1920x1080):** tiêu đề y 40-150 | nội dung y 160-840 | **vùng phụ đề y từ 860 trở xuống: luôn để trống**.
- **7 nền sinh bằng code** (không bản quyền): chéo, giấy, lưới, tia, sọc, vòng tròn, đỏ tối. Mỗi cảnh một nền, không lặp ở các cảnh liền nhau.
- **6 họ hoạt họa:** trục thời gian; thẻ có biểu tượng vẽ nét; khung ảnh trượt vào + chữ lau ngang; cờ kéo lên; thanh nứt vỡ; hai biểu tượng + dải ảnh; bản đồ mềm.
- **Ảnh:** chỉ hiện trong khung (không phủ nền). Ảnh dưới 1000 px dùng khung nhỏ. Đề xuất: ảnh màu Prokudin-Gorsky và áp phích giữ nguyên màu gốc để bớt lặp (hiện bản đã dựng dùng tông đỏ chung). Bạn có đồng ý không?
- **Tốc độ dựng:** không dùng bộ lọc CSS, mix-blend-mode, bóng chữ nhòe (chậm 3 lần). Hiệu ứng "ảnh cũ" nướng sẵn vào JPG bằng `bake.py`.

## 5. Ảnh (xem `catalog/IMAGE_CATALOG.md`)
- 84 file nhận được, **79 ảnh khác nhau**, 5 bản trùng đã bỏ.
- **36 DÙNG**, **18 DỰ PHÒNG**, **5 CẦN XÁC NHẬN**, **20 LOẠI BỎ**.
- Cần bạn xác nhận (REVIEW): #14 (hội trường có chữ tín dụng), #22 (diễn đàn đại hội chưa rõ sự kiện), #42 (diễn đàn cạnh tường Kremlin), #73 (trẻ em ăn từ bát), #74 (chân dung nam: tôi không nhận dạng người qua khuôn mặt, cần tên, năm, nguồn, giấy phép).
- Ảnh người có tên trong tên file (Lê-nin ở bàn làm việc #35 và #64): theo ngữ cảnh bạn gửi, chưa xác minh nguồn. Tôi chỉ ghi tên "V.I. Lê-nin" lên ảnh đã được trang Commons xác nhận (#06, #09), hoặc khi bạn xác nhận.
- Ghi công bắt buộc: Bundesarchiv (#32, CC BY-SA); Prokudin-Gorsky (thư viện Quốc hội Mỹ, public domain). Cảnh S52 sẽ liệt kê nguồn.

## 6. Phụ đề
- Tệp: `subtitles/subtitles_ALL_DRAFT.srt` và `.ass` (toàn bộ, bản nháp), `subtitles/subtitles_part1.*` (Phần 1, ngắt dòng thủ công trong `cues.json`).
- 96 dòng phụ đề, tốc độ đọc trung bình 16,2 ký tự/giây.
- **Vấn đề:** 11 cảnh vượt 16,5 ký tự/giây (nhanh nhất S48: 24,5). Nguyên nhân: câu dài bị giới hạn 10 giây. Để đọc thoải mái cần thêm khoảng 22 giây, tổng sẽ là **7 phút 20 giây** và 5 cảnh dài hơn 10 giây (S13, S25, S26, S46, S48).
- Phần 2-6 mới chỉ ngắt dòng tự động, chưa rà thủ công từ ghép như Phần 1.

## 7. Trạng thái dựng
- Đã gửi: S01-S11 (11 cảnh) + bản xem thử Phần 1 có phụ đề.
- Đã viết code, chưa biên dịch/chưa dựng: S02, S05, S06, S07, S08 (`src/scenes/P1.tsx`), bộ công cụ `src/kit.tsx`, thẻ mở rộng `CardsScene.tsx`.
- Chưa nối vào `src/specs.ts` và `src/Root.tsx`: các cảnh mới. Nếu chạy ngay, sẽ dựng bản cũ.
- Chưa có: S12-S52.
- Chi tiết từng cảnh: `STORYBOARD.md`.

## 8. Sai sót và lưu ý đã biết
1. Số cảnh và thời lượng đã báo sai (đính chính ở mục 1).
2. S11 bản cũ có hai hộp chữ đè nhau: đã sửa trong bản v2.
3. Tông đỏ của ảnh hơi hồng và nhạt (bạn đã chấp nhận ở vòng 1).
4. Bản đồ dùng biên giới hiện đại, chỉ là minh họa.
5. Ảnh #11 (đánh chiếm Cung điện Mùa Đông) có thể là cảnh dựng lại; chỉ ghi "minh họa".
6. Cảnh bản đồ dựng chậm (4-7 phút/cảnh); cảnh ảnh 1,5-3 phút.
7. Chưa có công cụ tự động kiểm tra chữ chồng lên nhau.

## 9. Quyết định đang chờ bạn
1. **Độ dài:** giữ 6:58 và mỗi cảnh tối đa 10 s (chấp nhận phụ đề nhanh ở 11 cảnh), hay cho phép 7:20 và 5 cảnh dài hơn 10 s để đọc thoải mái?
2. Ảnh màu và áp phích giữ màu gốc (đề xuất) hay tô tông đỏ chung?
3. Xác nhận danh tính/nguồn cho #35, #64, #74 và các ảnh REVIEW.

## 10. Tệp trong gói
- `PROJECT_SUMMARY.md` (file này), `STORYBOARD.md`, `STATUS.md`, `README.md`
- `catalog/` (IMAGE_CATALOG.md/.csv/.json, DUPLICATES.md, ảnh tổng quan theo nhóm), `assets_sorted/` (ảnh đã xếp nhóm, gói riêng)
- `subtitles/`, `cues.json`, `scenes.json`, `script.md`
- `src/` (code hoạt họa từng cảnh), `public/` (font, nền, ảnh nướng sẵn), `*.py`, `*.mjs`, `*.sh`

## 11. Nhật ký thay đổi
- Vòng 1: tiêu đề S01; sửa tốc độ dựng (nướng bộ lọc vào ảnh).
- Vòng 2: Phần 1 (S02-S11).
- Vòng 3: phụ đề Phần 1; S03 thẻ kể chuyện; bản đồ mềm v2.
- Vòng 4 (hiện tại): nhận 84 ảnh; gộp trùng; phân loại; kế hoạch 52 cảnh; phụ đề toàn bộ (nháp); đính chính số cảnh; phát hiện 11 cảnh đọc quá nhanh.
