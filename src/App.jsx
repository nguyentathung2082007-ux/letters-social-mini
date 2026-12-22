import { useEffect, useState } from "react";
import Header from "./components/Header";
import HomePage from "./components/HomePage";
import SearchBar from "./components/SearchBar";
import CreatePostForm from "./components/CreatePostForm";
import NewsFeed from "./components/NewsFeed";
import Cart from "./components/Cart";
import SavedProducts from "./components/SavedProducts";
import Footer from "./components/Footer";
import { initialPosts, TOPICS } from "./data/posts";

const CATEGORIES = ["Tất cả", "Thiết bị", "Phụ kiện", "Âm thanh", "Lưu trữ", "Tài liệu", "Đồng phục"];
const POSTS_KEY = "letters_posts";
const CART_KEY = "letters_cart";
const SAVED_KEY = "letters_saved";

function loadPosts() {
  try {
    const saved = localStorage.getItem(POSTS_KEY);
    if (!saved) return initialPosts;
    const parsed = JSON.parse(saved);

    const originIds = new Set(initialPosts.map(item => item.id));
    // Giữ lại các bài viết do người dùng tự đăng mới
    const userPosts = parsed.filter(item => !originIds.has(item.id));
    // Giữ lượt thích & bình luận đã lưu cho bài mẫu, đồng thời cập nhật dữ liệu mới từ initialPosts
    const mergedOrigin = initialPosts.map(origin => {
      const oldPost = parsed.find(item => item.id === origin.id);
      if (!oldPost) return origin;
      return {
        ...origin,
        likes: oldPost.likes,
        liked: oldPost.liked,
        comments: oldPost.comments
      };
    });

    return [...userPosts, ...mergedOrigin];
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
      const origin = initialPosts.find(post => post.product?.id === item.id);
      return origin
        ? { ...item, image: origin.product.image, fallbackImage: origin.product.fallbackImage }
        : item;
    });
  } catch {
    return [];
  }
}

