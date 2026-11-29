# Hướng dẫn dùng trình chỉnh sửa phụ đề

Sau khi dịch xong, bạn có thể mở trình chỉnh sửa phụ đề tích hợp để đọc kết quả từng dòng, sửa chỗ nào nghe chưa ổn và chỉnh vị trí hiện của mỗi dòng trên màn hình. Khi trang đã tải xong, nó chạy được cả khi ngoại tuyến: việc chỉnh sửa diễn ra trong trình duyệt của bạn, và những gì bạn gõ trong trình chỉnh sửa không được gửi đi đâu cả.

Hướng dẫn này đi qua từng phần của trình chỉnh sửa, gồm phím tắt và một vài việc nó không làm.

## Mở trình chỉnh sửa

Chọn **Xem trước và chỉnh sửa** trên một tệp đã dịch xong. Trình chỉnh sửa mở trong một cửa sổ nằm trên trang. Dùng **Phóng to** nếu bạn cần thêm chỗ; cửa sổ nhớ kích thước của nó trong suốt lượt truy cập. **Đóng** sẽ tắt nó, và nếu có thay đổi chưa áp dụng, bạn sẽ được hỏi xác nhận trước.

Các chỉnh sửa của bạn chỉ vào bản tải xuống khi bạn chọn **Áp dụng thay đổi**. Nút này bị vô hiệu cho đến khi có gì đó thay đổi. Sau khi áp dụng, các tab **Bản gốc** và **Bản dịch** được làm mới, và ghi chú "Đã chỉnh sửa" cạnh nút cho biết lần áp dụng gần nhất.

## Các tab trong nháy mắt

Các tab dọc phía trên cửa sổ là **Trình chỉnh sửa**, **Bảng thuật ngữ**, **Bối cảnh**, **Bản gốc**, **Bản dịch** và **Đối chiếu**. Trình chỉnh sửa là nơi làm phần lớn công việc. Các tab còn lại được nói ở những phần riêng bên dưới.

## Đọc tab Trình chỉnh sửa

Mỗi dòng phụ đề là một thẻ. Phần đầu mỗi thẻ cho biết số dòng và thời gian, ví dụ `#12 · 00:01:02,345 → 00:01:04,100`. Bên dưới là văn bản gốc, chỉ đọc, và bản dịch, bạn sửa được. Dòng chưa có bản dịch hiện chữ gợi ý **Thiếu bản dịch**.

Các thẻ được gom thành từng cảnh, với đường phân cách ghi **Cảnh 1**, **Cảnh 2**, v.v. Đây chính là các nhóm cảnh mà trình dịch dùng để giữ ngữ cảnh lại với nhau, nên chúng là chỉ dẫn tốt cho chỗ một cuộc hội thoại kết thúc và cuộc tiếp theo bắt đầu.

Để sửa, bấm vào phần bản dịch và gõ. Dán vào luôn chèn văn bản thuần. Nhấn Enter để xuống dòng, nhấn Esc hoặc Ctrl+Enter để kết thúc. Nếu bạn đến một thẻ bằng phím Tab, nhấn Enter để bắt đầu sửa.

## Làm nổi bật và dấu hiệu

Một dải màu chạy dọc cạnh đầu của mỗi thẻ, và vài dấu hiệu khác cho bạn biết chuyện gì đang xảy ra:

- **Dải màu nhấn:** bạn đã sửa dòng này kể từ khi bản dịch được tạo.
- **Dải đỏ và nền đỏ nhạt:** dòng thiếu bản dịch, hoặc văn bản gốc có thể còn sót trong đó.
- **Dải cam và nền cam nhạt:** dòng quá dài, hoặc tốc độ đọc quá nhanh. Ở một số bố cục song ngữ, cảnh báo dòng dài dùng nền nhạt hơn.
- **Nền nhạt với phần khớp được đánh dấu:** dòng khớp với tìm kiếm của bạn. Kết quả khớp hiện tại có nền đậm hơn và dải màu nhấn.
- **Viền nét đứt:** dòng đang được chọn để đổi hàng loạt.
- **Thanh dấu mảnh cạnh danh sách:** bản đồ của cả tệp. Các dấu cho thấy kết quả tìm kiếm và những loại vấn đề bạn đã bật, và bấm vào một dấu sẽ nhảy đến dòng đó.

