# AquaSense — Quản lý vùng nuôi

Ứng dụng web demo quản lý ao cá/tôm. Trang tổng quan kết hợp ảnh vùng nuôi, chỉ số sản xuất, chất lượng nước, biểu đồ oxy hòa tan hiện tại theo ao, cảnh báo, hoạt động gần đây và tình trạng từng ao. Các trang khác hỗ trợ theo dõi chỉ số nước, nhật ký cho ăn và sức khỏe, thu hoạch, báo cáo chi phí/doanh thu và cảnh báo ngưỡng.

## Chạy ứng dụng

Ứng dụng cần được mở qua máy chủ web (ví dụ Live Server trong VS Code); không mở trực tiếp bằng `file://`. Cần cấu hình Supabase theo hướng dẫn bên dưới trước khi đăng nhập.

## Xuất bản lên GitHub Pages

Workflow `.github/workflows/deploy-pages.yml` tự triển khai website khi có commit mới lên nhánh `main`. Đẩy mã nguồn lên repository `dtc235200269-commits/chuyendoisots`, sau đó xem trạng thái tại tab **Actions**. Khi triển khai thành công, website sẽ có tại `https://dtc235200269-commits.github.io/chuyendoisots/`.

## Cấu hình backend Supabase

1. Tạo một project Supabase và chạy `supabase/schema.sql` trong **SQL Editor**.
2. Trong Authentication, tắt **Confirm email** để đăng ký cấp session ngay; đặt **Site URL** cùng **Redirect URLs** cho website GitHub Pages. Cài mật khẩu tối thiểu 8 ký tự và bật kiểm tra mật khẩu bị lộ nếu gói Supabase hỗ trợ.
3. Điền **Project URL** và **publishable key** (hoặc legacy `anon` key) vào `supabase-config.js`. Khóa này được phép xuất hiện trên website công khai; tuyệt đối không dùng `service_role` key trong frontend hoặc commit khóa đó vào GitHub.
4. Trong Authentication settings, cấu hình và xác nhận giới hạn tốc độ đăng ký theo IP của Supabase Auth; bật CAPTCHA nếu khả dụng. Supabase Auth chịu trách nhiệm hash mật khẩu (bcrypt); ứng dụng chỉ nhận mật khẩu qua HTTPS.
5. Cài Supabase CLI, chạy `supabase login`, `supabase link --project-ref <project-ref>`, rồi triển khai chức năng đăng nhập tên người dùng: `supabase functions deploy username-login`.
6. Commit và đẩy mã lên nhánh `main`; GitHub Actions sẽ triển khai giao diện lên GitHub Pages. Supabase là backend riêng, không được GitHub Pages triển khai.
7. Tài khoản đăng ký mới mặc định có quyền nhân viên. Để cấp quyền quản trị cho tài khoản đầu tiên, chạy trong SQL Editor:

   ```sql
   update public.profiles p
   set role = 'admin'
   from auth.users u
   where p.id = u.id and lower(u.email) = lower('gmail-cua-quan-tri-vien@gmail.com');
   ```

Đăng ký yêu cầu tên đăng nhập, email hợp lệ từ mọi domain (bao gồm Gmail alias dạng `tenban+nhan@gmail.com` và email tạm/dùng một lần) và mật khẩu tối thiểu 8 ký tự; email được trim/lowercase trước khi gửi. Đăng nhập bằng email và mật khẩu hoặc tên đăng nhập. Gmail alias `+nhan` vẫn chuyển tiếp tới hộp thư Gmail gốc, không tạo hộp thư Gmail mới. Email tạm có thể không dùng được để khôi phục tài khoản hoặc nhận thông báo sau này. Tài khoản được dùng ngay mà không xác minh email khi **Confirm email** đã tắt trong Supabase. Supabase vẫn có giới hạn tốc độ đăng ký/gửi email; dùng email tạm không bỏ qua giới hạn này. `profiles.email_verified` mặc định `false`; khi nâng cấp schema, cờ của tài khoản cũ được nạp từ trạng thái xác minh trước đó của Supabase Auth, còn tài khoản mới luôn bắt đầu là `false` (kể cả khi Supabase tự xác nhận nội bộ do tắt Confirm email). Mỗi tài khoản mới được ghi thời điểm tạo vào `registration_events` (không lưu email/IP trong bảng log). Cờ này không chặn đăng nhập hay sử dụng chức năng hiện có. Các luồng nhạy cảm (đổi email, thanh toán, v.v.) chưa được ứng dụng triển khai; nếu thêm, phải gọi `requireVerifiedEmail()` và kiểm tra lại ở backend/RLS/Edge Function, không chỉ dựa vào giao diện. Không có OAuth/SSO hiện tại; nếu bổ sung, không tự động liên kết danh tính chỉ dựa trên email chưa xác minh.

