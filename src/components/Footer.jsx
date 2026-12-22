import { useState } from "react";

// Footer có tích hợp khung gửi góp ý nhanh với kiểm tra dữ liệu rỗng
function Footer() {
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");
  const [error, setError] = useState("");
  const [sentMessage, setSentMessage] = useState("");

  function handleSubmitFeedback(e) {
    e.preventDefault();
    if (!feedbackText.trim()) {
      setError("Vui lòng nhập nội dung góp ý trước khi gửi.");
      setSentMessage("");
      return;
    }

    setError("");
    setSentMessage("Cảm ơn bạn đã gửi góp ý cho Letters Social!");
    setFeedbackText("");
  }

  return (
    <footer className="footer">
      <div className="footer-bar">
        <span>ITC 2026 | NGUYỄN TẤT HÙNG</span>
        <button
          type="button"
          className="footer-feedback-toggle"
          onClick={() => {
            setShowFeedback(prev => !prev);
            setError("");
            setSentMessage("");
          }}
        >
          {showFeedback ? "Đóng góp ý" : "Gửi góp ý"}
        </button>
      </div>

      {showFeedback && (
        <form className="footer-feedback-form" onSubmit={handleSubmitFeedback} noValidate>
          <input
            type="text"
            value={feedbackText}
            onChange={e => {
              setFeedbackText(e.target.value);
              if (error) setError("");
            }}
            placeholder="Nhập góp ý của bạn để cải thiện ứng dụng..."
          />
          <button type="submit" className="black-btn">
            Gửi
          </button>
        </form>
      )}

      {error && <p className="footer-error">{error}</p>}
      {sentMessage && <p className="footer-success">{sentMessage}</p>}
    </footer>
  );
}

export default Footer;
