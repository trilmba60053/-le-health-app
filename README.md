# Le's Health — App theo dõi menu, tập luyện & mua sắm

App cá nhân cho le: thực đơn 7 ngày, lịch tập dumbbell, danh sách mua sắm REWE,
và theo dõi cân nặng theo thời gian. Cài được lên màn hình chính điện thoại như 1 app thật.

---

## BƯỚC 1 — Chạy schema trong Supabase (2 phút)

1. Vào project Supabase bạn đã tạo → menu bên trái chọn **SQL Editor**.
2. Bấm **New query**.
3. Mở file `schema.sql` (trong thư mục này), copy toàn bộ nội dung, dán vào ô query.
4. Bấm **Run**. Bạn sẽ thấy 3 bảng mới: `weight_logs`, `workout_completions`, `shopping_state`.

## BƯỚC 2 — Lấy 2 khóa kết nối từ Supabase (1 phút)

1. Vào **Project Settings** (biểu tượng bánh răng) → **API**.
2. Copy 2 giá trị:
   - **Project URL** → đây là `SUPABASE_URL`
   - **service_role key** (trong mục "Project API keys", bấm "Reveal" để xem) → đây là `SUPABASE_SERVICE_ROLE_KEY`
3. **Lưu ý quan trọng:** `service_role key` là khóa bí mật, có toàn quyền đọc/ghi dữ liệu.
   - KHÔNG dán vào file rồi commit lên GitHub.
   - CHỈ dán vào ô "Environment Variables" của Vercel (bước 4).

## BƯỚC 3 — Đưa code lên GitHub

Chọn 1 trong 2 cách:

### Cách A — GitHub Desktop (khuyên dùng, không cần gõ lệnh)
1. Tải **GitHub Desktop**: https://desktop.github.com → cài đặt → đăng nhập bằng tài khoản GitHub của bạn.
2. Trên GitHub Desktop: **File → New repository** → đặt tên `le-health-app` → chọn thư mục lưu trên máy → **Create repository**.
3. Copy toàn bộ file trong thư mục `le-health-app` (mình gửi cho bạn) vào đúng thư mục vừa tạo (ghi đè nếu được hỏi).
4. Quay lại GitHub Desktop, bạn sẽ thấy danh sách file thay đổi → gõ mô tả ngắn (vd: "Khởi tạo app") → bấm **Commit to main** → bấm **Publish repository** (để ở chế độ Private là an toàn nhất).

### Cách B — Upload trực tiếp qua web (nhanh, không cần cài gì)
1. Vào https://github.com/new → đặt tên repo `le-health-app` → chọn **Private** → **Create repository**.
2. Trong trang repo trống, bấm **uploading an existing file**.
3. Kéo-thả toàn bộ các file/thư mục (`app`, `lib`, `public`, `package.json`, `schema.sql`, `.gitignore`, `.env.example`, `next.config.js`, `jsconfig.json`, `README.md`) vào ô upload.
4. Bấm **Commit changes**.

## BƯỚC 4 — Deploy lên Vercel (3 phút)

1. Vào https://vercel.com → đăng nhập bằng GitHub.
2. Bấm **Add New → Project**.
3. Chọn repo `le-health-app` vừa tạo → **Import**.
4. Ở phần **Environment Variables**, thêm đúng 2 biến:
   | Name | Value |
   |---|---|
   | `SUPABASE_URL` | (Project URL bạn copy ở Bước 2) |
   | `SUPABASE_SERVICE_ROLE_KEY` | (service_role key bạn copy ở Bước 2) |
5. Bấm **Deploy**. Đợi khoảng 1–2 phút.
6. Xong! Vercel cho bạn 1 link dạng `https://le-health-app-xxxx.vercel.app` — đây là app của bạn.

## BƯỚC 5 — Cài lên màn hình chính điện thoại

**iPhone (Safari):**
Mở link app → bấm nút Chia sẻ (hình vuông có mũi tên) → **Thêm vào MH chính (Add to Home Screen)** → **Thêm**.

**Android (Chrome):**
Mở link app → bấm menu 3 chấm góc phải → **Cài đặt ứng dụng (Install app)** hoặc **Thêm vào Màn hình chính**.

Sau đó bạn sẽ có icon "Le's Health" riêng, mở lên full màn hình như app thật.

---

## Sau này muốn cập nhật thực đơn / bài tập thì làm sao?

Toàn bộ nội dung nằm trong file `lib/data.js`. Chỉ cần:
1. Sửa file này (mình có thể sửa giúp bạn bất cứ lúc nào bạn yêu cầu),
2. Đẩy thay đổi lên GitHub (qua GitHub Desktop: Commit → Push),
3. Vercel **tự động deploy lại** trong ~1 phút, không cần làm gì thêm.

## Chạy thử trên máy tính trước khi deploy (tùy chọn, cần cài Node.js)

```bash
cp .env.example .env.local
# rồi điền SUPABASE_URL và SUPABASE_SERVICE_ROLE_KEY thật vào .env.local
npm install
npm run dev
# mở http://localhost:3000
```

## Cấu trúc project

```
app/
  page.js          → giao diện chính (5 tab: Menu, Tập luyện, Mua sắm, Tiến trình, Chỉ số)
  layout.js         → khung trang + đăng ký PWA
  globals.css        → toàn bộ style
  api/
    weight/route.js   → API lưu/đọc cân nặng
    workout/route.js  → API đánh dấu buổi tập hoàn thành
    shopping/route.js  → API lưu trạng thái tick mua sắm theo tuần
lib/
  data.js          → NƠI DUY NHẤT cần sửa để đổi menu/bài tập/danh sách mua sắm
  supabaseAdmin.js    → kết nối tới Supabase (chỉ chạy phía server)
public/
  manifest.json, sw.js, icons/  → cấu hình PWA (cài lên điện thoại)
schema.sql          → chạy 1 lần trong Supabase để tạo bảng
```