Kiểm thử đơn vị: `node --test tests/supabase-client.test.js`. Trước khi phát hành, kiểm tra lại giới hạn IP, xác nhận email tắt, mật khẩu tối thiểu và chống mật khẩu bị lộ trong cài đặt của project Supabase (các cài đặt hosted không nằm trong repository).

**Rollback:** bật lại **Confirm email** trong Supabase Authentication settings để yêu cầu xác minh với tài khoản đăng ký mới. Không xóa cột `email_verified` hoặc `registration_events`; dữ liệu cũ được giữ nguyên. Giao diện hiện báo lỗi cấu hình nếu Supabase không trả session sau đăng ký.

Mỗi tài khoản có bộ dữ liệu trang trại riêng, được bảo vệ bằng Row Level Security. Trong lần đăng nhập đầu tiên sau thay đổi này, ứng dụng thêm một bộ dữ liệu minh họa vào từng tài khoản (kể cả tài khoản đã có dữ liệu) và gắn cờ để không thêm lặp lại; dữ liệu đang có được giữ nguyên, mã bản ghi mẫu có tiền tố `DEMO-`. Mọi tài khoản có thể quản lý ao, thiết bị và bản ghi trong tài khoản của chính mình; nhật ký sức khỏe, thu hoạch và số đo nước có thao tác sửa. Dữ liệu từ bản demo cũ lưu trong trình duyệt không tự chuyển lên máy chủ; hãy xuất CSV trước khi chuyển nếu cần giữ lại. Các mật khẩu demo cũ đã bị loại bỏ.

## Phạm vi ứng dụng

- Các màn hình quản lý dùng giao diện sáng thống nhất, có thẻ KPI, bảng dữ liệu và trạng thái theo từng mục.
- Đăng nhập và đăng ký qua Supabase Auth; quyền quản trị/nhân viên đọc từ hồ sơ được bảo vệ ở backend.
- Mỗi tài khoản có thể quản lý ao, thiết bị và hồ sơ thuộc chính tài khoản đó; RLS không cho phép truy cập dữ liệu tài khoản khác.
- Mỗi tài khoản có thể chỉnh sửa thông tin trang trại và ngưỡng cảnh báo của riêng mình.
- Mục thiết bị cho phép mỗi tài khoản thêm/sửa danh mục, mô tả, URL ảnh HTTPS và trạng thái hoạt động/tạm dừng; danh mục được lưu trong payload `farm_data` riêng của tài khoản. Thiết bị có thể dùng danh mục đang hoạt động; danh mục tạm dừng vẫn giữ lại cho thiết bị cũ. Sơ đồ và chỉ số thiết bị chỉ là dữ liệu minh họa, không kết nối IoT thật.
- Mục quản lý ao có biểu đồ tròn từng ao, thể hiện số chỉ số môi trường trong ngưỡng so với số cần kiểm tra.
- Tổng quan hiển thị thẻ tình trạng từng ao với pH, nhiệt độ, oxy hòa tan và độ mặn; các chỉ số là dữ liệu mô phỏng.
- Trang chất lượng nước có biểu đồ xu hướng minh họa riêng cho từng ao; ứng dụng chưa lưu lịch sử đo từ cảm biến.
- Các ngưỡng cảnh báo và dữ liệu cảm biến là minh họa; ứng dụng chưa kết nối cảm biến IoT thật.
- Báo cáo hiển thị sản lượng theo ao và cơ cấu loài từ phiếu thu hoạch; CSV tổng hợp dữ liệu đã nhập. Lợi nhuận chưa bao gồm các chi phí chưa được ghi nhận.
# AquaSense — Quản lý vùng nuôi

