// Header doanh nghiệp: logo thương hiệu, thanh điều hướng và nút giỏ hàng
function Header({ activeTab, onChangeTab, cartCount, onToggleCart }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="brand-block" onClick={() => onChangeTab("home")}>
          <div className="brand-logo">LS</div>
          <div>
            <h1>Letters Workspace</h1>
            <p>Cổng thông tin &amp; Thương mại nội bộ doanh nghiệp</p>
          </div>
        </div>

        {/* Thẻ <nav>: thanh điều hướng chính */}
        <nav className="nav">
          <button
            className={activeTab === "home" ? "nav-btn active" : "nav-btn"}
            onClick={() => onChangeTab("home")}
          >
            Trang chủ
          </button>
          <button
            className={activeTab === "feed" ? "nav-btn active" : "nav-btn"}
            onClick={() => onChangeTab("feed")}
          >
            Bảng tin &amp; Sản phẩm
          </button>
          <button className="cart-btn" onClick={onToggleCart}>
            Giỏ hàng ({cartCount})
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
