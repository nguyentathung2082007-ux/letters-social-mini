import { useState } from "react";

// Trang Đã lưu: hiển thị 2 tab gồm Sản phẩm đã lưu và Video Watch đã lưu
function SavedProducts({
  savedPosts,
  savedVideos = [],
  onToggleSave,
  onToggleSaveVideo,
  onAddToCart,
  onCopyLink,
  onDownloadVideo,
  onGoToFeed,
  onGoToWatch
}) {
  const [tab, setTab] = useState("products"); // "products" | "videos"

  return (
    <section className="saved-page">
      <div className="saved-top-row">
        <div>
          <h3>Mục đã lưu ({savedPosts.length + savedVideos.length})</h3>
          <p className="cart-sub">Lưu lại sản phẩm và video bạn yêu thích để xem hoặc mua sau</p>
        </div>
      </div>

      <div className="saved-sub-tabs">
        <button
          type="button"
          className={tab === "products" ? "mini-tab active" : "mini-tab"}
          onClick={() => setTab("products")}
        >
          Sản phẩm ({savedPosts.length})
        </button>
        <button
          type="button"
          className={tab === "videos" ? "mini-tab active" : "mini-tab"}
          onClick={() => setTab("videos")}
        >
          Video Watch ({savedVideos.length})
        </button>
      </div>

      {tab === "products" ? (
        savedPosts.length === 0 ? (
          <div className="empty-state">
            <p>Bạn chưa lưu sản phẩm nào.</p>
            <button type="button" className="black-btn" onClick={onGoToFeed}>
              Khám phá bảng tin
            </button>
          </div>
        ) : (
          <ul className="saved-list">
            {savedPosts.map(post => {
              const { product } = post;
              return (
                <li key={product.id} className="saved-item">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="saved-thumb"
                    loading="lazy"
                    onError={e => {
                      if (product.fallbackImage && e.currentTarget.src !== product.fallbackImage) {
                        e.currentTarget.src = product.fallbackImage;
                      }
                    }}
                  />

                  <div className="saved-item-info">
                    <div className="thread-product-top">
                      <span className="thread-tag">{product.category}</span>
                      <span className="thread-stock">{product.stock}</span>
                    </div>
                    <strong>{product.name}</strong>
                    <span className="saved-seller">Đăng bởi {post.author}</span>
                    <div className="saved-item-bottom">
                      <strong className="thread-price">
                        {product.price.toLocaleString("vi-VN")}đ
                      </strong>
                      <div className="saved-actions">
                        <button
                          type="button"
                          className="text-danger-btn"
                          onClick={() => onToggleSave(product.id)}
                        >
                          Bỏ lưu
                        </button>
                        <button
                          type="button"
                          className="buy-pill-btn"
                          onClick={() => onAddToCart(product)}
                        >
                          Thêm vào giỏ
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )
      ) : savedVideos.length === 0 ? (
        <div className="empty-state">
          <p>Bạn chưa lưu video nào. Bấm nút Share (↗) trên video Watch để lưu nhé!</p>
          <button type="button" className="black-btn" onClick={onGoToWatch}>
            Mở tab Watch
          </button>
        </div>
      ) : (
        <div className="profile-clips-grid saved-videos-grid">
          {savedVideos.map(video => (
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
                <span className="profile-clip-badge">{video.duration}</span>
              </div>
              <div className="profile-clip-body">
                <p>{video.title}</p>
                <div className="saved-video-actions">
                  <button
                    type="button"
                    className="share-mini-btn"
                    onClick={() => onDownloadVideo(video)}
                  >
                    ⬇ Tải về
                  </button>
                  <button
                    type="button"
                    className="share-mini-btn"
                    onClick={() => onCopyLink(video.videoUrl, "Đã sao chép link video!")}
                  >
                    🔗 Copy link
                  </button>
                  <button
                    type="button"
                    className="text-danger-btn"
                    onClick={() => onToggleSaveVideo(video.id)}
                  >
                    Bỏ lưu
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default SavedProducts;
