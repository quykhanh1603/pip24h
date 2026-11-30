# Việc chỉ chủ dự án làm được

Claude không làm được các việc dưới đây vì cần danh tính, chữ ký, tiền hoặc tài khoản của bạn. Xong việc nào thì đổi `[ ]` thành `[x]`. Phiên làm việc tự động đọc tệp này mỗi lần chạy.

Hướng dẫn từng bước cho mỗi việc nằm ở tab "Cẩm nang từ số 0" trong tài liệu kế hoạch của dự án. Chữ cái trong ngoặc là mục tương ứng của tab đó.

## Làm ngay

- [x] Tắt tác vụ định kỳ cũ "pip24h daily broker intake (10/day)". Đã tắt ngày 01/12/2026.
- [ ] Khóa an toàn tài khoản Cloudflare, GitHub, Google và hộp thư chính: mật khẩu riêng, xác thực 2 lớp, mã dự phòng (mục A).
- [ ] Đăng ký tên miền .com của thương hiệu mới (tên đã gửi trong chat), kèm bản .net, .org, bản số nhiều và tên dự phòng. Bật tự gia hạn. Mua xong thì nhắn "đã mua tên miền" (mục B).
- [ ] Tạo một kho GitHub riêng tư mới cho site (tên đã gửi trong chat), rồi nhắn "đã tạo kho". Claude chuyển mã từ nhánh `rebuild` sang kho mới. Sau đó chuyển repo này sang private và lưu trữ (mục C).
- [ ] Kết nối công cụ từ khóa (Ahrefs hoặc Semrush) trong claude.ai. Thiếu số liệu này thì chưa lập được bản đồ từ khóa và chưa chọn được ngôn ngữ tiếp theo.
- [ ] Hẹn một luật sư nhãn hiệu và một luật sư ở nước bạn cư trú. Nhắn "soạn đề bài luật sư" để Claude viết sẵn câu hỏi (mục H và I).
- [ ] Xuất danh sách link ngoài của site cũ từ Search Console, rồi nhắn "gỡ site cũ" (mục G). Việc trên nhánh `master` chỉ làm trong phiên chat với bạn, không làm trong phiên tự động.
- [ ] Giữ tên thương hiệu trên các mạng xã hội chính (mục K).

## Đã quyết

- Người vận hành: bạn tạm đứng tên cá nhân (01/12/2026). Mở công ty trước khi mở nút đối tác đầu tiên, trước khi ký hợp đồng thuê người, hoặc khi có khoản thu đầu tiên (mục H).
- Phiên tự động của nhánh này đang tắt từ 01/12/2026. Nhắn "bật tự động" khi muốn bật lại.

## Sau khi có tên miền và kho mới

- [ ] Email tên miền bằng Cloudflare Email Routing (mục E).
- [ ] Bản thử có khóa: nối Cloudflare Workers Builds với kho mới và khóa bằng Cloudflare Access (mục D). Giá trị riêng của kho nằm ở `docs/deploy.md` sau khi việc T-013 xong.
- [ ] Xác minh tên miền ở Google Search Console và Bing Webmaster Tools (mục F).

## Trong giai đoạn 1

- [ ] Chọn luật sư cho các nước định mở nút đối tác. Bộ câu hỏi cho từng nước nằm trong `docs/legal/` sau khi các việc nghiên cứu pháp lý trong backlog xong.
- [ ] Ngân sách và người làm test tài khoản thật (mở tài khoản, nạp, giao dịch, rút). Kịch bản và mẫu nhật ký: `docs/test-protocol.md` sau khi việc T-005 xong.
- [ ] Người viết và người kiểm chứng có tên thật. Mô tả công việc: `docs/people.md` sau khi việc T-019 xong.
- [ ] Đưa link đối tác và ý kiến luật sư cho từng ô nước × mảng × sàn muốn mở nút (mục L). Gửi trong chat hoặc để trong kho riêng tư; không để trong repo công khai này.
