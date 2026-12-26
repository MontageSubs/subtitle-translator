# Giới thiệu Trình dịch phụ đề Montage

Trình dịch phụ đề Montage là công cụ dịch phụ đề mã nguồn mở, miễn phí do cộng đồng MontageSubs phát triển và duy trì. Công cụ dịch tệp phụ đề SRT, VTT và ASS giữa hơn 200 ngôn ngữ, và có thể đọc phụ đề trực tiếp từ video MKV. Không cần đăng ký, không quảng cáo, không theo dõi người dùng.

## Chúng tôi là ai

MontageSubs là cộng đồng phi lợi nhuận của những người mê phim ảnh, người làm phụ đề và lập trình viên. Chúng tôi để tâm đến từng chi tiết của phụ đề: chất lượng bản dịch, thời gian khớp chuẩn xác và cách trình bày chuyên nghiệp.

Cộng đồng chúng tôi còn có một nhóm fansub riêng mang tên MontageSubs, chuyên làm phụ đề hoàn toàn thủ công. Công việc này tỉ mỉ và chậm, một tác phẩm có khi mất vài tuần mới xong. Vì thế nhiều phim và series chưa bao giờ có fansub, người xem hoặc phải chờ, hoặc đành chịu bản dịch máy chất lượng thấp.

## Vì sao chúng tôi làm trình dịch phụ đề

Chúng tôi muốn có một lựa chọn nằm giữa hai thái cực đó: một công cụ nhanh, đơn giản, giúp bất kỳ ai cũng có bản dịch dễ đọc, bố cục chỉn chu, không cần cài đặt phức tạp hay phải trả phí.

Công cụ này khởi đầu là một bộ script nội bộ để chuẩn bị bản dịch nháp cho chính các bạn làm phụ đề của nhóm. Vì lớn lên từ việc làm phụ đề thực tế, nó có sẵn những tính năng người làm phụ đề cần, như đọc phụ đề từ tệp video, xử lý phụ đề dành cho người khiếm thính và kiểm tra tốc độ đọc. Sau đó chúng tôi trau chuốt thêm và mở cho mọi người dùng.

## Cách trình dịch phụ đề hoạt động

Phần lớn công cụ dịch gửi phụ đề đến công cụ dịch theo từng dòng. Cách này làm mất ngữ cảnh xung quanh, những câu trải dài qua nhiều dòng phụ đề bị dịch thành từng mảnh, dẫn đến lời thoại gượng, thuật ngữ không nhất quán và diễn đạt sai.

Hệ thống của chúng tôi trước hết ghép các dòng phụ đề liên quan thành câu hoàn chỉnh rồi gom theo từng cảnh. Mỗi cảnh được gửi đến công cụ dịch như một đoạn văn liền mạch, không kèm mốc thời gian hay định dạng, để công cụ dịch hiểu được toàn bộ cuộc hội thoại.

Phần khó hơn là đưa bản dịch về đúng dòng thời gian ban đầu: tách các câu đã dịch ra và đặt lại vào từng dòng phụ đề cùng mốc thời gian của nó. Việc này đặc biệt phức tạp với những ngôn ngữ không có ranh giới từ rõ ràng như tiếng Trung và tiếng Nhật. Chúng tôi dành rất nhiều công sức cho khâu này để thời gian và cấu trúc vẫn nguyên vẹn ở mọi cặp ngôn ngữ.

## Tính năng cho việc làm phụ đề

- **Dịch theo cảnh.** Công cụ dịch nhận cả một cảnh thay vì từng dòng rời rạc. Thanh trượt cho phép bạn chỉnh mức chia cảnh mịn hay thô, tùy loại nội dung đang dịch.
- **Bảng thuật ngữ bắt buộc.** Tên riêng và thuật ngữ bạn đặt ra được áp dụng nhất quán suốt bản dịch, kể cả với những công cụ dịch không hỗ trợ bảng thuật ngữ.
- **Nhận diện tên riêng trên thiết bị.** Với các cặp ngôn ngữ mà tên riêng được viết khác đi, như Anh sang Nhật, một mô hình nhỏ chạy ngay trong trình duyệt sẽ nhận ra tên và lập sẵn bảng thuật ngữ để bạn xem lại.
- **Khôi phục thời gian và tự động sửa lỗi.** Câu đã dịch được căn lại vào phụ đề gốc, còn những lỗi do công cụ dịch gây ra như thiếu hoặc hỏng đoạn đều được tự động phát hiện và sửa.
- **Công cụ riêng cho phụ đề.** Đọc phụ đề trực tiếp từ video MKV, loại bỏ chú thích SDH, giữ nguyên lời bài hát ở ngôn ngữ gốc, xuất phụ đề song ngữ hoặc tệp ASS có định dạng kiểu chữ.
- **Rà soát tích hợp sẵn.** Trình chỉnh sửa phụ đề ngoại tuyến có chế độ đối chiếu hai bên sẽ đánh dấu chỗ dịch thiếu, chữ gốc còn sót, dòng quá dài và tốc độ đọc quá nhanh. Xem [Hướng dẫn dùng trình chỉnh sửa phụ đề](../subtitle-editor/vi.md).
- **Dữ liệu lưu trên máy.** Lịch sử dịch và các mô hình đã tải được lưu trong trình duyệt của bạn, và giao diện có sẵn nhiều ngôn ngữ.

