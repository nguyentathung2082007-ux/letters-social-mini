import { useEffect, useState } from "react";

const PROFILE_KEY = "letters_profile";

const DEFAULT_PROFILE = {
  name: "Nguyễn Tất Hùng",
  title: "Frontend Developer Intern • ITC 2026",
  className: "Ứng dụng Web — ITC 2026",
  bio: "Xây dựng giao diện web hiện đại với React và Vite. Nền tảng Letters Workspace kết nối thành viên, chia sẻ sản phẩm nội bộ và thảo luận trực tiếp.",
  email: "nguyentathung@itc.edu.vn",
  github: "https://github.com/nguyentathung",
  hobbies: "Lập trình web, Nghe nhạc, Chơi game, Đọc sách công nghệ",
  avatarUrl: ""
};

function loadProfile() {
  try {
    const saved = localStorage.getItem(PROFILE_KEY);
    return saved ? { ...DEFAULT_PROFILE, ...JSON.parse(saved) } : DEFAULT_PROFILE;
  } catch {
    return DEFAULT_PROFILE;
  }
}

// Component Trang chủ cá nhân theo phong cách hồ sơ nhân sự / doanh nghiệp
function HomePage({
  totalPosts,
  totalLikes,
  totalComments,
  cartCount,
  featuredPosts,
  onGoToFeed,
  onOpenCart
}) {
  const skills = ["HTML5", "CSS3", "JavaScript", "React", "Vite", "Git & GitHub"];

  const [profile, setProfile] = useState(loadProfile);

  // Tự động lưu hồ sơ cá nhân vào localStorage mỗi khi bạn chỉnh sửa
  useEffect(() => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }, [profile]);

  const [isEditing, setIsEditing] = useState(false);

  const hobbyList = profile.hobbies
    .split(",")
    .map(item => item.trim())
    .filter(item => item !== "");

  function handleChange(e) {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  }

  // Đọc ảnh đại diện từ máy thành chuỗi base64 để lưu được vào localStorage (F5 không bị mất ảnh)
  function handleAvatarChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setProfile(prev => ({ ...prev, avatarUrl: reader.result }));
    };
    reader.readAsDataURL(file);
  }

  function handleSave(e) {
    e.preventDefault();
    setIsEditing(false);
  }

  return (
    <section className="home">
      {/* Khung giới thiệu cá nhân chuẩn giao diện doanh nghiệp */}
      <div className="profile-card">
        {profile.avatarUrl ? (
          <img src={profile.avatarUrl} alt={profile.name} className="avatar-img" />
        ) : (
          <div className="avatar">TH</div>
        )}

        <div className="profile-info">
          <span className="profile-badge">{profile.title}</span>
          <h2>{profile.name}</h2>
          <p className="profile-bio">{profile.bio}</p>
          <div className="profile-actions">
            <button onClick={onGoToFeed}>Vào bảng tin &amp; cửa hàng</button>
            <button className="secondary-btn" onClick={onOpenCart}>
              Giỏ hàng ({cartCount})
            </button>
            <button className="secondary-btn" onClick={() => setIsEditing(prev => !prev)}>
              {isEditing ? "Đóng chỉnh sửa" : "Chỉnh sửa hồ sơ"}
            </button>
          </div>
        </div>
      </div>

      {/* Form chỉnh sửa hồ sơ */}
      {isEditing && (
        <form className="home-box edit-form" onSubmit={handleSave}>
          <h3>Cập nhật hồ sơ cá nhân</h3>

          <label>
            Ảnh đại diện (chọn từ máy):
            <input type="file" accept="image/*" onChange={handleAvatarChange} />
          </label>

          <div className="form-grid">
            <label>
              Họ và tên:
              <input type="text" name="name" value={profile.name} onChange={handleChange} />
            </label>
            <label>
              Chức danh / Vai trò:
              <input type="text" name="title" value={profile.title} onChange={handleChange} />
            </label>
          </div>

          <label>
            Giới thiệu bản thân:
            <textarea name="bio" rows="3" value={profile.bio} onChange={handleChange} />
          </label>

          <label>
            Sở thích (ngăn cách bằng dấu phẩy):
            <input type="text" name="hobbies" value={profile.hobbies} onChange={handleChange} />
          </label>

          <div className="form-grid">
            <label>
              Email:
              <input type="email" name="email" value={profile.email} onChange={handleChange} />
            </label>
            <label>
              Link GitHub:
              <input type="url" name="github" value={profile.github} onChange={handleChange} />
            </label>
          </div>

          <div className="profile-actions">
            <button type="submit">Lưu thay đổi</button>
            {profile.avatarUrl && (
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setProfile(prev => ({ ...prev, avatarUrl: "" }))}
              >
                Xóa ảnh đại diện
              </button>
            )}
          </div>
        </form>
      )}

      {/* 4 thẻ KPI thống kê tổng quan kiểu Dashboard doanh nghiệp */}
      <div className="stats-grid">
        <div className="stat-card">
          <strong>{totalPosts}</strong>
          <span>Sản phẩm đang bán</span>
        </div>
        <div className="stat-card">
          <strong>{totalLikes}</strong>
          <span>Tổng lượt thích</span>
        </div>
        <div className="stat-card">
          <strong>{totalComments}</strong>
          <span>Lượt bình luận</span>
        </div>
        <div className="stat-card">
          <strong>{cartCount}</strong>
          <span>Sản phẩm trong giỏ</span>
        </div>
      </div>

      {/* Bố cục 2 cột: Kỹ năng & Sở thích */}
      <div className="two-col-grid">
        <div className="home-box">
          <h3>Kỹ năng &amp; Công nghệ</h3>
          <div className="skill-list">
            {skills.map(skill => (
              <span key={skill} className="skill-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="home-box">
          <h3>Sở thích cá nhân</h3>
          <div className="skill-list">
            {hobbyList.map(hobby => (
              <span key={hobby} className="hobby-tag">
                {hobby}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Khu vực sản phẩm & bài viết nổi bật có kèm hình ảnh */}
      <div className="home-box">
        <div className="home-box-header">
          <h3>Sản phẩm nổi bật trên bảng tin</h3>
          <button className="link-btn" onClick={onGoToFeed}>
            Xem tất cả →
          </button>
        </div>

        <div className="featured-list">
          {featuredPosts.map(post => (
            <div key={post.id} className="featured-item" onClick={onGoToFeed}>
              <img src={post.product.image} alt={post.product.name} className="featured-img" />
              <div className="featured-body">
                <div className="featured-top">
                  <span className="product-tag">{post.product.category}</span>
                  <span className="featured-likes">{post.likes} thích</span>
                </div>
                <h4>{post.product.name}</h4>
                <p className="featured-author">Đăng bởi {post.author}</p>
                <strong className="product-price">
                  {post.product.price.toLocaleString("vi-VN")}đ
                </strong>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Thông tin liên hệ */}
      <div className="home-box">
        <h3>Thông tin liên hệ</h3>
        <ul className="contact-list">
          <li><strong>Họ và tên:</strong> {profile.name}</li>
          <li><strong>Đơn vị / Lớp:</strong> {profile.className}</li>
          <li>
            <strong>Email:</strong>
            <a href={`mailto:${profile.email}`} className="contact-link">
              {profile.email}
            </a>
          </li>
          <li>
            <strong>GitHub:</strong>
            <a href={profile.github} target="_blank" rel="noreferrer" className="contact-link">
              {profile.github}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default HomePage;
