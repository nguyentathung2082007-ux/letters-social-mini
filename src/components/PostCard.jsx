import { useState } from "react";

// Lấy 2 chữ cái viết tắt từ tên tác giả để làm avatar
function getInitials(name) {
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[parts.length - 2][0] + parts[parts.length - 1][0]).toUpperCase();
}

// Component hiển thị 1 bài viết kèm hình ảnh sản phẩm và khu vực bình luận
function PostCard({ post, onLike, onAddToCart, onAddComment }) {
  const { product } = post;

  // Bật/tắt khu vực bình luận (mặc định mở nếu bài viết đã có sẵn bình luận)
  const [showComments, setShowComments] = useState(post.comments.length > 0);
  // Tên người bình luận và nội dung bình luận mới
  const [commentAuthor, setCommentAuthor] = useState("Nguyễn Tất Hùng");
  const [commentText, setCommentText] = useState("");

  function handleSubmitComment(e) {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(post.id, commentAuthor.trim() || "Khách", commentText.trim());
    setCommentText("");
    setShowComments(true);
  }

  return (
    <article className="post-card">
      {/* Phần đầu bài viết: avatar, tên tác giả, bộ phận và thời gian */}
      <div className="post-header">
        <div className="author-group">
          <div className="author-avatar">{getInitials(post.author)}</div>
          <div>
            <div className="author-name-row">
              <strong>{post.author}</strong>
              <span className="role-badge">{post.role}</span>
            </div>
            <span className="post-time">Đăng lúc {post.time}</span>
          </div>
        </div>
      </div>

      <p className="post-content">{post.content}</p>

      {/* Khung sản phẩm có hình ảnh, trạng thái kho, giá bán và nút thêm vào giỏ */}
      <div className="product-box">
        <img src={product.image} alt={product.name} className="product-img" />
        <div className="product-detail">
          <div className="product-badges">
            <span className="product-tag">{product.category}</span>
            <span className="stock-tag">{product.stock}</span>
          </div>
          <h4>{product.name}</h4>
          <p className="product-price">{product.price.toLocaleString("vi-VN")}đ</p>
        </div>
        <button className="add-btn" onClick={() => onAddToCart(product)}>
          Thêm vào giỏ
        </button>
      </div>

      {/* Thanh tương tác: Thích / Hủy thích và mở Bình luận */}
      <div className="post-actions">
        <div className="action-stats">
          <span>{post.likes} lượt thích</span>
          <span>•</span>
          <span>{post.comments.length} bình luận</span>
        </div>

        <div className="action-buttons">
          <button
            className={post.liked ? "like-btn liked" : "like-btn"}
            onClick={() => onLike(post.id)}
          >
            {post.liked ? "Đã thích" : "Thích"}
          </button>
          <button
            className="secondary-btn"
            onClick={() => setShowComments(prev => !prev)}
          >
            {showComments ? "Ẩn bình luận" : "Bình luận"}
          </button>
        </div>
      </div>

      {/* Khu vực danh sách bình luận và ô viết bình luận mới */}
      {showComments && (
        <div className="comment-section">
          {post.comments.length === 0 ? (
            <p className="comment-empty">Chưa có bình luận nào. Hãy là người đầu tiên nhận xét!</p>
          ) : (
            <ul className="comment-list">
              {post.comments.map(comment => (
                <li key={comment.id} className="comment-item">
                  <div className="comment-avatar">{getInitials(comment.author)}</div>
                  <div className="comment-bubble">
                    <div className="comment-meta">
                      <strong>{comment.author}</strong>
                      <span>{comment.time}</span>
                    </div>
                    <p>{comment.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {/* Form nhập bình luận mới */}
          <form className="comment-form" onSubmit={handleSubmitComment}>
            <input
              type="text"
              className="comment-name-input"
              value={commentAuthor}
              onChange={e => setCommentAuthor(e.target.value)}
              placeholder="Tên của bạn"
            />
            <input
              type="text"
              className="comment-text-input"
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              placeholder="Viết bình luận về sản phẩm..."
            />
            <button type="submit">Gửi</button>
          </form>
        </div>
      )}
    </article>
  );
}

export default PostCard;
