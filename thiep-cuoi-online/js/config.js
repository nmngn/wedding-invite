/**
 * =========================================================================
 * CẤU HÌNH THIỆP CƯỚI ONLINE — CHỈ CẦN CHỈNH SỬA FILE NÀY!
 * =========================================================================
 * Khi bạn có thông tin thật, ảnh cưới thật, link Google Maps, nhạc nền,
 * hoặc số tài khoản mừng cưới, chỉ cần cập nhật các mục bên dưới.
 */

window.WEDDING_CONFIG = {
  // 1. THÔNG TIN CÔ DÂU & CHÚ RỂ
  couple: {
    groomShortName: "Minh Khôi",
    groomFullName: "Nguyễn Minh Khôi",
    groomTitle: "Trưởng Nam",
    groomParents: {
      father: "Ông Nguyễn Văn Hùng",
      mother: "Bà Trần Thị Lan Anh",
      address: "Quận 3, TP. Hồ Chí Minh"
    },
    groomBio: "Chàng kiến trúc sư trầm tĩnh, yêu cà phê sáng, ánh nắng chiều và nụ cười của Minh An hơn mọi bản vẽ trên đời.",

    brideShortName: "Minh An",
    brideFullName: "Lê Ngọc Minh An",
    brideTitle: "Út Nữ",
    brideParents: {
      father: "Ông Lê Hoàng Nam",
      mother: "Bà Phạm Thu Hà",
      address: "Quận Hoàn Kiếm, Hà Nội"
    },
    brideBio: "Cô gái yêu nghệ thuật, mùi hoa hồng trắng và luôn tin rằng những điều đẹp đẽ nhất sẽ đến vào đúng thời điểm.",

    monogram: "K & A",
    hashtag: "#KhoiAnForever",
    quote: "“Giữa muôn vạn người lướt qua nhau, thật may mắn vì chúng ta đã chọn dừng lại và nắm tay nhau đi đến hết cuộc đời.”",
    quoteAuthor: "Minh Khôi & Minh An"
  },

  // 2. NGÀY GIỜ CHÍNH THỨC (Dùng cho Đồng hồ Đếm ngược & File Lịch .ics)
  weddingDate: {
    iso: "2026-12-20T18:00:00+07:00", // YYYY-MM-DDTHH:mm:ss+07:00
    displayDate: "20 · 12 · 2026",
    dayOfWeek: "Chủ Nhật",
    solarFull: "Chủ Nhật, ngày 20 tháng 12 năm 2026",
    lunarFull: "Nhằm ngày 12 tháng 11 năm Bính Ngọ",
    calendarTitle: "Lễ Cưới Minh Khôi & Minh An",
    calendarLocation: "The Reverie Saigon — 22-36 Nguyễn Huệ, Quận 1, TP. HCM",
    calendarDescription: "Trân trọng kính mời bạn đến chung vui trong ngày trọng đại của Minh Khôi & Minh An."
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
  events: [
    {
      id: "ceremony",
      badge: "Nghi Lễ Gia Tiên",
      title: "Lễ Thành Hôn",
      time: "09:00 Sáng",
      dateSolar: "Chủ Nhật, 20.12.2026",
      dateLunar: "(12/11 Bính Ngọ)",
      venueName: "Tư Gia Nhà Trai",
      address: "182 Nam Kỳ Khởi Nghĩa, Phường Võ Thị Sáu, Quận 3, TP. Hồ Chí Minh",
      mapUrl: "https://maps.google.com/?q=182+Nam+Ky+Khoi+Nghia+Quan+3+Ho+Chi+Minh",
      note: "Nghi lễ truyền thống ấm cúng cùng đại gia đình hai họ."
    },
    {
      id: "reception",
      badge: "Tiệc Cưới Thân Mật",
      title: "Tiệc Rượu Chung Vui",
      time: "18:00 Tối",
      dateSolar: "Chủ Nhật, 20.12.2026",
      dateLunar: "(12/11 Bính Ngọ)",
      venueName: "La Scala Ballroom — The Reverie Saigon",
      address: "22-36 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh",
      mapUrl: "https://maps.google.com/?q=The+Reverie+Saigon+Ho+Chi+Minh",
      note: "Đón khách từ 17:30 · Khai tiệc lúc 18:30. Có bãi đỗ xe ô tô miễn phí tại hầm B2."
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
    title: "Clair de L'Amour · Piano",
    audioUrl: ""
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
      accountNumber: "0123456789",
      accountName: "NGUYEN MINH KHOI",
      qrImageUrl: "" // Để trống để tự hiển thị thẻ QR mẫu hoặc dán link ảnh QR của bạn
    },
    bride: {
      label: "Mừng Cô Dâu",
      bankName: "Techcombank (TCB)",
      bankCode: "TCB",
      accountNumber: "9876543210",
      accountName: "LE NGOC MINH AN",
      qrImageUrl: ""
    }
  },

  // 11. KẾT NỐI RSVP BACKEND (Tùy chọn sau này: Google Apps Script, Formspree, Supabase...)
  // Khi để trống "", RSVP và Lời chúc vẫn hoạt động mượt mà ngay trên trình duyệt (lưu localStorage).
  rsvp: {
    webhookUrl: ""
  },

  // 12. LỜI CHÚC MẪU BAN ĐẦU (Sẽ gộp chung với lời chúc khách mới gửi)
  initialWishes: [
    {
      name: "Chị Minh Thư & Anh Đức",
      relation: "Bạn thân đại học",
      message: "Chúc hai em trăm năm hạnh phúc, luôn nắm chặt tay nhau và giữ trọn vẹn nụ cười ngọt ngào như ngày đầu tiên nhé! Thiệp cưới đẹp xuất sắc luôn á!",
      time: "Hôm nay",
      likes: 12
    },
    {
      name: "Gia đình Bác Hùng",
      relation: "Người thân nhà trai",
      message: "Chúc mừng hai con Minh Khôi và Minh An chính thức về chung một nhà. Chúc hai con sống đời viên mãn, sớm đón thiên thần nhỏ!",
      time: "Hôm qua",
      likes: 9
    },
    {
      name: "Hoàng Yến",
      relation: "Đồng nghiệp Cô Dâu",
      message: "Ngưỡng mộ chuyện tình 5 năm đẹp như phim của hai bạn quá! Chắc chắn sẽ lên đồ thật xinh để đi ăn tiệc và chụp ảnh cùng cô dâu đẹp nhất năm!",
      time: "2 ngày trước",
      likes: 15
    },
    {
      name: "Quốc Bảo",
      relation: "Hội bạn kiến trúc",
      message: "Cuối cùng chàng kiến trúc sư khó tính nhất nhóm cũng chịu lập gia đình! Chúc hai bạn xây dựng một tổ ấm thật bền vững và tràn ngập tiếng cười.",
      time: "3 ngày trước",
      likes: 8
    }
  ]
};
