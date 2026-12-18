# TRANG SỬ VIỆT – Phiên bản thử nghiệm 1.0

## 1. Chạy website
1. Giải nén thư mục `trang_su_viet`.
2. Mở `index.html` bằng Chrome, Edge hoặc Firefox.
3. Kết nối Internet để tải phông chữ Google Fonts và ảnh nền mẫu. Các chức năng chính vẫn chạy bằng JavaScript cục bộ.

## 2. Cấu trúc
- `index.html`: cấu trúc các trang mục.
- `style.css`: giao diện, màu sắc và bố cục thích ứng điện thoại.
- `script.js`: dữ liệu mẫu, tìm kiếm, lọc, cửa sổ chi tiết và trò chơi trắc nghiệm.

## 3. Chỉnh sửa dữ liệu
Mở `script.js` bằng VS Code hoặc Notepad:
- Mảng `books`: thêm sách.
- Mảng `heroes`: thêm nhân vật lịch sử.
- Mảng `events`: thêm mốc thời gian.
- Mảng `questions`: thêm câu hỏi trắc nghiệm.

Lưu ý: Dữ liệu sách hiện là dữ liệu minh họa, chưa phải danh mục thư mục đã xác minh. Trước khi công bố, nhóm cần bổ sung thông tin xuất bản chính xác và nguồn tham khảo. Các nội dung lịch sử cần được giáo viên/nhóm chuyên môn kiểm chứng.

## 4. Đưa website lên Internet bằng GitHub Pages
1. Tạo tài khoản tại https://github.com/
2. Tạo repository mới, ví dụ `trang-su-viet`.
3. Tải lên ba tệp `index.html`, `style.css`, `script.js` (có thể tải README kèm theo).
4. Vào Settings → Pages.
5. Trong Build and deployment, chọn Deploy from a branch.
6. Chọn nhánh `main`, thư mục `/root`, nhấn Save.
7. Đợi GitHub Pages xuất bản và mở đường dẫn được cung cấp.

## 5. Giới hạn của bản 1.0
- Chưa có tài khoản, cơ sở dữ liệu dùng chung hoặc trang quản trị.
- Nội dung do học sinh gửi chưa được lưu trực tuyến.
- Trò chơi mới có 3 câu hỏi mẫu, chưa có bảng xếp hạng.
- Chưa tích hợp bản đồ tương tác hoặc AI.
- Không sử dụng ảnh nhân vật chưa rõ bản quyền; thay bằng ảnh có giấy phép phù hợp và ghi nguồn.

## 6. Lộ trình nâng cấp
Bản 1.1: dữ liệu có nguồn, thêm sách/nhân vật/sự kiện.
Bản 1.2: bản đồ di tích và địa danh.
Bản 1.3: ngân hàng câu hỏi, nhiều lượt chơi, lưu kết quả.
Bản 2.0: đăng nhập, quản trị và kiểm duyệt nội dung bằng dịch vụ backend.
