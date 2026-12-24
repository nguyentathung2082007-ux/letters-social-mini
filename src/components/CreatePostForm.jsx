import { useState } from "react";
import reactHandbookImg from "../assets/products/react-handbook.svg";

const POST_TOPICS = ["Học tập", "Công nghệ", "Chia sẻ"];
const PRODUCT_CATEGORIES = ["Thiết bị", "Phụ kiện", "Âm thanh", "Lưu trữ", "Tài liệu", "Đồng phục"];

// Biểu mẫu tạo bài viết mới: có validation, gửi bất đồng bộ (async/await) và chỉ reset khi POST thành công
function CreatePostForm({ onAddPost, sending = false }) {
  const [author, setAuthor] = useState("Nguyễn Tất Hùng");
  const [topic, setTopic] = useState("Công nghệ");
  const [content, setContent] = useState("");
  const [attachProduct, setAttachProduct] = useState(false);
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productCategory, setProductCategory] = useState("Thiết bị");
  const [productImageUrl, setProductImageUrl] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (sending) return;

    const cleanAuthor = author.trim();
    const cleanContent = content.trim();

    if (!cleanAuthor) {
      setError("Vui lòng nhập tên tác giả.");
      return;
    }

    if (cleanContent.length < 10) {
      setError("Nội dung bài viết cần có ít nhất 10 ký tự.");
      return;
    }

    let product = null;
    if (attachProduct) {
      const trimmedName = productName.trim();
      const parsedPrice = Number(productPrice);

      if (!trimmedName) {
        setError("Vui lòng nhập tên sản phẩm đính kèm.");
        return;
      }
      if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
        setError("Vui lòng nhập giá sản phẩm hợp lệ lớn hơn 0.");
        return;
      }

      product = {
        id: Date.now() + 1,
        name: trimmedName,
        category: productCategory,
        price: parsedPrice,
        image:
          productImageUrl.trim() ||
          "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=600&q=80",
        fallbackImage: reactHandbookImg,
        stock: "Còn hàng"
      };
    }

    const now = new Date();
    const time = now.toTimeString().slice(0, 5);
    setError("");

    // Bài tập nâng cao B: chờ kết quả POST; chỉ xóa Form khi gửi thành công, lỗi thì giữ nguyên để thử lại
    const ok = await onAddPost({
      author: cleanAuthor,
      role: "Thành viên",
      topic,
      time,
      content: cleanContent,
      product
    });

    if (ok) {
      setContent("");
      setProductName("");
      setProductPrice("");
      setProductImageUrl("");
      setAttachProduct(false);
    }
  }

  return (
    <form className="create-post-form" onSubmit={handleSubmit} noValidate>
      <div className="form-header">
        <h3>Tạo bài viết mới</h3>
        <span className="char-counter">{content.trim().length} ký tự</span>
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="form-row">
        <label className="form-field">
          <span>Tác giả</span>
          <input
            type="text"
            value={author}
            disabled={sending}
            onChange={e => {
              setAuthor(e.target.value);
              if (error) setError("");
            }}
            placeholder="Nhập tên của bạn..."
          />
        </label>

        <label className="form-field">
          <span>Chủ đề</span>
          <select
            value={topic}
            disabled={sending}
            onChange={e => setTopic(e.target.value)}
          >
            {POST_TOPICS.map(item => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="form-field">
        <span>Nội dung bài viết</span>
        <textarea
          rows="3"
          value={content}
          disabled={sending}
          onChange={e => {
            setContent(e.target.value);
            if (error) setError("");
          }}
          placeholder="Chia sẻ kiến thức, đánh giá sản phẩm hoặc đặt câu hỏi... (bài trên 120 ký tự sẽ tự có nút Xem thêm)"
        />
      </label>

      <label className="checkbox-inline">
        <input
          type="checkbox"
          checked={attachProduct}
          disabled={sending}
          onChange={e => {
            setAttachProduct(e.target.checked);
            if (error) setError("");
          }}
        />
        <span>Đính kèm sản phẩm vào bài viết</span>
      </label>

      {attachProduct && (
        <div className="attach-product-grid">
          <label className="form-field">
            <span>Tên sản phẩm</span>
            <input
              type="text"
              value={productName}
              disabled={sending}
              onChange={e => setProductName(e.target.value)}
              placeholder="VD: Chuột không dây..."
            />
          </label>

          <label className="form-field">
            <span>Giá bán (VNĐ)</span>
            <input
              type="number"
              min="1000"
              step="1000"
              value={productPrice}
              disabled={sending}
              onChange={e => setProductPrice(e.target.value)}
              placeholder="VD: 250000"
            />
          </label>

          <label className="form-field">
            <span>Danh mục</span>
            <select
              value={productCategory}
              disabled={sending}
              onChange={e => setProductCategory(e.target.value)}
            >
              {PRODUCT_CATEGORIES.map(cat => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>

          <label className="form-field attach-image-field">
            <span>Link ảnh sản phẩm (không bắt buộc)</span>
            <input
              type="url"
              value={productImageUrl}
              disabled={sending}
              onChange={e => setProductImageUrl(e.target.value)}
              placeholder="https://images.unsplash.com/..."
            />
          </label>
        </div>
      )}

      <div className="form-actions">
        <button type="submit" className="black-btn" disabled={sending}>
          {sending ? "Đang gửi lên API..." : "Đăng bài viết"}
        </button>
      </div>
    </form>
  );
}

export default CreatePostForm;
