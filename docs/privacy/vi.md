# Chính sách quyền riêng tư

Chính sách quyền riêng tư này áp dụng cho **Trình dịch phụ đề Montage**. Đây không phải chính sách quyền riêng tư chung của cộng đồng MontageSubs, nhưng chúng tôi theo cùng những nguyên tắc cốt lõi: **quyền riêng tư ngay từ khâu thiết kế, cởi mở và minh bạch**.

## Triết lý quyền riêng tư của công cụ này

Chúng tôi là một cộng đồng phụ đề mã nguồn mở làm việc bằng tình yêu. Công cụ dịch này do những người đóng góp trong cộng đồng duy trì bằng thời gian, kỹ năng và nguồn lực tự nguyện của họ, và tồn tại để phục vụ tất cả những ai yêu phụ đề.

Chúng tôi coi "quyền riêng tư ngay từ khâu thiết kế" là tiền đề hàng đầu của công cụ này: **không tài khoản, không lập hồ sơ người dùng, không lưu nội dung phụ đề**. Mục tiêu của chúng tôi là bảo vệ quyền riêng tư của bạn ở mức cao nhất có thể mà vẫn cung cấp bản dịch chất lượng.

## Cách chúng tôi xử lý dữ liệu của bạn

### 1. Trạng thái mặc định: chỉ xử lý những gì việc dịch thực sự cần

Chúng tôi cam kết bảo vệ quyền riêng tư theo tiêu chuẩn cao nhất cho mọi người dùng. **Trừ trường hợp cơ chế bảo vệ tự động được mô tả bên dưới đánh dấu hoạt động bất thường, chúng tôi sẽ không để lại trong cơ sở dữ liệu bất kỳ bản ghi nào gắn với bạn.**

Trên thực tế, điều này có nghĩa là:

- **Không cần đăng ký hay đăng nhập**: dịch vụ không yêu cầu đăng nhập và không yêu cầu đăng ký. Chúng tôi không thu thập địa chỉ email, họ tên hay thông tin tương tự của bạn.
- **Không lập hồ sơ người dùng**: chúng tôi là tổ chức phi lợi nhuận và không có động cơ xây dựng hồ sơ người dùng hay phân tích dữ liệu hành vi để kiếm lời.
- **Không quảng cáo thương mại**: mọi hình thức quảng cáo thương mại đều kéo theo rủi ro về quyền riêng tư. Chúng tôi không tích hợp bất kỳ quảng cáo thương mại nào, loại bỏ từ gốc rủi ro riêng tư do theo dõi quảng cáo.
- **Không dùng cookie**: cookie là một đoạn dữ liệu nhỏ được lưu bền vững trong trình duyệt, thường dùng để duy trì trạng thái đăng nhập hoặc theo dõi chéo giữa các trang web. Dịch vụ dịch của chúng tôi không dựa vào cookie, bởi các cam kết không đăng nhập, không lập hồ sơ và không quảng cáo đã khiến chúng không còn cần thiết.
- **Phụ đề không được lưu giữ**: phụ đề của bạn đi qua máy chủ của chúng tôi và được chuyển tiếp đến nhà cung cấp dịch vụ phía trên. Chúng **không bao giờ được ghi vào cơ sở dữ liệu của chúng tôi**; xử lý xong là trả lại cho bạn. Chúng tôi chỉ biết hôm nay đã hoàn thành bao nhiêu lượt dịch, chứ không biết nội dung đã dịch là gì.
- **Bạn nắm quyền với lịch sử phụ đề của mình**: lịch sử dịch của bạn chỉ được lưu trong bộ nhớ cục bộ của trình duyệt (qua IndexedDB và localStorage), không đồng bộ lên đám mây hay máy chủ của chúng tôi. Bạn có thể xóa các bản ghi này bất cứ lúc nào.

**Theo những cam kết trên, chỉ một lượng tối thiểu thông tin cần thiết đi qua máy chủ của chúng tôi:**

