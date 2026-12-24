import { useEffect, useRef, useState } from "react";
import Header from "./components/Header";
import HomePage from "./components/HomePage";
import SearchBar from "./components/SearchBar";
import CreatePostForm from "./components/CreatePostForm";
import NewsFeed from "./components/NewsFeed";
import Cart from "./components/Cart";
import SavedProducts from "./components/SavedProducts";
import WatchFeed from "./components/WatchFeed";
import MessagesPage from "./components/MessagesPage";
import UserProfileView from "./components/UserProfileView";
import RightPanel from "./components/RightPanel";
import ProductModal from "./components/ProductModal";
import Footer from "./components/Footer";
import { initialPosts, TOPICS } from "./data/posts";
import { initialWatchVideos, initialConversations } from "./data/socialData";
import { getPosts, sendPost } from "./services/postService";

const CATEGORIES = ["Tất cả", "Thiết bị", "Phụ kiện", "Âm thanh", "Lưu trữ", "Tài liệu", "Đồng phục"];
const POSTS_KEY = "letters_posts";
const CART_KEY = "letters_cart";
const SAVED_KEY = "letters_saved";
const SAVED_VIDEOS_KEY = "letters_saved_videos";
const THEME_KEY = "letters_theme";
const FOLLOWING_KEY = "letters_following";
const CHATS_KEY = "letters_chats";
const DEFAULT_FOLLOWING = ["Nguyễn Minh Anh", "Ngô Hải Yến"];

