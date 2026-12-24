import { useEffect, useState } from "react";
import { MY_FOLLOWERS } from "../data/socialData";

const PROFILE_KEY = "letters_profile";

const DEFAULT_PROFILE = {
  name: "Nguyễn Tất Hùng",
  username: "@nguyentathung",
  className: "Ứng dụng Web — ITC 2026",
  bio: "Sinh viên CNTT đam mê thiết kế giao diện web hiện đại, kết nối cộng đồng công nghệ và xây dựng ứng dụng với React & Vite.",
  email: "nguyentathung@itc.edu.vn",
  github: "https://github.com/nguyentathung",
  skills: "HTML5, CSS3, JavaScript, React, Vite, REST API",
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

function getInitials(name) {
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[parts.length - 2][0] + parts[parts.length - 1][0]).toUpperCase();
}

// Trang cá nhân bắt mắt kiểu website cá nhân hiện đại: ảnh bìa gradient, avatar nổi, danh sách Đang theo dõi và thông tin cá nhân
function HomePage({
  totalPosts,
  totalLikes,
  totalComments,
  cartCount,
  savedCount,
  followingAuthors = [],
  onToggleFollow,
  onSelectAuthor,
  onGoToFeed,
  onGoToFollowingFeed,
  onOpenCart,
  onOpenSaved
}) {
  const [profile, setProfile] = useState(loadProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [followTab, setFollowTab] = useState("followers"); // "followers" | "following"

  useEffect(() => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }, [profile]);

  const skillList = profile.skills
    .split(",")
    .map(item => item.trim())
    .filter(Boolean);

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
    <section className="profile-showcase">
      {/* Ảnh bìa hiện đại phong cách website cá nhân */}
      <div className="profile-cover">
        <span className="cover-badge">Letters Personal 4.0</span>
      </div>

      <div className="profile-page">
        {/* Avatar nổi chồng lên ảnh bìa + nút chỉnh sửa nhanh */}
        <div className="profile-hero-row">
          <div className="profile-avatar-wrap">
            {profile.avatarUrl ? (
              <img src={profile.avatarUrl} alt={profile.name} className="profile-avatar-img" />
            ) : (
              <div className="profile-avatar">TH</div>
            )}
            <span className="online-dot" title="Đang hoạt động" />
          </div>

          <div className="profile-quick-actions">
            <button
              type="button"
              className="outline-btn"
              onClick={() => setIsEditing(prev => !prev)}
            >
              {isEditing ? "Đóng chỉnh sửa" : "Chỉnh sửa hồ sơ"}
            </button>
            <button type="button" className="black-btn" onClick={onGoToFeed}>
              Xem bảng tin
            </button>
          </div>
        </div>

        <div className="profile-heading">
          <div className="profile-name-line">
            <h1>{profile.name}</h1>
            <span className="verified-badge" title="Tài khoản chính chủ">✓</span>
          </div>
          <span className="profile-username">
            {profile.username} · {profile.className}
          </span>
        </div>

        <p className="profile-bio">{profile.bio}</p>

        {/* Thanh số liệu cá nhân tương tác được */}
        <div className="profile-metrics">
          <button
            type="button"
            className="metric-pill"
            onClick={() => setFollowTab("followers")}
          >
            <strong>{MY_FOLLOWERS.length}</strong>
            <span>Người theo dõi</span>
          </button>
          <button
            type="button"
            className="metric-pill"
            onClick={() => setFollowTab("following")}
          >
            <strong>{followingAuthors.length}</strong>
            <span>Đang theo dõi</span>
          </button>
          <button type="button" className="metric-pill" onClick={onOpenSaved}>
            <strong>{savedCount}</strong>
            <span>Đã lưu</span>
          </button>
          <button type="button" className="metric-pill" onClick={onOpenCart}>
            <strong>{cartCount}</strong>
            <span>Giỏ hàng</span>
          </button>
        </div>

        <p className="profile-stats-line">
          {totalPosts} bài đăng cộng đồng · {totalLikes} lượt thích · {totalComments} bình luận
        </p>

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
              Kỹ năng (cách nhau bằng dấu phẩy):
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
              <button type="submit" className="black-btn">Lưu thông tin</button>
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

        {/* Danh sách Người theo dõi (Followers) & Đang theo dõi (Following) */}
        <div className="profile-info-section">
          <div className="section-title-row">
            <div className="mini-tab-group">
              <button
                type="button"
                className={followTab === "followers" ? "mini-tab active" : "mini-tab"}
                onClick={() => setFollowTab("followers")}
              >
                Người theo dõi ({MY_FOLLOWERS.length})
              </button>
              <button
                type="button"
                className={followTab === "following" ? "mini-tab active" : "mini-tab"}
                onClick={() => setFollowTab("following")}
              >
                Đang theo dõi ({followingAuthors.length})
              </button>
            </div>

            {followingAuthors.length > 0 && (
              <button type="button" className="link-inline-btn" onClick={onGoToFollowingFeed}>
                Bảng tin theo dõi →
              </button>
            )}
          </div>

          {followTab === "followers" ? (
            <div className="following-chips">
              {MY_FOLLOWERS.map(person => {
                const isFollowingBack = followingAuthors.includes(person.name);
                return (
                  <div key={person.name} className="following-chip">
                    <button
                      type="button"
                      className="following-chip-name"
                      onClick={() => onSelectAuthor(person.name)}
                      title={`Xem trang cá nhân của ${person.name}`}
                    >
                      <span className="chip-avatar">{getInitials(person.name)}</span>
                      <span>{person.name}</span>
                    </button>
                    <button
                      type="button"
                      className={isFollowingBack ? "chip-follow-btn active" : "chip-follow-btn"}
                      onClick={() => onToggleFollow(person.name)}
                    >
                      {isFollowingBack ? "Bạn bè" : "+ Theo dõi lại"}
                    </button>
                  </div>
                );
              })}
            </div>
          ) : followingAuthors.length === 0 ? (
            <p className="muted-note">
              Bạn chưa theo dõi tài khoản nào. Hãy bấm <strong>+ Theo dõi</strong> ở bảng tin để cập nhật bài đăng của họ nhé!
            </p>
          ) : (
            <div className="following-chips">
              {followingAuthors.map(author => (
                <div key={author} className="following-chip">
                  <button
                    type="button"
                    className="following-chip-name"
                    onClick={() => onSelectAuthor(author)}
                    title={`Xem bài đăng của ${author}`}
                  >
                    <span className="chip-avatar">{getInitials(author)}</span>
                    <span>{author}</span>
                  </button>
                  <button
                    type="button"
                    className="chip-remove"
                    onClick={() => onToggleFollow(author)}
                    title={`Bỏ theo dõi ${author}`}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Kỹ năng nổi bật dạng thẻ */}
        <div className="profile-info-section">
          <h3>Kỹ năng &amp; Công nghệ</h3>
          <div className="skill-pill-list">
            {skillList.map(skill => (
              <span key={skill} className="skill-pill">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Thông tin liên hệ */}
        <div className="profile-info-section">
          <h3>Thông tin liên hệ</h3>
          <div className="info-row">
            <span className="info-label">Lớp</span>
            <span>{profile.className}</span>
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
      </div>
    </section>
  );
}

export default HomePage;