- **Phụ đề bạn dịch**: chúng tôi không lưu giữ. Máy chủ chuyển tiếp chúng đến nhà cung cấp dịch vụ phía trên và trả lại cho bạn khi xử lý xong.
- **Mã định danh chống lạm dụng**: chỉ được lưu vào cơ sở dữ liệu khi hệ thống phát hiện hoạt động bất thường, nhằm giúp duy trì dịch vụ (xem bên dưới).

### 2. Cơ chế bảo vệ tự động giúp dịch vụ luôn sẵn sàng

Trong quá trình sử dụng bình thường, cơ sở dữ liệu của chúng tôi không lưu các bản ghi liên quan đến lượt truy cập của bạn, địa chỉ IP của bạn hay bất kỳ thông tin nào có thể nhận dạng bạn.

Chỉ khi hệ thống chống lạm dụng phát hiện hoạt động bất thường, máy chủ mới lưu vào cơ sở dữ liệu một **mã định danh chống lạm dụng** gắn với lưu lượng đáng ngờ. Mã này được giữ không quá 40 ngày kể từ hoạt động bất thường cuối cùng và dùng để áp dụng giới hạn tần suất cần thiết hoặc tự động chặn lưu lượng. Để giảm tối đa dữ liệu lưu giữ, mã được tạo ra từ địa chỉ IP và một chuỗi ký tự; cơ sở dữ liệu không lưu địa chỉ IP ở dạng văn bản thuần. Ngay cả khi cơ sở dữ liệu bị xâm nhập, rất khó để suy ngược địa chỉ IP của bạn từ mã này. Mã không bao giờ được công khai và được tự động xóa khi hết thời hạn nói trên.

Nói ngắn gọn, chừng nào hệ thống chống lạm dụng không đánh dấu lượt truy cập của bạn là bất thường, bản ghi truy cập của bạn sẽ không được lưu trong cơ sở dữ liệu của chúng tôi.

### 3. Nhật ký kỹ thuật

Dịch vụ dịch chạy trên Cloudflare Worker. Chính sách ghi nhật ký của nó như sau:

- **Dịch vụ dịch**: mặc định không ghi nhật ký chi tiết các yêu cầu. Chỉ khi cần xử lý lỗi hệ thống hoặc ứng phó với hành vi lạm dụng ác ý mà không thể ngăn chặn bằng cách khác, chúng tôi mới tạm thời bật nhật ký quan sát. Trong thời gian đó, nhật ký có thể gồm siêu dữ liệu kỹ thuật như địa chỉ IP và thông tin trình duyệt. Chỉ những người bảo trì được ủy quyền mới truy cập được, không được tiết lộ ra ngoài, và được tắt ngay khi sự cố được giải quyết.
- **Nhật ký dịch**: nhật ký phát sinh trong quá trình dịch phụ đề chỉ được lưu trong trình duyệt của bạn, chỉ mình bạn xem được và chỉ lưu tạm thời. Nếu cần điều tra lỗi dịch, chúng tôi có thể đề nghị bạn chia sẻ nhật ký liên quan. Vì nó có thể chứa văn bản từ phụ đề của bạn, mặc định chúng tôi không có quyền truy cập. Chúng tôi chỉ có thể xin xem khi giúp bạn giải quyết sự cố dịch, và việc có chia sẻ hay không là do bạn quyết định.

## Bên thứ ba xử lý dữ liệu của bạn như thế nào

Công cụ này chạy trên các nền tảng sau hoặc dùng các dịch vụ bên thứ ba sau, mỗi bên có nhật ký và chính sách riêng. Các nền tảng và dịch vụ này hoạt động trên toàn thế giới, nên dữ liệu có thể được chuyển đến Hoa Kỳ, Vương quốc Anh, Liên minh châu Âu và các khu vực khác.

### 1. Nền tảng hạ tầng

