import { useState } from "react";

function getInitials(name) {
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[parts.length - 2][0] + parts[parts.length - 1][0]).toUpperCase();
}

// Bài đăng phong cách Threads: đường thread dọc gọn gàng, thẻ sản phẩm nằm ngang dễ nhìn, icon SVG sắc nét
function PostCard({ post, onLike, onAddToCart, onAddComment }) {
  const { product } = post;

  const [showComments, setShowComments] = useState(false);
  const [commentAuthor, setCommentAuthor] = useState("Nguyễn Tất Hùng");
  const [commentText, setCommentText] = useState("");
  const [added, setAdded] = useState(false);

  function handleSubmitComment(e) {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(post.id, commentAuthor.trim() || "Khách", commentText.trim());
    setCommentText("");
    setShowComments(true);
  }

  function handleBuy() {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <article className="thread-post">
      <div className="thread-left">
        <div className="thread-avatar">{getInitials(post.author)}</div>
        {(showComments || post.comments.length > 0) && <div className="thread-line" />}
      </div>

      <div className="thread-right">
        <div className="thread-meta">
          <div className="thread-author-row">
            <strong>{post.author}</strong>
            <span className="thread-role">{post.role}</span>
          </div>
          <span className="thread-time">{post.time}</span>
        </div>

        <p className="thread-text">{post.content}</p>

        {/* Thẻ sản phẩm bố cục ngang: ảnh bên trái, thông tin & nút mua bên phải */}
        <div className="thread-product">
          <img src={product.image} alt={product.name} className="thread-product-img" />
          <div className="thread-product-body">
            <div className="thread-product-top">
              <span className="thread-tag">{product.category}</span>
              <span className="thread-stock">{product.stock}</span>
            </div>
            <h4>{product.name}</h4>
            <div className="thread-product-bottom">
              <strong className="thread-price">{product.price.toLocaleString("vi-VN")}đ</strong>
              <button
                className={added ? "buy-pill-btn added" : "buy-pill-btn"}
                onClick={handleBuy}
              >
                {added ? "Đã thêm ✓" : "Thêm vào giỏ"}
              </button>
            </div>
          </div>
        </div>

        {/* Hàng nút tương tác với icon SVG sắc nét */}
        <div className="thread-actions">
          <button
            className={post.liked ? "thread-action-btn liked" : "thread-action-btn"}
            onClick={() => onLike(post.id)}
          >
            <svg
              className="action-svg"
              viewBox="0 0 24 24"
              fill={post.liked ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20.5s-7.5-4.7-9.5-9.1C1.1 8.3 2.8 5 6.2 5c2 0 3.5 1.1 4.3 2.5C11.3 6.1 12.8 5 14.8 5c3.4 0 5.1 3.3 3.7 6.4-2 4.4-6.5 9.1-6.5 9.1Z" />
            </svg>
            <span>{post.likes}</span>
          </button>

          <button
            className="thread-action-btn"
            onClick={() => setShowComments(prev => !prev)}
          >
            <svg
              className="action-svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 17 0Z" />
            </svg>
            <span>{post.comments.length}</span>
          </button>
        </div>

        {!showComments && post.comments.length > 0 && (
          <button
            className="view-replies-btn"
            onClick={() => setShowComments(true)}
          >
            Xem {post.comments.length} bình luận
          </button>
        )}

        {showComments && (
          <div className="thread-replies">
            {post.comments.length === 0 ? (
              <p className="reply-empty">Chưa có bình luận nào. Hãy viết bình luận đầu tiên!</p>
            ) : (
              <ul className="reply-list">
                {post.comments.map(comment => (
                  <li key={comment.id} className="reply-item">
                    <div className="reply-avatar">{getInitials(comment.author)}</div>
                    <div className="reply-body">
                      <div className="reply-meta">
                        <strong>{comment.author}</strong>
                        <span>{comment.time}</span>
                      </div>
                      <p>{comment.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <form className="reply-form" onSubmit={handleSubmitComment}>
              <input
                type="text"
                className="reply-name-input"
                value={commentAuthor}
                onChange={e => setCommentAuthor(e.target.value)}
                placeholder="Tên của bạn"
              />
              <input
                type="text"
                className="reply-text-input"
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                placeholder={`Trả lời ${post.author}...`}
              />
              <button type="submit" className="reply-submit-btn">
                Đăng
              </button>
            </form>
          </div>
        )}
      </div>
    </article>
  );
}

export default PostCard;
