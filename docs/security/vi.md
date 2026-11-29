# Hướng dẫn công bố lỗ hổng bảo mật

Trình dịch phụ đề Montage là dịch vụ công cộng, được thiết kế để dùng được mà không cần đăng ký hay đăng nhập, lấy quyền riêng tư làm cốt lõi. Vì ai cũng dùng được, các tài nguyên mà nó dựa vào phải được bảo vệ để luôn công bằng cho mọi người. Chúng mình làm điều đó bằng cơ chế chống lạm dụng tự xây dựng, kiểm tra theo từng tầng, và chúng mình rất nghiêm túc với an ninh của nó.

Chúng mình trân trọng mọi người đã dành thời gian tìm ra các lỗ hổng tiềm ẩn và báo lại một cách có trách nhiệm. Công sức của bạn giúp dịch vụ an toàn và đáng tin cậy cho cả cộng đồng. Điều này bao gồm cả cơ chế chống lạm dụng nói trên. Chúng mình tự thiết kế nó, và rất muốn nghe báo cáo về những chỗ nó có thể vững hơn.

Hướng dẫn này giải thích nên báo những vấn đề nào, cách công bố riêng tư, và điều bạn có thể mong đợi sau khi gửi báo cáo.

## Thế nào là một vấn đề bảo mật

Vấn đề bảo mật là lỗ hổng có thể đặt người dùng hoặc dịch vụ vào rủi ro. Điểm yếu trong cơ chế chống lạm dụng đặc biệt đáng quan tâm, vì nó bảo vệ những tài nguyên mà mọi người dùng chung. Ví dụ:

- Truy cập trái phép vào các hệ thống nội bộ.
- Vượt qua hoặc làm yếu giới hạn tần suất hay cơ chế chống lạm dụng, chẳng hạn để dùng nhiều hơn phần công bằng của mình.
- Khiến người dùng hợp lệ bị hạn chế nhầm.
- Dùng những yêu cầu nhỏ để tiêu tốn lượng tài nguyên chung không tương xứng.
- Chèn script hay nội dung độc hại vào trang, bản xem trước phụ đề hoặc kết quả dịch (ví dụ qua cross-site scripting).
- Làm lộ thông tin nhạy cảm, như khóa API hay mã truy cập.
- Khai thác một lỗi logic có thể gây hậu quả bảo mật nghiêm trọng.

Không chắc một việc có thuộc loại này không? Chúng mình thà nghe còn hơn bỏ sót. Xin hãy dùng kênh báo cáo riêng tư mô tả bên dưới.

## Cách báo lỗ hổng một cách riêng tư

Xin đừng công bố vấn đề bảo mật qua GitHub Issues, GitHub Discussions hay các kênh chat công khai. Báo cáo công khai có thể đặt người dùng và dịch vụ vào rủi ro trước khi có bản sửa.

Thay vào đó, hãy [tham gia cộng đồng](../community/vi.md) và nhắn riêng cho một người bảo trì chính hoặc quản trị viên cộng đồng. Đây là cách nhanh nhất để liên lạc với chúng mình. Bạn không cần nói hết chi tiết ngay. Một tin nhắn ngắn cho biết bạn có mối lo về bảo mật là đủ để mở đầu cuộc trò chuyện. Khi họ xác nhận có thể trao đổi riêng, bạn hãy gửi báo cáo đầy đủ.