Màu đỏ và cam chỉ xuất hiện cho những loại vấn đề bạn đã bật, như nói ngay sau đây.

## Kiểm tra vấn đề

Khi trình chỉnh sửa tìm thấy vấn đề, một hàng nút xuất hiện phía trên danh sách, mỗi nút kèm số lượng: **Thiếu bản dịch**, **Có thể còn sót văn bản gốc**, **Dòng quá dài** và **Tốc độ đọc (CPS)**. CPS là số ký tự mỗi giây, nên số càng cao thì người xem càng ít thời gian đọc. Ngưỡng phụ thuộc vào ngôn ngữ đích.

Bấm một nút để làm nổi bật những dòng đó và hiện số dòng dưới dạng các chip nhỏ, bấm vào để nhảy đến từng dòng. Bấm lần nữa để tắt. Các chỉnh sửa được kiểm tra lại khi bạn gõ, nên một dòng hết bị đánh dấu ngay khi bạn sửa xong. Nếu **Chỉ hiện kết quả khớp** đang bật và ô tìm kiếm trống, bật một loại vấn đề sẽ thu danh sách chỉ còn những dòng đó.

## Tìm kiếm

Ô tìm kiếm tìm trong cả văn bản gốc lẫn bản dịch, không phân biệt hoa thường. Cạnh ô, một mũi tên mở **Thêm công cụ tìm kiếm**: số kết quả khớp (như 3/12), **Chỉ hiện kết quả khớp**, **Kết quả trước** và **Kết quả tiếp theo**, **Hoàn tác** và **Làm lại**, cùng **Tìm và thay thế**.

Bạn có thể tìm theo ba cách:

- **Văn bản:** gõ một từ hay cụm từ bất kỳ. Các kết quả khớp được đánh dấu bên trong thẻ.
- **Thời gian:** gõ mốc thời gian như `01:02:03`, `1:02` hay `90s`, hoặc một khoảng như `00:10-00:20`. Bạn sẽ đến dòng đang hiện vào lúc đó, hoặc dòng gần nhất.
- **Số dòng:** gõ `#42` để tìm dòng 42.

Khi **Chỉ hiện kết quả khớp** tắt, mọi dòng vẫn nằm yên chỗ, các kết quả khớp được làm nổi bật, và danh sách cuộn đến kết quả đầu tiên. Bật lên thì danh sách thu lại chỉ còn các dòng khớp. Đây là cách dễ nhất để xử lý một mẫu lặp, ví dụ mọi dòng có nốt nhạc. Lựa chọn này được nhớ đến khi bạn tải lại trang.

Dùng **Kết quả tiếp theo** và **Kết quả trước**, hoặc các phím tắt bên dưới, để lần lượt đi qua kết quả.

## Tìm và thay thế

Chọn **Tìm và thay thế** hoặc nhấn Ctrl+H để hiện hàng thứ hai có ô **Thay bằng**. **Thay thế** đổi kết quả khớp hiện tại, còn **Thay thế tất cả** đổi mọi kết quả khớp.

Thay thế chỉ chạm vào bản dịch, không bao giờ vào văn bản gốc, và cần đúng văn bản bạn đã gõ, kể cả hoa thường. Sau mỗi lần chạy, một thông báo ngắn cho biết bao nhiêu dòng đã đổi và bao nhiêu dòng bị bỏ qua vì kết quả khớp nằm trong văn bản gốc. Một lần thay thế trọn vẹn được tính là một bước khi hoàn tác.

## Hoàn tác và làm lại

**Hoàn tác** và **Làm lại** đi qua các chỉnh sửa, lần thay thế và thay đổi vị trí của bạn. Mọi thứ bạn gõ trong một thẻ ở một phiên sửa được tính là một bước. Lịch sử tồn tại đến khi bạn đóng trình chỉnh sửa, và không bao gồm thay đổi ở các tab Bối cảnh và Bảng thuật ngữ.

