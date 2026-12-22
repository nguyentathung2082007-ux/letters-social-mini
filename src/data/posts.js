import reactHandbookImg from "../assets/products/react-handbook.svg";
import devStickersImg from "../assets/products/dev-stickers.svg";
import ebookJsxImg from "../assets/products/ebook-jsx.svg";
import techTshirtImg from "../assets/products/tech-tshirt.svg";
import coffeeMugImg from "../assets/products/coffee-mug.svg";
import mechKeyboardImg from "../assets/products/mech-keyboard.svg";
import ancHeadsetImg from "../assets/products/anc-headset.svg";
import laptopStandImg from "../assets/products/laptop-stand.svg";
import wirelessMouseImg from "../assets/products/wireless-mouse.svg";
import monitor4kImg from "../assets/products/monitor-4k.svg";
import usbHubImg from "../assets/products/usb-hub.svg";
import ssdNvmeImg from "../assets/products/ssd-nvme.svg";
import webcam4kImg from "../assets/products/webcam-4k.svg";
import smartwatchImg from "../assets/products/smartwatch.svg";
import powerbankImg from "../assets/products/powerbank.svg";
import deskLampImg from "../assets/products/desk-lamp.svg";
import bluetoothSpeakerImg from "../assets/products/bluetooth-speaker.svg";
import tabletProImg from "../assets/products/tablet-pro.svg";

export const TOPICS = ["Tất cả", "Học tập", "Công nghệ", "Chia sẻ"];

