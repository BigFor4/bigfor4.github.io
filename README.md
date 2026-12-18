# Thiệp cưới online — Hải Đăng & Vũ Điệp

Trang tĩnh (HTML/CSS/JS), chạy được trên GitHub Pages, không cần server.

## Link mời khách

```
https://<địa-chỉ-trang>/?vitri=nhatrai&khachmoi=e Khánh
https://<địa-chỉ-trang>/?vitri=nhagai&khachmoi=Chị Vân Anh
```

| Tham số | Ý nghĩa |
|---|---|
| `vitri=nhatrai` | Thiệp nhà trai: Lễ Thành Hôn 14:00 Thứ Hai 18.01.2027, Thôn Trung Hạ, bản đồ nhà trai |
| `vitri=nhagai` | Thiệp nhà gái: Lễ Đón Dâu 13:30 Thứ Hai 18.01.2027, Thôn Cốc Thượng, bản đồ nhà gái |
| `khachmoi=...` | Tên khách hiện ở màn mở đầu ("Trân trọng kính mời …"), trong thiệp và điền sẵn vào form |

Không có `vitri` ⇒ mặc định nhà trai. Không có `khachmoi` ⇒ "Quý Khách".

## Tính năng

- Màn mở đầu phong bì + tên khách đích danh, bấm dấu niêm phong để mở thiệp
- Nội dung, giờ, địa chỉ, bản đồ đổi theo nhà trai / nhà gái (sửa trong `config.js`)
- Lịch tháng có đánh dấu ngày cưới, đếm ngược, nút **Thêm vào lịch** (Google Calendar), **Chỉ đường**
- Google Maps nhúng trực tiếp
- **Xác nhận tham dự + gửi lời chúc** bằng form riêng của thiệp, gửi ngầm sang Google Form; bên nhà trai/nhà gái lấy từ link (xem `HUONG_DAN_GOOGLE_FORM.md`)
- Lời chúc thật từ Google Sheet **chạy dần** ở góc màn hình, làm mới định kỳ và khi quay lại tab; không có lời chúc mẫu (nút 💬 để ẩn/hiện khi có dữ liệu)
- Gửi quà mừng (QR ngân hàng), album ảnh, nhạc nền

## Tạo link cho từng khách

File danh sách gốc để ở `khach-moi/Danh_Sach_Khach_Moi.xlsx` (thư mục này **không** đưa lên git vì có SĐT).

```
py -m pip install openpyxl
py tools/tao_link_khach.py --base https://<địa-chỉ-trang>/
```

Kết quả: `khach-moi/Link_Thiep_Khach_Moi.xlsx`, tách 2 sheet **Nhà trai** / **Nhà gái**, mỗi khách 1 link.
Khách trong sheet "Nhà gái" (cột *Bên mời* = Nhà gái) ra thiệp nhà gái, còn lại ra thiệp nhà trai.
Muốn sửa cách xưng hô thì sửa cột *Tên trên thiệp* rồi chạy `py tools/tao_link_khach.py --tu-file-link --base ...`.

## Chạy thử trên máy

```
py -m http.server 5173
```

Mở <http://127.0.0.1:5173/?vitri=nhagai&khachmoi=e%20Khánh>.

## Cấu trúc

```
index.html      trang thiệp
config.js       TOÀN BỘ nội dung: tên, giờ, địa chỉ, toạ độ bản đồ, Google Form
app.js          đọc URL, điền nội dung, lịch, đếm ngược, gửi lời chúc sang Google Form, làm mới lời chúc
google-data.js  kiểm tra link Google và đọc CSV tên/lời chúc
app.css         giao diện các phần mới
js.js, *.css    hiệu ứng/giao diện cũ
tools/          script tạo link khách mời
docs/           ảnh thiệp giấy nhà trai / nhà gái (để đối chiếu nội dung)
```

## Trang trí và khung ảnh

Khăn lụa ở các dải phân cách dùng SVG chung `silk-band-art` trong `index.html`, đổi màu bằng các biến `--c-*` trong `theme.css`. Hoa lá dùng hai bộ PNG nền trong ở `source/florals/`: xanh kem cho nhà trai, đỏ burgundy cho nhà gái; tự chọn theo `data-vitri`. Hoa và ảnh cùng nằm trong `.portrait-frame`, neo vào góc bo dưới trái của cô dâu và trên trái của chú rể, cùng xoay khi rê chuột. Ảnh bìa có khung bo mềm và tên đặt bên dưới, không chèn trang trí lên ảnh. Khung ảnh lời mời và album có các góc bo xen kẽ.

Tài sản hoa được tạo bằng công cụ imagegen tích hợp. Prompt và nguồn ảnh được ghi trong `source/florals/README.md`. Các hiệu ứng tôn trọng chế độ giảm chuyển động của thiết bị.