function loadLocalPosts() {
  try {
    const saved = localStorage.getItem(POSTS_KEY);
    if (!saved) return initialPosts;
    const parsed = JSON.parse(saved).filter(item => !String(item.id).startsWith("api-"));

    const originIds = new Set(initialPosts.map(item => item.id));
    const userPosts = parsed.filter(item => !originIds.has(item.id));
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

function loadSavedVideoIds() {
  try {
    const saved = localStorage.getItem(SAVED_VIDEOS_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function loadTheme() {
  try {
    return localStorage.getItem(THEME_KEY) || "light";
  } catch {
    return "light";
  }
}

function loadFollowing() {
  try {
    const saved = localStorage.getItem(FOLLOWING_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_FOLLOWING;
  } catch {
    return DEFAULT_FOLLOWING;
  }
}

function loadConversations() {
  try {
    const saved = localStorage.getItem(CHATS_KEY);
    return saved ? JSON.parse(saved) : initialConversations;
  } catch {
    return initialConversations;
  }
}

// Ghép bài viết từ API vào danh sách hiện tại nhưng không thêm trùng id
function mergeUniqueApiPosts(current, apiPosts) {
  const existingIds = new Set(current.map(post => post.id));
  const freshApiPosts = apiPosts.filter(post => !existingIds.has(post.id));
  return [...current, ...freshApiPosts];
}

function sortPostList(list, sortBy) {
  const copy = [...list];
  if (sortBy === "popular") {
    return copy.sort((a, b) => b.likes - a.likes);
  }
  if (sortBy === "price-asc") {
    return copy.sort((a, b) => (a.product?.price ?? Infinity) - (b.product?.price ?? Infinity));
  }
  if (sortBy === "price-desc") {
    return copy.sort((a, b) => (b.product?.price ?? -1) - (a.product?.price ?? -1));
  }
  return copy;
}

function App() {
  const [activeTab, setActiveTab] = useState("feed");
  const [theme, setTheme] = useState(loadTheme);
  const [posts, setPosts] = useState(loadLocalPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");
  const [likedOnly, setLikedOnly] = useState(false);
  const [sourceFilter, setSourceFilter] = useState("all");
  const [feedMode, setFeedMode] = useState("all"); // "all" (Tất cả mọi người) | "following" (Đang theo dõi)
  const [selectedAuthor, setSelectedAuthor] = useState("");
  const [followingAuthors, setFollowingAuthors] = useState(loadFollowing);
  const [sortBy, setSortBy] = useState("newest");
  const [keyword, setKeyword] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");
  const [cart, setCart] = useState(loadCart);
  const [savedProductIds, setSavedProductIds] = useState(loadSavedIds);
  const [savedVideoIds, setSavedVideoIds] = useState(loadSavedVideoIds);
  const [watchVideos, setWatchVideos] = useState(initialWatchVideos);
  const [conversations, setConversations] = useState(loadConversations);
  const [activeChatId, setActiveChatId] = useState(initialConversations[0].id);
  const [quickViewPost, setQuickViewPost] = useState(null);
  const [toast, setToast] = useState("");
  const toastTimerRef = useRef(null);

  // State kết nối REST API (Buổi 8)
  const [loading, setLoading] = useState(true);
  const [reloading, setReloading] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");

  function showToast(message) {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast("");
    }, 2600);
  }

  // Bài 2 (Buổi 8): Gọi GET từ JSONPlaceholder khi khởi động ứng dụng, có AbortController cleanup
  useEffect(() => {
    const controller = new AbortController();

    async function fetchInitialApiPosts() {
      try {
        setLoading(true);
        setError("");
        const apiPosts = await getPosts(controller.signal);
        setPosts(current => mergeUniqueApiPosts(current, apiPosts));
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Không tải được bài viết");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchInitialApiPosts();
    return () => controller.abort();
  }, []);

  // Bài tập nâng cao A: Nút "Tải lại từ API" có Loading riêng và không thêm trùng id
  async function handleReloadApi() {
    if (reloading) return;
    try {
      setReloading(true);
      setError("");
      const apiPosts = await getPosts();
      setPosts(current => mergeUniqueApiPosts(current, apiPosts));
      showToast(`Đã đồng bộ ${apiPosts.length} bài viết từ REST API`);
    } catch (err) {
      setError(err.message || "Không tải được bài viết");
      showToast("Không thể kết nối REST API, đang dùng dữ liệu cục bộ");
    } finally {
      setReloading(false);
    }
  }

  // Bài 2 & Bài tập nâng cao B: Gửi POST JSON lên API; chỉ trả về true (reset Form) khi gửi thành công
  async function handleAddPost(newPost) {
    try {
      setSending(true);
      setSendError("");
      await sendPost(newPost);

      const localPost = {
        id: `local-${Date.now()}`,
        ...newPost,
        likes: 0,
        liked: false,
        comments: [],
        source: "local"
      };

      setPosts(current => [localPost, ...current]);
      setShowForm(false);
      setShowFeed(true);
      setSelectedTopic("Tất cả");
      setLikedOnly(false);
      setSourceFilter("all");
      showToast("Đã gửi POST lên API và đăng bài viết mới thành công!");
      return true;
    } catch (err) {
      setSendError(err.message || "Gửi bài viết thất bại");
      return false;
    } finally {
      setSending(false);
    }
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);
  const totalComments = posts.reduce((sum, post) => sum + post.comments.length, 0);
  const unreadMessages = conversations.reduce((sum, c) => sum + (c.unread || 0), 0);
  const apiCount = posts.filter(post => String(post.id).startsWith("api-")).length;
  const localCount = posts.length - apiCount;
  const savedPosts = posts.filter(
    post => post.product && savedProductIds.includes(post.product.id)
  );
  const savedVideos = watchVideos.filter(video => savedVideoIds.includes(video.id));
  const totalSavedCount = savedPosts.length + savedVideos.length;

  // Lọc + sắp xếp cho Bảng tin (hỗ trợ xem tất cả, xem người đang theo dõi, hoặc xem 1 tài khoản cụ thể)
  const feedPosts = sortPostList(
    posts.filter(post => {
      const matchTopic = selectedTopic === "Tất cả" || post.topic === selectedTopic;
      const matchLiked = !likedOnly || post.liked;
      const isApi = String(post.id).startsWith("api-");
      const matchSource =
        sourceFilter === "all" ||
        (sourceFilter === "api" && isApi) ||
        (sourceFilter === "local" && !isApi);
      const matchAuthor = !selectedAuthor || post.author === selectedAuthor;
      const matchFollowing =
        selectedAuthor ||
        feedMode === "all" ||
        followingAuthors.includes(post.author);
      return matchTopic && matchLiked && matchSource && matchAuthor && matchFollowing;
    }),
    sortBy
  );

  const hasFeedFilter =
    selectedTopic !== "Tất cả" ||
    likedOnly ||
    sourceFilter !== "all" ||
    sortBy !== "newest" ||
    Boolean(selectedAuthor) ||
    feedMode === "following";

  // Lọc trên tab Tìm kiếm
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
    setSourceFilter("all");
    setSortBy("newest");
    setSelectedAuthor("");
    setFeedMode("all");
  }

  function handleToggleFollow(author) {
    const isAlreadyFollowing = followingAuthors.includes(author);
    setFollowingAuthors(prev =>
      isAlreadyFollowing
        ? prev.filter(name => name !== author)
        : [author, ...prev]
    );
    showToast(
      isAlreadyFollowing
        ? `Đã bỏ theo dõi ${author}`
        : `Đang theo dõi ${author} — bạn sẽ thấy bài mới của họ ở mục Đang theo dõi`
    );
  }

  function handleSelectAuthor(author) {
    setSelectedAuthor(author);
    setFeedMode("all");
    setActiveTab("feed");
    setShowFeed(true);
  }

  function handleGoToFollowingFeed() {
    setSelectedAuthor("");
    setFeedMode("following");
    setActiveTab("feed");
    setShowFeed(true);
  }

  function handleToggleWatchLike(videoId) {
    setWatchVideos(prev =>
      prev.map(video =>
        video.id === videoId
          ? { ...video, liked: !video.liked, likes: video.likes + (video.liked ? -1 : 1) }
          : video
      )
    );
  }

  function handleAddWatchVideo(newVideo) {
    setWatchVideos(prev => [newVideo, ...prev]);
    showToast("Đã đăng video mới vào Watch!");
  }

  function handleToggleSaveVideo(videoId) {
    const isAlreadySaved = savedVideoIds.includes(videoId);
    setSavedVideoIds(prev =>
      isAlreadySaved
        ? prev.filter(id => id !== videoId)
        : [videoId, ...prev]
    );
    showToast(isAlreadySaved ? "Đã bỏ lưu video" : "Đã lưu video vào mục Đã lưu");
  }

  function handleCopyLink(url, successMessage = "Đã sao chép đường link!") {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(url)
        .then(() => showToast(successMessage))
        .catch(() => showToast(`Link: ${url}`));
    } else {
      showToast(`Link: ${url}`);
    }
  }

  async function handleDownloadVideo(video) {
    try {
      showToast("Đang tải video về máy...");
      const response = await fetch(video.videoUrl);
      if (!response.ok) throw new Error("Không tải được file");
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `${video.id}.mp4`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
      showToast("Đã lưu video về máy thành công!");
    } catch {
      // Nếu trình duyệt/server chặn tải trực tiếp (CORS), mở link video ở tab mới để người dùng lưu
      window.open(video.videoUrl, "_blank", "noopener,noreferrer");
      showToast("Đã mở video ở tab mới — bấm dấu 3 chấm để tải về máy!");
    }
  }

  function handleShareProduct(post) {
    if (!post?.product) return;
    const shareUrl = `${window.location.origin}${window.location.pathname}#product-${post.product.id}`;
    const shareText = `${post.product.name} - ${post.product.price.toLocaleString("vi-VN")}đ (${shareUrl})`;
    handleCopyLink(shareText, `Đã sao chép link chia sẻ "${post.product.name}"!`);
  }

  function handleAddWatchComment(videoId, text) {
    const nowTime = new Date().toTimeString().slice(0, 5);
    setWatchVideos(prev =>
      prev.map(video =>
        video.id === videoId
          ? {
              ...video,
              comments: [
                ...(video.comments || []),
                {
                  id: `wc-${Date.now()}`,
                  author: "Nguyễn Tất Hùng",
                  time: nowTime,
                  text
                }
              ]
            }
          : video
      )
    );
    showToast("Đã đăng bình luận trên clip!");
  }

  function handleSelectChat(chatId) {
    setActiveChatId(chatId);
    setConversations(prev =>
      prev.map(chat => (chat.id === chatId ? { ...chat, unread: 0 } : chat))
    );
  }

  // Bấm Inbox từ bài đăng, sản phẩm, Watch hoặc trang cá nhân -> mở/tạo hội thoại trực tiếp
  function handleStartChat(author, product = null) {
    const nowTime = new Date().toTimeString().slice(0, 5);
    const existing = conversations.find(
      chat => chat.author === author && (!product || chat.type === "trade" || chat.type === "direct")
    );

    if (existing) {
      if (product) {
        const inquiryMsg = {
          id: `msg-${Date.now()}`,
          sender: "me",
          text: `Chào ${author}, mình quan tâm sản phẩm "${product.name}". Món này còn không ạ?`,
          product,
          time: nowTime
        };
        setConversations(prev =>
          prev.map(chat =>
            chat.id === existing.id
              ? {
                  ...chat,
                  type: "trade",
                  unread: 0,
                  messages: [...chat.messages, inquiryMsg]
                }
              : chat
          )
        );
      } else {
        setConversations(prev =>
          prev.map(chat => (chat.id === existing.id ? { ...chat, unread: 0 } : chat))
        );
      }
      setActiveChatId(existing.id);
    } else {
      const newChatId = `chat-${Date.now()}`;
      const newMessages = product
        ? [
            {
              id: `msg-${Date.now()}`,
              sender: "me",
              text: `Chào ${author}, mình quan tâm sản phẩm "${product.name}". Món này còn không ạ?`,
              product,
              time: nowTime
            }
          ]
        : [
            {
              id: `msg-${Date.now()}`,
              sender: author,
              text: `Xin chào! Bạn cần trao đổi gì cứ nhắn mình nhé.`,
              time: nowTime
            }
          ];

      const newChat = {
        id: newChatId,
        name: author,
        author,
        type: product ? "trade" : "direct",
        role: product ? "Mua bán & Trao đổi" : "Trò chuyện trực tiếp",
        online: true,
        unread: 0,
        messages: newMessages
      };

      setConversations(prev => [newChat, ...prev]);
      setActiveChatId(newChatId);
    }

    setActiveTab("messages");
    showToast(`Đã mở hộp thoại nhắn tin với ${author}`);
  }

  function handleSendMessage(chatId, text) {
    const nowTime = new Date().toTimeString().slice(0, 5);
    const outgoing = {
      id: `msg-${Date.now()}`,
      sender: "me",
      text,
      time: nowTime
    };

    const targetChat = conversations.find(c => c.id === chatId);

    setConversations(prev =>
      prev.map(chat =>
        chat.id === chatId
          ? { ...chat, unread: 0, messages: [...chat.messages, outgoing] }
          : chat
      )
    );

    // Mô phỏng phản hồi nhanh để trải nghiệm trò chuyện sống động
    if (targetChat) {
      setTimeout(() => {
        const replyTime = new Date().toTimeString().slice(0, 5);
        const replySender =
          targetChat.type === "group" ? "Thành viên nhóm" : targetChat.name;
        const replyText =
          targetChat.type === "trade"
            ? "Mình đã nhận được tin nhắn nhé! Sản phẩm hiện vẫn còn hàng, bạn có thể thêm vào giỏ hoặc hẹn gặp trực tiếp tại trường."
            : "Mình đã nhận được tin nhắn rồi nhé! Cảm ơn bạn đã kết nối trên Letters 4.0.";

        setConversations(prev =>
          prev.map(chat =>
            chat.id === chatId
              ? {
                  ...chat,
                  messages: [
                    ...chat.messages,
                    {
                      id: `reply-${Date.now()}`,
                      sender: replySender,
                      text: replyText,
                      time: replyTime
                    }
                  ]
                }
              : chat
          )
        );
      }, 900);
    }
  }

  function handleCreateGroup(groupName) {
    const nowTime = new Date().toTimeString().slice(0, 5);
    const newGroupId = `group-${Date.now()}`;
    const newGroup = {
      id: newGroupId,
      name: groupName,
      type: "group",
      role: "Nhóm mới · 1 thành viên",
      online: true,
      unread: 0,
      messages: [
        {
          id: `msg-${Date.now()}`,
          sender: "me",
          text: `Đã tạo nhóm "${groupName}". Chào mừng mọi người tham gia!`,
          time: nowTime
        }
      ]
    };

    setConversations(prev => [newGroup, ...prev]);
    setActiveChatId(newGroupId);
    showToast(`Đã tạo nhóm "${groupName}" thành công!`);
  }

  function handleResetSearchFilters() {
    setKeyword("");
    setSelectedCategory("Tất cả");
  }

  function handleQuickSelectTopic(topic) {
    setSelectedTopic(prev => (prev === topic ? "Tất cả" : topic));
    setActiveTab("feed");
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
    showToast("Đã gửi bình luận!");
  }

  function handleToggleSave(productId) {
    const isAlreadySaved = savedProductIds.includes(productId);
    setSavedProductIds(prev =>
      isAlreadySaved
        ? prev.filter(id => id !== productId)
        : [productId, ...prev]
    );
    showToast(isAlreadySaved ? "Đã bỏ lưu sản phẩm" : "Đã lưu sản phẩm vào mục Đã lưu");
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
    showToast(`Đã thêm "${product.name}" vào giỏ hàng`);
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
    showToast("Đã xóa sản phẩm khỏi giỏ hàng");
  }

  function handleClearCart() {
    setCart([]);
    showToast("Đã làm trống giỏ hàng");
  }

  function handleCheckout() {
    setCart([]);
    showToast("Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại Letters 4.0");
  }

  function handleToggleTheme() {
    setTheme(prev => (prev === "dark" ? "light" : "dark"));
  }

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  // Chỉ lưu bài cục bộ vào localStorage; bài API luôn tải mới từ REST API
  useEffect(() => {
    const localOnly = posts.filter(post => !String(post.id).startsWith("api-"));
    localStorage.setItem(POSTS_KEY, JSON.stringify(localOnly));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(SAVED_KEY, JSON.stringify(savedProductIds));
  }, [savedProductIds]);

  useEffect(() => {
    localStorage.setItem(SAVED_VIDEOS_KEY, JSON.stringify(savedVideoIds));
  }, [savedVideoIds]);

  useEffect(() => {
    localStorage.setItem(FOLLOWING_KEY, JSON.stringify(followingAuthors));
  }, [followingAuthors]);

  useEffect(() => {
    localStorage.setItem(CHATS_KEY, JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    const titles = {
      feed: `Letters Social Mini - ${posts.length} bài viết`,
      watch: "Watch • Letters 4.0",
      messages: `Tin nhắn${unreadMessages > 0 ? ` (${unreadMessages})` : ""} • Letters 4.0`,
      search: "Tìm kiếm • Letters 4.0",
      saved: `Đã lưu (${savedPosts.length}) • Letters 4.0`,
      cart: `Giỏ hàng (${totalItems}) • Letters 4.0`,
      profile: "Nguyễn Tất Hùng (@nguyentathung)"
    };
    document.title = titles[activeTab];
  }, [activeTab, posts.length, savedPosts.length, totalItems, unreadMessages]);

  const pageHeading = {
    feed: selectedAuthor ? `Trang cá nhân · ${selectedAuthor}` : "Dành cho bạn",
    watch: "Watch · Video công nghệ",
    messages: "Tin nhắn & Nhóm",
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
        savedCount={totalSavedCount}
        unreadMessages={unreadMessages}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <div className="workspace-layout">
        <div className="main-column">
          <div className="top-bar">
            <h2>{pageHeading}</h2>
            <button
              type="button"
              className="mobile-theme-btn"
              onClick={handleToggleTheme}
              title="Đổi giao diện Sáng / Tối"
            >
              {theme === "dark" ? "☀" : "☾"}
            </button>
          </div>

          <main className="thread-container">
            {activeTab === "feed" && selectedAuthor ? (
              /* Trang cá nhân hợp nhất của 1 thành viên: Bài viết + Bán hàng + Clip Watch */
              <UserProfileView
                author={selectedAuthor}
                authorPosts={posts.filter(p => p.author === selectedAuthor)}
                authorVideos={watchVideos.filter(v => v.author === selectedAuthor)}
                isFollowing={followingAuthors.includes(selectedAuthor)}
                followingAuthors={followingAuthors}
                savedProductIds={savedProductIds}
                onToggleFollow={handleToggleFollow}
                onStartChat={handleStartChat}
                onLike={handleLike}
                onAddToCart={handleAddToCart}
                onAddComment={handleAddComment}
                onToggleSave={handleToggleSave}
                onQuickView={setQuickViewPost}
                onSelectAuthor={handleSelectAuthor}
                onToggleWatchLike={handleToggleWatchLike}
                onShareProduct={handleShareProduct}
                onBack={() => setSelectedAuthor("")}
              />
            ) : activeTab === "feed" ? (
              <>
                {/* Thanh chuyển chế độ bảng tin: Tất cả mọi người vs Đang theo dõi */}
                <div className="feed-mode-tabs">
                  <button
                    type="button"
                    className={
                      feedMode === "all"
                        ? "feed-mode-tab active"
                        : "feed-mode-tab"
                    }
                    onClick={() => setFeedMode("all")}
                  >
                    Tất cả mọi người
                  </button>
                  <button
                    type="button"
                    className={
                      feedMode === "following"
                        ? "feed-mode-tab active"
                        : "feed-mode-tab"
                    }
                    onClick={() => setFeedMode("following")}
                  >
                    Đang theo dõi ({followingAuthors.length})
                  </button>
                </div>

                <div className="feed-controls">
                  {/* Hàng nút chính: Tạo bài viết, Ẩn/hiện bảng tin, Tải lại từ API */}
                  <div className="feed-primary-actions">
                    <button
                      type="button"
                      className={showForm ? "outline-btn" : "black-btn"}
                      onClick={() => {
                        setShowForm(v => !v);
                        setSendError("");
                      }}
                    >
                      {showForm ? "Đóng biểu mẫu" : "+ Tạo bài viết"}
                    </button>

                    <button
                      type="button"
                      className="outline-btn"
                      onClick={() => setShowFeed(v => !v)}
                    >
                      {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
                    </button>

                    <button
                      type="button"
                      className="outline-btn api-reload-btn"
                      onClick={handleReloadApi}
                      disabled={reloading || loading}
                    >
                      <span className={reloading ? "spin-icon" : ""}>↻</span>
                      <span>{reloading ? "Đang tải lại..." : "Tải lại từ API"}</span>
                    </button>
                  </div>

                  {/* Hàng bộ lọc: Chủ đề, Sắp xếp, Nguồn bài viết và Chỉ xem bài đã thích */}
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

                    <label className="topic-select-wrap" htmlFor="source-filter">
                      <span>Nguồn</span>
                      <select
                        id="source-filter"
                        value={sourceFilter}
                        onChange={e => setSourceFilter(e.target.value)}
                      >
                        <option value="all">Tất cả</option>
                        <option value="local">Cục bộ</option>
                        <option value="api">REST API</option>
                      </select>
                    </label>

                    <label className="topic-select-wrap" htmlFor="sort-filter">
                      <span>Sắp xếp</span>
                      <select
                        id="sort-filter"
                        value={sortBy}
                        onChange={e => setSortBy(e.target.value)}
                      >
                        <option value="newest">Mới nhất</option>
                        <option value="popular">Nhiều lượt thích</option>
                        <option value="price-asc">Giá thấp → cao</option>
                        <option value="price-desc">Giá cao → thấp</option>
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

                  {/* Bộ đếm hiển thị + Bài tập nâng cao C: số lượng bài Cục bộ & bài API */}
                  <div className="feed-status-bar">
                    <div className="counter-cluster">
                      <span className="feed-counter">
                        Đang hiển thị <strong>{feedPosts.length}/{posts.length}</strong> bài viết
                      </span>
                      {localCount > 0 && (
                        <span className="source-pill local">Cục bộ: {localCount}</span>
                      )}
                      {apiCount > 0 && (
                        <span className="source-pill api">API: {apiCount}</span>
                      )}
                    </div>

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

                  {/* Form đăng bài kèm trạng thái gửi POST và báo lỗi POST */}
                  {showForm && (
                    <div className="form-wrapper">
                      {sending && (
                        <p className="api-banner info" role="status">
                          Đang gửi bài viết lên REST API...
                        </p>
                      )}
                      {sendError && (
                        <p className="api-banner error" role="alert">
                          {sendError}. Nội dung biểu mẫu vẫn được giữ lại để bạn thử lại.
                        </p>
                      )}
                      <CreatePostForm onAddPost={handleAddPost} sending={sending} />
                    </div>
                  )}

                  {/* Trạng thái Loading / Error khi gọi GET API */}
                  {loading && (
                    <p className="api-banner info" role="status">
                      Đang tải bài viết từ API...
                    </p>
                  )}
                  {error && (
                    <p className="api-banner error" role="alert">
                      {error}. Đang dùng dữ liệu mẫu.
                    </p>
                  )}
                </div>

                {showFeed && (
                  <NewsFeed
                    posts={feedPosts}
                    onLike={handleLike}
                    onAddToCart={handleAddToCart}
                    onAddComment={handleAddComment}
                    savedProductIds={savedProductIds}
                    onToggleSave={handleToggleSave}
                    onQuickView={setQuickViewPost}
                    followingAuthors={followingAuthors}
                    onToggleFollow={handleToggleFollow}
                    onSelectAuthor={handleSelectAuthor}
                    onStartChat={handleStartChat}
                    onShareProduct={handleShareProduct}
                    hasActiveFilter={hasFeedFilter}
                    onResetFilters={handleResetFeedFilters}
                    emptyMessage={
                      feedMode === "following" && followingAuthors.length === 0
                        ? "Bạn chưa theo dõi tài khoản nào. Hãy chuyển sang 'Tất cả mọi người' và bấm + Theo dõi!"
                        : undefined
                    }
                  />
                )}
              </>
            ) : null}

            {activeTab === "watch" && (
              <WatchFeed
                videos={watchVideos}
                posts={posts}
                followingAuthors={followingAuthors}
                savedVideoIds={savedVideoIds}
                onToggleWatchLike={handleToggleWatchLike}
                onAddWatchComment={handleAddWatchComment}
                onToggleSaveVideo={handleToggleSaveVideo}
                onCopyLink={handleCopyLink}
                onDownloadVideo={handleDownloadVideo}
                onToggleFollow={handleToggleFollow}
                onSelectAuthor={handleSelectAuthor}
                onQuickView={setQuickViewPost}
                onAddToCart={handleAddToCart}
                onAddVideo={handleAddWatchVideo}
              />
            )}

            {activeTab === "messages" && (
              <MessagesPage
                conversations={conversations}
                activeChatId={activeChatId}
                onSelectChat={handleSelectChat}
                onSendMessage={handleSendMessage}
                onCreateGroup={handleCreateGroup}
                onSelectAuthor={handleSelectAuthor}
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
                  onQuickView={setQuickViewPost}
                  followingAuthors={followingAuthors}
                  onToggleFollow={handleToggleFollow}
                  onSelectAuthor={handleSelectAuthor}
                  onStartChat={handleStartChat}
                  onShareProduct={handleShareProduct}
                  hasActiveFilter={hasSearchFilter}
                  onResetFilters={handleResetSearchFilters}
                />
              </>
            )}

            {activeTab === "saved" && (
              <SavedProducts
                savedPosts={savedPosts}
                savedVideos={savedVideos}
                onToggleSave={handleToggleSave}
                onToggleSaveVideo={handleToggleSaveVideo}
                onAddToCart={handleAddToCart}
                onCopyLink={handleCopyLink}
                onDownloadVideo={handleDownloadVideo}
                onGoToFeed={() => setActiveTab("feed")}
                onGoToWatch={() => setActiveTab("watch")}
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
                followingAuthors={followingAuthors}
                onToggleFollow={handleToggleFollow}
                onSelectAuthor={handleSelectAuthor}
                onGoToFeed={() => {
                  setSelectedAuthor("");
                  setFeedMode("all");
                  setActiveTab("feed");
                }}
                onGoToFollowingFeed={handleGoToFollowingFeed}
                onOpenCart={() => setActiveTab("cart")}
                onOpenSaved={() => setActiveTab("saved")}
              />
            )}
          </main>

          <Footer />
        </div>

        <RightPanel
          posts={posts}
          totalLikes={totalLikes}
          savedCount={savedPosts.length}
          cartCount={totalItems}
          followingAuthors={followingAuthors}
          onToggleFollow={handleToggleFollow}
          onSelectAuthor={handleSelectAuthor}
          selectedTopic={selectedTopic}
          onSelectTopic={handleQuickSelectTopic}
          onQuickView={setQuickViewPost}
        />
      </div>

      <ProductModal
        post={quickViewPost}
        isSaved={
          quickViewPost?.product
            ? savedProductIds.includes(quickViewPost.product.id)
            : false
        }
        onClose={() => setQuickViewPost(null)}
        onToggleSave={handleToggleSave}
        onAddToCart={handleAddToCart}
        onStartChat={handleStartChat}
        onSelectAuthor={handleSelectAuthor}
        onShareProduct={handleShareProduct}
      />

      {toast && (
        <div className="toast-banner" role="status">
          <span className="toast-dot" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
