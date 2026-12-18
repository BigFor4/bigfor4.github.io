# Google Form và lời chúc thật

Khách điền form **của thiệp** (giao diện riêng, đúng màu nhà trai/nhà gái). Khi bấm **Gửi lời chúc**, thiệp gửi ngầm câu trả lời sang Google Form, nên khách không thấy giao diện Google. Câu trả lời vào bảng tính nối với form.

Lời chúc nổi đọc tên và nội dung từ tab **LoiChuc** được công bố CSV. Lời chúc khách vừa gửi hiện ngay trên máy của họ; khách khác thấy sau khi Google cập nhật bản CSV (thường vài phút). Trang đọc lại CSV khoảng 60 giây một lần.

**Lưu ý quan trọng:** vì gửi ngầm, thiệp không đọc được phản hồi của Google. Nếu sửa câu hỏi hoặc lựa chọn trên Google Form mà không sửa thiệp theo, Google sẽ từ chối câu trả lời mà thiệp vẫn báo "Cảm ơn". Sau mỗi lần sửa form, hãy gửi thử một lần và xem Sheet.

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

Công bố form cho người có đường liên kết và sao chép link **dành cho người trả lời**, dạng `https://docs.google.com/forms/d/e/.../viewform`. Link rút gọn `forms.gle` cần được mở để lấy link đầy đủ. Link `/edit` chỉ dành cho chủ form.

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

Đổi tên tab phản hồi trong công thức theo tên thực tế. Khi chưa có câu trả lời, FILTER có thể hiện #N/A; hai tiêu đề vẫn ở hàng đầu và thiệp không tạo lời chúc giả. Khi bạn thay đổi vị trí cột trong Sheet, cập nhật công thức để tab công khai tiếp tục lấy đúng tên và lời chúc.

Vào **Tệp → Chia sẻ → Công bố lên web**, chọn **riêng tab LoiChuc**, định dạng **CSV**, bật tự công bố lại khi có thay đổi. Không công bố toàn bộ workbook hay tab chứa thông tin tham dự. Link có dạng:

```text
https://docs.google.com/spreadsheets/d/e/.../pub?gid=...&single=true&output=csv
```

## 3. Nối vào thiệp

Mở link form (`/viewform`), chạy trong Console `FB_PUBLIC_LOAD_DATA_[1][1].map(q=>[q[1], q[4][0][0]])` để lấy mã từng câu (hoặc dùng "Lấy đường liên kết điền sẵn"). Điền vào `config.js`:

```js
googleForm: {
  url: "https://docs.google.com/forms/d/e/.../viewform",
  fields: {
    ten: "entry.…",
    loiChuc: "entry.…",
    thamDu: "entry.…",  // lựa chọn: "Có, tôi sẽ tham dự" | "Xin lỗi, tôi bận mất rồi"
    soNguoi: "entry.…", // lựa chọn: "0".."5" (không đi thì gửi "0")
    ben: "entry.…",     // lựa chọn: "Nhà trai" | "Nhà gái"
  },
},
wishesCsvUrl: "LINK_CSV_TAB_LOICHUC",
```

Các lựa chọn trong `index.html` (`#rsvpForm`) phải trùng từng chữ với lựa chọn trên Google Form.

## 4. Kiểm tra thực tế

1. Mở thiệp ở cả `?vitri=nhatrai` và `?vitri=nhagai`.
2. Gửi một lời chúc thử từ form của thiệp và kiểm tra hàng mới trong Sheet gốc (rồi xoá hàng thử).
3. Đợi bản CSV cập nhật rồi quay lại thiệp. Lời chúc phải hiện đúng tên và nội dung.
4. Sửa hoặc xóa lời chúc trong Sheet gốc; sau khi tab công bố cập nhật, thiệp phải phản ánh dữ liệu mới.
5. Câu "Bạn là khách của" không hiện trong thiệp: thiệp tự gửi "Nhà trai" hoặc "Nhà gái" theo `?vitri=` của link (không có thì là Nhà trai).


## Kiểm tra mã

```bash
node --test tests/google-data.test.cjs
node --check app.js
node --check google-data.js
```

Tài liệu Google: [Nhúng và công bố tệp](https://support.google.com/docs/answer/183965), [Công bố và chia sẻ form](https://support.google.com/docs/answer/2839588).