- **GitHub**: lưu trữ trang web và triển khai mã nguồn. [Chính sách quyền riêng tư](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- **Cloudflare**: vận hành bộ chuyển tiếp dịch; cung cấp phát hiện chống lạm dụng và giới hạn tần suất, dịch vụ CDN cho một số phần của công cụ, lưu trữ một số tài nguyên tĩnh, thông tin trạng thái và xác minh con người; đồng thời chỉ lưu mã định danh chống lạm dụng của các truy cập bất thường trong cơ sở dữ liệu. Các mã này không được chia sẻ với bất kỳ nền tảng nào khác. [Chính sách quyền riêng tư](https://www.cloudflare.com/vi-vn/privacypolicy/)
- **Turso**: chỉ lưu số lượt dịch và số lượng từng loại lỗi, không chứa thông tin cá nhân.

### 2. Nhà cung cấp dịch vụ dịch

Chúng tôi dùng kiến trúc chuyển tiếp: nội dung phụ đề của bạn được xử lý trong trình duyệt và trên máy chủ của chúng tôi trước khi chuyển đến nhà cung cấp dịch vụ. Họ nhận yêu cầu từ máy chủ của chúng tôi, không phải địa chỉ IP của bạn. Chúng tôi chuyển tiếp văn bản cần dịch, bảng thuật ngữ, ghi chú bối cảnh và các thông tin liên quan khác đến các nhà cung cấp sau. Chúng tôi cũng có thể chuyển tiếp loại trình duyệt của bạn (User-Agent) để giúp bảo đảm dịch vụ luôn sẵn sàng.

- **Dịch vụ được hỗ trợ và chính sách quyền riêng tư của họ**: [Google](https://policies.google.com/privacy?hl=vi), [DeepL](https://www.deepl.com/privacy), [Microsoft](https://www.microsoft.com/vi-vn/privacy/privacystatement).
- **Lưu ý quan trọng về rủi ro**: khi nội dung phụ đề đã được giao cho nhà cung cấp, cách xử lý do chính sách của nhà cung cấp đó quyết định. Một số nhà cung cấp có thể dùng dữ liệu được gửi để cải thiện hoặc huấn luyện mô hình của họ. **Xin đừng gửi nội dung phụ đề chứa thông tin cá nhân nhạy cảm, bí mật kinh doanh hay tài liệu cực kỳ riêng tư**, vì một khi đã gửi, dữ liệu đó nằm ngoài tầm kiểm soát của chúng tôi.

### 3. Diễn đàn thảo luận tích hợp

Chúng tôi dùng [giscus](https://giscus.app/) cho diễn đàn thảo luận trong công cụ. Theo trang web của giscus, đây là dự án mã nguồn mở không theo dõi người dùng và không chạy quảng cáo, miễn phí và không cần cơ sở dữ liệu. Nội dung thảo luận được lưu trong GitHub Discussions và chịu sự điều chỉnh của chính sách quyền riêng tư của GitHub. Trang giscus.app được lưu trữ trên Vercel, nên Vercel cũng có thể là một trong những nhà cung cấp dịch vụ bên thứ ba liên quan khi bạn dùng diễn đàn thảo luận. Xem [Chính sách quyền riêng tư của Vercel](https://vercel.com/legal/privacy-policy).

### 4. Mô hình cục bộ chạy trong trình duyệt

Để giúp cải thiện chất lượng dịch, chúng tôi dùng một số mô hình mã nguồn mở chạy ngay trong trình duyệt của bạn. Việc xử lý của mô hình diễn ra trong trình duyệt và không gửi dữ liệu đến bất kỳ máy chủ nào. Để duy trì chất lượng và độ ổn định dịch vụ, luôn có sẵn các phiên bản đã kiểm thử và tương thích, đồng thời giảm rủi ro bị bên thứ ba theo dõi, chúng tôi lưu trữ các mô hình trên máy chủ tài nguyên tĩnh của riêng mình, chạy trên Cloudflare.

Nếu máy chủ tài nguyên tĩnh của chúng tôi không khả dụng, trình duyệt của bạn có thể kết nối trực tiếp đến các nhà cung cấp phía trên để tải hoặc cập nhật mô hình. Hiện gồm [Hugging Face](https://huggingface.co/privacy) và GitHub. Xin xem chính sách quyền riêng tư của từng bên để biết chi tiết.

## Quyền của bạn và tuân thủ pháp luật

- **Quyền truy cập và xóa**: vì chúng tôi không tạo tài khoản người dùng nên không tồn tại hồ sơ cá nhân. Nếu bạn cho rằng lượt truy cập của mình bị đánh dấu bất thường do nhầm lẫn và một "mã định danh chống lạm dụng" đã được tạo ra, bạn có thể cung cấp địa chỉ IP của mình qua các kênh liên hệ bên dưới, và chúng tôi sẽ xóa ngay lập tức.
- **Kiểm soát dữ liệu cục bộ**: bạn có thể xóa các bản ghi dịch được lưu cục bộ bất cứ lúc nào qua cài đặt trình duyệt hoặc trang lịch sử trong công cụ.
- **Bảo vệ người chưa thành niên**: dịch vụ này không hướng đến trẻ em dưới 13 tuổi, hoặc độ tuổi cao hơn theo quy định của pháp luật địa phương áp dụng. Nếu cha mẹ hoặc người giám hộ phát hiện trẻ đã gửi thông tin cá nhân, xin liên hệ chúng tôi ngay qua các kênh bên dưới.
- **Về tín hiệu không theo dõi**: vì chúng tôi luôn áp dụng tiêu chuẩn quyền riêng tư cao nhất cho mọi người dùng, tín hiệu "Không theo dõi" (DNT) và Global Privacy Control (GPC) không làm thay đổi cách dịch vụ hoạt động, bởi vốn dĩ chúng tôi không theo dõi bạn.

## Tính minh bạch

Niềm tin cần được kiểm chứng chứ không chỉ dựa vào lời hứa. Theo cam kết minh bạch của mình, [mã nguồn](https://github.com/MontageSubs/subtitle-translator) của công cụ này được công khai hoàn toàn và triển khai trực tiếp qua GitHub Actions. Bạn có thể đọc mã để kiểm chứng thiết kế quyền riêng tư của chúng tôi và xác nhận các cam kết là thật.

## Liên hệ

- **Báo vấn đề**: xin gửi một [GitHub issue](https://github.com/MontageSubs/subtitle-translator/issues).
- **Liên hệ về quyền riêng tư**: với các câu hỏi chung, xin gửi một GitHub issue; với những việc liên quan đến thông tin nhạy cảm như địa chỉ IP của bạn, xin nhắn riêng cho một người bảo trì qua các nhóm chat ở trang [Tham gia cộng đồng](../community/vi.md). Khi làm vậy, bạn đồng ý để chúng tôi dùng thông tin đó để xử lý yêu cầu của bạn, chẳng hạn xóa mã định danh tương ứng.


**Vì sao không có địa chỉ email công khai?**  
Là một dự án mã nguồn mở nhỏ do tình nguyện viên duy trì, chúng tôi ưu tiên trao đổi trực tiếp trong các nền tảng cộng đồng. Cách này tránh được thư rác đồng thời giúp vấn đề được chuyển đúng đến người đóng góp phù hợp. Nếu sau này thiết lập địa chỉ email của tổ chức, phần này sẽ được cập nhật.

---

**Ngày có hiệu lực:** 20 tháng 11 năm 2026

**Lịch sử phiên bản:** [Xem lịch sử sửa đổi](https://github.com/MontageSubs/subtitle-translator/commits/main/docs/privacy/vi.md)

**Bản có giá trị pháp lý:** Bản tiếng Anh và bản tiếng Trung là các văn bản có giá trị của chính sách này. Các bản dịch sang ngôn ngữ khác chỉ mang tính tham khảo.
