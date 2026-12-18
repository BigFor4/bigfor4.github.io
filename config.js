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
      nganHang: "Ngân hàng: Vietcombank",
      chuTaiKhoan: "NGUYEN HAI DANG",
      soTaiKhoan: "9357708201",
    },
    nhagai: {
      tieuDe: "Mừng cưới cô dâu",
      anh: "./anh/2.png",
      nganHang: "Ngân hàng: Vietcombank",
      chuTaiKhoan: "VU THI DIEP",
      soTaiKhoan: "3624205122197",
    },
  },

  /* Google hosts the questions and confirms saving. No local demo responses.
   * Filled after creating the Google Form and published LoiChuc tab.
   * See HUONG_DAN_GOOGLE_FORM.md.
   */
  googleForm: {
    url: "https://docs.google.com/forms/d/e/1FAIpQLScvqeZOxVHFrbrx34i3iABh0MufrhCshulGh7nS8IJhiiPtAg/viewform", // Published Google Forms responder link, ending in /viewform.
    height: 1100,
    prefill: { ten: "entry.1572096281", ben: "entry.1526231363" }, // Optional entry.xxx IDs for guest name and side.
  },
  wishesCsvUrl: "", // Publish ONLY names + wishes from the LoiChuc tab as CSV.
  wishesColumns: { ten: "Tên", loiChuc: "Lời chúc" },
  wishesRefreshMs: 60000,
};