function loadSavedIds() {
  try {
    const saved = localStorage.getItem(SAVED_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function App() {
  const [activeTab, setActiveTab] = useState("feed");
  const [posts, setPosts] = useState(loadPosts);
  const [showForm, setShowForm] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");
  const [likedOnly, setLikedOnly] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");
  const [cart, setCart] = useState(loadCart);
  const [savedProductIds, setSavedProductIds] = useState(loadSavedIds);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);
  const totalComments = posts.reduce((sum, post) => sum + post.comments.length, 0);
  const savedPosts = posts.filter(
    post => post.product && savedProductIds.includes(post.product.id)
  );

  // Bài 4 & Bài 5C: Lọc bảng tin theo chủ đề và trạng thái đã thích
  const feedPosts = posts.filter(post => {
    const matchTopic = selectedTopic === "Tất cả" || post.topic === selectedTopic;
    const matchLiked = !likedOnly || post.liked;
    return matchTopic && matchLiked;
  });

  // Bài tập nâng cao: chỉ hiển thị nút "Xóa bộ lọc" khi có ít nhất 1 bộ lọc đang bật
  const hasFeedFilter = selectedTopic !== "Tất cả" || likedOnly;

  // Lọc trên tab Tìm kiếm theo danh mục, từ khóa và chủ đề
  const searchPosts = posts.filter(post => {
    const matchCategory =
      selectedCategory === "Tất cả" || post.product?.category === selectedCategory;

    const text = keyword.trim().toLowerCase();
    const matchKeyword =
      !text ||
      post.author.toLowerCase().includes(text) ||
      post.role.toLowerCase().includes(text) ||
      (post.topic || "").toLowerCase().includes(text) ||
      post.content.toLowerCase().includes(text) ||
      (post.product?.name || "").toLowerCase().includes(text) ||
      (post.product?.category || "").toLowerCase().includes(text);

    return matchCategory && matchKeyword;
  });

  const hasSearchFilter = keyword.trim() !== "" || selectedCategory !== "Tất cả";

  function handleResetFeedFilters() {
    setSelectedTopic("Tất cả");
    setLikedOnly(false);
  }

  function handleResetSearchFilters() {
    setKeyword("");
    setSelectedCategory("Tất cả");
  }

  function handleAddPost(newPost) {
    setPosts(prev => [newPost, ...prev]);
    setShowForm(false);
  }

  function handleLike(id) {
    setPosts(prev =>
      prev.map(post => {
        if (post.id !== id) return post;
        return {
          ...post,
          liked: !post.liked,
          likes: post.likes + (post.liked ? -1 : 1)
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

  function handleToggleSave(productId) {
    setSavedProductIds(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [productId, ...prev]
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
    localStorage.setItem(SAVED_KEY, JSON.stringify(savedProductIds));
  }, [savedProductIds]);

  useEffect(() => {
    const titles = {
      feed: `Dành cho bạn (${feedPosts.length}/${posts.length}) • Letters`,
      search: "Tìm kiếm • Letters",
      saved: `Đã lưu (${savedPosts.length}) • Letters`,
      cart: `Giỏ hàng (${totalItems}) • Letters`,
      profile: "Nguyễn Tất Hùng (@nguyentathung)"
    };
    document.title = titles[activeTab];
  }, [activeTab, feedPosts.length, posts.length, savedPosts.length, totalItems]);

  const pageHeading = {
    feed: "Dành cho bạn",
    search: "Tìm kiếm",
    saved: "Sản phẩm đã lưu",
    cart: "Giỏ hàng",
    profile: "Trang cá nhân"
  }[activeTab];

  return (
    <div className="app-shell">
      <Header
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        cartCount={totalItems}
        savedCount={savedPosts.length}
      />

      <div className="main-column">
        <div className="top-bar">
          <h2>{pageHeading}</h2>
        </div>

        <main className="thread-container">
          {activeTab === "feed" && (
            <>
              {/* Thanh công cụ Bảng tin: Tạo bài viết (Bài 2), Lọc chủ đề (Bài 4), Chỉ xem bài đã thích (Bài 5C), Bộ đếm & Xóa bộ lọc (Nâng cao) */}
              <div className="feed-controls">
                <div className="feed-controls-top">
                  <button
                    type="button"
                    className={showForm ? "outline-btn" : "black-btn"}
                    onClick={() => setShowForm(v => !v)}
                  >
                    {showForm ? "Đóng biểu mẫu" : "+ Tạo bài viết"}
                  </button>

                  <div className="filter-group">
                    <label className="topic-select-wrap" htmlFor="topic-filter">
                      <span>Chủ đề</span>
                      <select
                        id="topic-filter"
                        value={selectedTopic}
                        onChange={e => setSelectedTopic(e.target.value)}
                      >
                        {TOPICS.map(topic => (
                          <option key={topic} value={topic}>
                            {topic}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="liked-checkbox">
                      <input
                        type="checkbox"
                        checked={likedOnly}
                        onChange={e => setLikedOnly(e.target.checked)}
                      />
                      <span>Chỉ xem bài đã thích</span>
                    </label>
                  </div>
                </div>

                <div className="feed-status-bar">
                  <span className="feed-counter">
                    Đang hiển thị <strong>{feedPosts.length}/{posts.length}</strong> bài viết
                  </span>

                  {hasFeedFilter && (
                    <button
                      type="button"
                      className="reset-filter-btn"
                      onClick={handleResetFeedFilters}
                    >
                      Xóa bộ lọc
                    </button>
                  )}
                </div>

                {showForm && <CreatePostForm onAddPost={handleAddPost} />}
              </div>

              <NewsFeed
                posts={feedPosts}
                onLike={handleLike}
                onAddToCart={handleAddToCart}
                onAddComment={handleAddComment}
                savedProductIds={savedProductIds}
                onToggleSave={handleToggleSave}
                hasActiveFilter={hasFeedFilter}
                onResetFilters={handleResetFeedFilters}
              />
            </>
          )}

          {activeTab === "search" && (
            <>
              <div className="search-panel">
                <SearchBar keyword={keyword} onSearch={setKeyword} />
                <div className="category-bar">
                  {CATEGORIES.map(category => (
                    <button
                      key={category}
                      type="button"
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
                <div className="feed-status-bar search-status-row">
                  <span className="feed-counter">
                    Đang hiển thị <strong>{searchPosts.length}/{posts.length}</strong> bài viết
                  </span>
                  {hasSearchFilter && (
                    <button
                      type="button"
                      className="reset-filter-btn"
                      onClick={handleResetSearchFilters}
                    >
                      Xóa bộ lọc
                    </button>
                  )}
                </div>
              </div>
              <NewsFeed
                posts={searchPosts}
                onLike={handleLike}
                onAddToCart={handleAddToCart}
                onAddComment={handleAddComment}
                savedProductIds={savedProductIds}
                onToggleSave={handleToggleSave}
                hasActiveFilter={hasSearchFilter}
                onResetFilters={handleResetSearchFilters}
              />
            </>
          )}

          {activeTab === "saved" && (
            <SavedProducts
              savedPosts={savedPosts}
              onToggleSave={handleToggleSave}
              onAddToCart={handleAddToCart}
              onGoToFeed={() => setActiveTab("feed")}
            />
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
              savedCount={savedPosts.length}
              onGoToFeed={() => setActiveTab("feed")}
              onOpenCart={() => setActiveTab("cart")}
              onOpenSaved={() => setActiveTab("saved")}
            />
          )}
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
