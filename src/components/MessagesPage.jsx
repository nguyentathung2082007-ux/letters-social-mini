import { useState } from "react";

const CHAT_FOLDERS = [
  { id: "all", label: "Tất cả" },
  { id: "direct", label: "Cá nhân" },
  { id: "group", label: "Nhóm" },
  { id: "trade", label: "Mua bán" }
];

const QUICK_REPLIES = [
  "Sản phẩm này còn hàng không ạ?",
  "Cho mình xin giá fix sinh viên nhé!",
  "Mình muốn chốt đơn sản phẩm này."
];

function getInitials(name) {
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[parts.length - 2][0] + parts[parts.length - 1][0]).toUpperCase();
}

// Giao diện Tin nhắn kiểu Telegram: phân nhóm hội thoại (Tất cả / Cá nhân / Nhóm / Mua bán), tạo nhóm mới, gửi tin & thẻ sản phẩm
function MessagesPage({
  conversations,
  activeChatId,
  onSelectChat,
  onSendMessage,
  onCreateGroup,
  onSelectAuthor
}) {
  const [folder, setFolder] = useState("all");
  const [searchChat, setSearchChat] = useState("");
  const [draft, setDraft] = useState("");
  const [showNewGroup, setShowNewGroup] = useState(false);
  const [groupName, setGroupName] = useState("");

  const filteredChats = conversations.filter(chat => {
    const matchFolder = folder === "all" || chat.type === folder;
    const text = searchChat.trim().toLowerCase();
    const matchSearch =
      !text ||
      chat.name.toLowerCase().includes(text) ||
      chat.role.toLowerCase().includes(text);
    return matchFolder && matchSearch;
  });

  const activeChat =
    conversations.find(c => c.id === activeChatId) || filteredChats[0] || null;

  function handleSend(e) {
    e.preventDefault();
    if (!activeChat || !draft.trim()) return;
    onSendMessage(activeChat.id, draft.trim());
    setDraft("");
  }

  function handleCreateGroupSubmit(e) {
    e.preventDefault();
    if (!groupName.trim()) return;
    onCreateGroup(groupName.trim());
    setGroupName("");
    setShowNewGroup(false);
    setFolder("group");
  }

  function countUnreadByFolder(folderId) {
    return conversations
      .filter(c => folderId === "all" || c.type === folderId)
      .reduce((sum, c) => sum + (c.unread || 0), 0);
  }

  return (
    <section className="tg-shell">
      {/* Cột danh sách hội thoại kiểu Telegram */}
      <div className="tg-sidebar">
        <div className="tg-sidebar-top">
          <input
            type="text"
            className="tg-search-input"
            value={searchChat}
            onChange={e => setSearchChat(e.target.value)}
            placeholder="Tìm cuộc trò chuyện..."
          />
          <button
            type="button"
            className="tg-new-group-btn"
            onClick={() => setShowNewGroup(prev => !prev)}
            title="Tạo nhóm trò chuyện mới"
          >
            {showNewGroup ? "✕" : "+ Nhóm"}
          </button>
        </div>

        {showNewGroup && (
          <form className="tg-group-form" onSubmit={handleCreateGroupSubmit}>
            <input
              type="text"
              value={groupName}
              onChange={e => setGroupName(e.target.value)}
              placeholder="Nhập tên nhóm mới..."
            />
            <button type="submit" className="black-btn">
              Tạo
            </button>
          </form>
        )}

        {/* Thanh phân nhóm hội thoại kiểu Telegram Folders */}
        <div className="tg-folders">
          {CHAT_FOLDERS.map(item => {
            const unread = countUnreadByFolder(item.id);
            return (
              <button
                key={item.id}
                type="button"
                className={folder === item.id ? "tg-folder-btn active" : "tg-folder-btn"}
                onClick={() => setFolder(item.id)}
              >
                <span>{item.label}</span>
                {unread > 0 && <span className="tg-folder-badge">{unread}</span>}
              </button>
            );
          })}
        </div>

        {/* Danh sách các cuộc trò chuyện */}
        <ul className="tg-chat-list">
          {filteredChats.length === 0 ? (
            <li className="tg-empty-list">Không có cuộc trò chuyện nào trong mục này.</li>
          ) : (
            filteredChats.map(chat => {
              const lastMsg = chat.messages[chat.messages.length - 1];
              const isSelected = activeChat && chat.id === activeChat.id;
              return (
                <li
                  key={chat.id}
                  className={isSelected ? "tg-chat-item active" : "tg-chat-item"}
                  onClick={() => onSelectChat(chat.id)}
                >
                  <div className={`tg-avatar ${chat.type}`}>
                    {chat.type === "group" ? "#" : getInitials(chat.name)}
                    {chat.online && <span className="tg-online-dot" />}
                  </div>

                  <div className="tg-chat-preview">
                    <div className="tg-chat-top">
                      <strong>{chat.name}</strong>
                      <span>{lastMsg ? lastMsg.time : ""}</span>
                    </div>
                    <div className="tg-chat-bottom">
                      <p>
                        {lastMsg
                          ? `${lastMsg.sender === "me" ? "Bạn: " : ""}${lastMsg.text}`
                          : "Bắt đầu cuộc trò chuyện..."}
                      </p>
                      {chat.unread > 0 && (
                        <span className="tg-unread-pill">{chat.unread}</span>
                      )}
                    </div>
                  </div>
                </li>
              );
            })
          )}
        </ul>
      </div>

      {/* Khung chat chính bên phải */}
      <div className="tg-room">
        {!activeChat ? (
          <div className="empty-state">
            <p>Chọn một cuộc trò chuyện để bắt đầu nhắn tin.</p>
          </div>
        ) : (
          <>
            <div className="tg-room-header">
              <div className="tg-room-user">
                <div className={`tg-avatar ${activeChat.type}`}>
                  {activeChat.type === "group" ? "#" : getInitials(activeChat.name)}
                </div>
                <div>
                  <strong>{activeChat.name}</strong>
                  <span>{activeChat.role}</span>
                </div>
              </div>

              {activeChat.author && (
                <button
                  type="button"
                  className="outline-btn tg-profile-btn"
                  onClick={() => onSelectAuthor(activeChat.author)}
                >
                  Xem trang cá nhân
                </button>
              )}
            </div>

            <div className="tg-messages">
              {activeChat.messages.map(msg => {
                const isMe = msg.sender === "me";
                return (
                  <div
                    key={msg.id}
                    className={isMe ? "tg-msg-row me" : "tg-msg-row other"}
                  >
                    <div className="tg-bubble">
                      {!isMe && activeChat.type === "group" && (
                        <span className="tg-sender-name">{msg.sender}</span>
                      )}

                      {msg.product && (
                        <div className="tg-product-card">
                          <img src={msg.product.image} alt={msg.product.name} />
                          <div>
                            <strong>{msg.product.name}</strong>
                            <span>{msg.product.price.toLocaleString("vi-VN")}đ</span>
                          </div>
                        </div>
                      )}

                      <p>{msg.text}</p>
                      <span className="tg-msg-time">{msg.time}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Gợi ý câu hỏi nhanh khi trao đổi mua bán */}
            {activeChat.type === "trade" && (
              <div className="tg-quick-replies">
                {QUICK_REPLIES.map(text => (
                  <button
                    key={text}
                    type="button"
                    className="tg-quick-chip"
                    onClick={() => onSendMessage(activeChat.id, text)}
                  >
                    {text}
                  </button>
                ))}
              </div>
            )}

            <form className="tg-composer" onSubmit={handleSend}>
              <input
                type="text"
                value={draft}
                onChange={e => setDraft(e.target.value)}
                placeholder={`Nhắn tin tới ${activeChat.name}...`}
              />
              <button type="submit" className="black-btn">
                Gửi
              </button>
            </form>
          </>
        )}
      </div>
    </section>
  );
}

export default MessagesPage;
