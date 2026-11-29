# Tiện ích

Phần lớn công cụ tụi mình làm ra đều bắt nguồn từ chính việc làm phụ đề. Hễ có khâu nào vướng víu, chúng mình lại tìm cách làm cho gọn hơn. Có khi chỉ là một đoạn script nhỏ, có khi nó lớn dần thành một công cụ đàng hoàng.

Trình dịch phụ đề Montage cũng khởi đầu như vậy: vài đoạn script Python mà tụi mình dùng để làm bản xem trước khi nhóm vẫn đang dịch tay. Rồi nó lớn dần thành thứ mà người khác cũng dùng được. Các tiện ích dưới đây được chia sẻ vì cùng một lý do: nếu chúng giúp việc của bạn nhẹ đi dù chỉ một chút thì cũng đáng.

---

## Tra nhanh

| Công cụ | Làm được gì | Liên kết |
| :--- | :--- | :--- |
| **Chuyển SVG sang ASS** | Biến hình vẽ SVG thành lệnh vẽ của ASS | [Mở công cụ](https://subs.js.org/svg-to-ass/) |
| **Chuyển ASS sang SVG** | Biến lệnh vẽ của ASS về lại hình SVG để chỉnh sửa | [Mở công cụ](https://subs.js.org/ass-to-svg/) |
| **Rút gọn và nhúng phông ASS** | Nhúng phông chữ và làm nhẹ tệp phụ đề | [Mở công cụ](https://subs.js.org/ass-subset/) |

## Chi tiết từng công cụ

### Chuyển SVG sang lệnh vẽ ASS

Lệnh vẽ của ASS cho phép bạn tạo hình ngay trong phụ đề, nhưng làm việc với nó không hề dễ chịu. Ai từng thử đưa hình từ Illustrator hay Inkscape vào tệp ASS chắc đều đã vấp phải chuyện này: SVG và ASS mô tả hình dạng theo hai kiểu hoàn toàn khác nhau.

Công cụ này chuyển hình SVG thành lệnh vẽ ASS, để bạn cứ vẽ trong trình chỉnh sửa vector quen tay rồi đưa thẳng thiết kế vào phụ đề. Mọi thứ chạy ngay trong trình duyệt của bạn nên tệp không rời khỏi máy.

**Người đóng góp:** NickCollect, Meow P

**Liên kết:** [Công cụ trực tuyến](https://subs.js.org/svg-to-ass/) · [Mã nguồn](https://github.com/MontageSubs/svg-to-ass)

### Chuyển lệnh vẽ ASS sang SVG

Đôi khi bạn cần mở lại một bản typeset cũ, hoặc sửa nhanh một hình nằm sâu trong tệp phụ đề có sẵn. Thay vì vẽ lại từ đầu, bạn có thể dùng công cụ này để chuyển lệnh vẽ ASS ngược về hình SVG chỉnh sửa được.

Mở kết quả trong trình chỉnh sửa vector bạn thích rồi làm tiếp từ chỗ đang dở. Việc chuyển đổi diễn ra hoàn toàn trong trình duyệt, không phải tải gì lên cả.

**Người đóng góp:** NickCollect

**Liên kết:** [Công cụ trực tuyến](https://subs.js.org/ass-to-svg/) · [Mã nguồn](https://github.com/MontageSubs/ass-to-svg)

### Công cụ rút gọn và nhúng phông cho ASS

Phông chữ góp phần lớn vào cái "chất" của một bản fansub. Nhưng máy người xem chưa chắc có sẵn đúng phông bạn dùng, và thiếu phông là phần typeset công phu có thể hỏng ngay. ASS cho phép nhúng phông, có điều nhúng nguyên cả tệp phông thì phụ đề nặng lên không cần thiết.

Công cụ này cho bạn nhúng phông vào phụ đề và chỉ giữ lại những ký tự thực sự được dùng. Nó còn chuyển được lệnh vẽ ASS thành phông, giúp tệp nhẹ hơn mà hình thức vẫn như ý. Mọi xử lý đều diễn ra trong trình duyệt, tệp phụ đề và phông của bạn không bao giờ bị tải lên máy chủ.

**Người đóng góp:** Meow P, NickCollect, JULIANLEEEEE

**Liên kết:** [Công cụ trực tuyến](https://subs.js.org/ass-subset/) · [Mã nguồn](https://github.com/MontageSubs/ass-subset/)

---

## Còn gì nữa từ MontageSubs

Bạn có thể xem thêm các sản phẩm khác của tụi mình trên [GitHub](https://github.com/orgs/MontageSubs/repositories) và [trang chính thức](https://subs.js.org/), nơi có những công cụ và dự án khác đang làm dở.

Nếu bạn có ý tưởng, bắt gặp lỗi, hay muốn góp tay, chúng mình rất muốn nghe. Tụi mình luôn vui lòng chia sẻ những gì đã học được và cùng làm ra những thứ giúp việc làm phụ đề dễ thở hơn cho mọi người.

**Làm phụ đề vui nhé! ❤️**
