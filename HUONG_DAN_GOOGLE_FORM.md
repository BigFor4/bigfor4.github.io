# Lưu lời chúc + xác nhận tham dự vào Google Forms (miễn phí)

Trang thiệp gửi thẳng câu trả lời vào Google Form, câu trả lời tự đổ về Google Sheet.
Lời chúc chạy dần trên thiệp được đọc lại từ Sheet đó (dạng CSV công khai). Không cần server.

## 1. Tạo Google Form

Vào <https://forms.google.com> → Biểu mẫu trống, tạo **đúng 5 câu hỏi theo thứ tự**, tất cả là
**"Câu trả lời ngắn"** (riêng *Lời chúc* chọn **"Đoạn"**). Không dùng trắc nghiệm, vì Google sẽ từ chối
giá trị không khớp lựa chọn.

| # | Tiêu đề câu hỏi | Thiệp gửi lên |
|---|---|---|
| 1 | `Tên` | tên khách |
| 2 | `Bên` | Nhà trai / Nhà gái |
| 3 | `Xác nhận` | Có đi / Không đi |
| 4 | `Số người` | 0–5 |
| 5 | `Lời chúc` | nội dung lời chúc |

Trong **Cài đặt → Câu trả lời**: TẮT "Thu thập địa chỉ email" và TẮT "Giới hạn 1 câu trả lời"
(nếu bật, khách phải đăng nhập Google thì mới gửi được).

## 2. Lấy mã `entry.xxx` của từng câu hỏi

1. Bấm ⋮ (góc trên bên phải) → **Nhận đường liên kết điền sẵn**.
2. Điền lần lượt `a`, `b`, `c`, `d`, `e` vào 5 câu → **Nhận đường liên kết** → **Sao chép**.
3. Link có dạng:
   `https://docs.google.com/forms/d/e/1FAIpQL.../viewform?usp=pp_url&entry.111=a&entry.222=b&entry.333=c&entry.444=d&entry.555=e`
4. Mở `config.js`, điền:

```js
googleForm: {
  formAction: "https://docs.google.com/forms/d/e/1FAIpQL.../formResponse", // đổi viewform -> formResponse, bỏ phần ?...
  fields: {
    ten: "entry.111",     // ứng với a
    ben: "entry.222",     // b
    thamDu: "entry.333",  // c
    soNguoi: "entry.444", // d
    loiChuc: "entry.555", // e
  },
},
```

## 3. Cho lời chúc hiện lên thiệp

1. Trong form → tab **Câu trả lời** → **Liên kết với Trang tính** → Tạo bảng tính mới.
2. Trong bảng tính, thêm 1 trang mới tên `LoiChuc`, ô **A1** gõ:

   ```
   =QUERY('Câu trả lời biểu mẫu 1'!A:F; "select B, F where F is not null"; 1)
   ```

   (Nếu báo lỗi công thức thì thay `;` bằng `,`. Cột B = Tên, cột F = Lời chúc.)
   Làm vậy để **chỉ công khai tên + lời chúc**, không lộ ai đi/không đi, số người.
3. **Tệp → Chia sẻ → Công bố lên web** → chọn trang **LoiChuc** + định dạng **CSV (.csv)** → Công bố → sao chép link.
4. Dán vào `config.js`:

   ```js
   wishesCsvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-.../pub?gid=...&single=true&output=csv",
   ```

Lưu ý: Google cập nhật bản công bố chậm khoảng vài phút, nên lời chúc mới có thể chưa hiện ngay với
người khác (người vừa gửi thì thấy ngay trên máy họ). Khi chưa điền `wishesCsvUrl`, thiệp hiện các lời chúc mẫu trong `loiChucMau`.

## 4. Xem ai xác nhận đi

Mở trang `Câu trả lời biểu mẫu 1` trong Sheet: có đủ Tên, Bên, Xác nhận, Số người, Lời chúc.
Có thể lọc theo cột *Bên* để tách khách nhà trai / nhà gái.
