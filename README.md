# AquaSense — Quản lý vùng nuôi

Ứng dụng web demo quản lý ao cá/tôm. Trang tổng quan kết hợp ảnh vùng nuôi, chỉ số sản xuất, chất lượng nước, biểu đồ oxy hòa tan hiện tại theo ao, cảnh báo, hoạt động gần đây và tình trạng từng ao. Các trang khác hỗ trợ theo dõi chỉ số nước, nhật ký cho ăn và sức khỏe, thu hoạch, báo cáo chi phí/doanh thu và cảnh báo ngưỡng.

## Chạy thử

Mở `index.html` trực tiếp bằng trình duyệt hiện đại. Không cần cài đặt thư viện hay chạy máy chủ.

## Xuất bản lên GitHub Pages

Workflow `.github/workflows/deploy-pages.yml` tự triển khai website khi có commit mới lên nhánh `main`. Đẩy mã nguồn lên repository `dtc235200269-commits/chuyendoisots`, sau đó xem trạng thái tại tab **Actions**. Khi triển khai thành công, website sẽ có tại `https://dtc235200269-commits.github.io/chuyendoisots/`.

Tài khoản demo:

- Quản trị viên: `admin` / `123456`
- Nhân viên: `nhanvien` / `123456`

Có thể đăng ký bằng tên đăng nhập, địa chỉ Gmail và mật khẩu, sau đó đăng nhập bằng tên đăng nhập hoặc Gmail. Tài khoản đăng ký được cấp vai trò nhân viên. Tài khoản và dữ liệu demo được lưu trong `localStorage` của trình duyệt; đây không phải xác thực Google và không gửi email xác minh.

## Phạm vi demo

- Các màn hình quản lý dùng giao diện sáng thống nhất, có thẻ KPI, bảng dữ liệu và trạng thái theo từng mục.
- Đăng nhập, đăng ký và phân quyền giao diện ở mức trình diễn; mật khẩu demo lưu cục bộ, không có máy chủ xác thực.
- Quản trị viên có thể thêm/sửa/xóa ao và xóa bản ghi; nhân viên có thể ghi nhật ký vận hành.
- Quản trị viên có thể chỉnh sửa tên và địa điểm trang trại; thông tin được lưu trên thiết bị.
- Mục thiết bị quản lý danh mục, ảnh minh họa theo thiết bị và sơ đồ tổng quan thiết bị trang trại, loại, ao gán, ngày kiểm tra và trạng thái; dữ liệu mẫu không kết nối thiết bị IoT thật.
- Quản trị viên có thể điều chỉnh ngưỡng cảnh báo minh họa cho nhiệt độ, pH, oxy hòa tan và độ mặn.
- Mục quản lý ao có biểu đồ tròn từng ao, thể hiện số chỉ số môi trường trong ngưỡng so với số cần kiểm tra.
- Tổng quan hiển thị thẻ tình trạng từng ao với pH, nhiệt độ, oxy hòa tan và độ mặn; các chỉ số là dữ liệu mô phỏng.
- Trang chất lượng nước có biểu đồ xu hướng minh họa riêng cho từng ao; ứng dụng chưa lưu lịch sử đo từ cảm biến.
- Các ngưỡng cảnh báo và dữ liệu cảm biến là minh họa. Ứng dụng chưa kết nối cảm biến, máy chủ, cơ sở dữ liệu hoặc xác thực bảo mật; không dùng mật khẩu thật.
- Báo cáo hiển thị sản lượng theo ao và cơ cấu loài từ phiếu thu hoạch; CSV tổng hợp dữ liệu đã nhập. Lợi nhuận chưa bao gồm các chi phí chưa được ghi nhận.
