import { useEffect, useState } from "react";
import Header from "./components/Header";
import HomePage from "./components/HomePage";
import SearchBar from "./components/SearchBar";
import NewsFeed from "./components/NewsFeed";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";

const CATEGORIES = ["Tất cả", "Tài liệu", "Phụ kiện", "Đồng phục", "Thiết bị"];
const POSTS_KEY = "letters_posts";
const CART_KEY = "letters_cart";

// Đọc danh sách bài viết (gồm lượt thích và bình luận) đã lưu trong localStorage
function loadPosts() {
  try {
    const saved = localStorage.getItem(POSTS_KEY);
    if (!saved) return initialPosts;
    const parsed = JSON.parse(saved);
    return parsed.map(post => {
      const origin = initialPosts.find(item => item.id === post.id);
      return origin
        ? { ...post, product: { ...post.product, image: origin.product.image } }
        : post;
    });
  } catch {
    return initialPosts;
  }
}

// Đọc giỏ hàng đã lưu trong localStorage
function loadCart() {
  try {
    const saved = localStorage.getItem(CART_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return parsed.map(item => {
      const origin = initialPosts.find(post => post.product.id === item.id);
      return origin ? { ...item, image: origin.product.image } : item;
    });
  } catch {
    return [];
  }
}

function App() {
  // Tab đang hiển thị: "home" (Trang chủ) hoặc "feed" (Bảng tin & Sản phẩm)
  const [activeTab, setActiveTab] = useState("home");
  // Danh sách bài viết (khởi tạo từ localStorage để F5 không bị mất bình luận & lượt thích)
  const [posts, setPosts] = useState(loadPosts);
  // Bật/tắt bảng tin
  const [showFeed, setShowFeed] = useState(true);
  // Từ khóa tìm kiếm và danh mục đang lọc
  const [keyword, setKeyword] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");
  // Giỏ hàng (khởi tạo từ localStorage) và trạng thái đóng/mở giỏ
  const [cart, setCart] = useState(loadCart);
  const [showCart, setShowCart] = useState(false);

  // Các số liệu thống kê hiển thị trên Header và Dashboard Trang chủ
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);
  const totalComments = posts.reduce((sum, post) => sum + post.comments.length, 0);

  // Lấy 2 sản phẩm có nhiều lượt thích nhất để giới thiệu ở Trang chủ
  const featuredPosts = [...posts]
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 2);

  // Lọc bài viết theo cả danh mục và từ khóa tìm kiếm
  const filteredPosts = posts.filter(post => {
    const matchCategory =
      selectedCategory === "Tất cả" || post.product.category === selectedCategory;

    const text = keyword.trim().toLowerCase();
    const matchKeyword =
      !text ||
      post.author.toLowerCase().includes(text) ||
      post.role.toLowerCase().includes(text) ||
      post.content.toLowerCase().includes(text) ||
      post.product.name.toLowerCase().includes(text) ||
      post.product.category.toLowerCase().includes(text);

    return matchCategory && matchKeyword;
  });

  // Bấm thích / hủy thích bài viết
  function handleLike(id) {
    setPosts(prev =>
      prev.map(post => {
        if (post.id !== id) return post;
        return {
          ...post,
          liked: !post.liked,
          likes: post.liked ? post.likes - 1 : post.likes + 1
        };
      })
    );
  }

  // Thêm bình luận mới vào đúng bài viết theo postId
  function handleAddComment(postId, author, text) {
    const now = new Date();
    const time = now.toTimeString().slice(0, 5); // Định dạng giờ:phút (VD: 09:45)

    setPosts(prev =>
      prev.map(post => {
        if (post.id !== postId) return post;
        const newComment = {
          id: Date.now(),
          author,
          time,
          text
        };
        return {
          ...post,
          comments: [...post.comments, newComment]
        };
      })
    );
  }

  // Thêm sản phẩm vào giỏ
  function handleAddToCart(product) {
    setCart(prev => {
      const found = prev.find(item => item.id === product.id);
      if (found) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }

  function handleIncrease(id) {
    setCart(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function handleDecrease(id) {
    setCart(prev =>
      prev
        .map(item =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter(item => item.quantity > 0)
    );
  }

  function handleRemove(id) {
    setCart(prev => prev.filter(item => item.id !== id));
  }

  function handleClearCart() {
    setCart([]);
  }

  function handleCheckout() {
    alert("Đặt hàng thành công! Cảm ơn bạn đã sử dụng Letters Workspace.");
    setCart([]);
    setShowCart(false);
  }

  // Tự động lưu bài viết (lượt thích & bình luận) vào localStorage mỗi khi posts thay đổi
  useEffect(() => {
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  }, [posts]);

  // Tự động lưu giỏ hàng vào localStorage mỗi khi cart thay đổi
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (activeTab === "home") {
      document.title = "Letters Workspace - Trang chủ cá nhân";
    } else {
      document.title = `Letters Workspace - ${filteredPosts.length} sản phẩm`;
    }
  }, [activeTab, filteredPosts.length]);

  return (
    <>
      <Header
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        cartCount={totalItems}
        onToggleCart={() => setShowCart(prev => !prev)}
      />

      <main className="page">
        {showCart && (
          <Cart
            items={cart}
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
            onRemove={handleRemove}
            onClear={handleClearCart}
            onCheckout={handleCheckout}
            onClose={() => setShowCart(false)}
          />
        )}

        {activeTab === "home" ? (
          <HomePage
            totalPosts={posts.length}
            totalLikes={totalLikes}
            totalComments={totalComments}
            cartCount={totalItems}
            featuredPosts={featuredPosts}
            onGoToFeed={() => setActiveTab("feed")}
            onOpenCart={() => setShowCart(true)}
          />
        ) : (
          <>
            {/* Thanh tìm kiếm và nút ẩn/hiện bảng tin */}
            <div className="toolbar">
              <SearchBar keyword={keyword} onSearch={setKeyword} />
              <button
                className="secondary-btn"
                onClick={() => setShowFeed(prev => !prev)}
              >
                {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
              </button>
            </div>

            {/* Bộ lọc danh mục sản phẩm */}
            <div className="category-bar">
              {CATEGORIES.map(category => (
                <button
                  key={category}
                  className={
                    selectedCategory === category
                      ? "category-pill active"
                      : "category-pill"
                  }
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            {showFeed && (
              <NewsFeed
                posts={filteredPosts}
                onLike={handleLike}
                onAddToCart={handleAddToCart}
                onAddComment={handleAddComment}
              />
            )}
          </>
        )}
      </main>

      <Footer />
    </>
  );
}

export default App;
