# Google Form và lời chúc thật

Thiệp nhúng Google Form trực tiếp. Câu hỏi, thứ tự, lựa chọn, trường bắt buộc và lời xác nhận gửi đều do Google quản lý. Khi sửa và lưu form trên Google, khách tải lại thiệp sẽ thấy nội dung mới, không phải chép câu hỏi hoặc `entry.xxx` vào HTML.

Lời chúc nổi chỉ đọc tên và nội dung từ một tab Google Sheet riêng được công bố CSV. Không có dữ liệu mẫu hoặc chế độ gửi giả. Lời chúc sửa/xóa trong Sheet sẽ được thay thế sau lần đọc thành công tiếp theo. Trang kiểm tra khoảng 60 giây một lần khi đang mở, đồng thời kiểm tra khi quay lại tab hoặc có mạng trở lại. Google có thể cập nhật bản công bố chậm vài phút.

## 1. Tạo Google Form mới

Tại [Google Forms](https://forms.google.com), tạo form **Lời chúc & xác nhận tham dự — Hải Đăng và Vũ Điệp**.

Gợi ý câu hỏi ban đầu (có thể thay đổi trực tiếp trên Google sau này):

| Câu hỏi | Loại | Bắt buộc |
|---|---|---|
| Tên | Câu trả lời ngắn | Có |
| Lời chúc | Đoạn | Có |
| Bạn sẽ tham dự chứ? | Trắc nghiệm: Có, tôi sẽ tham dự / Xin lỗi, tôi bận mất rồi | Có |
| Số người tham dự (tính cả bạn) | Danh sách thả xuống: 0–5 | Có |
| Bạn là khách của | Trắc nghiệm: Nhà trai / Nhà gái | Có |

Không thu email và không giới hạn một lần trả lời nếu muốn khách gửi mà không đăng nhập. Lời xác nhận gợi ý: **Cảm ơn bạn đã gửi lời chúc! Hẹn gặp bạn trong ngày vui của chúng mình ❤**.

Công bố form cho người có đường liên kết và sao chép link **dành cho người trả lời**, dạng `https://docs.google.com/forms/d/e/.../viewform`. Link rút gọn `forms.gle` cần được mở để lấy link đầy đủ. Link `/edit` chỉ dành cho chủ form, không dùng để nhúng.

## 2. Liên kết Sheet và tách dữ liệu công khai

Trong **Câu trả lời → Liên kết với Trang tính**, tạo bảng tính lưu các câu trả lời. Giữ bảng trả lời gốc ở chế độ riêng tư.

Trong cùng bảng tính, tạo tab **LoiChuc** có đúng hai cột công khai: **Tên** và **Lời chúc**. Nếu thứ tự câu hỏi đúng như trên, tab phản hồi gốc có A là thời gian, B là tên, C là lời chúc. Đặt ở A1 của tab LoiChuc:

```text
={"Tên"\"Lời chúc";FILTER('Câu trả lời biểu mẫu 1'!B2:C;'Câu trả lời biểu mẫu 1'!C2:C<>"")}
```

Công thức trên dùng dấu phân cách vùng Việt Nam. Nếu bảng dùng vùng Hoa Kỳ, dùng:

```text
={"Tên","Lời chúc";FILTER('Form Responses 1'!B2:C,'Form Responses 1'!C2:C<>"")}
```

Đổi tên tab phản hồi trong công thức theo tên thực tế. Khi chưa có câu trả lời, FILTER có thể hiện #N/A; hai tiêu đề vẫn ở hàng đầu và thiệp không tạo lời chúc giả. Khi bạn thay đổi vị trí cột trong Sheet, cập nhật công thức để tab công khai tiếp tục lấy đúng tên và lời chúc. Việc sửa câu hỏi của form nhúng không cần đổi HTML.

Vào **Tệp → Chia sẻ → Công bố lên web**, chọn **riêng tab LoiChuc**, định dạng **CSV**, bật tự công bố lại khi có thay đổi. Không công bố toàn bộ workbook hay tab chứa thông tin tham dự. Link có dạng:

```text
https://docs.google.com/spreadsheets/d/e/.../pub?gid=...&single=true&output=csv
```

## 3. Nối vào thiệp

Trong `config.js`:

```js
googleForm: {
  url: "LINK_VIEWFORM_THẬT",
  height: 1100,
  prefill: { ten: "", ben: "" },
},
wishesCsvUrl: "LINK_CSV_TAB_LOICHUC_THẬT",
wishesColumns: { ten: "Tên", loiChuc: "Lời chúc" },
wishesRefreshMs: 60000,
```

`height` điều chỉnh chiều cao khung Google, không thay đổi câu hỏi. Nút mở tab mới luôn có sẵn khi đã cấu hình form để khách dùng nếu iframe không hiển thị.

Điền sẵn tên khách và nhà trai/gái là tùy chọn: lấy link điền sẵn từ Google để xác định `entry.xxx` của hai câu hỏi tương ứng rồi điền vào `prefill`. Nếu xóa và tạo lại hai câu hỏi này, cần cập nhật ID. Mọi câu hỏi khác và lựa chọn đều do Google hiển thị trực tiếp.

## 4. Kiểm tra thực tế

1. Mở thiệp ở cả `?vitri=nhatrai` và `?vitri=nhagai`; mở biểu mẫu.
2. Gửi một lời chúc thử, xem xác nhận **bên trong Google Form** và kiểm tra hàng mới trong Sheet gốc.
3. Đợi bản CSV cập nhật rồi quay lại thiệp. Lời chúc phải hiện đúng tên và nội dung.
4. Sửa hoặc xóa lời chúc trong Sheet gốc; sau khi tab công bố cập nhật, thiệp phải phản ánh dữ liệu mới.
5. Đổi nhãn câu hỏi trên Google Form và tải lại thiệp; câu hỏi mới phải xuất hiện trong iframe.

Trang không suy luận gửi thành công từ sự kiện iframe tải lại, không chèn lời chúc lạc quan vào trình duyệt và không báo đã lưu khi thiếu kết nối Google.

## Kiểm tra mã

```bash
node --test tests/google-data.test.cjs
node --check app.js
node --check google-data.js
```

Tài liệu Google: [Nhúng và công bố tệp](https://support.google.com/docs/answer/183965), [Công bố và chia sẻ form](https://support.google.com/docs/answer/2839588).
