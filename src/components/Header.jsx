// Thanh điều hướng kiểu Threads hiện đại: icon SVG sắc nét + chữ rõ ràng trên máy tính, thanh tab đáy trên điện thoại
function Header({ activeTab, onChangeTab, cartCount, savedCount }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand" onClick={() => onChangeTab("feed")}>
        <div className="sidebar-logo">@</div>
        <div className="brand-text">
          <strong>Letters</strong>
          <span>Social &amp; Shop</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <button
          className={activeTab === "feed" ? "nav-item active" : "nav-item"}
          onClick={() => onChangeTab("feed")}
        >
          <svg className="nav-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 10.5 12 3l9 7.5" />
            <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
          </svg>
          <span className="nav-label">Bảng tin</span>
        </button>

        <button
          className={activeTab === "search" ? "nav-item active" : "nav-item"}
          onClick={() => onChangeTab("search")}
        >
          <svg className="nav-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <span className="nav-label">Tìm kiếm</span>
        </button>

        <button
          className={activeTab === "saved" ? "nav-item active" : "nav-item"}
          onClick={() => onChangeTab("saved")}
        >
          <span className="nav-icon-wrap">
            <svg className="nav-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21 12 16 5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z" />
            </svg>
            {savedCount > 0 && <span className="nav-badge saved-badge">{savedCount}</span>}
          </span>
          <span className="nav-label">Đã lưu</span>
        </button>

        <button
          className={activeTab === "cart" ? "nav-item active" : "nav-item"}
          onClick={() => onChangeTab("cart")}
        >
          <span className="nav-icon-wrap">
            <svg className="nav-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 7h12l-1 13H7L6 7Z" />
              <path d="M9 7V6a3 3 0 0 1 6 0v1" />
            </svg>
            {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
          </span>
          <span className="nav-label">Giỏ hàng</span>
        </button>

        <button
          className={activeTab === "profile" ? "nav-item active" : "nav-item"}
          onClick={() => onChangeTab("profile")}
        >
          <svg className="nav-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="4" />
            <path d="M5 20a7 7 0 0 1 14 0" />
          </svg>
          <span className="nav-label">Cá nhân</span>
        </button>
      </nav>
    </aside>
  );
}

export default Header;
