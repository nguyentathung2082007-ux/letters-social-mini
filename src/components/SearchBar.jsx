// Component thanh tìm kiếm: nhận từ khóa hiện tại (keyword) và hàm cập nhật (onSearch) từ App
function SearchBar({ keyword, onSearch }) {
  return (
    <div className="search-bar">
      {/* Thẻ <input>: ô nhập chữ. value và onChange giúp React kiểm soát nội dung ô nhập */}
      <input
        type="text"
        value={keyword}
        onChange={e => onSearch(e.target.value)}
        placeholder="Tìm bài viết, tác giả hoặc sản phẩm..."
      />

      {/* Hiển thị có điều kiện: chỉ hiện nút "Xóa" khi người dùng đã nhập chữ vào keyword */}
      {keyword && (
        <button className="clear-btn" onClick={() => onSearch("")}>
          Xóa
        </button>
      )}
    </div>
  );
}

export default SearchBar;