Ứng dụng web demo quản lý ao cá/tôm. Trang tổng quan kết hợp ảnh vùng nuôi, chỉ số sản xuất, chất lượng nước, biểu đồ oxy hòa tan hiện tại theo ao, cảnh báo, hoạt động gần đây và tình trạng từng ao. Các trang khác hỗ trợ theo dõi chỉ số nước, nhật ký cho ăn và sức khỏe, thu hoạch, báo cáo chi phí/doanh thu và cảnh báo ngưỡng.

## Chạy ứng dụng

Ứng dụng cần được mở qua máy chủ web (ví dụ Live Server trong VS Code); không mở trực tiếp bằng `file://`. Cần cấu hình Supabase theo hướng dẫn bên dưới trước khi đăng nhập.

## Xuất bản lên GitHub Pages

Workflow `.github/workflows/deploy-pages.yml` tự triển khai website khi có commit mới lên nhánh `main`. Đẩy mã nguồn lên repository `dtc235200269-commits/chuyendoisots`, sau đó xem trạng thái tại tab **Actions**. Khi triển khai thành công, website sẽ có tại `https://dtc235200269-commits.github.io/chuyendoisots/`.

## Cấu hình backend Supabase

1. Tạo một project Supabase và chạy `supabase/schema.sql` trong **SQL Editor**.
2. Trong Authentication, tắt **Confirm email** để đăng ký cấp session ngay; đặt **Site URL** cùng **Redirect URLs** cho website GitHub Pages. Cài mật khẩu tối thiểu 8 ký tự và bật kiểm tra mật khẩu bị lộ nếu gói Supabase hỗ trợ.
3. Điền **Project URL** và **publishable key** (hoặc legacy `anon` key) vào `supabase-config.js`. Khóa này được phép xuất hiện trên website công khai; tuyệt đối không dùng `service_role` key trong frontend hoặc commit khóa đó vào GitHub.
4. Trong Authentication settings, cấu hình và xác nhận giới hạn tốc độ đăng ký theo IP của Supabase Auth; bật CAPTCHA nếu khả dụng. Supabase Auth chịu trách nhiệm hash mật khẩu (bcrypt); ứng dụng chỉ nhận mật khẩu qua HTTPS.
5. Cài Supabase CLI, chạy `supabase login`, `supabase link --project-ref <project-ref>`, rồi triển khai chức năng đăng nhập tên người dùng: `supabase functions deploy username-login`.
6. Commit và đẩy mã lên nhánh `main`; GitHub Actions sẽ triển khai giao diện lên GitHub Pages. Supabase là backend riêng, không được GitHub Pages triển khai.
7. Tài khoản đăng ký mới mặc định có quyền nhân viên. Để cấp quyền quản trị cho tài khoản đầu tiên, chạy trong SQL Editor:

   ```sql
   update public.profiles p
   set role = 'admin'
   from auth.users u
   where p.id = u.id and lower(u.email) = lower('gmail-cua-quan-tri-vien@gmail.com');
   ```

Đăng ký yêu cầu tên đăng nhập, địa chỉ email hợp lệ (bao gồm Gmail alias dạng `tenban+nhan@gmail.com` và email tạm/dùng một lần) và mật khẩu tối thiểu 8 ký tự; email được trim/lowercase trước khi gửi. Gmail alias `+nhan` vẫn là email chuyển tiếp tới hộp thư Gmail gốc, không tạo hộp thư Gmail mới. Email tạm có thể không dùng được để khôi phục tài khoản hoặc nhận thông báo sau này. Tài khoản được dùng ngay mà không xác minh email khi **Confirm email** đã tắt trong Supabase. Supabase vẫn có giới hạn tốc độ đăng ký/gửi email; dùng email tạm không bỏ qua giới hạn này. `profiles.email_verified` mặc định `false`; khi nâng cấp schema, cờ của tài khoản cũ được nạp từ trạng thái xác minh trước đó của Supabase Auth, còn tài khoản mới luôn bắt đầu là `false` (kể cả khi Supabase tự xác nhận nội bộ do tắt Confirm email). Mỗi tài khoản mới được ghi thời điểm tạo vào `registration_events` (không lưu email/IP trong bảng log). Cờ này không chặn đăng nhập hay sử dụng chức năng hiện có. Các luồng nhạy cảm (đổi email, thanh toán, v.v.) chưa được ứng dụng triển khai; nếu thêm, phải gọi `requireVerifiedEmail()` và kiểm tra lại ở backend/RLS/Edge Function, không chỉ dựa vào giao diện. Không có OAuth/SSO hiện tại; nếu bổ sung, không tự động liên kết danh tính chỉ dựa trên email chưa xác minh.