export const initialPosts = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    role: "Frontend Team",
    topic: "Học tập",
    time: "08:30",
    content:
      "Hôm nay bắt đầu học React với phần Conditional Rendering! Mình chia sẻ cuốn sổ tay React cơ bản in màu gồm đầy đủ ví dụ về Component, Props, State, useEffect và cách dùng toán tử ba ngôi, toán tử && rất dễ hiểu cho các bạn mới bắt đầu.",
    likes: 14,
    liked: false,
    product: {
      id: 101,
      name: "Sổ tay React Cơ Bản (Bản in màu)",
      category: "Tài liệu",
      price: 85000,
      image: "https://images.unsplash.com/photo-1761322572550-967ea8c0bfd9?auto=format&fit=crop&w=600&q=80",
      fallbackImage: reactHandbookImg,
      stock: "Còn hàng"
    },
    comments: [
      { id: 1001, author: "Trần Quốc Bảo", time: "08:42", text: "Sổ trình bày rất dễ hiểu, mình đã đặt 1 cuốn!" },
      { id: 1002, author: "Phạm Thu Hà", time: "08:55", text: "Có phần giải thích Hooks không bạn?" }
    ]
  },
  {
    id: 2,
    author: "Trần Quốc Bảo",
    role: "UI/UX Designer",
    topic: "Chia sẻ",
    time: "09:15",
    content: "Mình vừa tạo Component đầu tiên và thiết kế thêm bộ sticker React & Vite chống nước dán laptop.",
    likes: 19,
    liked: false,
    product: {
      id: 102,
      name: "Bộ Sticker React & Vite (15 mẫu)",
      category: "Phụ kiện",
      price: 35000,
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=600&q=80",
      fallbackImage: devStickersImg,
      stock: "Còn hàng"
    },
    comments: [
      { id: 2001, author: "Lê Hoài Nam", time: "09:30", text: "Sticker đẹp quá, dán lên MacBook hợp cực kỳ." }
    ]
  },
  {
    id: 3,
    author: "Lê Hoài Nam",
    role: "Backend Engineer",
    topic: "Học tập",
    time: "10:00",
    content:
      "Props giúp tái sử dụng giao diện cực tốt khi xây dựng ứng dụng nhiều màn hình. Mình vừa tổng hợp bộ Ebook 50 bài tập thực hành JSX, Props, State và lọc dữ liệu theo điều kiện kèm lời giải chi tiết từng bước để các bạn tự ôn luyện ở nhà.",
    likes: 12,
    liked: false,
    product: {
      id: 103,
      name: "Ebook 50 Bài Tập JSX & Props",
      category: "Tài liệu",
      price: 60000,
      image: "https://images.unsplash.com/photo-1756946565798-382eb6bfeda2?auto=format&fit=crop&w=600&q=80",
      fallbackImage: ebookJsxImg,
      stock: "Còn hàng"
    },
    comments: [
      { id: 3001, author: "Võ Gia Huy", time: "10:18", text: "Đúng tài liệu mình đang cần để ôn tập!" }
    ]
  },
  {
    id: 4,
    author: "Phạm Thu Hà",
    role: "Product Manager",
    topic: "Chia sẻ",
    time: "11:20",
    content: "State thay đổi, giao diện cập nhật. Đợt áo thun đồng phục công nghệ ITC Dev chất cotton 100% đã về hàng!",
    likes: 27,
    liked: false,
    product: {
      id: 104,
      name: "Áo Thun Công Nghệ ITC Dev",
      category: "Đồng phục",
      price: 165000,
      image: "https://images.unsplash.com/photo-1523380677598-64d85d015339?auto=format&fit=crop&w=600&q=80",
      fallbackImage: techTshirtImg,
      stock: "Còn hàng"
    },
    comments: [
      { id: 4001, author: "Nguyễn Minh Anh", time: "11:35", text: "Form áo đứng dáng và vải mát lắm mọi người." },
      { id: 4002, author: "Đặng Khánh Linh", time: "11:48", text: "Cho mình hỏi có đủ size M, L, XL không ạ?" }
    ]
  },
  {
    id: 5,
    author: "Võ Gia Huy",
    role: "Fullstack Dev",
    topic: "Chia sẻ",
    time: "13:45",
    content: "Cùng xây dựng Letters Social Mini! Ly sứ giữ nhiệt { CODE } dành cho team chạy deadline.",
    likes: 16,
    liked: false,
    product: {
      id: 105,
      name: "Ly Sứ Giữ Nhiệt Code & Coffee",
      category: "Phụ kiện",
      price: 110000,
      image: "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=600&q=80",
      fallbackImage: coffeeMugImg,
      stock: "Còn hàng"
    },
    comments: []
  },
  {
    id: 6,
    author: "Đặng Khánh Linh",
    role: "QA Automation",
    topic: "Công nghệ",
    time: "14:20",
    content:
      "Pass lại bàn phím cơ layout 75% kết nối Bluetooth 3 thiết bị cùng lúc, hỗ trợ cả Windows và macOS. Pin dùng liên tục hơn 2 tuần, sử dụng Red switch silent nên gõ cực êm, rất phù hợp để làm việc văn phòng và lập trình ban đêm.",
    likes: 31,
    liked: false,
    product: {
      id: 106,
      name: "Bàn Phím Cơ Mini Wireless 75%",
      category: "Thiết bị",
      price: 890000,
      image: "https://images.unsplash.com/photo-1547394765-185e1e68f34e?auto=format&fit=crop&w=600&q=80",
      fallbackImage: mechKeyboardImg,
      stock: "Còn 3 cái"
    },
    comments: [
      { id: 6001, author: "Hoàng Tuấn Kiệt", time: "14:35", text: "Switch loại gì vậy bạn ơi, gõ có ồn không?" },
      { id: 6002, author: "Đặng Khánh Linh", time: "14:40", text: "Red switch silent nên gõ rất êm nhé!" }
    ]
  },
  {
    id: 7,
    author: "Hoàng Tuấn Kiệt",
    role: "DevOps Engineer",
    topic: "Công nghệ",
    time: "15:10",
    content: "Tai nghe chụp tai chống ồn chủ động ANC giúp tập trung tối đa khi họp online và debug hệ thống.",
    likes: 22,
    liked: false,
    product: {
      id: 107,
      name: "Tai Nghe Chống Ồn Studio ANC",
      category: "Âm thanh",
      price: 1250000,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
      fallbackImage: ancHeadsetImg,
      stock: "Còn 5 cái"
    },
    comments: [
      { id: 7001, author: "Bùi Thanh Thảo", time: "15:25", text: "Pin dùng được khoảng bao nhiêu tiếng vậy anh?" }
    ]
  },
  {
    id: 8,
    author: "Bùi Thanh Thảo",
    role: "Data Analyst",
    topic: "Chia sẻ",
    time: "16:05",
    content: "Giá đỡ laptop hợp kim nhôm nguyên khối giúp nâng tầm nhìn, giảm mỏi cổ khi ngồi code nhiều giờ.",
    likes: 18,
    liked: false,
    product: {
      id: 108,
      name: "Giá Đỡ Laptop Hợp Kim Nhôm",
      category: "Phụ kiện",
      price: 245000,
      image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=600&q=80",
      fallbackImage: laptopStandImg,
      stock: "Còn hàng"
    },
    comments: [
      { id: 8001, author: "Nguyễn Minh Anh", time: "16:20", text: "Chắc chắn lắm, dùng cho laptop 15.6 inch thoải mái." }
    ]
  },
  {
    id: 9,
    author: "Phan Đức Mạnh",
    role: "Mobile Developer",
    topic: "Công nghệ",
    time: "16:30",
    content: "Chuột công thái học không dây MX Pro hỗ trợ cuộn siêu tốc, dùng cả ngày không bị đau cổ tay.",
    likes: 29,
    liked: false,
    product: {
      id: 109,
      name: "Chuột Không Dây Công Thái Học MX Pro",
      category: "Thiết bị",
      price: 750000,
      image: "https://images.unsplash.com/photo-1605773527852-c546a8584ea3?auto=format&fit=crop&w=600&q=80",
      fallbackImage: wirelessMouseImg,
      stock: "Còn hàng"
    },
    comments: [
      { id: 9001, author: "Lê Hoài Nam", time: "16:42", text: "Con này sạc USB-C dùng cả tháng mới phải sạc lại." }
    ]
  },
  {
    id: 10,
    author: "Ngô Hải Yến",
    role: "Tech Lead",
    topic: "Công nghệ",
    time: "17:00",
    content:
      "Màn hình 27 inch 4K IPS chuẩn màu 99% sRGB, độ sáng 400 nits và hỗ trợ cổng USB-C sạc ngược 65W trực tiếp cho laptop. Chia đôi màn hình mở VS Code bên trái và trình duyệt xem kết quả bên phải cực kỳ sắc nét và thoải mái!",
    likes: 45,
    liked: false,
    product: {
      id: 110,
      name: "Màn Hình Lập Trình 27\" 4K IPS",
      category: "Thiết bị",
      price: 6890000,
      image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=600&q=80",
      fallbackImage: monitor4kImg,
      stock: "Còn 2 cái"
    },
    comments: [
      { id: 10001, author: "Trần Quốc Bảo", time: "17:12", text: "Có cổng Type-C xuất hình kiêm sạc laptop luôn không chị?" },
      { id: 10002, author: "Ngô Hải Yến", time: "17:15", text: "Có sạc ngược 65W luôn nhé, rất gọn bàn làm việc!" }
    ]
  },
  {
    id: 11,
    author: "Đỗ Thành Đạt",
    role: "Cloud Architect",
    topic: "Công nghệ",
    time: "17:30",
    content: "Hub chuyển đổi USB-C 8-in-1 vỏ nhôm tản nhiệt tốt, đầy đủ HDMI 4K, LAN RJ45 và sạc nhanh PD 100W.",
    likes: 21,
    liked: false,
    product: {
      id: 111,
      name: "Hub Chuyển Đổi USB-C 8-in-1 100W",
      category: "Phụ kiện",
      price: 490000,
      image: "https://images.unsplash.com/photo-1593710876123-b497c553f7b0?auto=format&fit=crop&w=600&q=80",
      fallbackImage: usbHubImg,
      stock: "Còn hàng"
    },
    comments: []
  },
  {
    id: 12,
    author: "Trịnh Ngọc Mai",
    role: "System Admin",
    topic: "Công nghệ",
    time: "18:05",
    content: "Ổ cứng di động SSD NVMe 1TB tốc độ đọc 1050MB/s, backup source code và video 4K chỉ trong vài giây.",
    likes: 34,
    liked: false,
    product: {
      id: 112,
      name: "Ổ Cứng Di Động SSD NVMe 1TB",
      category: "Lưu trữ",
      price: 1950000,
      image: "https://images.unsplash.com/photo-1617766722883-b4f223ec6e41?auto=format&fit=crop&w=600&q=80",
      fallbackImage: ssdNvmeImg,
      stock: "Còn 4 cái"
    },
    comments: [
      { id: 12001, author: "Võ Gia Huy", time: "18:19", text: "Nhỏ gọn bỏ túi quần được luôn, tốc độ copy rất nhanh." }
    ]
  },
  {
    id: 13,
    author: "Lý Minh Khôi",
    role: "Scrum Master",
    topic: "Công nghệ",
    time: "18:40",
    content: "Webcam 4K tự động lấy nét và lọc ồn micro kép, họp stand-up hay thuyết trình đồ án rõ nét từng chi tiết.",
    likes: 17,
    liked: false,
    product: {
      id: 113,
      name: "Webcam 4K Auto-Focus Họp Online",
      category: "Thiết bị",
      price: 1120000,
      image: "https://images.unsplash.com/photo-1733945761558-e24d0620e1c4?auto=format&fit=crop&w=600&q=80",
      fallbackImage: webcam4kImg,
      stock: "Còn hàng"
    },
    comments: []
  },
  {
    id: 14,
    author: "Tạ Phương Anh",
    role: "Security Engineer",
    topic: "Công nghệ",
    time: "19:10",
    content: "Đồng hồ thông minh TechWatch Ultra đo nhịp tim, nhắc đứng dậy vận động khi ngồi code quá 1 tiếng.",
    likes: 38,
    liked: false,
    product: {
      id: 114,
      name: "Đồng Hồ Thông Minh TechWatch Ultra",
      category: "Thiết bị",
      price: 2490000,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
      fallbackImage: smartwatchImg,
      stock: "Còn 3 cái"
    },
    comments: [
      { id: 14001, author: "Phạm Thu Hà", time: "19:22", text: "Thiết kế đẹp quá, có chống nước đi mưa không bạn?" }
    ]
  },
  {
    id: 15,
    author: "Chu Quang Vinh",
    role: "Android Dev",
    topic: "Công nghệ",
    time: "19:45",
    content: "Pin sạc dự phòng 20.000mAh công suất 65W sạc được cả MacBook, laptop Type-C lẫn điện thoại khi ra quán cafe.",
    likes: 26,
    liked: false,
    product: {
      id: 115,
      name: "Sạc Dự Phòng 20.000mAh Sạc Nhanh 65W",
      category: "Lưu trữ",
      price: 690000,
      image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80",
      fallbackImage: powerbankImg,
      stock: "Còn hàng"
    },
    comments: [
      { id: 15001, author: "Hoàng Tuấn Kiệt", time: "19:58", text: "Cứu cánh mỗi lần cúp điện giữa lúc đang deploy!" }
    ]
  },
  {
    id: 16,
    author: "Mai Thảo Vy",
    role: "Frontend Intern",
    topic: "Học tập",
    time: "20:15",
    content: "Đèn treo màn hình LED Bar chống chói, chỉnh được 3 tông màu sáng vàng/trắng bảo vệ mắt khi học bài tối.",
    likes: 24,
    liked: false,
    product: {
      id: 116,
      name: "Đèn Treo Màn Hình Chống Cận LED Bar",
      category: "Phụ kiện",
      price: 420000,
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=600&q=80",
      fallbackImage: deskLampImg,
      stock: "Còn hàng"
    },
    comments: []
  },
  {
    id: 17,
    author: "Kiều Gia Bảo",
    role: "Sound & Media",
    topic: "Chia sẻ",
    time: "20:50",
    content: "Loa Bluetooth Mini Studio âm bass ấm, kết nối ổn định 5.3, mở nhạc lofi ngồi code cực chill.",
    likes: 20,
    liked: false,
    product: {
      id: 117,
      name: "Loa Bluetooth Mini Studio Bass",
      category: "Âm thanh",
      price: 580000,
      image: "https://images.unsplash.com/photo-1558537348-c0f8e733989d?auto=format&fit=crop&w=600&q=80",
      fallbackImage: bluetoothSpeakerImg,
      stock: "Còn hàng"
    },
    comments: [
      { id: 17001, author: "Bùi Thanh Thảo", time: "21:05", text: "Nhỏ mà âm thanh nghe rất trong trẻo!" }
    ]
  },
  {
    id: 18,
    author: "Vũ Nhật Minh",
    role: "AI Engineer",
    topic: "Học tập",
    time: "21:20",
    content:
      "Máy tính bảng 11 inch tần số quét 120Hz kèm bút cảm ứng độ trễ thấp, cực kỳ phù hợp để vẽ wireframe, ghi chú bài giảng môn Ứng dụng Web và đọc tài liệu PDF mượt mà cả ngày dài.",
    likes: 41,
    liked: false,
    product: {
      id: 118,
      name: "Máy Tính Bảng 11\" Kèm Bút Cảm Ứng",
      category: "Thiết bị",
      price: 7490000,
      image: "https://images.unsplash.com/photo-1554415707-c1426270e0da?auto=format&fit=crop&w=600&q=80",
      fallbackImage: tabletProImg,
      stock: "Còn 2 cái"
    },
    comments: [
      { id: 18001, author: "Nguyễn Minh Anh", time: "21:30", text: "Vẽ sơ đồ thuật toán trên màn hình này chắc thích lắm!" }
    ]
  }
];
