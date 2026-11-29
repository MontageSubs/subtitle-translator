# Cùng bản địa hóa Trình dịch phụ đề Montage

Trình dịch phụ đề Montage là dự án mã nguồn mở do cộng đồng cùng gìn giữ. Chúng mình tin rằng ngôn ngữ không nên là rào cản để người ta thưởng thức phụ đề hay khám phá những câu chuyện từ nền văn hóa khác. Dù bạn là dịch giả, người làm phụ đề, lập trình viên, hay đơn giản là người yêu ngôn ngữ, ở đây đều có chỗ cho bạn. Mỗi đóng góp, lớn hay nhỏ, đều giúp công cụ tốt hơn cho tất cả mọi người.

## Cách chúng mình nhìn việc dịch

Bản địa hóa tốt không chỉ là dịch từng chữ. Quan trọng là làm cho công cụ dùng tự nhiên và dễ chịu, bất kể người dùng nói thứ tiếng nào. Đây là vài nguyên tắc chúng mình giữ:

* **Dịch theo ý, không dịch từng chữ.** Hãy dành chút thời gian xem một nút hay một tùy chọn thực sự làm gì rồi hẵng dịch. Sau đó diễn đạt ý ấy rõ ràng và tự nhiên bằng ngôn ngữ của bạn.
* **AI là công cụ hỗ trợ, không thay được con người rà soát.** AI giúp dịch nhanh, nhưng dễ trượt giọng điệu, sắc thái và ngữ cảnh. Chúng mình không nhận bản dịch hoàn toàn bằng máy mà chưa có người đọc lại.
* **Chỗ nào chưa rõ, cứ hỏi.** Công cụ phụ đề có khá nhiều thuật ngữ chuyên ngành. Nếu chưa chắc một tính năng hay tùy chọn có nghĩa là gì, bạn hãy hỏi trong cộng đồng hoặc trên GitHub Discussions, rồi cùng nhau chọn cách diễn đạt phù hợp.
* **Giữ mã ngôn ngữ nhất quán.** Chúng mình theo chuẩn [ISO 639](https://en.wikipedia.org/wiki/ISO_639) và [BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag). Nếu được, hãy dùng mã ngôn ngữ hai chữ cái, ví dụ `en` cho tiếng Anh. Với biến thể theo vùng, hãy dùng thẻ BCP 47, ví dụ `pt-BR` cho tiếng Bồ Đào Nha ở Brazil.
* **Biết về giấy phép.** Mọi đóng góp đều theo Giấy phép MIT. Bạn nhớ đọc [Bộ quy tắc ứng xử](../code-of-conduct/vi.md) trước khi đóng góp nhé.

---

## Các cách đóng góp

Bản địa hóa chỉ là một trong nhiều cách tham gia. Bạn thích chữ nghĩa, viết tài liệu hay viết mã đều có chỗ để góp sức. Hãy ghé [trang đóng góp](../contribute/vi.md) để xem thêm các cách giúp khác.

### 1. Giao diện người dùng

Bản dịch giao diện được quản lý qua Weblate và Crowdin, thay vì sửa trực tiếp tệp trên GitHub. Bạn có thể cải thiện bản dịch hiện có hoặc thêm một ngôn ngữ mới.

* **Đóng góp ở đâu:** dùng một trong hai nền tảng bên dưới.
    * [Weblate](https://hosted.weblate.org/projects/subtitle-translator/web-interface/)
    * [Crowdin](https://crowdin.com/project/montage-subtitle-translator)
* **Bắt đầu thế nào:** lần đầu dùng các nền tảng này? [Tham gia cộng đồng](../community/vi.md) rồi tụi mình sẽ cầm tay chỉ việc.
* **Ngôn ngữ mới:** bạn có thể bắt đầu ngay trên một trong hai nền tảng, hoặc báo cho chúng mình qua [GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) hay [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions).
* **Quy trình:** gửi bản dịch lên nền tảng → đồng đội rà soát và duyệt → chạy thử trên nhánh `beta` → phát hành từ nhánh `main`.

### 2. Tài liệu

Các hướng dẫn và tài liệu cộng đồng được viết bằng [Markdown](https://en.wikipedia.org/wiki/Markdown) và lưu trong thư mục `docs/` của kho mã.

* **Đóng góp ở đâu:** sửa tài liệu ngay trên GitHub rồi gửi PR.
* **Sửa nhanh:** bấm "Cải thiện trang này" ở đầu trang hoặc cạnh tiêu đề để mở đúng tệp tương ứng trên GitHub.
    * Nếu tài liệu chưa có bằng ngôn ngữ của bạn, liên kết sẽ dẫn đến bản tiếng Anh. Bạn hãy tạo một tệp mới với mã ngôn ngữ tương ứng, ví dụ `pt-BR.md`.
* **Tránh làm trùng việc:** trước khi bắt tay vào, bạn hãy xem thư mục `docs/` trên nhánh `beta` để chắc rằng chưa ai đang làm cùng một tài liệu.
* **Cấu trúc tệp:** tên thư mục như `about/` là một phần của URL trang, và đường dẫn giống nhau ở mọi ngôn ngữ.
* **Quy trình:** gửi PR → người bảo trì chính rà soát → gộp vào `main` để phát hành (một số tài liệu sẽ qua `beta` trước để chỉnh thêm).

### 3. Siêu dữ liệu của trang web

Siêu dữ liệu của trang web nằm ở `app/src/metadata/`, mỗi ngôn ngữ một tệp riêng (như `en.json`). Nó giúp mọi người hiểu dự án là gì, làm được gì và tìm thông tin ở đâu, dù họ đang lướt web, dùng mạng xã hội hay hỏi các công cụ AI.

Siêu dữ liệu tốt cần hơn một bản dịch sát chữ. Hãy nghĩ xem người dùng ngôn ngữ của bạn sẽ tự nhiên mô tả dự án và các tính năng của nó thế nào. Điều chỉnh tên, phần mô tả và các dòng tóm tắt tính năng sao cho rõ ràng và quen thuộc với người dùng địa phương. Hãy dùng đúng mã ngôn ngữ theo ISO 639 hoặc BCP 47. Thay đổi được gửi qua PR, chạy thử trên nhánh `beta`, rồi gộp vào nhánh `main` để phát hành.

### 4. Thẻ giới thiệu mô hình

Phần mô tả từng mô hình chạy trên máy nằm ở `app/src/model-catalog/`. Mỗi mô hình có một tệp [JSON](https://en.wikipedia.org/wiki/JSON) riêng, và mã ngôn ngữ dùng để đánh dấu nội dung đã dịch.

Bạn có thể giúp phần mô tả của một mô hình rõ ràng hơn bằng cách sửa tệp JSON của nó rồi gửi PR. Mục tiêu là để khả năng và đặc điểm của mỗi mô hình dễ hiểu với người dùng.

### 5. Cách xử lý phụ đề theo từng ngôn ngữ

Các quy tắc riêng cho từng ngôn ngữ nằm ở `app/src/lib/subtitle/language/`. Chúng bao gồm quy ước trình bày phụ đề, quy tắc xử lý và thứ tự ưu tiên.

Nếu bạn hiểu cách làm phụ đề hoặc chuẩn mực của cộng đồng người xem ở ngôn ngữ của mình, chúng mình rất mong bạn giúp tinh chỉnh các quy tắc này cho sát thực tế hơn. Bạn không cần biết lập trình. Cứ chia sẻ hiểu biết của bạn với cộng đồng, các bạn bảo trì và lập trình viên sẽ giúp biến góp ý thành mã.

---

## Cùng làm với chúng mình

Chúng mình là những người yêu phụ đề và thích học hỏi lẫn nhau. Bạn là dịch giả lão luyện, lập trình viên quan tâm đến công cụ phụ đề, hay chỉ là người thích một bản phụ đề làm cẩn thận, đều được chào đón ở đây.

Ghé chào một tiếng, chia sẻ ý tưởng, và cùng làm cho việc dịch phụ đề dễ dàng hơn với mọi người. Bạn cũng có thể xem [trang đóng góp](../contribute/vi.md) để tìm thêm cách tham gia.

* **Cộng đồng:** [Tham gia cộng đồng](../community/vi.md)
* **Liên kết dự án:** [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions) | [Mã nguồn](https://github.com/MontageSubs/subtitle-translator)

**Lời cảm ơn**

Người đóng góp có thể được ghi tên ở trang [Lời cảm ơn](../acknowledgements/vi.md). Có xuất hiện ở đó hay không, và dưới tên nào, hoàn toàn do bạn quyết định: muốn có tên hoặc muốn giấu tên, cứ nói với một người bảo trì hoặc nhắn trong cộng đồng. Chúng mình không bao giờ công khai thông tin cá nhân khi chưa có sự đồng ý của bạn.
