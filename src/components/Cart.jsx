// Component giỏ hàng: hiển thị sản phẩm kèm hình ảnh, số lượng và tổng tiền
function Cart({ items, onIncrease, onDecrease, onRemove, onClear, onCheckout, onClose }) {
  // Hàm reduce() cộng dồn (giá * số lượng) thành tổng tiền
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="cart-box">
      <div className="cart-header">
        <div>
          <h2>Giỏ hàng của bạn</h2>
          <p className="cart-sub">Kiểm tra sản phẩm trước khi xác nhận đơn hàng</p>
        </div>
        <button className="secondary-btn" onClick={onClose}>
          Đóng
        </button>
      </div>

      {items.length === 0 ? (
        <p className="empty-text">Giỏ hàng đang trống. Hãy chọn sản phẩm từ bảng tin.</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map(item => (
              <li key={item.id} className="cart-item">
                <div className="cart-item-main">
                  <img src={item.image} alt={item.name} className="cart-thumb" />
                  <div>
                    <strong>{item.name}</strong>
                    <p className="cart-price">
                      {item.price.toLocaleString("vi-VN")}đ × {item.quantity}
                    </p>
                  </div>
                </div>

                <div className="cart-controls">
                  <button className="qty-btn" onClick={() => onDecrease(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button className="qty-btn" onClick={() => onIncrease(item.id)}>+</button>
                  <button className="delete-btn" onClick={() => onRemove(item.id)}>
                    Xóa
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="cart-footer">
            <div>
              <span className="cart-total-label">Tổng thanh toán</span>
              <strong>{totalPrice.toLocaleString("vi-VN")}đ</strong>
            </div>
            <div className="cart-actions">
              <button className="secondary-btn" onClick={onClear}>
                Xóa hết
              </button>
              <button onClick={onCheckout}>Xác nhận đặt hàng</button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
