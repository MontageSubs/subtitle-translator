# Tuyên bố về khả năng tiếp cận

Trình dịch phụ đề Montage tồn tại để nhiều người hơn được xem phim và chương trình bằng ngôn ngữ mình hiểu. Điều đó chỉ có nghĩa khi bản thân công cụ dùng được với càng nhiều người càng tốt. Trang này nói về những gì chúng mình đã làm cho khả năng tiếp cận, những chỗ còn việc phải làm, và cách báo cho chúng mình khi bạn gặp rào cản.

## Cam kết của chúng mình

Chúng mình muốn công cụ dùng được cho tất cả mọi người, dù họ duyệt web bằng gì và tương tác với trang theo cách nào. Điều đó gồm những người điều hướng bằng bàn phím, dùng trình đọc màn hình, cần chữ lớn hơn hoặc giảm chuyển động, đọc các ngôn ngữ viết từ phải sang trái, hoặc dùng thiết bị và kết nối khiêm tốn.

Cùng một tinh thần ấy định hình phần còn lại của dự án: không đăng ký, không quảng cáo, không phí, để tiền bạc hay tài khoản không chắn giữa một người và bản phụ đề. Bản thân phụ đề đã là một công nghệ hỗ trợ tiếp cận. Chúng giúp người không nghe được âm thanh, người không nói ngôn ngữ gốc, và cả những người đơn giản là theo dõi lời thoại tốt hơn khi đọc chữ.

Chúng mình coi vấn đề tiếp cận là lỗi cần sửa, không phải yêu cầu tính năng.

## Những gì chúng mình đã làm

- **Dùng được bằng bàn phím.** Trình dịch, trình chỉnh sửa phụ đề (**Xem trước và chỉnh sửa**) và tài liệu được thiết kế để thao tác hoàn toàn bằng bàn phím. Có chỉ báo tiêu điểm, và các hộp thoại giữ tiêu điểm bên trong khi đang mở, ẩn trang phía sau khỏi công nghệ hỗ trợ, rồi trả tiêu điểm về chỗ bạn đang đứng khi đóng.
- **Liên kết bỏ qua.** Liên kết "Chuyển đến nội dung chính" là điểm dừng đầu tiên trên mọi trang.
- **Ngữ nghĩa và ARIA.** Các trang dùng đúng vùng (landmark) và tiêu đề. Các điều khiển tùy biến theo mẫu chuẩn: bộ chọn ngôn ngữ hoạt động như combobox và listbox, nhóm tùy chọn như radio group, các phần như danh sách tab hỗ trợ phím mũi tên, Home và End, còn tiến trình là thanh tiến trình.
- **Thông báo.** Những thay đổi xảy ra mà không tải lại trang, như ngôn ngữ gốc được nhận diện hay ngôn ngữ dịch tự động đổi, được thông báo qua vùng live.
- **Phím tắt trong trình chỉnh sửa.** Trong trình chỉnh sửa phụ đề, Ctrl hoặc Cmd cùng F mở tìm kiếm, cùng H mở tìm và thay thế, cùng Z và Y để hoàn tác và làm lại. Danh sách đầy đủ có trong [Hướng dẫn dùng trình chỉnh sửa phụ đề](../subtitle-editor/vi.md).
- **Chế độ xem toàn văn.** Các tab Bản gốc, Bản dịch và Đối chiếu hiển thị đầy đủ từng dòng phụ đề, để trình đọc màn hình đọc được cả tệp từ đầu đến cuối.
- **Văn bản thuần, chọn được.** Phần lớn giao diện là văn bản bình thường, dễ chọn, sao chép và đọc thành tiếng. Tài liệu và các trang thông tin được dựng sẵn và cũng chạy được khi không có JavaScript. Bản thân trình dịch cần JavaScript và sẽ báo rõ khi nó không khả dụng.
- **Ngôn ngữ giao diện.** Giao diện có sẵn nhiều ngôn ngữ, và danh sách vẫn đang dài thêm. Mỗi trang đặt ngôn ngữ và hướng chữ của nó, và bố cục dùng kiểu theo hướng nên các ngôn ngữ viết từ phải sang trái như tiếng Ả Rập, Ba Tư, Do Thái và Urdu được lật đúng.
- **Chuyển động và màu sắc.** Hiệu ứng được giảm khi hệ thống của bạn yêu cầu giảm chuyển động, và giao diện sáng hay tối theo cài đặt hệ thống.
- **Thông báo lỗi rõ ràng.** Vấn đề với tệp hay bản dịch được giải thích bằng lời dễ hiểu ngay cạnh chỗ gây ra, kèm gợi ý nên làm gì tiếp.

## Phụ đề cũng là tiếp cận

