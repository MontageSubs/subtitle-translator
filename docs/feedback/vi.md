# Phản hồi và góp ý

Bạn phát hiện lỗi, hay có ý tưởng giúp công cụ tốt hơn? Cho chúng mình biết nhé.

<div align="center">

| [Báo lỗi](https://github.com/MontageSubs/subtitle-translator/issues/) | [Tham gia thảo luận](https://github.com/MontageSubs/subtitle-translator/discussions/) |
| :---: | :---: |

</div>

Các phần dưới đây nói về những tình huống hay gặp và nên gửi kèm gì khi báo lỗi.

---

## Vấn đề về bản dịch

Vấn đề về bản dịch thường rơi vào hai nhóm.

**1. Bản dịch đọc lên chưa ổn**

Câu cú gượng, chọn từ chưa chuẩn, sai ngữ pháp... thường phụ thuộc vào công cụ dịch và phần bối cảnh nó nhận được. Bạn có thể thử mấy cách sau:

- **Bảng thuật ngữ**: quy định trước cách dịch tên riêng và thuật ngữ để chúng thống nhất từ đầu đến cuối tệp. Tính năng này đã được chúng mình điều chỉnh để chạy được với từng công cụ dịch.
- **Tự nhận diện thuật ngữ**: với các ngôn ngữ được hỗ trợ, mô hình tích hợp sẵn sẽ tự trích tên nhân vật và lập bảng thuật ngữ giúp bạn, nhờ đó tên nhân vật luôn thống nhất. (Lưu ý: giữa các ngôn ngữ dùng chữ Latinh thì tên riêng thường được giữ nguyên, nên tính năng này không có cho những cặp ngôn ngữ đó.)
- **Bối cảnh**: mô tả cảnh phim hoặc chủ đề cuộc hội thoại để công cụ dịch có thêm thông tin nền (ví dụ: "Đây là câu chuyện về tình mẫu tử và một cuộc giải cứu. Rachel làm mọi cách để cứu con trai."). Ô này dùng để cung cấp thông tin nền, không phải để ra lệnh cho AI. Đừng viết những yêu cầu kiểu "dịch cho tự nhiên hơn".
- **Khoảng cách giữa các cảnh (dịch theo cảnh)**: công cụ dịch có thể "quên" chi tiết phía trước khi xử lý văn bản dài. Để khắc phục, chúng mình dịch theo từng cảnh, chia phụ đề thành các đoạn theo giá trị Khoảng cách giữa các cảnh (mặc định 30 giây). Với tập phim dưới 500 câu thoại, hạ xuống 15 giây thường cho kết quả tốt hơn. Bạn có thể đặt từ 0 đến 99.999 giây. Ở mức 0, mỗi dòng phụ đề được dịch riêng lẻ nên bản dịch dễ rời rạc. Ngược lại, nếu khoảng cách quá lớn, công cụ dịch có thể bị loãng và chất lượng cũng giảm.
- **Đổi công cụ dịch**: biết đâu công cụ khác xử lý ngôn ngữ hoặc văn phong này tốt hơn.

**2. Bản dịch bị trục trặc**

Nếu văn bản gốc lọt vào bản dịch, dấu câu đặt sai chỗ, hoặc có dòng bị bỏ sót chưa dịch, thì có thể lỗi nằm ở mã của chúng mình.

Trước khi dịch, chúng mình ghép các dòng phụ đề liên quan thành câu hoàn chỉnh, rồi sau đó tách bản dịch trở lại đúng các đoạn phụ đề ban đầu. Cấu trúc câu và định dạng phụ đề mỗi nơi một khác, đôi khi làm công đoạn này gặp trục trặc.

Chúng mình không lưu tệp phụ đề hay nội dung đã dịch trên máy chủ, nên cần có tệp phụ đề gốc mới tái hiện được lỗi. Khi báo lỗi, bạn vui lòng gửi kèm:

- Tệp phụ đề gốc.
- Ngôn ngữ đích và ảnh chụp màn hình phần cài đặt giao diện.
- Nhật ký dịch ở bên dưới nút tải xuống.
- Những dòng bị lỗi và kết quả bạn mong đợi.

**Về nhật ký dịch:** khu vực nhật ký chứa thông tin chẩn đoán của lần dịch hiện tại. Vì lý do riêng tư, nhật ký được gửi thẳng từ công cụ dịch về trình duyệt của bạn và đội phát triển không nhìn thấy được. Đính kèm nó vào báo cáo sẽ giúp chúng mình tìm lỗi dễ hơn rất nhiều.

Nhật ký không được lưu lâu dài. Tải lại trang hoặc bắt đầu một lượt dịch mới là nó mất, nên bạn nhớ sao chép hoặc lưu lại trước khi làm vậy.

**Khi một phần nội dung không được dịch**

Nếu phụ đề gốc có nhiều ngôn ngữ trộn lẫn, công cụ dịch có thể khó xác định ngôn ngữ đầu vào và bỏ qua một phần nội dung.

Chẳng hạn khi dịch sang tiếng Pháp một đoạn thoại chuyển đi chuyển lại giữa tiếng Anh và tiếng Tây Ban Nha, ngay cả "Tự nhận diện (trực tuyến)" cũng có thể không phân biệt nổi hai thứ tiếng. Công cụ hiểu một ngôn ngữ nhưng bỏ sót ngôn ngữ kia, để lại những dòng chưa dịch.

Chúng mình đã thử nhiều cách để xử lý, nhưng khi ngôn ngữ đổi liên tục thì vẫn còn trục trặc. Giảm Khoảng cách giữa các cảnh và dùng "Tự nhận diện (trực tuyến)" cùng lúc có thể giúp ích. Có điều đặt khoảng cách quá thấp lại khiến công cụ khó theo dõi mạch hội thoại.

**Mẹo nhỏ:** các công cụ dịch thiết kế chủ yếu cho tiếng Anh thường xử lý ngôn ngữ khác khá vụng, còn công cụ dành cho ngôn ngữ khác thường hiểu được tiếng Anh. Nếu phụ đề của bạn có cả tiếng Anh lẫn một thứ tiếng khác (ví dụ Anh và Tây Ban Nha), hãy thử đặt ngôn ngữ đầu vào là thứ tiếng kia (ví dụ Tây Ban Nha). Khi đó công cụ có thể xử lý cả hai ngôn ngữ tốt hơn.

## Vấn đề kết nối dịch vụ

Một số bạn báo rằng không vào được hoặc không dùng được dịch vụ. Nguyên nhân thường nằm ở một trong hai chỗ.

Thứ nhất là mạng. Bạn có thể gặp tình trạng hết thời gian chờ hoặc không kết nối được tới máy chủ của chúng mình. Tụi mình đã cố giảm lượng dữ liệu truyền và độ trễ kết nối, nhưng điều kiện mạng ở một số nơi vẫn có thể gây trở ngại.

Thứ hai là trình chặn quảng cáo và bộ lọc DNS. Một số công cụ loại này chặn nhầm các tên miền phụ mà máy chủ phía sau của chúng mình sử dụng, khiến dịch vụ không chạy được.

Nếu không kết nối được, bạn xem các bước khắc phục ở [Không vào được dịch vụ? Có thể do bộ lọc DNS của bạn](../service-access/vi.md).

## Giao diện và chức năng

Nếu có gì không chạy như mong đợi hoặc một nút bấm không phản hồi, hãy cho chúng mình biết.

Phần xem trước phụ đề thực chất là một [trình chỉnh sửa](../subtitle-editor/vi.md) nhỏ chạy ngay trong trình duyệt, xử lý chuyển đổi định dạng và tương thích phụ đề theo thời gian thực. Trước khi báo lỗi, bạn hãy chắc chắn mình đang dùng phiên bản mới nhất: bấm vào số phiên bản ở cuối trang và chờ vài giây để kiểm tra cập nhật. Có thể lỗi đã được sửa ở bản mới. Nếu vẫn còn, hãy ghi kèm số phiên bản vào báo cáo.

## Lỗ hổng bảo mật

Nếu bạn phát hiện lỗ hổng bảo mật hoặc một lỗi logic nghiêm trọng, hãy liên hệ riêng với các nhà phát triển chính, đừng đăng lên GitHub Issues hay các kênh cộng đồng công khai. Như vậy chúng mình có thời gian tìm hiểu và sửa trước khi chi tiết bị phơi ra. Cách thức cụ thể có trong [Hướng dẫn công bố lỗ hổng bảo mật](../security/vi.md).

---

## Báo ở đâu?

**GitHub Issues**

[GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) là kênh chính để báo lỗi và theo dõi tiến độ sửa.

**Các nền tảng cộng đồng**

Nếu chưa có tài khoản GitHub, bạn vẫn có thể liên hệ qua các nhóm chat của cộng đồng. Xem [Tham gia cộng đồng](../community/vi.md).

**GitHub Discussions**

Hãy dùng [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions/) để chia sẻ kinh nghiệm, trao đổi ý tưởng và đề xuất cải tiến. Báo lỗi thì xin dành cho Issues.

Nếu định tham gia cộng đồng, bạn nhớ dành ít phút đọc [Bộ quy tắc ứng xử](../code-of-conduct/vi.md) nhé.

---

## Cảm ơn bạn đã giúp sức

Cảm ơn bạn đã dành thời gian báo lỗi và góp phần cải thiện dự án.

Mỗi lỗi được sửa, mỗi lời góp ý đều đẩy dự án tiến thêm một bước. Việc này không chỉ đè lên vai những người bảo trì. Người dùng báo vấn đề, chia sẻ trải nghiệm và góp ý tưởng đều là một phần làm nên công cụ này. Chính điều đó khiến một dự án mã nguồn mở trở thành công sức của cả cộng đồng.
