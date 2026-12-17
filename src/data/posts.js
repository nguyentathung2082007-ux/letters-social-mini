import reactHandbookImg from "../assets/products/react-handbook.svg";
import devStickersImg from "../assets/products/dev-stickers.svg";
import ebookJsxImg from "../assets/products/ebook-jsx.svg";
import techTshirtImg from "../assets/products/tech-tshirt.svg";
import coffeeMugImg from "../assets/products/coffee-mug.svg";
import mechKeyboardImg from "../assets/products/mech-keyboard.svg";
import ancHeadsetImg from "../assets/products/anc-headset.svg";
import laptopStandImg from "../assets/products/laptop-stand.svg";

export const initialPosts = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    role: "Frontend Team",
    time: "08:30",
    content: "Hôm nay bắt đầu học React! Mình chia sẻ cuốn sổ tay React cơ bản in màu cho các bạn mới bắt đầu.",
    likes: 14,
    liked: false,
    product: {
      id: 101,
      name: "Sổ tay React Cơ Bản (Bản in màu)",
      category: "Tài liệu",
      price: 85000,
      image: reactHandbookImg,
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
    time: "09:15",
    content: "Mình vừa tạo Component đầu tiên và thiết kế thêm bộ sticker React & Vite chống nước dán laptop.",
    likes: 19,
    liked: false,
    product: {
      id: 102,
      name: "Bộ Sticker React & Vite (15 mẫu)",
      category: "Phụ kiện",
      price: 35000,
      image: devStickersImg,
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
    time: "10:00",
    content: "Props giúp tái sử dụng giao diện cực tốt. Tổng hợp bộ Ebook 50 bài tập thực hành JSX & Props có lời giải.",
    likes: 12,
    liked: false,
    product: {
      id: 103,
      name: "Ebook 50 Bài Tập JSX & Props",
      category: "Tài liệu",
      price: 60000,
      image: ebookJsxImg,
      stock: "Còn hàng"
    },
    comments: [
      { id: 3001, author: "Võ Gia Huy", time: "10:18", text: "Đúng tài liệu mình đang cần để ôn tập buổi 3!" }
    ]
  },
  {
    id: 4,
    author: "Phạm Thu Hà",
    role: "Product Manager",
    time: "11:20",
    content: "State thay đổi, giao diện cập nhật. Đợt áo thun đồng phục công nghệ ITC Dev chất cotton 100% đã về hàng!",
    likes: 27,
    liked: false,
    product: {
      id: 104,
      name: "Áo Thun Công Nghệ ITC Dev",
      category: "Đồng phục",
      price: 165000,
      image: techTshirtImg,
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
    time: "13:45",
    content: "Cùng xây dựng Letters Social Mini! Ly sứ giữ nhiệt { CODE } dành cho team chạy deadline.",
    likes: 16,
    liked: false,
    product: {
      id: 105,
      name: "Ly Sứ Giữ Nhiệt Code & Coffee",
      category: "Phụ kiện",
      price: 110000,
      image: coffeeMugImg,
      stock: "Còn hàng"
    },
    comments: []
  },
  {
    id: 6,
    author: "Đặng Khánh Linh",
    role: "QA Automation",
    time: "14:20",
    content: "Pass lại bàn phím cơ layout 75% gõ cực êm, phù hợp làm việc văn phòng và lập trình.",
    likes: 31,
    liked: false,
    product: {
      id: 106,
      name: "Bàn Phím Cơ Mini Wireless 75%",
      category: "Thiết bị",
      price: 890000,
      image: mechKeyboardImg,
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
    time: "15:10",
    content: "Tai nghe chụp tai chống ồn chủ động ANC giúp tập trung tối đa khi họp online và debug hệ thống.",
    likes: 22,
    liked: false,
    product: {
      id: 107,
      name: "Tai Nghe Chống Ồn Studio ANC",
      category: "Thiết bị",
      price: 1250000,
      image: ancHeadsetImg,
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
    time: "16:05",
    content: "Giá đỡ laptop hợp kim nhôm nguyên khối giúp nâng tầm nhìn, giảm mỏi cổ khi ngồi code nhiều giờ.",
    likes: 18,
    liked: false,
    product: {
      id: 108,
      name: "Giá Đỡ Laptop Hợp Kim Nhôm",
      category: "Thiết bị",
      price: 245000,
      image: laptopStandImg,
      stock: "Còn hàng"
    },
    comments: [
      { id: 8001, author: "Nguyễn Minh Anh", time: "16:20", text: "Chắc chắn lắm, dùng cho laptop 15.6 inch thoải mái." }
    ]
  }
];