## Phím tắt

Trên macOS, dùng Cmd thay cho Ctrl. Các phím tắt hoạt động ở tab Trình chỉnh sửa khi trình chỉnh sửa là cửa sổ trên cùng.

| Phím tắt | Tác dụng |
| --- | --- |
| Ctrl+F | Đưa con trỏ vào ô tìm kiếm |
| Ctrl+H | Mở Tìm và thay thế |
| Enter hoặc ↓ trong ô tìm kiếm | Đến kết quả tiếp theo |
| Shift+Enter hoặc ↑ trong ô tìm kiếm | Đến kết quả trước |
| Ctrl+Z | Hoàn tác |
| Ctrl+Y hoặc Ctrl+Shift+Z | Làm lại |
| Enter trên thẻ đang được chọn | Bắt đầu sửa |
| Enter khi đang sửa | Xuống dòng |
| Esc hoặc Ctrl+Enter khi đang sửa | Kết thúc sửa |
| Shift+bấm vào một thẻ | Chọn một dải dòng |
| Esc | Đóng hàng thay thế, hoặc đóng cửa sổ nếu hàng đó đã đóng |

Khi con trỏ đang ở trong ô tìm kiếm hay ô thay thế, Ctrl+Z và Ctrl+Y tác động lên văn bản trong ô đó chứ không phải các chỉnh sửa phụ đề của bạn.

## Chọn nhiều dòng

Bấm vào phần trống của một thẻ, xa văn bản, để chọn nó. Bấm lần nữa để bỏ chọn. Giữ Shift và bấm vào thẻ khác để chọn mọi dòng ở giữa hai thẻ. Các dòng bị khóa sẽ được bỏ qua.

Việc chọn đi theo những gì danh sách đang hiển thị. Nếu bạn tìm kiếm khi **Chỉ hiện kết quả khớp** bật, bạn có thể chọn kết quả khớp đầu và cuối để lấy mọi dòng khớp một lượt.

Chọn hàng loạt dùng để đổi vị trí nhiều dòng cùng lúc. Xem phần tiếp theo.

## Đổi vị trí phụ đề

Mỗi thẻ có một biểu tượng vị trí nhỏ ở phía cuối phần đầu thẻ. Nó được làm nổi bật khi dòng khác với vị trí mặc định. Bấm vào, một cửa sổ tên **Vị trí phụ đề** mở ra với lưới chín vị trí, từ trên cùng bên trái đến dưới cùng bên phải. Chọn một ô và dòng sẽ chuyển chỗ.

Để chuyển nhiều dòng cùng nhau, hãy chọn chúng trước như đã nói ở trên, rồi bấm biểu tượng vị trí trên một dòng đã chọn bất kỳ. Khi đó cửa sổ có tiêu đề là số dòng, và lựa chọn của bạn áp dụng cho tất cả. Bài hát và chữ trên màn hình là những lý do thường gặp để làm vậy.

Vị trí được ghi vào tệp dưới dạng căn lề ASS, thiết lập cue của WebVTT hoặc thẻ SRT. Trình phát tôn trọng chúng đến đâu thì tùy, SRT nói riêng càng thế.

## Dòng ghi nguồn "Ủng hộ dự án"

Nếu **Ủng hộ dự án** đang bật, một dòng ghi nguồn ngắn được thêm sau dòng phụ đề cuối cùng, hiện trong vài giây. Trong trình chỉnh sửa, nó xuất hiện như thẻ cuối cùng, mang nhãn **Giữ bản gốc**. Nó không sửa hay di chuyển được, và không thuộc bản dịch. Nó được sinh ra từ một thiết lập chứ không phải từ phụ đề của bạn.