Kiểm thử đơn vị: `node --test tests/supabase-client.test.js`. Trước khi phát hành, kiểm tra lại giới hạn IP, xác nhận email tắt, mật khẩu tối thiểu và chống mật khẩu bị lộ trong cài đặt của project Supabase (các cài đặt hosted không nằm trong repository).

**Rollback:** bật lại **Confirm email** trong Supabase Authentication settings để yêu cầu xác minh với tài khoản đăng ký mới. Không xóa cột `email_verified` hoặc `registration_events`; dữ liệu cũ được giữ nguyên. Giao diện hiện báo lỗi cấu hình nếu Supabase không trả session sau đăng ký.

Mỗi tài khoản có bộ dữ liệu trang trại riêng, được bảo vệ bằng Row Level Security. Trong lần đăng nhập đầu tiên sau thay đổi này, ứng dụng thêm một bộ dữ liệu minh họa vào từng tài khoản (kể cả tài khoản đã có dữ liệu) và gắn cờ để không thêm lặp lại; dữ liệu đang có được giữ nguyên, mã bản ghi mẫu có tiền tố `DEMO-`. Mọi tài khoản có thể quản lý ao, thiết bị và bản ghi trong tài khoản của chính mình; nhật ký sức khỏe, thu hoạch và số đo nước có thao tác sửa. Dữ liệu từ bản demo cũ lưu trong trình duyệt không tự chuyển lên máy chủ; hãy xuất CSV trước khi chuyển nếu cần giữ lại. Các mật khẩu demo cũ đã bị loại bỏ.

## Phạm vi ứng dụng

- Các màn hình quản lý dùng giao diện sáng thống nhất, có thẻ KPI, bảng dữ liệu và trạng thái theo từng mục.
- Đăng nhập và đăng ký qua Supabase Auth; quyền quản trị/nhân viên đọc từ hồ sơ được bảo vệ ở backend.
- Mỗi tài khoản có thể quản lý ao, thiết bị và hồ sơ thuộc chính tài khoản đó; RLS không cho phép truy cập dữ liệu tài khoản khác.
- Mỗi tài khoản có thể chỉnh sửa thông tin trang trại và ngưỡng cảnh báo của riêng mình.
- Mục thiết bị quản lý danh mục, ảnh minh họa theo thiết bị và sơ đồ tổng quan thiết bị trang trại, loại, ao gán, ngày kiểm tra và trạng thái; dữ liệu mẫu không kết nối thiết bị IoT thật.
- Mục quản lý ao có biểu đồ tròn từng ao, thể hiện số chỉ số môi trường trong ngưỡng so với số cần kiểm tra.
- Tổng quan hiển thị thẻ tình trạng từng ao với pH, nhiệt độ, oxy hòa tan và độ mặn; các chỉ số là dữ liệu mô phỏng.
- Trang chất lượng nước có biểu đồ xu hướng minh họa riêng cho từng ao; ứng dụng chưa lưu lịch sử đo từ cảm biến.
- Các ngưỡng cảnh báo và dữ liệu cảm biến là minh họa; ứng dụng chưa kết nối cảm biến IoT thật.
- Báo cáo hiển thị sản lượng theo ao và cơ cấu loài từ phiếu thu hoạch; CSV tổng hợp dữ liệu đã nhập. Lợi nhuận chưa bao gồm các chi phí chưa được ghi nhận.
