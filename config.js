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

  /* Form của thiệp gửi ngầm sang Google Form (khách không thấy giao diện Google).
   * fields: mã entry.xxx của từng câu hỏi. Lựa chọn trong thiệp phải trùng
   * từng chữ với lựa chọn trên Google Form. Xem HUONG_DAN_GOOGLE_FORM.md.
   */
  googleForm: {
    url: "https://docs.google.com/forms/d/e/1FAIpQLScvqeZOxVHFrbrx34i3iABh0MufrhCshulGh7nS8IJhiiPtAg/viewform",
    fields: {
      ten: "entry.1572096281",
      loiChuc: "entry.1533697405",
      thamDu: "entry.104927711", // "Có, tôi sẽ tham dự" | "Xin lỗi, tôi bận mất rồi"
      soNguoi: "entry.762280562", // "0".."5"
      ben: "entry.1526231363", // "Nhà trai" | "Nhà gái"
    },
  },
  goiYLoiChuc: [
    "Chúc hai bạn trăm năm hạnh phúc, đầu bạc răng long!",
    "Chúc mừng hạnh phúc! Mong hai bạn luôn yêu thương và thấu hiểu nhau như ngày đầu.",
    "Chúc cô dâu chú rể sớm có tin vui, gia đình nhỏ luôn ngập tràn tiếng cười.",
    "Trăm năm tình viên mãn, bạc đầu nghĩa phu thê. Chúc mừng hai bạn!",
    "Chúc hai bạn mãi mãi nắm tay nhau đi hết cuộc đời, cùng xây dựng tổ ấm hạnh phúc!",
    "Chúc tình yêu của hai bạn luôn bền chặt, dù năm tháng đổi thay vẫn luôn chọn nhau.",
    "Mong cuộc sống hôn nhân của hai bạn luôn ngọt ngào, bình yên và tràn đầy niềm vui.",
    "Chúc hai bạn có một cuộc sống hôn nhân viên mãn, giàu tình yêu thương và sự sẻ chia.",
    "Chúc mừng ngày trọng đại! Mong mọi điều tốt đẹp nhất sẽ đến với gia đình nhỏ của hai bạn.",
    "Chúc hai bạn luôn là bến đỗ bình yên của nhau, cùng nhau vượt qua mọi sóng gió.",
    "Mong mỗi ngày bên nhau đều là một ngày hạnh phúc, mỗi khoảnh khắc đều đáng trân trọng.",
    "Chúc hai bạn mãi giữ được nụ cười và ánh mắt yêu thương dành cho nhau như hôm nay.",
    "Chúc gia đình nhỏ luôn đầy ắp tiếng cười, tình yêu và những điều may mắn.",
    "Chúc hai bạn xây dựng một mái ấm hạnh phúc, thuận hòa và sung túc.",
    "Mong tình yêu của hai bạn ngày càng sâu đậm, càng sống bên nhau càng thêm gắn bó.",
    "Chúc hai bạn luôn đồng lòng, đồng sức và cùng nhau viết nên câu chuyện tình yêu đẹp nhất.",
    "Chúc cuộc sống mới của hai bạn ngập tràn niềm vui, hạnh phúc và những bất ngờ ngọt ngào.",
    "Mong hai bạn luôn bao dung, nhường nhịn và yêu thương nhau bằng cả trái tim.",
    "Chúc cô dâu chú rể mãi mãi hạnh phúc, tình yêu luôn nồng nàn như thuở ban đầu.",
    "Chúc hai bạn sớm hoàn thành mọi dự định, cùng nhau xây dựng một gia đình đáng mơ ước.",
    "Hạnh phúc không phải tìm được người hoàn hảo mà là cùng nhau hoàn thiện. Chúc hai bạn luôn hạnh phúc!",
    "Chúc hai bạn một đời thương mến, vạn ngày bình an và muôn vàn niềm vui.",
    "Mong rằng ngôi nhà của hai bạn luôn là nơi trở về ấm áp nhất sau mỗi ngày dài.",
    "Chúc tình yêu hôm nay sẽ là khởi đầu cho một hành trình hôn nhân thật đẹp và bền lâu.",
    "Chúc hai bạn luôn cùng nhìn về một hướng, cùng mơ ước và cùng nhau thực hiện những ước mơ.",
    "Mong những năm tháng phía trước của hai bạn luôn có sự đồng hành, sẻ chia và yêu thương.",
    "Chúc hai bạn tiền bạc đủ đầy, sức khỏe dồi dào, tình cảm luôn mặn nồng.",
    "Chúc đôi uyên ương hạnh phúc viên mãn, công danh thuận lợi, gia đình sung túc.",
    "Chúc hai bạn tình sâu nghĩa nặng, gia đạo bình an, con cháu sum vầy.",
    "Mong hai bạn luôn có đủ yêu thương để bao dung, đủ kiên nhẫn để thấu hiểu và đủ niềm tin để đi cùng nhau.",
    "Chúc cho hành trình hôn nhân của hai bạn luôn rực rỡ, dù có khó khăn vẫn không rời tay nhau.",
    "Hôm nay là ngày đẹp nhất, mong những ngày sau này của hai bạn còn đẹp hơn thế nữa!",
    "Chúc hai bạn yêu nhau nhiều hơn mỗi ngày, hạnh phúc nhiều hơn mỗi năm.",
    "Chúc mừng hai bạn đã tìm thấy mảnh ghép hoàn hảo của cuộc đời mình!",
    "Mong hai trái tim luôn chung một nhịp đập, cùng nhau già đi trong hạnh phúc.",
    "Chúc hai bạn luôn giữ được sự lãng mạn, ngọt ngào và những điều nhỏ bé làm nên tình yêu.",
    "Chúc cuộc sống hôn nhân của hai bạn luôn ngọt như mật, đẹp như cổ tích và bền lâu theo năm tháng.",
    "Chúc hai bạn sớm có thiên thần nhỏ đáng yêu, gia đình lúc nào cũng rộn ràng tiếng cười!",
    "Chúc đôi bạn trẻ sớm mua nhà, sắm xe, tài khoản tăng đều và tình yêu không bao giờ giảm!",
    "Chúc hai bạn về chung một nhà, từ nay vui buồn có nhau, ăn ngon ngủ kỹ và hạnh phúc dài lâu!",
    "Chúc chú rể luôn chiều vợ, cô dâu luôn thương chồng, gia đình lúc nào cũng êm ấm!",
    "Chúc hai bạn mãi yêu nhau như ngày đầu, nhưng tài khoản ngân hàng thì ngày càng lớn!",
    "Chúc hai bạn mỗi ngày đều có lý do để cười, mỗi tối đều có người để ôm!",
    "Chúc đôi uyên ương hạnh phúc đến mức bạn bè nhìn vào cũng phải ghen tị!",
    "Chúc hai bạn luôn hòa thuận, ít giận hờn, nhiều yêu thương và không bao giờ thiếu tiếng cười!",
    "Chúc hai bạn cùng nhau ăn ngon, đi nhiều nơi, trải nghiệm thật nhiều và tạo nên vô vàn kỷ niệm đẹp!",
    "Mong rằng sau đám cưới, tình yêu vẫn luôn là điều tuyệt vời nhất trong cuộc sống của hai bạn.",
    "Chúc hai bạn có một cuộc hôn nhân không chỉ có tình yêu mà còn có tình bạn, sự tôn trọng và đồng hành.",
    "Chúc hai bạn một đời hạnh phúc, vạn sự như ý, mãi mãi là gia đình của nhau!",
    "Chúc mừng ngày về chung một nhà! Yêu thương hôm nay, hạnh phúc trọn đời!"
  ],
  wishesCsvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSKdJfyNqee4d2lqEpzJ3oNrSeZQqvMBHqW-zYYTy67_PGmVlFcaskFdnETdlAWLVi2LMmXOI4kL7Aq/pub?gid=874550729&single=true&output=csv", // Chỉ tab LoiChuc (tên + lời chúc).
  wishesColumns: { ten: "Tên", loiChuc: "Lời chúc" },
  wishesRefreshMs: 60000,
};
