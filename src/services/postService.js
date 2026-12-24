const API_URL = "https://jsonplaceholder.typicode.com/posts";

// GET: Tải danh sách bài viết mẫu từ JSONPlaceholder và ánh xạ về đúng cấu trúc PostCard
export async function getPosts(signal) {
  const response = await fetch(`${API_URL}?_limit=5`, { signal });
  if (!response.ok) {
    throw new Error("Không tải được bài viết");
  }

  const data = await response.json();

  // Ánh xạ dữ liệu API (id, userId, title, body) sang cấu trúc bài viết của ứng dụng
  return data.map(item => ({
    id: `api-${item.id}`,
    author: `Thành viên ${item.userId}`,
    role: "REST API",
    topic: "Công nghệ",
    time: "API",
    content: `${item.title.charAt(0).toUpperCase() + item.title.slice(1)}. ${item.body}`,
    likes: 0,
    liked: false,
    product: null,
    comments: [],
    source: "api"
  }));
}

// POST: Gửi bài viết mới dạng JSON lên JSONPlaceholder (mô phỏng lưu bài viết)
export async function sendPost(post) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: post.topic,
      body: post.content,
      userId: 1
    })
  });

  if (!response.ok) {
    throw new Error("Gửi bài viết thất bại");
  }

  return response.json();
}
