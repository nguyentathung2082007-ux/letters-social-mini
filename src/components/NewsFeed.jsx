import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({ posts, onLike, onAddToCart, onAddComment }) {
  useEffect(() => {
    console.log("NewsFeed mounted");
    return () => console.log("NewsFeed unmounted");
  }, []);

  if (posts.length === 0) {
    return (
      <div className="empty-state">
        <p>Không tìm thấy bài đăng nào phù hợp.</p>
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
        />
      ))}
    </section>
  );
}

export default NewsFeed;
