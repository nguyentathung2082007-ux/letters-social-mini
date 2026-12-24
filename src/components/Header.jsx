// Thanh điều hướng mạng xã hội 4.0: Bảng tin, Watch, Tin nhắn (Telegram), Tìm kiếm, Đã lưu, Giỏ hàng, Cá nhân & Chế độ Sáng/Tối
function Header({
  activeTab,
  onChangeTab,
  cartCount,
  savedCount,
  unreadMessages,
  theme,
  onToggleTheme
}) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand" onClick={() => onChangeTab("feed")}>
        <div className="sidebar-logo">@</div>
        <div className="brand-text">
          <div className="brand-title-row">
            <strong>Letters</strong>
            <span className="brand-version">4.0</span>
          </div>
          <span>Social Network</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <button
          type="button"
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
          type="button"
          className={activeTab === "watch" ? "nav-item active" : "nav-item"}
          onClick={() => onChangeTab("watch")}
        >
          <svg className="nav-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="3" />
            <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none" />
          </svg>
          <span className="nav-label">Watch</span>
        </button>

        <button
          type="button"
          className={activeTab === "messages" ? "nav-item active" : "nav-item"}
          onClick={() => onChangeTab("messages")}
        >
          <span className="nav-icon-wrap">
            <svg className="nav-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 17 0Z" />
            </svg>
            {unreadMessages > 0 && (
              <span className="nav-badge msg-badge">{unreadMessages}</span>
            )}
          </span>
          <span className="nav-label">Tin nhắn</span>
        </button>

        <button
          type="button"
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
          type="button"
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
          type="button"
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
          type="button"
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

      <div className="sidebar-footer">
        <button
          type="button"
          className="theme-toggle-btn"
          onClick={onToggleTheme}
          title={theme === "dark" ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"}
        >
          {theme === "dark" ? (
            <svg className="nav-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          ) : (
            <svg className="nav-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
            </svg>
          )}
          <span className="nav-label">
            {theme === "dark" ? "Chế độ sáng" : "Chế độ tối"}
          </span>
        </button>
      </div>
    </aside>
  );
}

export default Header;
