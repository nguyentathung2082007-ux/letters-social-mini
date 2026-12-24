import { useEffect, useRef, useState } from "react";

function getInitials(name) {
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[parts.length - 2][0] + parts[parts.length - 1][0]).toUpperCase();
}

function parseVideoSource(url = "") {
  const clean = url.trim();
  if (!clean) return { type: "none", platform: "Video", src: "" };

  const tiktokMatch = clean.match(/tiktok\.com\/.*\/video\/(\d+)/i);
  if (tiktokMatch) {
    return {
      type: "iframe",
      platform: "TikTok",
      src: `https://www.tiktok.com/embed/v2/${tiktokMatch[1]}`
    };
  }

  if (/facebook\.com|fb\.watch/i.test(clean)) {
    return {
      type: "iframe",
      platform: "Facebook",
      src: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(clean)}&show_text=false`
    };
  }

  const ytMatch = clean.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([\w-]{11})/i);
  if (ytMatch) {
    return {
      type: "iframe",
      platform: "YouTube",
      src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=0&rel=0`
    };
  }

  return { type: "video", platform: "MP4", src: clean };
}

// Từng clip kiểu TikTok: tự phát khi cuộn tới, bấm để phát/tạm dừng, tự dự phòng nếu mạng chặn link MP4
function TikTokClip({
  video,
  linkedPost,
  isFollowing,
  isVideoSaved,
  isMuted,
  onToggleMute,
  onToggleWatchLike,
  onAddWatchComment,
  onToggleSaveVideo,
  onCopyLink,
  onDownloadVideo,
  onToggleFollow,
  onSelectAuthor,
  onQuickView,
  onAddToCart
}) {
  const videoRef = useRef(null);
  const cardRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const [added, setAdded] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [commentText, setCommentText] = useState("");
  const comments = video.comments || [];

  const source = parseVideoSource(video.videoUrl);

  // Tự động phát khi clip nằm trong khung nhìn và tạm dừng khi cuộn qua clip khác
  useEffect(() => {
    const el = cardRef.current;
    const vid = videoRef.current;
    if (!el || !vid || source.type !== "video") return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            vid.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
          } else {
            vid.pause();
            setIsPlaying(false);
          }
        });
      },
      { threshold: 0.65 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [source.type, videoFailed]);

  function handleTogglePlay() {
    if (source.type !== "video" || videoFailed) {
      setIsPlaying(prev => !prev);
      return;
    }
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  }

  function handleBuy() {
    if (!linkedPost?.product) return;
    onAddToCart(linkedPost.product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1300);
  }

  function handleSendComment(e) {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddWatchComment(video.id, commentText.trim());
    setCommentText("");
  }

  return (
    <article ref={cardRef} className="tiktok-clip">
      <div className="tiktok-stage" onClick={handleTogglePlay}>
        {source.type === "iframe" ? (
          <iframe
            src={source.src}
            title={video.title}
            className="tiktok-iframe"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : !videoFailed ? (
          <video
            ref={videoRef}
            src={source.src}
            poster={video.poster}
            className="tiktok-video"
            muted={isMuted}
            loop
            playsInline
            preload="auto"
            onError={() => setVideoFailed(true)}
          />
        ) : (
          <img
            src={video.poster}
            alt={video.title}
            className={isPlaying ? "tiktok-fallback-img playing" : "tiktok-fallback-img"}
          />
        )}

        <div className="tiktok-gradient" />

        {/* Nhãn trên cùng: Giải trí / Quảng cáo + Thời lượng + Lượt xem */}
        <div className="tiktok-top-bar" onClick={e => e.stopPropagation()}>
          <span className={video.isAd ? "tiktok-cat-pill ad" : "tiktok-cat-pill"}>
            {video.isAd ? "Quảng cáo · Shop" : video.category || "Giải trí"} · {video.duration}
          </span>
          <span className="tiktok-views">{video.views} lượt xem</span>
        </div>

        {/* Nút phát giữa màn hình khi đang tạm dừng */}
        {source.type === "video" && !isPlaying && (
          <div className="tiktok-play-icon" aria-hidden="true">
            ▶
          </div>
        )}

        {/* Thanh tiến trình chạy khi đang phát ở chế độ fallback */}
        {videoFailed && isPlaying && (
          <div className="tiktok-progress">
            <div className="tiktok-progress-fill" />
          </div>
        )}

        {/* Cột nút tương tác bên phải chuẩn giao diện TikTok */}
        <div className="tiktok-right-rail" onClick={e => e.stopPropagation()}>
          <div className="tiktok-avatar-wrap">
            <button
              type="button"
              className="tiktok-avatar-btn"
              onClick={() => onSelectAuthor(video.author)}
              title={`Xem trang cá nhân của ${video.author}`}
            >
              <span>{getInitials(video.author)}</span>
            </button>
            <button
              type="button"
              className={isFollowing ? "avatar-plus following" : "avatar-plus"}
              onClick={() => onToggleFollow(video.author)}
              title={isFollowing ? `Bỏ theo dõi ${video.author}` : `Theo dõi ${video.author}`}
            >
              {isFollowing ? "✓" : "+"}
            </button>
          </div>

          <button
            type="button"
            className={video.liked ? "tiktok-action-btn liked" : "tiktok-action-btn"}
            onClick={() => onToggleWatchLike(video.id)}
            title="Thích clip"
          >
            <span className="tiktok-icon">{video.liked ? "♥" : "♡"}</span>
            <small>{video.likes}</small>
          </button>

          <button
            type="button"
            className="tiktok-action-btn"
            onClick={() => {
              setShowShare(false);
              setShowComments(prev => !prev);
            }}
            title="Bình luận về clip"
          >
            <span className="tiktok-icon">💬</span>
            <small>{comments.length}</small>
          </button>

          <button
            type="button"
            className={isVideoSaved ? "tiktok-action-btn saved-clip" : "tiktok-action-btn"}
            onClick={() => {
              setShowComments(false);
              setShowShare(prev => !prev);
            }}
            title="Chia sẻ, sao chép link hoặc lưu video"
          >
            <span className="tiktok-icon">↗</span>
            <small>Share</small>
          </button>

          {source.type === "video" && !videoFailed && (
            <button
              type="button"
              className="tiktok-action-btn"
              onClick={onToggleMute}
              title={isMuted ? "Bật âm thanh" : "Tắt âm thanh"}
            >
              <span className="tiktok-icon">{isMuted ? "🔇" : "🔊"}</span>
              <small>{isMuted ? "Tắt tiếng" : "Âm thanh"}</small>
            </button>
          )}
        </div>

        {/* Thông tin tác giả, mô tả & thẻ Giỏ hàng TikTok Shop ở góc dưới */}
        <div className="tiktok-bottom-info" onClick={e => e.stopPropagation()}>
          <div className="tiktok-author-line">
            <button
              type="button"
              className="tiktok-author-btn"
              onClick={() => onSelectAuthor(video.author)}
            >
              @{video.author}
            </button>
            <span className="tiktok-role">{video.role}</span>
          </div>

          <p className="tiktok-caption-text">{video.title}</p>

          <div className="tiktok-tags">
            {video.tags.map(tag => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          {/* Giỏ hàng gắn trực tiếp trên clip quảng cáo / có sản phẩm */}
          {linkedPost?.product && (
            <div className="tiktok-shop-bar">
              <img
                src={linkedPost.product.image}
                alt={linkedPost.product.name}
                className="tiktok-shop-thumb clickable"
                onClick={() => onQuickView(linkedPost)}
              />
              <div
                className="tiktok-shop-detail clickable"
                onClick={() => onQuickView(linkedPost)}
              >
                <span className="tiktok-shop-label">
                  {video.isAd ? "🛒 Giỏ hàng quảng cáo" : "🛍 Sản phẩm trong clip"}
                </span>
                <strong>{linkedPost.product.name}</strong>
                <span className="tiktok-shop-price">
                  {linkedPost.product.price.toLocaleString("vi-VN")}đ
                </span>
              </div>
              <button
                type="button"
                className={added ? "tiktok-buy-btn added" : "tiktok-buy-btn"}
                onClick={handleBuy}
              >
                {added ? "Đã thêm ✓" : "+ Giỏ hàng"}
              </button>
            </div>
          )}
        </div>

        {/* Ngăn kéo bình luận trượt lên kiểu TikTok */}
        {showComments && (
          <div className="tiktok-comment-sheet" onClick={e => e.stopPropagation()}>
            <div className="tiktok-comment-header">
              <strong>{comments.length} bình luận</strong>
              <button
                type="button"
                className="sheet-close-btn"
                onClick={() => setShowComments(false)}
              >
                ✕
              </button>
            </div>

            <ul className="tiktok-comment-list">
              {comments.length === 0 ? (
                <li className="tiktok-comment-empty">
                  Chưa có bình luận nào. Hãy bình luận đầu tiên!
                </li>
              ) : (
                comments.map(c => (
                  <li key={c.id} className="tiktok-comment-item">
                    <div className="reply-avatar">{getInitials(c.author)}</div>
                    <div className="tiktok-comment-text">
                      <div className="tiktok-comment-meta">
                        <strong>{c.author}</strong>
                        <span>{c.time}</span>
                      </div>
                      <p>{c.text}</p>
                    </div>
                  </li>
                ))
              )}
            </ul>

            <form className="tiktok-comment-form" onSubmit={handleSendComment}>
              <input
                type="text"
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                placeholder="Viết bình luận..."
              />
              <button type="submit" className="tiktok-send-btn">
                Gửi
              </button>
            </form>
          </div>
        )}

        {/* Ngăn kéo Share video: Lưu video về máy, Sao chép link, Lưu vào mục Đã lưu */}
        {showShare && (
          <div className="tiktok-share-sheet" onClick={e => e.stopPropagation()}>
            <div className="tiktok-comment-header">
              <strong>Chia sẻ video</strong>
              <button
                type="button"
                className="sheet-close-btn"
                onClick={() => setShowShare(false)}
              >
                ✕
              </button>
            </div>

            <div className="share-options-grid">
              <button
                type="button"
                className="share-option-card"
                onClick={() => {
                  onDownloadVideo(video);
                  setShowShare(false);
                }}
              >
                <span className="share-option-icon">⬇</span>
                <strong>Lưu về máy</strong>
                <small>Tải video MP4</small>
              </button>

              <button
                type="button"
                className="share-option-card"
                onClick={() => {
                  onCopyLink(video.videoUrl, "Đã sao chép đường link video!");
                  setShowShare(false);
                }}
              >
                <span className="share-option-icon">🔗</span>
                <strong>Sao chép link</strong>
                <small>Copy đường dẫn</small>
              </button>

              <button
                type="button"
                className={isVideoSaved ? "share-option-card active" : "share-option-card"}
                onClick={() => {
                  onToggleSaveVideo(video.id);
                  setShowShare(false);
                }}
              >
                <span className="share-option-icon">{isVideoSaved ? "★" : "☆"}</span>
                <strong>{isVideoSaved ? "Đã lưu clip" : "Lưu clip"}</strong>
                <small>Xem lại sau</small>
              </button>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

function WatchFeed({
  videos,
  posts,
  followingAuthors,
  savedVideoIds = [],
  onToggleWatchLike,
  onAddWatchComment,
  onToggleSaveVideo,
  onCopyLink,
  onDownloadVideo,
  onToggleFollow,
  onSelectAuthor,
  onQuickView,
  onAddToCart,
  onAddVideo
}) {
  const scrollerRef = useRef(null);
  const [filterCat, setFilterCat] = useState("Tất cả");
  const [isMuted, setIsMuted] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [title, setTitle] = useState("");
  const [selectedProductId, setSelectedProductId] = useState("");
  const [isAd, setIsAd] = useState(true);
  const [formError, setFormError] = useState("");

  const productsWithPosts = posts.filter(p => p.product);

  const visibleVideos = videos.filter(v => {
    if (filterCat === "Tất cả") return true;
    if (filterCat === "Quảng cáo") return v.isAd;
    return !v.isAd;
  });

  function scrollByClip(direction) {
    const box = scrollerRef.current;
    if (!box) return;
    box.scrollBy({ top: direction * box.clientHeight, behavior: "smooth" });
  }

  function handleCreateVideo(e) {
    e.preventDefault();
    if (!videoUrl.trim()) {
      setFormError("Vui lòng dán link video TikTok, Facebook, YouTube hoặc MP4.");
      return;
    }
    if (!title.trim()) {
      setFormError("Vui lòng nhập mô tả cho clip.");
      return;
    }

    const parsed = parseVideoSource(videoUrl);
    onAddVideo({
      id: `watch-${Date.now()}`,
      author: "Nguyễn Tất Hùng",
      role: "Creator",
      category: isAd && selectedProductId ? "Quảng cáo" : "Giải trí",
      title: title.trim(),
      duration: "1:15",
      views: "1",
      likes: 0,
      liked: false,
      isAd: Boolean(isAd && selectedProductId),
      videoUrl: videoUrl.trim(),
      poster: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=800&q=80",
      productId: selectedProductId ? Number(selectedProductId) : null,
      tags: [`#${parsed.platform}`, isAd ? "#QuangCao" : "#GiaiTri"],
      comments: []
    });

    setVideoUrl("");
    setTitle("");
    setSelectedProductId("");
    setFormError("");
    setShowAddForm(false);
  }

  return (
    <section className="watch-wrapper">
      {/* Thanh lọc Giải trí / Quảng cáo + Dán link + Giỏ hàng */}
      <div className="watch-toolbar">
        <div className="watch-filter-pills">
          {["Tất cả", "Giải trí", "Quảng cáo"].map(cat => (
            <button
              key={cat}
              type="button"
              className={filterCat === cat ? "category-pill active" : "category-pill"}
              onClick={() => setFilterCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="watch-toolbar-right">
          <button
            type="button"
            className={showAddForm ? "outline-btn" : "black-btn"}
            onClick={() => {
              setShowAddForm(prev => !prev);
              setFormError("");
            }}
          >
            {showAddForm ? "Đóng" : "+ Dán link"}
          </button>
        </div>
      </div>

      {showAddForm && (
        <form className="watch-add-form" onSubmit={handleCreateVideo} noValidate>
          <h4>Đăng clip Watch (TikTok / Facebook / YouTube / MP4)</h4>
          {formError && <p className="form-error">{formError}</p>}

          <label className="form-field">
            <span>Link video</span>
            <input
              type="url"
              value={videoUrl}
              onChange={e => {
                setVideoUrl(e.target.value);
                if (formError) setFormError("");
              }}
              placeholder="Dán link TikTok, Facebook, YouTube hoặc .mp4..."
            />
          </label>

          <label className="form-field">
            <span>Mô tả clip</span>
            <input
              type="text"
              value={title}
              onChange={e => {
                setTitle(e.target.value);
                if (formError) setFormError("");
              }}
              placeholder="VD: Review chuột không dây cực mượt..."
            />
          </label>

          <div className="watch-form-row">
            <label className="form-field">
              <span>Gắn giỏ hàng sản phẩm (tùy chọn)</span>
              <select
                value={selectedProductId}
                onChange={e => setSelectedProductId(e.target.value)}
              >
                <option value="">-- Clip giải trí (không gắn sản phẩm) --</option>
                {productsWithPosts.map(p => (
                  <option key={p.product.id} value={p.product.id}>
                    {p.product.name} ({p.product.price.toLocaleString("vi-VN")}đ)
                  </option>
                ))}
              </select>
            </label>

            <label className="checkbox-inline watch-ad-check">
              <input
                type="checkbox"
                checked={isAd}
                onChange={e => setIsAd(e.target.checked)}
              />
              <span>Hiển thị nhãn Quảng cáo có giỏ hàng</span>
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="black-btn">
              Đăng clip
            </button>
          </div>
        </form>
      )}

      {/* Khung cuộn dọc từng clip kiểu TikTok kèm nút cuộn lên/xuống */}
      <div className="tiktok-viewport-wrap">
        <div ref={scrollerRef} className="tiktok-scroller">
          {visibleVideos.map(video => (
            <TikTokClip
              key={video.id}
              video={video}
              linkedPost={posts.find(p => p.product?.id === video.productId)}
              isFollowing={followingAuthors.includes(video.author)}
              isVideoSaved={savedVideoIds.includes(video.id)}
              isMuted={isMuted}
              onToggleMute={() => setIsMuted(prev => !prev)}
              onToggleWatchLike={onToggleWatchLike}
              onAddWatchComment={onAddWatchComment}
              onToggleSaveVideo={onToggleSaveVideo}
              onCopyLink={onCopyLink}
              onDownloadVideo={onDownloadVideo}
              onToggleFollow={onToggleFollow}
              onSelectAuthor={onSelectAuthor}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>

        <div className="tiktok-scroll-nav">
          <button
            type="button"
            className="scroll-step-btn"
            onClick={() => scrollByClip(-1)}
            title="Clip trước"
          >
            ▲
          </button>
          <button
            type="button"
            className="scroll-step-btn"
            onClick={() => scrollByClip(1)}
            title="Clip tiếp theo"
          >
            ▼
          </button>
        </div>
      </div>
    </section>
  );
}

export default WatchFeed;
