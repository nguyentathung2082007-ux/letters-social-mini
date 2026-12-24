// Dữ liệu mẫu cho tab Watch (Reels công nghệ cuộn dọc) và Tin nhắn (Telegram-style có phân nhóm)

export const initialWatchVideos = [
  {
    id: "watch-1",
    author: "Đặng Khánh Linh",
    role: "QA Automation",
    category: "Quảng cáo",
    title: "Test gõ phím cơ Wireless 75% Red Switch Silent — cực êm cho dân lập trình ⌨️",
    duration: "0:58",
    views: "24.6K",
    likes: 842,
    liked: false,
    isAd: true,
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    poster: "https://images.unsplash.com/photo-1547394765-185e1e68f34e?auto=format&fit=crop&w=800&q=80",
    productId: 106,
    tags: ["#BanPhimCo", "#Setup", "#QuangCao"],
    comments: [
      { id: "wc-1", author: "Hoàng Tuấn Kiệt", time: "10:12", text: "Nghe tiếng gõ êm thật sự, đáng tiền!" },
      { id: "wc-2", author: "Trần Quốc Bảo", time: "10:18", text: "Bấm vào giỏ hàng bên dưới đặt luôn rồi 🔥" }
    ]
  },
  {
    id: "watch-2",
    author: "Võ Gia Huy",
    role: "Fullstack Dev",
    category: "Giải trí",
    title: "Khi code chạy ngon ở máy mình nhưng lên demo trước giảng viên thì lỗi 😅😂",
    duration: "0:35",
    views: "52.1K",
    likes: 2340,
    liked: false,
    isAd: false,
    videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    poster: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80",
    productId: null,
    tags: ["#GiaiTri", "#MemeIT", "#SinhVienCNTT"],
    comments: [
      { id: "wc-3", author: "Nguyễn Minh Anh", time: "10:25", text: "Đúng tình cảnh hôm đi chấm bài luôn 😂😂" }
    ]
  },
  {
    id: "watch-3",
    author: "Ngô Hải Yến",
    role: "Tech Lead",
    category: "Quảng cáo",
    title: "Setup góc code 2 màn hình 4K IPS + sạc Type-C 65W gọn gàng không dây 🖥️✨",
    duration: "1:12",
    views: "31.9K",
    likes: 1120,
    liked: false,
    isAd: true,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    poster: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=800&q=80",
    productId: 110,
    tags: ["#DeskSetup", "#4KMonitor", "#QuangCao"],
    comments: [
      { id: "wc-4", author: "Lê Hoài Nam", time: "10:30", text: "Góc làm việc nhìn mê quá chị ơi!" }
    ]
  },
  {
    id: "watch-4",
    author: "Kiều Gia Bảo",
    role: "Sound & Media",
    category: "Giải trí",
    title: "Playlist nhạc Lofi Chill 2 giờ sáng cùng ly cà phê nóng cho team chạy deadline ☕🎵",
    duration: "1:45",
    views: "41.8K",
    likes: 1890,
    liked: false,
    isAd: false,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    poster: "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=800&q=80",
    productId: 117,
    tags: ["#LofiChill", "#GiaiTri", "#CodeDem"],
    comments: []
  },
  {
    id: "watch-5",
    author: "Hoàng Tuấn Kiệt",
    role: "DevOps Engineer",
    category: "Quảng cáo",
    title: "Bật chống ồn chủ động ANC giữa quán cafe đông người — im lặng tuyệt đối 🎧",
    duration: "0:50",
    views: "19.3K",
    likes: 675,
    liked: false,
    isAd: true,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    poster: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    productId: 107,
    tags: ["#TaiNgheANC", "#WorkFromCafe", "#QuangCao"],
    comments: []
  },
  {
    id: "watch-6",
    author: "Nguyễn Minh Anh",
    role: "Frontend Team",
    category: "Giải trí",
    title: "Vlog 1 ngày học React tại trường ITC cùng hội bạn thân — vui hết nấc! 🎓🎬",
    duration: "1:28",
    views: "36.5K",
    likes: 1520,
    liked: false,
    isAd: false,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    poster: "https://images.unsplash.com/photo-1756946565798-382eb6bfeda2?auto=format&fit=crop&w=800&q=80",
    productId: null,
    tags: ["#VlogSinhVien", "#ITC2026", "#GiaiTri"],
    comments: [
      { id: "wc-5", author: "Phạm Thu Hà", time: "10:40", text: "Lớp mình vui quá trời 🎓" }
    ]
  },
  {
    id: "watch-7",
    author: "Vũ Nhật Minh",
    role: "AI Engineer",
    category: "Quảng cáo",
    title: "Vẽ sơ đồ React & ghi chú mượt 120Hz trên Tablet 11 inch kèm bút cảm ứng ✍️",
    duration: "1:15",
    views: "22.7K",
    likes: 890,
    liked: false,
    isAd: true,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
    poster: "https://images.unsplash.com/photo-1554415707-c1426270e0da?auto=format&fit=crop&w=800&q=80",
    productId: 118,
    tags: ["#Tablet120Hz", "#HocTap", "#QuangCao"],
    comments: []
  }
];

