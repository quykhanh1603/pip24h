# Việc chỉ chủ dự án làm được

Claude không làm được các việc dưới đây vì cần danh tính, chữ ký, tiền hoặc tài khoản của bạn. Xong việc nào thì đổi `[ ]` thành `[x]`. Phiên làm việc tự động đọc tệp này mỗi lần chạy.

## Làm ngay

- [ ] Đăng ký tên miền .com của thương hiệu mới (tên đã gửi trong chat ngày 30/11/2026), kèm bản .net, .org và bản số nhiều. Bật tự gia hạn. Mua xong thì báo trong chat để Claude ghi tên vào `site.config.json`.
- [ ] Chuyển repo này sang private (Settings → General → Change repository visibility).
- [ ] Quyết định về tác vụ định kỳ cũ "pip24h daily broker intake (10/day)": tắt hay giữ. Tác vụ này vẫn đẩy hồ sơ sàn lên nhánh `master` mỗi ngày.

## Trong 2 tuần tới

- [ ] Pháp nhân vận hành website và email liên hệ thật. Claude sẽ điền vào trang About, Contact và chân trang.
- [ ] Kết nối công cụ từ khóa (Ahrefs hoặc Semrush) trong claude.ai. Thiếu số liệu này thì chưa lập được bản đồ từ khóa và chưa chọn được ngôn ngữ tiếp theo.
- [ ] Chọn luật sư cho các nước định mở nút đối tác. Bộ câu hỏi cho từng nước nằm trong `docs/legal/` sau khi các việc nghiên cứu pháp lý trong backlog xong.
- [ ] Ngân sách và người làm test tài khoản thật (mở tài khoản, nạp, giao dịch, rút). Kịch bản và mẫu nhật ký: `docs/test-protocol.md` sau khi việc T-005 xong.
- [ ] Người viết và người kiểm chứng có tên thật. Mô tả công việc: `docs/people.md` sau khi việc T-019 xong.

## Khi sẵn sàng chạy thử

- [ ] Nối Cloudflare với nhánh `rebuild` theo `docs/deploy.md` (sau khi việc T-013 xong).
- [ ] Đưa link đối tác và ý kiến luật sư cho từng ô nước × mảng × sàn muốn mở nút.
