// Trang danh sách sản phẩm người dùng đã lưu để xem lại hoặc thêm vào giỏ hàng sau
function SavedProducts({ savedPosts, onToggleSave, onAddToCart, onGoToFeed }) {
  return (
    <section className="saved-page">
      <div className="saved-top-row">
        <div>
          <h3>Sản phẩm đã lưu ({savedPosts.length})</h3>
          <p className="cart-sub">Lưu lại các món đồ công nghệ bạn quan tâm để mua sau</p>
        </div>
      </div>

      {savedPosts.length === 0 ? (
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
      )}
    </section>
  );
}

export default SavedProducts;