export const initialConversations = [
  {
    id: "group-itc",
    name: "Hội React ITC 2026",
    type: "group", // "direct" | "group" | "trade"
    role: "Nhóm học tập · 42 thành viên",
    online: true,
    unread: 2,
    messages: [
      {
        id: "m-1",
        sender: "Nguyễn Minh Anh",
        text: "Mọi người đã làm xong bài REST API Buổi 8 chưa?",
        time: "09:10"
      },
      {
        id: "m-2",
        sender: "Lê Hoài Nam",
        text: "Mình vừa push bản 4.0 lên GitHub Pages rồi, chạy mượt lắm!",
        time: "09:14"
      }
    ]
  },
  {
    id: "group-market",
    name: "Chợ Công Nghệ Sinh Viên",
    type: "group",
    role: "Nhóm trao đổi · 128 thành viên",
    online: true,
    unread: 1,
    messages: [
      {
        id: "m-3",
        sender: "Đặng Khánh Linh",
        text: "Ai cần bàn phím cơ 75% silent inbox mình để giá sinh viên nhé!",
        time: "09:45"
      }
    ]
  },
  {
    id: "dm-minh-anh",
    name: "Nguyễn Minh Anh",
    author: "Nguyễn Minh Anh",
    type: "direct",
    role: "Frontend Team",
    online: true,
    unread: 0,
    messages: [
      {
        id: "m-4",
        sender: "Nguyễn Minh Anh",
        text: "Chào Hùng! Giao diện Letters 4.0 của bạn nhìn xịn quá.",
        time: "08:50"
      },
      {
        id: "m-5",
        sender: "me",
        text: "Cảm ơn Minh Anh nha, mình đang nâng cấp thêm phần Watch và Inbox giống Telegram!",
        time: "08:52"
      }
    ]
  },
  {
    id: "trade-hai-yen",
    name: "Ngô Hải Yến",
    author: "Ngô Hải Yến",
    type: "trade",
    role: "Tech Lead · Mua bán",
    online: true,
    unread: 1,
    messages: [
      {
        id: "m-6",
        sender: "Ngô Hải Yến",
        text: "Màn hình 27\" 4K IPS còn 2 chiếc nguyên seal, bạn cần xem trực tiếp thì nhắn mình nhé.",
        time: "10:05"
      }
    ]
  }
];

export const MY_FOLLOWERS = [
  { name: "Nguyễn Minh Anh", role: "Frontend Team" },
  { name: "Trần Quốc Bảo", role: "UI/UX Designer" },
  { name: "Lê Hoài Nam", role: "Backend Engineer" },
  { name: "Phạm Thu Hà", role: "Product Manager" },
  { name: "Ngô Hải Yến", role: "Tech Lead" },
  { name: "Đặng Khánh Linh", role: "QA Automation" }
];

// Số lượt người theo dõi cơ bản của từng thành viên (sẽ +1 khi bạn bấm Theo dõi)
export function getBaseFollowers(authorName) {
  let hash = 0;
  for (let i = 0; i < authorName.length; i++) {
    hash = (hash * 31 + authorName.charCodeAt(i)) % 900;
  }
  return 120 + hash;
}