Công cụ được xây quanh việc làm phụ đề, và một vài tùy chọn đặc biệt quan trọng với khả năng tiếp cận:

- **SDH và phụ đề dành cho người khiếm thính.** Mô tả âm thanh và nhãn người nói hữu ích với người không nghe được, nhưng hay làm dịch máy rối. Tùy chọn xóa chúng được bật mặc định với các ngôn ngữ được hỗ trợ. Nếu bạn cần những mô tả đó, hãy tắt **Xóa phụ đề SDH / dành cho người khiếm thính** trước khi dịch.
- **Đầu ra song ngữ.** Hiển thị cả bản gốc lẫn bản dịch giúp người học ngoại ngữ và ai muốn đối chiếu bản dịch với lời thoại.
- **Kiểm tra độ dễ đọc.** Trình chỉnh sửa đánh dấu những dòng quá dài và tốc độ đọc quá nhanh, dùng ngưỡng khác nhau theo ngôn ngữ, vì phụ đề khó đọc cũng là một vấn đề tiếp cận.
- **Trình bày đúng chuẩn.** Dấu câu, khoảng cách, ngắt dòng và xử lý văn bản hai chiều theo quy ước của từng ngôn ngữ, điều này quan trọng với người đọc các hệ chữ như Ả Rập hay Do Thái.

## Môi trường được hỗ trợ

Chúng mình xây bằng HTML, CSS, JavaScript và WAI-ARIA chuẩn, và hướng đến các phiên bản hiện hành của những trình duyệt lớn trên máy tính và di động: Chrome, Edge, Firefox và Safari. Các công nghệ hỗ trợ tuân theo chuẩn web đều nên dùng được, gồm trình đọc màn hình, thiết bị chuyển mạch (switch), điều khiển bằng giọng nói và phóng to trang hay cỡ chữ của trình duyệt.

Một số tính năng tùy chọn, như nhận diện tên riêng trên thiết bị, phụ thuộc vào khả năng của trình duyệt. Công cụ vẫn chạy đầy đủ khi không có chúng.

## Những hạn chế đã biết

Trang web chưa được bên thứ ba đánh giá, nên chúng mình không tuyên bố tuân thủ WCAG. Chúng mình lấy WCAG 2.2 mức AA làm chuẩn tham chiếu và hướng tới nó. Đây là những mảng chúng mình biết còn cần làm thêm:

- **Chế độ tương phản cao.** Chúng mình chưa thêm kiểu riêng cho chế độ màu bắt buộc (forced-colors) của Windows hay tùy chọn độ tương phản, nên giao diện ở các chế độ đó phụ thuộc vào trình duyệt của bạn.
- **Thành phần của bên thứ ba.** Bước xác minh người dùng do Cloudflare cung cấp, và trang thảo luận nhúng GitHub Discussions qua giscus. Chúng mình không kiểm soát được khả năng tiếp cận của chúng, nhưng sẵn lòng giúp nếu một trong số đó cản trở bạn. Trang trạng thái dịch vụ là một trang riêng với những hạn chế riêng.
- **Đóng góp của cộng đồng.** Giao diện và tài liệu do những người đóng góp trong cộng đồng viết, và bạn được chào đón tham gia cải thiện chúng. Xem [Cách đóng góp](../contribute/vi.md).
- **Dịch máy.** Kết quả có thể có lỗi, và thời gian hay kiểu phụ đề gốc có thể không hợp mọi trình phát, nên kiểm tra nhanh trước khi dùng là điều đáng làm. Nếu thấy vấn đề, chúng mình rất muốn nghe. [Phản hồi và góp ý](../feedback/vi.md) hướng dẫn cách gửi.

## Báo một rào cản

Nếu có chỗ nào trong công cụ khó hoặc không thể dùng, xin cho chúng mình biết, kể cả khi bạn không chắc nó có tính là vấn đề tiếp cận hay không.

- **Báo công khai:** mở một [GitHub issue](https://github.com/MontageSubs/subtitle-translator/issues) và mô tả bạn định làm gì, điều gì đã xảy ra, cùng trình duyệt và công nghệ hỗ trợ bạn đang dùng.
- **Nhắn riêng:** liên hệ một người bảo trì qua [Tham gia cộng đồng](../community/vi.md) nếu bạn không muốn đăng công khai.
- **Pull request:** các bản sửa rất được hoan nghênh. Xem [Cách đóng góp](../contribute/vi.md).

Dự án do tình nguyện viên vận hành. Chúng mình đọc mọi báo cáo và đặc biệt coi trọng các vấn đề về tiếp cận. Với các lỗi và ý tưởng khác, xem [Phản hồi và góp ý](../feedback/vi.md).
