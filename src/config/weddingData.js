// Wedding Configuration - Xuân Giang & Kiều Chinh (27 - 28.12.2026)

/**
 * DEFAULT_INVITATION_DATA:
 * Dữ liệu thiệp cưới online cho Xuân Giang & Kiều Chinh.
 * Sau khi có ảnh cưới, chép ảnh vào thư mục `public/photos/` và thêm vào mảng `gallery` bên dưới.
 */
export const DEFAULT_INVITATION_DATA = {
  groom: {
    fullName: 'Phạm Xuân Giang',
    shortName: 'Xuân Giang',
    role: 'Chú Rể',
    avatar: '',
    father: 'Phạm Xuân Thuyết',
    mother: 'Thạc Thị Kiều',
    address: 'Xóm Đại Lễ, xã Phú Bình, thành phố Thái Nguyên',
    bank: 'MB Bank (Ngân hàng Quân Đội)',
    accountNumber: '0000188371999',
    accountName: 'PHAM XUAN GIANG',
    qrUrl: process.env.PUBLIC_URL + '/assets/qr/qr_chu_re.jpg',
    phone: '',
  },
  bride: {
    fullName: 'Lê Kiều Chinh',
    shortName: 'Kiều Chinh',
    role: 'Cô Dâu',
    avatar: '',
    father: 'Lê Đình Chẫm',
    mother: 'Lại Thị Loan',
    address: 'Xã Phúc Thịnh, thành phố Hà Nội',
    bank: 'Techcombank',
    accountNumber: '19036694355019',
    accountName: 'LE KIEU CHINH',
    qrUrl: process.env.PUBLIC_URL + '/assets/qr/qr_co_dau.jpg',
    phone: '',
  },
  schedule: {
    // Nhà Gái: Tiệc cưới Tiến Phát (16:30 CN 27/12/2026) & Lễ Ăn Hỏi - Tiệc - Xin Dâu (T2 28/12/2026)
    day1: {
      key: 'gai',
      badge: '🌸 TIỆC CƯỚI & LỄ ĂN HỎI',
      title: 'Tiệc Cưới & Lễ Ăn Hỏi Nhà Gái',
      solarDate: '27 & 28.12.2026',
      lunarDate: '19 & 20.11 năm Bính Ngọ',
      dayOfWeek: 'CN & Thứ 2',
      targetDate: '2026-12-27T16:30:00+07:00',
      venueName: 'Tiệc cưới Tiến Phát & Tư Gia Nhà Gái',
      venueAddress: '132 đường Vân Trì, xã Phúc Thịnh, thành phố Hà Nội',
      mapEmbedQuery: '132 đường Vân Trì, xã Phúc Thịnh, thành phố Hà Nội',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent('132 đường Vân Trì, xã Phúc Thịnh, thành phố Hà Nội'),
      events: [
        {
          time: '16:30 (CN)',
          title: 'Tiệc Cưới Nhà Gái (Chủ Nhật 27.12)',
          desc: 'Đón khách & dự tiệc cưới tại Tiệc cưới Tiến Phát, 132 đường Vân Trì, xã Phúc Thịnh, thành phố Hà Nội',
        },
        {
          time: '08:00 (T2)',
          title: 'Lễ Ăn Hỏi (Thứ Hai 28.12)',
          desc: 'Cử hành Lễ Ăn Hỏi tại Tư gia Nhà Gái',
        },
        {
          time: '09:30 (T2)',
          title: 'Tiệc Tại Tư Gia Nhà Gái',
          desc: 'Dùng tiệc thân mật cùng gia đình hai họ tại Tư gia Nhà Gái',
        },
        {
          time: '12:00 (T2)',
          title: 'Lễ Xin Dâu & Đưa Dâu (13:00)',
          desc: '12:00 Lễ Xin Dâu tại Tư gia Nhà Gái • 13:00 Đưa dâu về Thái Nguyên',
        },
      ],
    },
    // Nhà Trai: Tiệc cưới (16:30 CN 27/12/2026) & Lễ Thành Hôn (15:00 T2 28/12/2026)
    day2: {
      key: 'trai',
      badge: '👑 TIỆC CƯỚI & LỄ THÀNH HÔN',
      title: 'Tiệc Cưới & Lễ Thành Hôn Nhà Trai',
      solarDate: '27 & 28.12.2026',
      lunarDate: '19 & 20.11 năm Bính Ngọ',
      dayOfWeek: 'CN & Thứ 2',
      targetDate: '2026-12-28T15:00:00+07:00',
      venueName: 'Tư Gia Nhà Trai',
      venueAddress: 'Xóm Đại Lễ, xã Phú Bình, thành phố Thái Nguyên',
      mapEmbedQuery: 'Nhà văn hóa xóm Đại Lễ, Phú Bình, Thái Nguyên',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent('Nhà văn hóa xóm Đại Lễ, Phú Bình, Thái Nguyên'),
      events: [
        {
          time: '16:30 (CN)',
          title: 'Tiệc Cưới Nhà Trai (Chủ Nhật 27.12)',
          desc: 'Đón khách & dự tiệc cưới tại Tư gia Nhà Trai, Xóm Đại Lễ, xã Phú Bình, thành phố Thái Nguyên',
        },
        {
          time: '08:00 (T2)',
          title: 'Lễ Ăn Hỏi & Lễ Xin Dâu (Thứ Hai 28.12)',
          desc: '08:00 Lễ Ăn Hỏi • 09:30 Tiệc • 12:00 Lễ Xin Dâu tại Tư gia Nhà Gái',
        },
        {
          time: '13:00 (T2)',
          title: 'Đưa Dâu Về Thái Nguyên',
          desc: 'Đoàn xe hoa khởi hành đưa cô dâu Kiều Chinh về Tư gia Nhà Trai tại Thái Nguyên',
        },
        {
          time: '15:00 (T2)',
          title: 'Lễ Thành Hôn',
          desc: 'Cử hành Lễ Thành Hôn tại Tư gia Nhà Trai (nhằm ngày 20 tháng 11 năm Bính Ngọ)',
        },
      ],
    },
  },
  /**
   * Danh sách 12 ảnh cưới Xuân Giang & Kiều Chinh (đã tối ưu kích thước web)
   */
  gallery: [
    { id: 1, url: process.env.PUBLIC_URL + '/photos/DSC07022.jpg', title: 'Nhà Có Hỷ — Xuân Giang & Kiều Chinh' },
    { id: 2, url: process.env.PUBLIC_URL + '/photos/DSC07210.jpg', title: 'Khu Vườn Hạnh Phúc' },
    { id: 3, url: process.env.PUBLIC_URL + '/photos/DSC06836.jpg', title: 'Chung Đôi Hạnh Phúc' },
    { id: 4, url: process.env.PUBLIC_URL + '/photos/DSC06922.jpg', title: 'Duyên Lành Bên Hoa Sen' },
    { id: 5, url: process.env.PUBLIC_URL + '/photos/DSC07130.jpg', title: 'Ánh Nhìn Yêu Thương' },
    { id: 6, url: process.env.PUBLIC_URL + '/photos/DSC07263.jpg', title: 'Bên Hồ Súng Xanh' },
    { id: 7, url: process.env.PUBLIC_URL + '/photos/DSC07394.jpg', title: 'Sánh Bước Bên Nhau' },
    { id: 8, url: process.env.PUBLIC_URL + '/photos/DSC07666.jpg', title: 'Khoảnh Khắc Thanh Xuân' },
    { id: 9, url: process.env.PUBLIC_URL + '/photos/DSC07894.jpg', title: 'Tay Trong Tay' },
    { id: 10, url: process.env.PUBLIC_URL + '/photos/DSC07709.jpg', title: 'Nụ Cười Rạng Rỡ' },
    { id: 11, url: process.env.PUBLIC_URL + '/photos/DSC06885.jpg', title: 'Song Hỷ Cát Tường' },
    { id: 12, url: process.env.PUBLIC_URL + '/photos/DSC07970.jpg', title: 'Niềm Vui Ngập Tràn' },
  ],
  musicUrl: 'https://www.youtube.com/watch?v=IOe0tNoUGv8',
  songTitle: 'Em Đồng Ý (I Do) - Đức Phúc x 911',
  wishesScriptUrl: 'https://script.google.com/macros/s/AKfycbxlF1KbkBppslsn0ZgxU_s3ihqagAz_jVZ5mTZrUBIruKSuj7daUhxpbdAUDwuYbRY4/exec',
};
