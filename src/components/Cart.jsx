// Trang giỏ hàng tối giản nằm gọn trong cột trung tâm giống giao diện Threads
function Cart({ items, onIncrease, onDecrease, onRemove, onClear, onCheckout, onGoToFeed }) {
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section className="cart-page">
      <div className="cart-top-row">
        <div>
          <h3>Sản phẩm đã chọn ({totalCount})</h3>
          <p className="cart-sub">Kiểm tra lại số lượng trước khi đặt hàng</p>
        </div>
        {items.length > 0 && (
          <button className="text-danger-btn" onClick={onClear}>
            Xóa tất cả
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <p>Giỏ hàng của bạn đang trống.</p>
          <button className="black-btn" onClick={onGoToFeed}>
            Quay lại bảng tin
          </button>
        </div>
      ) : (
        <>
          <ul className="cart-list">
            {items.map(item => (
              <li key={item.id} className="cart-item">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-thumb"
                  loading="lazy"
                  onError={e => {
                    if (item.fallbackImage && e.currentTarget.src !== item.fallbackImage) {
                      e.currentTarget.src = item.fallbackImage;
                    }
                  }}
                />

                <div className="cart-item-info">
                  <strong>{item.name}</strong>
                  <span className="cart-unit-price">
                    {item.price.toLocaleString("vi-VN")}đ
                  </span>

                  <div className="cart-controls">
                    <button className="qty-btn" onClick={() => onDecrease(item.id)}>−</button>
                    <span>{item.quantity}</span>
                    <button className="qty-btn" onClick={() => onIncrease(item.id)}>+</button>
                    <button className="text-danger-btn" onClick={() => onRemove(item.id)}>
                      Xóa
                    </button>
                  </div>
                </div>

                <strong className="cart-subtotal">
                  {(item.price * item.quantity).toLocaleString("vi-VN")}đ
                </strong>
              </li>
            ))}
          </ul>

          <div className="cart-summary">
            <div className="cart-summary-row">
              <span>Tổng cộng</span>
              <strong>{totalPrice.toLocaleString("vi-VN")}đ</strong>
            </div>
            <button className="black-btn full-btn" onClick={onCheckout}>
              Thanh toán ngay
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
