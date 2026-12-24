import { useState } from "react";
import { getBaseFollowers } from "../data/socialData";
import NewsFeed from "./NewsFeed";

function getInitials(name) {
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[parts.length - 2][0] + parts[parts.length - 1][0]).toUpperCase();
}

// Trang cá nhân hợp nhất của 1 người dùng: gồm đầy đủ 3 tab (Bài viết, Cửa hàng/Bán hàng, Video/Clip) trong cùng 1 hồ sơ
function UserProfileView({
  author,
  authorPosts,
  authorVideos = [],
  isFollowing,
  followingAuthors = [],
  savedProductIds = [],
  onToggleFollow,
  onStartChat,
  onLike,
  onAddToCart,
  onAddComment,
  onToggleSave,
  onQuickView,
  onSelectAuthor,
  onToggleWatchLike,
  onShareProduct,
  onBack
}) {
  const [subTab, setSubTab] = useState("posts"); // "posts" | "shop" | "clips"

  const firstPost = authorPosts[0];
  const firstVideo = authorVideos[0];
  const role = firstPost?.role || firstVideo?.role || "Thành viên Letters";
  const isSelf = author.trim().toLowerCase() === "nguyễn tất hùng";
  const followerCount = getBaseFollowers(author) + (isFollowing ? 1 : 0);
  const followingCount = 24 + (author.length % 15);
  const shopPosts = authorPosts.filter(p => p.product);
  const totalLikes =
    authorPosts.reduce((sum, p) => sum + p.likes, 0) +
    authorVideos.reduce((sum, v) => sum + v.likes, 0);

  return (
    <section className="unified-user-profile">
      {/* Đầu trang cá nhân */}
      <div className="user-profile-header">
        <div className="user-profile-cover">
          <button type="button" className="cover-back-btn" onClick={onBack}>
            ← Quay lại
          </button>
        </div>

        <div className="user-profile-body">
          <div className="user-profile-top">
            <div className="user-profile-avatar">{getInitials(author)}</div>
            {!isSelf && (
              <div className="user-profile-actions">
                <button
                  type="button"
                  className={isFollowing ? "outline-btn" : "black-btn"}
                  onClick={() => onToggleFollow(author)}
                >
                  {isFollowing ? "Đang theo dõi ✓" : "+ Theo dõi"}
                </button>
                <button
                  type="button"
                  className="outline-btn"
                  onClick={() => onStartChat(author, null)}
                >
                  💬 Nhắn tin
                </button>
              </div>
            )}
          </div>

          <div className="user-profile-meta">
            <div className="profile-name-line">
              <h2>{author}</h2>
              <span className="verified-badge">✓</span>
            </div>
            <span className="profile-username">{role} · Thành viên Letters 4.0</span>
          </div>

          <div className="user-profile-stats">
            <span>
              <strong>{followerCount}</strong> người theo dõi
            </span>
            <span>·</span>
            <span>
              <strong>{followingCount}</strong> đang theo dõi
            </span>
            <span>·</span>
            <span>
              <strong>{totalLikes}</strong> lượt thích
            </span>
          </div>
        </div>

        {/* 3 tab nội dung ngay trong trang cá nhân của người đó */}
        <div className="profile-content-tabs">
          <button
            type="button"
            className={subTab === "posts" ? "profile-content-tab active" : "profile-content-tab"}
            onClick={() => setSubTab("posts")}
          >
            Bài viết ({authorPosts.length})
          </button>
          <button
            type="button"
            className={subTab === "shop" ? "profile-content-tab active" : "profile-content-tab"}
            onClick={() => setSubTab("shop")}
          >
            Bán hàng ({shopPosts.length})
          </button>
          <button
            type="button"
            className={subTab === "clips" ? "profile-content-tab active" : "profile-content-tab"}
            onClick={() => setSubTab("clips")}
          >
            Clip Watch ({authorVideos.length})
          </button>
        </div>
      </div>

      {/* Tab 1: Toàn bộ bài viết của người này */}
      {subTab === "posts" && (
        <NewsFeed
          posts={authorPosts}
          onLike={onLike}
          onAddToCart={onAddToCart}
          onAddComment={onAddComment}
          savedProductIds={savedProductIds}
          onToggleSave={onToggleSave}
          onQuickView={onQuickView}
          followingAuthors={followingAuthors}
          onToggleFollow={onToggleFollow}
          onSelectAuthor={onSelectAuthor}
          onStartChat={onStartChat}
          onShareProduct={onShareProduct}
          emptyMessage={`${author} chưa đăng bài viết nào.`}
        />
      )}

      {/* Tab 2: Cửa hàng / Sản phẩm người này đang bán */}
      {subTab === "shop" && (
        <div className="profile-shop-panel">
          {shopPosts.length === 0 ? (
            <div className="empty-state">
              <p>{author} hiện chưa đăng bán sản phẩm nào.</p>
            </div>
          ) : (
            <div className="profile-shop-grid">
              {shopPosts.map(post => {
                const { product } = post;
                const isSaved = savedProductIds.includes(product.id);
                return (
                  <div key={product.id} className="profile-shop-card">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="profile-shop-img clickable"
                      onClick={() => onQuickView(post)}
                    />
                    <div className="profile-shop-body">
                      <div className="thread-product-top">
                        <span className="thread-tag">{product.category}</span>
                        <span className="thread-stock">{product.stock}</span>
                      </div>
                      <h4 className="clickable" onClick={() => onQuickView(post)}>
                        {product.name}
                      </h4>
                      <strong className="thread-price">
                        {product.price.toLocaleString("vi-VN")}đ
                      </strong>
                      <div className="profile-shop-actions">
                        <button
                          type="button"
                          className="buy-pill-btn"
                          onClick={() => onAddToCart(product)}
                        >
                          + Giỏ hàng
                        </button>
                        <button
                          type="button"
                          className="outline-btn small-btn"
                          onClick={() => onToggleSave(product.id)}
                        >
                          {isSaved ? "Đã lưu ★" : "Lưu"}
                        </button>
                        {onShareProduct && (
                          <button
                            type="button"
                            className="outline-btn small-btn"
                            onClick={() => onShareProduct(post)}
                          >
                            🔗 Share
                          </button>
                        )}
                        {!isSelf && (
                          <button
                            type="button"
                            className="outline-btn small-btn"
                            onClick={() => onStartChat(author, product)}
                          >
                            💬 Inbox
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Toàn bộ clip Watch của người này */}
      {subTab === "clips" && (
        <div className="profile-clips-panel">
          {authorVideos.length === 0 ? (
            <div className="empty-state">
              <p>{author} chưa đăng clip Watch nào.</p>
            </div>
          ) : (
            <div className="profile-clips-grid">
              {authorVideos.map(video => (
                <div key={video.id} className="profile-clip-card">
                  <div className="profile-clip-media">
                    <video
                      src={video.videoUrl}
                      poster={video.poster}
                      controls
                      playsInline
                      preload="metadata"
                      className="profile-clip-video"
                    />
                    <span className="profile-clip-badge">
                      {video.isAd ? "Quảng cáo" : video.category || "Giải trí"} · {video.duration}
                    </span>
                  </div>
                  <div className="profile-clip-body">
                    <p>{video.title}</p>
                    <div className="profile-clip-meta">
                      <span>{video.views} lượt xem</span>
                      <button
                        type="button"
                        className={video.liked ? "thread-action-btn liked" : "thread-action-btn"}
                        onClick={() => onToggleWatchLike(video.id)}
                      >
                        {video.liked ? "♥" : "♡"} {video.likes}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default UserProfileView;
