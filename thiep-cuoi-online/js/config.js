/**
 * =========================================================================
 * CẤU HÌNH THIỆP CƯỚI ONLINE — CHỈ CẦN CHỈNH SỬA FILE NÀY!
 * =========================================================================
 * Khi bạn có thông tin thật, ảnh cưới thật, link Google Maps, nhạc nền,
 * hoặc số tài khoản mừng cưới, chỉ cần cập nhật các mục bên dưới.
 */

const urlSide = new URLSearchParams(window.location.search).get("side");
const host = window.location.hostname.toLowerCase();
const isBrideHost = host.startsWith("thuylinh-vanlong");
const isBrideSide =
  window.WEDDING_SIDE === "bride" ||
  urlSide === "bride" ||
  urlSide === "nha-gai" ||
  isBrideHost;

window.WEDDING_CONFIG = {
  side: isBrideSide ? "bride" : "groom",
  sideLabel: isBrideSide ? "Nhà Gái" : "Nhà Trai",

  // 1. THÔNG TIN CÔ DÂU & CHÚ RỂ
  couple: {
    groomShortName: "Văn Long",
    groomFullName: "Nguyễn Văn Long",
    groomTitle: "Chú Rể",
    groomParents: {
      father: "Ông Nguyễn Văn Lưu",
      mother: "Bà Đỗ Thị Thiện",
      address: "Thôn Hoà Bình, xã Hải Lựu, Tỉnh Phú Thọ"
    },
    groomBio: "Chàng trai chân thành, ấm áp, luôn trân trọng những khoảnh khắc bình dị và hạnh phúc bên gia đình cùng người thương.",

    brideShortName: "Thuỳ Linh",
    brideFullName: "Nguyễn Thị Thuỳ Linh",
    brideTitle: "Cô Dâu",
    brideParents: {
      father: "Ông Nguyễn Văn Vĩ",
      mother: "Bà Nguyễn Thị Toàn",
      address: "Thôn Hạ, xã Hải Lựu, Tỉnh Phú Thọ"
    },
    brideBio: "Cô gái dịu dàng, yêu sự tinh tế và luôn tin rằng những điều đẹp đẽ nhất sẽ đến vào đúng thời điểm.",

    monogram: "L & L",
    hashtag: "#LongLinhForever",
    quote: "“Giữa muôn vạn người lướt qua nhau, thật may mắn vì chúng ta đã chọn dừng lại và nắm tay nhau đi đến hết cuộc đời.”",
    quoteAuthor: "Văn Long & Thuỳ Linh"
  },

  // 2. NGÀY GIỜ CHÍNH THỨC (Dùng cho Đồng hồ Đếm ngược & File Lịch .ics)
  weddingDate: {
    iso: isBrideSide ? "2026-12-28T09:30:00+07:00" : "2026-12-28T11:00:00+07:00", // YYYY-MM-DDTHH:mm:ss+07:00
    displayDate: "28 · 12 · 2026",
    dayOfWeek: "Thứ Hai",
    solarFull: "Thứ Hai, ngày 28 tháng 12 năm 2026",
    lunarFull: "Nhằm ngày 20 tháng 11 năm Bính Ngọ",
    miniCalReception: isBrideSide ? "27/12 · Tiệc Rượu (16:30)" : "27/12 · Tiệc Rượu (17:00)",
    miniCalCeremony: isBrideSide ? "28/12 · Lễ Thành Hôn (09:30)" : "28/12 · Lễ Thành Hôn (11:00)",
    calendarTitle: isBrideSide
      ? "Lễ Cưới Nhà Gái — Văn Long & Thuỳ Linh"
      : "Lễ Cưới Nhà Trai — Văn Long & Thuỳ Linh",
    calendarLocation: isBrideSide
      ? "Thôn Hạ, xã Hải Lựu, Tỉnh Phú Thọ"
      : "Thôn Hoà Bình, xã Hải Lựu, Tỉnh Phú Thọ",
    calendarDescription: "Trân trọng kính mời bạn đến chung vui trong ngày trọng đại của Văn Long & Thuỳ Linh."
  },

  // 3. LỜI MỜI MẶC ĐỊNH (Tự động cá nhân hóa nếu URL có ?guest=Tên+Khách)
  invitation: {
    defaultGuestName: "Quý Khách & Gia Đình",
    envelopeSubtitle: "Trân trọng kính mời",
    openButtonLabel: "Chạm để mở thiệp",
    formalIntro: "Sự hiện diện của bạn là món quà trân quý nhất và là niềm hạnh phúc trọn vẹn trong ngày khởi đầu hành trình mới của chúng tôi."
  },

  // 4. HÌNH ẢNH (Thay đường dẫn ảnh hoặc URL ảnh của bạn tại đây)
  images: {
    hero: "assets/images/hero.jpg",
    couplePortrait: "assets/images/couple-portrait.jpg",
    storyProposal: "assets/images/story-proposal.jpg",
    gallery: [
      {
        src: "assets/images/hero.jpg",
        caption: "Nắng chiều vàng dịu — Khoảnh khắc hai trái tim chung nhịp",
        aspect: "wide"
      },
      {
        src: "assets/images/gallery-bride.jpg",
        caption: "Nét dịu dàng trong ánh sáng ban mai",
        aspect: "tall"
      },
      {
        src: "assets/images/couple-portrait.jpg",
        caption: "Mãi giữ lấy nụ cười này bên nhau",
        aspect: "portrait"
      },
      {
        src: "assets/images/gallery-details.jpg",
        caption: "Lời hẹn ước được gói ghém bằng tất cả chân thành",
        aspect: "portrait"
      },
      {
        src: "assets/images/story-proposal.jpg",
        caption: "“Em đồng ý” — Câu nói đẹp nhất thanh xuân",
        aspect: "portrait"
      },
      {
        src: "assets/images/gallery-dance.jpg",
        caption: "Vũ điệu đầu tiên dưới bầu trời lấp lánh ánh đèn",
        aspect: "wide"
      }
    ]
  },

  // 5. CHUYỆN TÌNH YÊU (TIMELINE)
  loveStory: [
    {
      year: "Tháng 10 · 2021",
      title: "Lần Đầu Gặp Gỡ",
      description: "Một chiều thu mưa nhẹ tại triển lãm kiến trúc. Một chiếc ô chung, hai tách trà nóng và cuộc trò chuyện kéo dài quên cả thời gian.",
      image: "assets/images/gallery-details.jpg"
    },
    {
      year: "Tháng 05 · 2023",
      title: "Chuyến Đi Thanh Xuân",
      description: "Cùng nhau đón bình minh trên đồi chè Đà Lạt, nhận ra rằng dù đi đâu trên thế giới này, chỉ cần có người bên cạnh thì nơi đó đều là nhà.",
      image: "assets/images/couple-portrait.jpg"
    },
    {
      year: "Tháng 02 · 2026",
      title: "Lời Cầu Hôn Dưới Hoàng Hôn",
      description: "Giữa ánh hoàng hôn dịu êm và tiếng sóng vỗ, câu hỏi “Làm vợ anh nhé?” vang lên cùng giọt nước mắt hạnh phúc và cái gật đầu dịu dàng.",
      image: "assets/images/story-proposal.jpg"
    },
    {
      year: "Tháng 12 · 2026",
      title: "Về Chung Một Nhà",
      description: "Chương mới đẹp nhất của cuộc đời chính thức bắt đầu — với sự chứng giám của gia đình và những người thương yêu nhất.",
      image: "assets/images/gallery-dance.jpg"
    }
  ],

  // 6. LỊCH TRÌNH SỰ KIỆN & ĐỊA ĐIỂM
  events: isBrideSide
    ? [
        {
          id: "reception",
          badge: "Tiệc Cưới Thân Mật",
          title: "Tiệc Rượu Chung Vui",
          time: "16:30 Chiều",
          dateSolar: "Chủ Nhật, 27.12.2026",
          dateLunar: "(19/11 Bính Ngọ)",
          venueName: "Tư Gia Nhà Gái",
          address: "Thôn Hạ, xã Hải Lựu, Tỉnh Phú Thọ",
          mapUrl: "",
          note: "Trân trọng kính mời Quý khách tới dự bữa cơm thân mật chung vui cùng gia đình chúng tôi."
        },
        {
          id: "ceremony",
          badge: "Nghi Lễ Thành Hôn",
          title: "Lễ Thành Hôn",
          time: "09:30 Sáng",
          dateSolar: "Thứ Hai, 28.12.2026",
          dateLunar: "(20/11 Bính Ngọ)",
          venueName: "Tư Gia Nhà Gái",
          address: "Thôn Hạ, xã Hải Lựu, Tỉnh Phú Thọ",
          mapUrl: "",
          note: "Nghi lễ Thành Hôn chính thức được cử hành tại Tư Gia Nhà Gái."
        }
      ]
    : [
        {
          id: "reception",
          badge: "Tiệc Cưới Thân Mật",
          title: "Tiệc Rượu Chung Vui",
          time: "17:00 Chiều",
          dateSolar: "Chủ Nhật, 27.12.2026",
          dateLunar: "(19/11 Bính Ngọ)",
          venueName: "Tư Gia Nhà Trai",
          address: "Thôn Hoà Bình, xã Hải Lựu, Tỉnh Phú Thọ",
          mapUrl: "https://maps.app.goo.gl/sBN8zkeqUThgNGx2A?g_st=ic",
          note: "Trân trọng kính mời Quý khách tới dự bữa cơm thân mật chung vui cùng gia đình chúng tôi."
        },
        {
          id: "ceremony",
          badge: "Nghi Lễ Thành Hôn",
          title: "Lễ Thành Hôn",
          time: "11:00 Trưa",
          dateSolar: "Thứ Hai, 28.12.2026",
          dateLunar: "(20/11 Bính Ngọ)",
          venueName: "Tư Gia Nhà Trai",
          address: "Thôn Hoà Bình, xã Hải Lựu, Tỉnh Phú Thọ",
          mapUrl: "",
          note: "Nghi lễ Thành Hôn chính thức được cử hành tại Tư Gia Nhà Trai."
        }
      ],

  // 7. TIMELINE ĐÊM TIỆC
  schedule: [
    { time: "17:30", title: "Đón Khách & Chụp Ảnh", desc: "Check-in sảnh hoa, thưởng thức welcome drink và lưu lại khoảnh khắc cùng cô dâu chú rể." },
    { time: "18:30", title: "Nghi Thức Khai Tiệc", desc: "Lễ rước dâu, trao nhẫn, cắt bánh kem và nâng ly khai tiệc." },
    { time: "19:15", title: "Tiệc Tối & Acoustic", desc: "Thưởng thức thực đơn tinh tuyển trong giai điệu violon và piano lãng mạn." },
    { time: "20:30", title: "Tung Hoa & Khiêu Vũ", desc: "First Dance, tung hoa cưới và cùng hòa mình vào không khí chúc phúc ấm áp." }
  ],

  // 8. DRESS CODE
  dressCode: {
    title: "Trang Phục Tham Dự",
    description: "Để những bức ảnh kỷ niệm thêm phần hài hòa và tinh tế, kính mong Quý khách ưu tiên các gam màu nhẹ nhàng, thanh lịch dưới đây:",
    colors: [
      { name: "Ivory", hex: "#F5EFE6" },
      { name: "Champagne", hex: "#DFC8A6" },
      { name: "Warm Taupe", hex: "#A89583" },
      { name: "Olive Sage", hex: "#7E8875" },
      { name: "Espresso", hex: "#3A2F28" }
    ]
  },

  // 9. NHẠC NỀN
  // Nếu bạn có link file .mp3 riêng, điền vào `audioUrl` (VD: "assets/audio/wedding-song.mp3").
  // Nếu để trống "", website sẽ tự phát giai điệu Piano / Music Box lãng mạn được tổng hợp tinh tế bằng Web Audio!
  music: {
    enabled: true,
    title: "Em Đồng Ý (I Do) · Đức Phúc x 911",
    audioUrl: "assets/audio/em-dong-y-i-do.mp3"
  },

  // 10. HỘP MỪNG CƯỚI (VIETQR / CHUYỂN KHOẢN)
  // Hỗ trợ tự động tạo mã VietQR thật nếu điền đúng bankCode (VD: VCB, TCB, MB, ACB, TPB, BIDV, VTB...)
  // hoặc bạn có thể thay `qrImageUrl` bằng ảnh QR tĩnh của bạn.
  giftBox: {
    subtitle: "Nếu bạn ở xa không thể trực tiếp chung vui, hoặc muốn gửi món quà chúc phúc sớm đến đôi uyên ương:",
    groom: {
      label: "Mừng Chú Rể",
      bankName: "Vietcombank (VCB)",
      bankCode: "VCB",
      accountNumber: "9366048797",
      accountName: "NGUYEN VAN LONG",
      qrImageUrl: "assets/images/qr-groom.jpg"
    },
    bride: {
      label: "Mừng Cô Dâu",
      bankName: "Vietcombank (VCB)",
      bankCode: "VCB",
      accountNumber: "1032476326",
      accountName: "NGUYEN THI THUY LINH",
      qrImageUrl: "assets/images/qr-bride.jpg"
    }
  },

  // 11. KẾT NỐI RSVP BACKEND (Tùy chọn sau này: Google Apps Script, Formspree, Supabase...)
  // Khi để trống "", RSVP và Lời chúc vẫn hoạt động mượt mà ngay trên trình duyệt (lưu localStorage).
  rsvp: {
    webhookUrl: "https://script.google.com/macros/s/AKfycbyTn54O5XFKxfaJpX_wHfouy5RkuEn-EWw3s3Pz8bJUFTpFS3aoLS1l1J3R6LonIa5s/exec"
  },

  // 12. LỜI CHÚC MẪU BAN ĐẦU (Sẽ gộp chung với lời chúc khách mới gửi)
  initialWishes: []
};
