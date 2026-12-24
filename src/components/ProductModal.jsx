// Modal xem nhanh sản phẩm với ảnh lớn, thông tin người đăng, nút Lưu và Thêm vào giỏ
function ProductModal({
  post,
  isSaved,
  onClose,
  onToggleSave,
  onAddToCart,
  onStartChat,
  onSelectAuthor,
  onShareProduct
}) {
  if (!post || !post.product) return null;

  const { product } = post;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="product-modal" onClick={e => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Đóng"
        >
          ✕
        </button>

        <div className="modal-media">
          <img
            src={product.image}
            alt={product.name}
            onError={e => {
              if (product.fallbackImage && e.currentTarget.src !== product.fallbackImage) {
                e.currentTarget.src = product.fallbackImage;
              }
            }}
          />
        </div>

        <div className="modal-body">
          <div className="thread-product-top">
            <span className="thread-tag">{product.category}</span>
            <span className="thread-stock">{product.stock}</span>
            {post.topic && <span className="thread-topic">{post.topic}</span>}
          </div>

          <h3>{product.name}</h3>
          <p className="modal-seller">
            Đăng bởi{" "}
            <strong
              className="author-link clickable"
              onClick={() => {
                onClose();
                if (onSelectAuthor) onSelectAuthor(post.author);
              }}
            >
              {post.author}
            </strong>{" "}
            · {post.role} · {post.time}
          </p>
          <p className="modal-desc">{post.content}</p>

          <div className="modal-footer">
            <div>
              <span className="modal-price-label">Giá bán</span>
              <strong className="modal-price">
                {product.price.toLocaleString("vi-VN")}đ
              </strong>
            </div>

            <div className="modal-actions">
              {onShareProduct && (
                <button
                  type="button"
                  className="outline-btn"
                  onClick={() => onShareProduct(post)}
                  title="Sao chép link chia sẻ sản phẩm"
                >
                  🔗 Share
                </button>
              )}
              {onStartChat && (
                <button
                  type="button"
                  className="outline-btn"
                  onClick={() => {
                    onClose();
                    onStartChat(post.author, product);
                  }}
                >
                  💬 Inbox
                </button>
              )}
              <button
                type="button"
                className={isSaved ? "outline-btn saved-outline" : "outline-btn"}
                onClick={() => onToggleSave(product.id)}
              >
                {isSaved ? "Đã lưu ★" : "Lưu"}
              </button>
              <button
                type="button"
                className="black-btn"
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
              >
                Thêm vào giỏ
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
