/*
 * CẤU HÌNH THIỆP CƯỚI — sửa nội dung ở file này, không cần đụng vào HTML.
 *
 * Link mời khách:
 *   index.html?vitri=nhatrai&khachmoi=e Khánh
 *   index.html?vitri=nhagai&khachmoi=Chị Vân Anh
 * - vitri   : nhatrai | nhagai   (không có => mặc định nhà trai)
 * - khachmoi: tên hiện trên thiệp (không có => "Quý Khách")
 */
window.WEDDING = {
  chuRe: "Hải Đăng",
  coDau: "Vũ Điệp",

  // Tiệc chung của hai bên (theo thiệp in)
  tiec: {
    ten: "Tiệc cưới",
    gio: "17:00",
    thu: "Chủ Nhật",
    ngay: "2027-01-17",
    amLich: "Tức ngày 10 tháng 12 năm Bính Ngọ",
  },

  // Ông bà hai bên (hiện ở cuối phần thông tin)
  giaDinh: {
    nhatrai: {
      tieuDe: "Nhà Trai",
      ong: "Nguyễn Văn Hải",
      ba: "Trịnh Thị Thanh",
      con: "Chú rể: Nguyễn Hải Đăng",
      diaChi: "Thôn Trung Hạ - Xã Quảng Bị - TP Hà Nội",
    },
    nhagai: {
      tieuDe: "Nhà Gái",
      ong: "Vũ Văn Thọ",
      ba: "Nguyễn Thị Nga",
      con: "Cô dâu: Vũ Thị Điệp",
      diaChi: "Thôn Cốc Thượng - Xã Quảng Bị - TP Hà Nội",
    },
  },

  // Nội dung riêng cho từng bên — chọn theo ?vitri=
  ben: {
    nhatrai: {
      tenBen: "Nhà Trai",
      noiToChuc: "Gia Đình Nhà Trai",
      diaChi: "Thôn Trung Hạ - Xã Quảng Bị - TP Hà Nội",
      le: {
        ten: "Lễ Thành Hôn",
        gio: "14:00",
        thu: "Thứ Hai",
        ngay: "2027-01-18",
        amLich: "Tức ngày 11 tháng 12 năm Bính Ngọ",
      },
      map: {
        lat: 20.846441806582682,
        lng: 105.73688689545149,
        link: "https://www.google.com/maps/search/?api=1&query=20.846441806582682,105.73688689545149",
      },
    },
    nhagai: {
      tenBen: "Nhà Gái",
      noiToChuc: "Gia Đình Nhà Gái",
      diaChi: "Thôn Cốc Thượng - Xã Quảng Bị - TP Hà Nội",
      le: {
        ten: "Lễ Đón Dâu",
        gio: "13:30",
        thu: "Thứ Hai",
        ngay: "2027-01-18",
        amLich: "Tức ngày 11 tháng 12 năm Bính Ngọ",
      },
      map: {
        lat: 20.8575486,
        lng: 105.7410502,
        link: "https://maps.app.goo.gl/TttVWhLXfsCuYkpL6",
      },
    },
  },

  /*
   * QUÀ MỪNG — modal chỉ hiện 1 ảnh QR của đúng bên trong link.
   * Thay ảnh anh/1.png, anh/2.png bằng ảnh QR thật (hoặc đổi đường dẫn bên dưới).
   */
  qua: {
    nhatrai: {
      tieuDe: "Mừng cưới chú rể",
      anh: "./anh/1.png",
      nganHang: "Ngân hàng: (điền tên ngân hàng)",
      chuTaiKhoan: "NGUYEN HAI DANG",
      soTaiKhoan: "107877815585",
    },
    nhagai: {
      tieuDe: "Mừng cưới cô dâu",
      anh: "./anh/2.png",
      nganHang: "Ngân hàng: (điền tên ngân hàng)",
      chuTaiKhoan: "VU THI DIEP",
      soTaiKhoan: "3624205122197",
    },
  },

  /*
   * GOOGLE FORMS — lưu xác nhận tham dự + lời chúc (miễn phí, không cần host).
   * Xem HUONG_DAN_GOOGLE_FORM.md để lấy các giá trị dưới đây.
   * Để trống formAction => form vẫn chạy thử nhưng KHÔNG lưu đi đâu cả.
   */
  googleForm: {
    formAction: "", // https://docs.google.com/forms/d/e/XXXX/formResponse
    fields: {
      ten: "", //      entry.xxxxxxx  — Tên khách
      ben: "", //      entry.xxxxxxx  — Khách nhà trai / nhà gái
      thamDu: "", //   entry.xxxxxxx  — Có đi / Không đi
      soNguoi: "", //  entry.xxxxxxx  — Số người
      loiChuc: "", //  entry.xxxxxxx  — Lời chúc
    },
  },

  // Link CSV của Google Sheet chứa câu trả lời (File > Chia sẻ > Công bố lên web > CSV).
  // Dùng để hiện lời chúc của mọi người chạy dần trên thiệp.
  wishesCsvUrl: "",

  // Lời chúc mẫu: hiện khi chưa cấu hình CSV (hoặc tải lỗi) và gợi ý khi bấm 💡
  loiChucMau: [
    { ten: "Gia đình", loiChuc: "Chúc hai con trăm năm hạnh phúc, đầu bạc răng long!" },
    { ten: "Bạn bè", loiChuc: "Chúc hai bạn mãi yêu thương nhau như ngày đầu ❤" },
    { ten: "Đồng nghiệp", loiChuc: "Chúc mừng hạnh phúc, sớm có quý tử nhé!" },
    { ten: "Hàng xóm", loiChuc: "Chúc cô dâu chú rể trăm năm hạnh phúc 🥰" },
    { ten: "Bạn cấp 3", loiChuc: "Chúc mừng hạnh phúc 2 vợ chồng nhé 💚" },
  ],

  goiYLoiChuc: [
    "Chúc hai bạn trăm năm hạnh phúc, sớm có tin vui nhé!",
    "Chúc mừng hạnh phúc! Mãi yêu thương và luôn bên nhau nhé ❤",
    "Chúc cô dâu chú rể bách niên giai lão, sắt son trọn đời!",
    "Chúc hai bạn xây dựng một tổ ấm thật ngọt ngào và bình yên.",
  ],
};
