import { useEffect, useState } from "react";
import Header from "./components/Header";
import HomePage from "./components/HomePage";
import SearchBar from "./components/SearchBar";
import NewsFeed from "./components/NewsFeed";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";

const CATEGORIES = ["Tất cả", "Thiết bị", "Phụ kiện", "Âm thanh", "Lưu trữ", "Tài liệu", "Đồng phục"];
const POSTS_KEY = "letters_posts";
const CART_KEY = "letters_cart";

function loadPosts() {
  try {
    const saved = localStorage.getItem(POSTS_KEY);
    if (!saved) return initialPosts;
    const parsed = JSON.parse(saved);
    // Giữ lại lượt thích & bình luận đã lưu của bài cũ, đồng thời tự thêm các sản phẩm mới cập nhật trong initialPosts
    return initialPosts.map(origin => {
      const oldPost = parsed.find(item => item.id === origin.id);
      if (!oldPost) return origin;
      return {
        ...origin,
        likes: oldPost.likes,
        liked: oldPost.liked,
        comments: oldPost.comments
      };
    });
  } catch {
    return initialPosts;
  }
}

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
  // 4 tab giống app Threads: "feed" (Bảng tin), "search" (Tìm kiếm), "cart" (Giỏ hàng), "profile" (Trang cá nhân)
  const [activeTab, setActiveTab] = useState("feed");
  const [posts, setPosts] = useState(loadPosts);
  const [keyword, setKeyword] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");
  const [cart, setCart] = useState(loadCart);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);
  const totalComments = posts.reduce((sum, post) => sum + post.comments.length, 0);

  // Lọc bài viết theo danh mục và từ khóa (áp dụng trên tab Tìm kiếm)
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

  function handleAddComment(postId, author, text) {
    const now = new Date();
    const time = now.toTimeString().slice(0, 5);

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
    alert("Đặt hàng thành công!");
    setCart([]);
  }

  useEffect(() => {
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const titles = {
      feed: "Dành cho bạn • Letters",
      search: "Tìm kiếm • Letters",
      cart: `Giỏ hàng (${totalItems}) • Letters`,
      profile: "Nguyễn Tất Hùng (@nguyentathung)"
    };
    document.title = titles[activeTab];
  }, [activeTab, totalItems]);

  const pageHeading = {
    feed: "Dành cho bạn",
    search: "Tìm kiếm",
    cart: "Giỏ hàng",
    profile: "Trang cá nhân"
  }[activeTab];

  return (
    <div className="app-shell">
      <Header
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        cartCount={totalItems}
      />

      <div className="main-column">
        <div className="top-bar">
          <h2>{pageHeading}</h2>
        </div>

        <main className="thread-container">
          {activeTab === "feed" && (
            <NewsFeed
              posts={posts}
              onLike={handleLike}
              onAddToCart={handleAddToCart}
              onAddComment={handleAddComment}
            />
          )}

          {activeTab === "search" && (
            <>
              <div className="search-panel">
                <SearchBar keyword={keyword} onSearch={setKeyword} />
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
              </div>
              <NewsFeed
                posts={filteredPosts}
                onLike={handleLike}
                onAddToCart={handleAddToCart}
                onAddComment={handleAddComment}
              />
            </>
          )}

          {activeTab === "cart" && (
            <Cart
              items={cart}
              onIncrease={handleIncrease}
              onDecrease={handleDecrease}
              onRemove={handleRemove}
              onClear={handleClearCart}
              onCheckout={handleCheckout}
              onGoToFeed={() => setActiveTab("feed")}
            />
          )}

          {activeTab === "profile" && (
            <HomePage
              totalPosts={posts.length}
              totalLikes={totalLikes}
              totalComments={totalComments}
              cartCount={totalItems}
              onGoToFeed={() => setActiveTab("feed")}
              onOpenCart={() => setActiveTab("cart")}
            />
          )}
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
