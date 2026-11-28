# AquaSense — Quản lý vùng nuôi

Ứng dụng web demo quản lý ao cá/tôm. Trang tổng quan kết hợp ảnh vùng nuôi, chỉ số sản xuất, chất lượng nước, biểu đồ oxy hòa tan hiện tại theo ao, cảnh báo, hoạt động gần đây và tình trạng từng ao. Các trang khác hỗ trợ theo dõi chỉ số nước, nhật ký cho ăn và sức khỏe, thu hoạch, báo cáo chi phí/doanh thu và cảnh báo ngưỡng.

## Chạy ứng dụng

Ứng dụng cần được mở qua máy chủ web (ví dụ Live Server trong VS Code); không mở trực tiếp bằng `file://`. Cần cấu hình Supabase theo hướng dẫn bên dưới trước khi đăng nhập.

## Xuất bản lên GitHub Pages

Workflow `.github/workflows/deploy-pages.yml` tự triển khai website khi có commit mới lên nhánh `main`. Đẩy mã nguồn lên repository `dtc235200269-commits/chuyendoisots`, sau đó xem trạng thái tại tab **Actions**. Khi triển khai thành công, website sẽ có tại `https://dtc235200269-commits.github.io/chuyendoisots/`.

## Cấu hình backend Supabase

1. Tạo một project Supabase và chạy `supabase/schema.sql` trong **SQL Editor**.
2. Trong Authentication, bật xác nhận email và đặt **Site URL** cùng **Redirect URLs** cho website GitHub Pages.
3. Điền **Project URL** và **publishable key** (hoặc legacy `anon` key) vào `supabase-config.js`. Khóa này được phép xuất hiện trên website công khai; tuyệt đối không dùng `service_role` key trong frontend hoặc commit khóa đó vào GitHub.
4. Cài Supabase CLI, chạy `supabase login`, `supabase link --project-ref <project-ref>`, rồi triển khai chức năng đăng nhập tên người dùng: `supabase functions deploy username-login`.
5. Commit và đẩy mã lên nhánh `main`; GitHub Actions sẽ triển khai giao diện lên GitHub Pages. Supabase là backend riêng, không được GitHub Pages triển khai.
6. Tài khoản đăng ký mới mặc định có quyền nhân viên. Để cấp quyền quản trị cho tài khoản đầu tiên, chạy trong SQL Editor:

   ```sql
   update public.profiles p
   set role = 'admin'
   from auth.users u
   where p.id = u.id and lower(u.email) = lower('gmail-cua-quan-tri-vien@gmail.com');
   ```

Đăng ký yêu cầu tên đăng nhập, Gmail và mật khẩu. Supabase xử lý xác thực và xác minh email. Dữ liệu ao, thiết bị, nhật ký, ngưỡng và trang trại được lưu tập trung trong PostgreSQL; Row Level Security giới hạn mỗi tài khoản vào dữ liệu của chính tài khoản đó. Tài khoản hiện có vùng dữ liệu riêng; chưa có chức năng mời nhân viên vào chung một trang trại.

Tài khoản mới bắt đầu với vùng dữ liệu trống. Dữ liệu từ bản demo cũ lưu trong trình duyệt không tự chuyển lên máy chủ; hãy xuất CSV trước khi chuyển nếu cần giữ lại. Các mật khẩu demo cũ đã bị loại bỏ.

## Phạm vi ứng dụng

- Các màn hình quản lý dùng giao diện sáng thống nhất, có thẻ KPI, bảng dữ liệu và trạng thái theo từng mục.
- Đăng nhập và đăng ký qua Supabase Auth; quyền quản trị/nhân viên đọc từ hồ sơ được bảo vệ ở backend.
- Quản trị viên có thể thêm/sửa/xóa ao và xóa bản ghi; nhân viên có thể ghi nhật ký vận hành.
- Quản trị viên có thể chỉnh sửa tên và địa điểm trang trại; thông tin được đồng bộ lên backend.
- Mục thiết bị quản lý danh mục, ảnh minh họa theo thiết bị và sơ đồ tổng quan thiết bị trang trại, loại, ao gán, ngày kiểm tra và trạng thái; dữ liệu mẫu không kết nối thiết bị IoT thật.
- Quản trị viên có thể điều chỉnh ngưỡng cảnh báo minh họa cho nhiệt độ, pH, oxy hòa tan và độ mặn.
- Mục quản lý ao có biểu đồ tròn từng ao, thể hiện số chỉ số môi trường trong ngưỡng so với số cần kiểm tra.
- Tổng quan hiển thị thẻ tình trạng từng ao với pH, nhiệt độ, oxy hòa tan và độ mặn; các chỉ số là dữ liệu mô phỏng.
- Trang chất lượng nước có biểu đồ xu hướng minh họa riêng cho từng ao; ứng dụng chưa lưu lịch sử đo từ cảm biến.
- Các ngưỡng cảnh báo và dữ liệu cảm biến là minh họa; ứng dụng chưa kết nối cảm biến IoT thật.
- Báo cáo hiển thị sản lượng theo ao và cơ cấu loài từ phiếu thu hoạch; CSV tổng hợp dữ liệu đã nhập. Lợi nhuận chưa bao gồm các chi phí chưa được ghi nhận.
