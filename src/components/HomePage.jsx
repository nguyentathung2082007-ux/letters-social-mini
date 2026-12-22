import { useEffect, useState } from "react";

const PROFILE_KEY = "letters_profile";

const DEFAULT_PROFILE = {
  name: "Nguyễn Tất Hùng",
  username: "@nguyentathung",
  className: "Ứng dụng Web — ITC 2026",
  bio: "Sinh viên CNTT thích xây dựng giao diện web gọn đẹp bằng React & Vite.",
  email: "nguyentathung@itc.edu.vn",
  github: "https://github.com/nguyentathung",
  skills: "HTML5, CSS3, JavaScript, React, Vite",
  hobbies: "Lập trình web, Nghe nhạc, Chơi game, Đọc sách",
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

// Trang cá nhân kiểu thông tin bình thường, tối giản như trang hồ sơ trên Threads
function HomePage({
  totalPosts,
  totalLikes,
  totalComments,
  cartCount,
  savedCount,
  onGoToFeed,
  onOpenCart,
  onOpenSaved
}) {
  const [profile, setProfile] = useState(loadProfile);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }, [profile]);

  function handleChange(e) {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  }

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
    <section className="profile-page">
      {/* Đầu trang cá nhân kiểu Threads: chữ bên trái, avatar tròn bên phải */}
      <div className="profile-top">
        <div className="profile-heading">
          <h1>{profile.name}</h1>
          <span className="profile-username">{profile.username}</span>
        </div>

        {profile.avatarUrl ? (
          <img src={profile.avatarUrl} alt={profile.name} className="profile-avatar-img" />
        ) : (
          <div className="profile-avatar">TH</div>
        )}
      </div>

      <p className="profile-bio">{profile.bio}</p>

      <p className="profile-stats-line">
        {totalPosts} bài đăng · {totalLikes} lượt thích · {totalComments} bình luận · {savedCount} đã lưu
      </p>

      <div className="profile-btn-row">
        <button
          className="outline-btn"
          onClick={() => setIsEditing(prev => !prev)}
        >
          {isEditing ? "Đóng chỉnh sửa" : "Chỉnh sửa trang cá nhân"}
        </button>
        <button className="outline-btn" onClick={onOpenSaved}>
          Đã lưu ({savedCount})
        </button>
        <button className="outline-btn" onClick={onOpenCart}>
          Giỏ hàng ({cartCount})
        </button>
      </div>

      {/* Form chỉnh sửa hồ sơ */}
      {isEditing && (
        <form className="profile-edit-form" onSubmit={handleSave}>
          <label>
            Ảnh đại diện:
            <input type="file" accept="image/*" onChange={handleAvatarChange} />
          </label>
          <label>
            Họ và tên:
            <input type="text" name="name" value={profile.name} onChange={handleChange} />
          </label>
          <label>
            Tên người dùng:
            <input type="text" name="username" value={profile.username} onChange={handleChange} />
          </label>
          <label>
            Tiểu sử:
            <textarea name="bio" rows="2" value={profile.bio} onChange={handleChange} />
          </label>
          <label>
            Kỹ năng:
            <input type="text" name="skills" value={profile.skills} onChange={handleChange} />
          </label>
          <label>
            Sở thích:
            <input type="text" name="hobbies" value={profile.hobbies} onChange={handleChange} />
          </label>
          <label>
            Email:
            <input type="email" name="email" value={profile.email} onChange={handleChange} />
          </label>
          <label>
            GitHub:
            <input type="url" name="github" value={profile.github} onChange={handleChange} />
          </label>

          <div className="profile-btn-row">
            <button type="submit" className="black-btn">Lưu</button>
            {profile.avatarUrl && (
              <button
                type="button"
                className="outline-btn"
                onClick={() => setProfile(prev => ({ ...prev, avatarUrl: "" }))}
              >
                Xóa ảnh
              </button>
            )}
          </div>
        </form>
      )}

      {/* Bảng thông tin cá nhân đơn giản, gọn gàng */}
      <div className="profile-info-section">
        <h3>Thông tin cá nhân</h3>
        <div className="info-row">
          <span className="info-label">Lớp</span>
          <span>{profile.className}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Kỹ năng</span>
          <span>{profile.skills}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Sở thích</span>
          <span>{profile.hobbies}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Email</span>
          <a href={`mailto:${profile.email}`} className="info-link">
            {profile.email}
          </a>
        </div>
        <div className="info-row">
          <span className="info-label">GitHub</span>
          <a href={profile.github} target="_blank" rel="noreferrer" className="info-link">
            {profile.github}
          </a>
        </div>
      </div>

      <div className="profile-footer-cta">
        <button className="black-btn" onClick={onGoToFeed}>
          Xem bảng tin
        </button>
      </div>
    </section>
  );
}

export default HomePage;
