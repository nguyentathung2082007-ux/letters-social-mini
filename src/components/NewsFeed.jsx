import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({ posts, onLike, onAddToCart, onAddComment }) {
  useEffect(() => {
    console.log("NewsFeed mounted");
    return () => console.log("NewsFeed unmounted");
  }, []);

  return (
    <section className="feed">
      <div className="feed-header">
        <h2>Bảng tin &amp; Sản phẩm nội bộ</h2>
        <span className="feed-count">{posts.length} bài đăng</span>
      </div>

      {posts.length === 0 ? (
        <div className="empty-card">
          <p className="empty-text">Không tìm thấy bài viết hoặc sản phẩm phù hợp.</p>
        </div>
      ) : (
        posts.map(post => (
          <PostCard
            key={post.id}
            post={post}
            onLike={onLike}
            onAddToCart={onAddToCart}
            onAddComment={onAddComment}
          />
        ))
      )}
    </section>
  );
}

export default NewsFeed;