Để bỏ nó, hãy đóng trình chỉnh sửa, mở **Kết quả** trong trình dịch, mở rộng **Tùy chọn khác** và tắt **Ủng hộ dự án**. Lần sau mở trình chỉnh sửa, thẻ đó sẽ biến mất. Nó được bật mặc định vì đó là một trong những cách mọi người biết đến công cụ. [Cách đóng góp](../contribute/vi.md#support-this-project) giải thích ý tưởng này, và vì sao chúng mình sẽ rất cảm kích nếu bạn để nó bật.

## Bối cảnh và Bảng thuật ngữ

Hai tab này chứa cùng những thiết lập bạn có thể đặt trước khi dịch. **Bảng thuật ngữ** là danh sách các thuật ngữ kèm bản dịch bạn muốn cho mỗi từ. **Bối cảnh** là ghi chú nền ngắn, có bộ đếm ký tự, giúp công cụ dịch hiểu câu chuyện. **Nhập từ lịch sử** sao chép ghi chú từ một lượt dịch trước. Một số công cụ dịch không hỗ trợ bối cảnh, và khi đó tab bị khóa.

Chọn **Áp dụng thay đổi** để lưu chúng. Chúng có hiệu lực vào lần tệp này được dịch tiếp theo, và không làm thay đổi những dòng bạn đang thấy.

## Bản gốc, Bản dịch và Đối chiếu

**Bản gốc** hiện tệp phụ đề nguồn dưới dạng văn bản, còn **Bản dịch** hiện tệp đã dịch đúng như lúc nó được tải xuống. Cả hai đều có nút **Tải xuống**. Tab Bản dịch chỉ thay đổi sau khi bạn chọn **Áp dụng thay đổi**.

**Đối chiếu** đặt hai tệp cạnh nhau, căn từng dòng, với tên ngôn ngữ ở phía dưới. Việc cuộn ngang được liên kết giữa hai bên. Nó chỉ đọc, nên hợp nhất để kiểm tra lần cuối trên tệp thật.

## Hạn chế

- Không sửa được văn bản gốc. Chỉ bản dịch mới sửa được.
- Dòng ghi nguồn bị khóa, như đã nói ở trên.
- Với bố cục **Tách riêng**, lưới vị trí chỉ đưa ra các vị trí cho bản dịch, là hàng của chính nó và hàng giữa. Vùng của ngôn ngữ còn lại là cố định, nên bạn không đổi được vị trí của ngôn ngữ kia. Tách riêng cũng chỉ áp dụng cho đầu ra song ngữ, và SRT sẽ quay về xếp chồng.
- Lịch sử hoàn tác mất khi bạn đóng trình chỉnh sửa, và thay đổi ở Bối cảnh và Bảng thuật ngữ không nằm trong đó.
- Tìm theo thời gian hay số dòng sẽ chọn dòng, nhưng không làm nổi bật văn bản.

## Ngôn ngữ viết từ phải sang trái

Với các ngôn ngữ giao diện viết từ phải sang trái, cả trình chỉnh sửa được lật gương. Các tab, công cụ tìm kiếm, dải màu trên mỗi thẻ và biểu tượng vị trí đều đổi bên, và biểu tượng hoàn tác, làm lại đảo chiều. Đó là lý do hướng dẫn này nói về phần đầu và phần cuối của mọi thứ thay vì trái và phải. Chữ phụ đề trong mỗi thẻ theo hướng của chính ngôn ngữ của nó.

## Báo vấn đề

Liên kết **Hướng dẫn sử dụng** ở cuối cửa sổ trình chỉnh sửa dẫn bạn đến trang này. Nếu có gì trong trình chỉnh sửa không hoạt động như mô tả ở đây, chúng mình muốn nghe, và [Phản hồi và góp ý](../feedback/vi.md) hướng dẫn cách gửi báo cáo.

Sẽ rất hữu ích nếu bạn kèm số dòng (như `#12`), việc bạn vừa làm ngay trước đó và số phiên bản hiển thị ở cuối trang. Về mặt tiếp cận và bàn phím của trình chỉnh sửa, xem [Tuyên bố về khả năng tiếp cận](../accessibility/vi.md).
