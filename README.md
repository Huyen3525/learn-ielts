# Learn IELTS — Huyền’s IELTS Studio

Bản xuất mã nguồn website học IELTS, gồm nội dung khóa học và bài tập tương tác. Mã nguồn frontend sử dụng HTML, CSS và JavaScript thuần trong `dist/`.

## Chạy trên Windows

1. Giải nén ZIP vào máy tính và mở thư mục `learn-ielts`.
2. Cài Python 3 nếu máy chưa có, rồi mở PowerShell tại thư mục vừa giải nén.
3. Chạy lệnh sau:

   ```powershell
   py -m http.server 8000 --directory dist
   ```

   Nếu lệnh `py` không có, thử `python -m http.server 8000 --directory dist`.
4. Mở trình duyệt tại http://localhost:8000. Để tắt máy chủ, nhấn Ctrl+C trong PowerShell.

Trên macOS/Linux có thể dùng `python3 -m http.server 8000 --directory dist`.

## Cấu trúc và kiến trúc

- `dist/index.html`: trang vào ứng dụng, giao diện chính và các script.
- `dist/style.css`: stylesheet.
- `dist/app.js`: logic ứng dụng và lưu tiến trình học trên trình duyệt.
- `dist/data.js`, `dist/course.js`, `dist/upgrade-data.js`: dữ liệu và nội dung học.
- `dist/diagnostic.js`, `dist/learn.js`, `dist/practice-upgrade.js`: chức năng luyện tập và kiểm tra.
- `dist/vocab-extra.js`, `dist/vocab-ui.js`, `dist/vocab-variants.js`: dữ liệu và giao diện từ vựng.
- `.gitignore`: loại trừ file môi trường, thông tin nhạy cảm phổ biến và thư viện cục bộ.
- `.openai/hosting.example.json`: mẫu cấu hình cho nền tảng Sites (không bắt buộc khi chạy cục bộ).

## Yêu cầu và lưu trữ

- Không cần npm install, framework hay backend độc lập: bản gốc là website tĩnh.
- Tiến trình được lưu bằng localStorage của trình duyệt, không được chuyển từ website đã triển khai sang bản ZIP. Trình duyệt và origin khác nhau có dữ liệu riêng.
- Một số liên kết học tập/video từ nguồn ngoài có thể cần Internet; giọng đọc phụ thuộc Web Speech API và giọng đọc trên thiết bị.
- Không có mật khẩu, API key hay file `.env` cần thiết để chạy bản tĩnh.

## Đưa mã nguồn lên GitHub

Repository đích: https://github.com/Huyen3525/learn-ielts

Cách dùng GitHub Desktop: đăng nhập tài khoản GitHub, clone repository, sao chép **nội dung** thư mục `learn-ielts` vừa giải nén vào thư mục đã clone (giữ `.git` của repository đích), kiểm tra danh sách thay đổi, Commit và Push/Publish branch.

Nếu muốn triển khai lên một hosting tĩnh khác, cấu hình thư mục xuất bản là `dist/`. Mẫu cấu hình Sites trong ZIP không tự liên kết bản xuất với Site đang hoạt động; cần sử dụng ID Site của chính môi trường triển khai nếu có.

Bản đóng gói giữ nguyên các file mã nguồn tĩnh từ commit `feb42bc90e3fe02a9bc714f5c43c559b082f7187`. README, .gitignore và mẫu cấu hình được bổ sung riêng cho việc chuyển giao. Không bao gồm lịch sử Git, ID triển khai Site hiện tại, thư viện cài sẵn hay dữ liệu người dùng trong trình duyệt.
