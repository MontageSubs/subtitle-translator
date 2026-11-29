# Không vào được dịch vụ? Có thể do bộ lọc DNS của bạn

Phần máy chủ phía sau của Trình dịch phụ đề Montage chạy trên Cloudflare Workers. Chúng mình dùng tên miền cấp hai miễn phí `sub.qzz.io` làm cổng vào dịch vụ, và các quy tắc tường lửa trên tên miền này bảo vệ nó khỏi bị lạm dụng. Chúng mình chọn tên miền miễn phí vì muốn giữ chi phí thấp nhất có thể, để dự án phi lợi nhuận này sống được càng lâu càng tốt.

Một số bộ lọc DNS, như các danh sách mà AdGuard hay Pi-hole đăng ký, ví dụ "HaGeZi's Badware Hoster Blocklist", coi `qzz.io` là tên miền rủi ro. Điều đó cũng dễ hiểu: ai cũng đăng ký được tên miền phụ ở đó, và có người có thể đặt nội dung độc hại lên tên miền phụ của họ. Chúng mình không lưu trữ thứ gì như vậy, và mã nguồn của chúng mình mở cho ai cũng có thể kiểm tra.

## Nếu bạn được dẫn đến đây

Nhiều khả năng bạn đến trang này vì DNS của bạn đang chặn `sub.qzz.io`, tên miền chúng mình dùng để phục vụ bạn. Nếu được, xin hãy thêm `sub.qzz.io` vào danh sách cho phép. Bạn không cần bỏ chặn toàn bộ `qzz.io`: chúng mình không dùng tên miền phụ của ai khác, và cũng không thể nói thay cho những gì người khác đặt ở đó.

## Nếu bạn không dùng bộ lọc DNS

Có thể nhà mạng hoặc một khâu nào đó trong kết nối của bạn đang chặn nó. Xin hãy [tham gia cộng đồng](../community/vi.md) và cho chúng mình biết bạn đang gặp gì. Các thành viên sẵn lòng cùng bạn tìm ra chuyện gì đang xảy ra, và những báo cáo của bạn cũng giúp chúng mình hiểu vấn đề lan rộng đến đâu.

Chúng mình xin lỗi vì sự bất tiện này, và cảm ơn bạn đã kiên nhẫn.