Nếu chat không tiện với bạn, hoặc bạn thích GitHub hơn, bạn cũng có thể dùng [báo cáo lỗ hổng riêng tư](https://github.com/MontageSubs/subtitle-translator/security/advisories/new). Xin nhắn thêm một tin ngắn trong chat để chúng mình để ý sớm hơn.

## Nên đưa gì vào báo cáo

Để chúng mình hiểu và điều tra vấn đề, xin đưa vào càng nhiều mục sau càng tốt:

- **Mô tả vấn đề:** bạn tìm thấy gì, và vì sao bạn cho rằng nó là rủi ro bảo mật?
- **Các bước tái hiện:** nêu rõ các bước, kèm ví dụ liên quan. Nếu cần tệp phụ đề hay yêu cầu mẫu, xin dùng nội dung do chính bạn tạo, đừng dùng của người khác.
- **Phiên bản và môi trường bị ảnh hưởng:** bạn xem phiên bản hiện tại bằng cách bấm vào số phiên bản ở cuối ứng dụng. Nếu được, hãy cho biết cả trình duyệt và phiên bản của nó.
- **Tác động tiềm tàng:** kẻ tấn công làm được gì nếu khai thác vấn đề này?
- **Cách ghi nhận đóng góp:** cho chúng mình biết bạn muốn được ghi nhận thế nào, hoặc muốn ẩn danh.

Không đủ mọi chi tiết cũng không sao. Bất cứ điều gì bạn chia sẻ đều giúp chúng mình điều tra.

## Điều gì xảy ra sau khi bạn báo

Là dự án do cộng đồng duy trì, chúng mình không thể hứa một thời hạn phản hồi cố định. Chúng mình sẽ cố gắng xác nhận báo cáo của bạn, điều tra và làm việc để sửa sớm nhất có thể.

Khi bản sửa sẵn sàng, chúng mình sẽ phát hành và báo cho bạn. Trong quá trình này chúng mình cũng có thể liên hệ nếu cần thêm thông tin hay làm rõ.

Trong lúc chờ, xin giữ kín lỗ hổng và mọi chi tiết có thể nhận dạng hoặc tái hiện nó cho đến khi bản sửa được phát hành.

## Công bố và ghi nhận

Khi đã có bản sửa, chúng mình có thể đăng một mô tả ngắn về lỗ hổng và cách nó được xử lý.

Nếu bạn muốn được ghi nhận, chúng mình rất vui được nêu tên đóng góp của bạn trong bản công bố. Chúng mình chỉ làm vậy khi bạn cho phép, và không bao giờ công khai thông tin cá nhân của bạn khi chưa có sự đồng ý. Sự ghi nhận cũng có thể là một chỗ trong trang [Lời cảm ơn](../acknowledgements/vi.md), cũng chỉ khi bạn muốn.

## Hướng dẫn khi kiểm thử

Xin giới hạn việc kiểm thử ở mức cần thiết để xác minh vấn đề. Chúng mình đề nghị bạn tránh mọi hành động có thể ảnh hưởng đến người dùng khác hoặc độ ổn định của dịch vụ.

Cụ thể, xin đừng:

- Chạy quét tự động hay gửi lượng lớn yêu cầu đến dịch vụ, vì có thể làm cạn tài nguyên chung. Nếu việc thử cơ chế chống lạm dụng có vẻ cần lượng lớn, hãy mô tả cách làm của bạn và hỏi chúng mình trước.
- Làm gián đoạn dịch vụ hay cản trở người dùng khác sử dụng.
- Dùng thủ thuật tác động tâm lý (social engineering) với người bảo trì hay thành viên cộng đồng khác.

Nếu không chắc một bài thử có phù hợp không, xin hỏi riêng chúng mình trước khi tiến hành.

## Phiên bản được hỗ trợ

Bản sửa lỗi bảo mật được phát hành cho phiên bản mới nhất của ứng dụng web và dịch vụ. Chúng mình không chủ động duy trì các bản cũ, nên xin chắc rằng bạn đang dùng bản mới nhất và kiểm tra xem vấn đề còn không trước khi gửi báo cáo.

## Ngoài phạm vi

Các vấn đề sau nằm ngoài phạm vi của quy trình công bố này:

- Lỗ hổng trong các dịch vụ bên thứ ba mà chúng mình phụ thuộc, gồm nhà cung cấp lưu trữ, công cụ dịch và nền tảng cộng đồng. Xin báo thẳng cho nhà cung cấp liên quan.
- Kết quả từ công cụ tự động không chứng minh được vấn đề bảo mật có thể tái hiện hoặc tác động đáng kể.
- Tấn công từ chối dịch vụ và các tấn công lưu lượng lớn nói chung. Điểm yếu trong cơ chế bảo vệ của chúng mình mà một cuộc tấn công như vậy làm lộ ra thì vẫn thuộc phạm vi.
- Tác động tâm lý (social engineering) và tấn công vật lý.

---

## Cảm ơn bạn

An ninh là trách nhiệm chung, và chúng mình không thể làm được nếu thiếu những người đủ quan tâm để giúp sức.

Dù bạn đã tìm ra lỗ hổng, giúp chúng mình điều tra một vấn đề, hay chỉ dành thời gian báo một điều trông không ổn, chúng mình đều thật lòng trân trọng đóng góp của bạn.

Cảm ơn bạn đã giúp Trình dịch phụ đề Montage trở thành một nơi an toàn và tốt đẹp hơn cho mọi người.