Muốn biết thêm về công nghệ đằng sau các tính năng này, xin xem [Công cụ dịch và mô hình được hỗ trợ](../model-access/vi.md).

## Hỗ trợ ngôn ngữ và lý do chúng tôi chọn NMT

Công cụ hỗ trợ hơn 200 ngôn ngữ. Phủ rộng không có nghĩa chất lượng đồng đều ở mọi cặp ngôn ngữ, và một số trường hợp vẫn cần cải thiện. Chúng tôi tiếp tục tinh chỉnh dựa trên góp ý từ cộng đồng.

Chúng tôi thường được hỏi vì sao không dùng AI mô hình ngôn ngữ lớn (LLM). Nhìn chung LLM dịch hay hơn, nhưng một tệp phụ đề thường dài khoảng 1.500 dòng, và xử lý chừng đó cho từng người dùng là quá tốn kém với một dịch vụ cộng đồng miễn phí, trong khi chất lượng tăng thêm không đủ để bù khoản chi ấy.

Vì vậy chúng tôi chọn dịch máy nơ-ron (NMT) và đầu tư nhiều công sức vào khâu xử lý xung quanh nó. Các công cụ NMT hiện nay đã thấm nhiều ưu điểm của LLM (AI), phản hồi nhanh, chi phí thấp, và bớt hẳn sự cứng nhắc của dịch máy kiểu cũ. Điểm yếu nằm ở cách phụ đề thường được xử lý: các dịch vụ dịch phụ đề bằng máy truyền thống làm việc không có ngữ cảnh, thường dịch từng dòng, nên câu chữ hay lệch ý. Chúng tôi giải quyết điều này bằng dịch theo cảnh, cùng bảng thuật ngữ bắt buộc, nhận diện tên riêng, khôi phục thời gian và tự động sửa lỗi. Phần việc này chiếm phần lớn mã nguồn của dự án, và nhờ đó chúng tôi đẩy chất lượng NMT lên mức cao nhất có thể. Nếu chi phí LLM giảm đủ nhiều, chúng tôi sẵn lòng hỗ trợ, và rất hoan nghênh hạn mức API hoặc nguồn lực khác. Chi tiết ở [Cách đóng góp](../contribute/vi.md).

## Quyền riêng tư và minh bạch

Công cụ không đòi tài khoản, không quảng cáo, không lập hồ sơ hay theo dõi người dùng. Chúng tôi không dùng cookie. Phụ đề chỉ đi qua máy chủ của chúng tôi để đến công cụ dịch và không bao giờ được lưu lại.

Mã nguồn mở hoàn toàn, và trang web được triển khai trực tiếp qua GitHub Actions, nên ai cũng có thể tự kiểm chứng cách nó hoạt động. Chi tiết ở [Chính sách quyền riêng tư](../privacy/vi.md).

## Giới hạn và tình trạng dịch vụ

Dự án do các tình nguyện viên duy trì trong thời gian rảnh. Chúng tôi cố giữ dịch vụ ổn định, nhưng vì đây là công sức phi lợi nhuận nên không thể đảm bảo hoạt động liên tục. Bảo trì, thay đổi từ nhà cung cấp phía trên hoặc việc người bảo trì bận rộn đều có thể gây gián đoạn tạm thời, mong bạn thông cảm. Chi tiết ở [Điều khoản dịch vụ](../terms/vi.md).

Cũng cần nói rõ: công cụ này không thể thay thế tay nghề của một dịch giả chuyên nghiệp. Mục đích của nó là mang bản dịch phụ đề tốt đến với càng nhiều người càng tốt, tạo ra trong vài giây một tệp phụ đề đầy đủ, bố cục chỉn chu và khá chính xác. Dịch máy vẫn có thể sai, và phần typeset ASS phức tạp có thể cần chỉnh tay, nên hãy kiểm tra lại kết quả trước khi đăng.

## Cùng tham gia

Trình dịch phụ đề Montage là dự án của cộng đồng, và mọi hình thức đóng góp đều được chào đón: viết mã, báo lỗi, góp ý tưởng, dịch giao diện, phụ giúp cộng đồng, tặng hạn mức API, hay đơn giản là giới thiệu công cụ cho người khác.

- **Mã nguồn:** [Kho mã trên GitHub](https://github.com/MontageSubs/subtitle-translator)
- **Cộng đồng:** [Tham gia cộng đồng](../community/vi.md)
- **Cách giúp sức:** [Cách đóng góp](../contribute/vi.md)
- **Quy tắc cộng đồng:** [Bộ quy tắc ứng xử](../code-of-conduct/vi.md)
- **Khả năng tiếp cận:** [Tuyên bố về khả năng tiếp cận](../accessibility/vi.md)
- **Bảo mật:** [Hướng dẫn công bố lỗ hổng bảo mật](../security/vi.md)

---

<div align="center">

Làm bằng cả tình yêu ❤️ Cộng đồng MontageSubs

</div>
