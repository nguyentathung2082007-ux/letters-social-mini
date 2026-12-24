function getInitials(name) {
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[parts.length - 2][0] + parts[parts.length - 1][0]).toUpperCase();
}

// Cột phải 4.0: tổng quan nhanh, gợi ý theo dõi tài khoản, sản phẩm thịnh hành và chủ đề nhanh
function RightPanel({
  posts,
  totalLikes,
  savedCount,
  cartCount,
  followingAuthors = [],
  onToggleFollow,
  onSelectAuthor,
  selectedTopic,
  onSelectTopic,
  onQuickView
}) {
  const trending = [...posts]
    .filter(post => post.product)
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 3);

  // Lấy danh sách các tác giả nổi bật (không trùng nhau, bỏ qua bản thân) để gợi ý theo dõi
  const suggestedAuthors = [];
  const seen = new Set(["nguyễn tất hùng"]);
  for (const post of posts) {
    const key = post.author.trim().toLowerCase();
    if (!seen.has(key) && !String(post.id).startsWith("api-")) {
      seen.add(key);
      suggestedAuthors.push({ author: post.author, role: post.role });
      if (suggestedAuthors.length === 4) break;
    }
  }

  const quickTopics = ["Học tập", "Công nghệ", "Chia sẻ"];

  return (
    <aside className="right-panel">
      <div className="panel-card">
        <div className="panel-title-row">
          <h4>Letters 4.0</h4>
          <span className="version-pill">LIVE</span>
        </div>
        <div className="mini-stats">
          <div className="mini-stat">
            <strong>{posts.length}</strong>
            <span>Bài đăng</span>
          </div>
          <div className="mini-stat">
            <strong>{followingAuthors.length}</strong>
            <span>Đang theo dõi</span>
          </div>
          <div className="mini-stat">
            <strong>{totalLikes}</strong>
            <span>Lượt thích</span>
          </div>
          <div className="mini-stat">
            <strong>{savedCount + cartCount}</strong>
            <span>Lưu &amp; Giỏ</span>
          </div>
        </div>
      </div>

      {/* Gợi ý theo dõi tài khoản nổi bật */}
      <div className="panel-card">
        <h4>Gợi ý theo dõi</h4>
        <ul className="suggest-list">
          {suggestedAuthors.map(item => {
            const isFollowing = followingAuthors.includes(item.author);
            return (
              <li key={item.author} className="suggest-item">
                <div
                  className="suggest-user clickable"
                  onClick={() => onSelectAuthor(item.author)}
                  title={`Xem bài đăng của ${item.author}`}
                >
                  <div className="suggest-avatar">{getInitials(item.author)}</div>
                  <div className="suggest-info">
                    <strong>{item.author}</strong>
                    <span>{item.role}</span>
                  </div>
                </div>
                <button
                  type="button"
                  className={isFollowing ? "follow-btn following" : "follow-btn"}
                  onClick={() => onToggleFollow(item.author)}
                >
                  {isFollowing ? "Đang theo dõi" : "Theo dõi"}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="panel-card">
        <h4>Xu hướng nổi bật</h4>
        <ul className="trending-list">
          {trending.map((post, index) => (
            <li
              key={post.id}
              className="trending-item"
              onClick={() => onQuickView(post)}
            >
              <span className="trending-rank">0{index + 1}</span>
              <img
                src={post.product.image}
                alt={post.product.name}
                className="trending-thumb"
                loading="lazy"
                onError={e => {
                  if (post.product.fallbackImage && e.currentTarget.src !== post.product.fallbackImage) {
                    e.currentTarget.src = post.product.fallbackImage;
                  }
                }}
              />
              <div className="trending-info">
                <strong>{post.product.name}</strong>
                <span>
                  {post.product.price.toLocaleString("vi-VN")}đ · {post.likes} thích
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="panel-card">
        <h4>Khám phá nhanh</h4>
        <div className="quick-topic-list">
          {quickTopics.map(topic => (
            <button
              key={topic}
              type="button"
              className={selectedTopic === topic ? "quick-topic-btn active" : "quick-topic-btn"}
              onClick={() => onSelectTopic(topic)}
            >
              #{topic}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default RightPanel;
