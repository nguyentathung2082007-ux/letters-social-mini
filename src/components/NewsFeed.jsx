import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({
  posts,
  onLike,
  onAddToCart,
  onAddComment,
  savedProductIds = [],
  onToggleSave,
  onQuickView,
  followingAuthors = [],
  onToggleFollow,
  onSelectAuthor,
  onStartChat,
  onShareProduct,
  hasActiveFilter,
  onResetFilters,
  emptyMessage
}) {
  useEffect(() => {
    console.log("NewsFeed mounted");
    return () => console.log("NewsFeed unmounted");
  }, []);

  // Bài 1: Thông báo khi bảng tin trống (dùng if trước return)
  if (posts.length === 0) {
    return (
      <div className="empty-feed">
        <p>
          {emptyMessage ||
            (hasActiveFilter
              ? "Không có bài viết nào khớp với bộ lọc hiện tại."
              : "Chưa có bài viết nào. Hãy đăng bài đầu tiên!")}
        </p>
        {hasActiveFilter && onResetFilters && (
          <button type="button" className="outline-btn" onClick={onResetFilters}>
            Xóa bộ lọc
          </button>
        )}
      </div>
    );
  }

  return (
    <section className="thread-feed">
      {posts.map(post => (
        <PostCard
          key={post.id}
          post={post}
          onLike={onLike}
          onAddToCart={onAddToCart}
          onAddComment={onAddComment}
          isSaved={post.product ? savedProductIds.includes(post.product.id) : false}
          onToggleSave={onToggleSave}
          onQuickView={onQuickView}
          isFollowing={followingAuthors.includes(post.author)}
          onToggleFollow={onToggleFollow}
          onSelectAuthor={onSelectAuthor}
          onStartChat={onStartChat}
          onShareProduct={onShareProduct}
        />
      ))}
    </section>
  );
}

export default NewsFeed;
