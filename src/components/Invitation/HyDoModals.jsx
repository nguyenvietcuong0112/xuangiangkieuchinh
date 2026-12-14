import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';


export const RsvpModal = ({ isOpen, onClose, scriptUrl, defaultGuestName = '' }) => {
  const [name, setName] = useState(defaultGuestName);
  const [phone, setPhone] = useState('');
  const [attendance, setAttendance] = useState('trai');
  const [guestsCount, setGuestsCount] = useState('1');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || submitting) return;
    setSubmitting(true);

    const payload = {
      type: 'rsvp',
      name: name.trim(),
      phone: phone.trim() || 'Chưa cung cấp',
      attendance,
      guestsCount,
      note: note.trim() || 'Không có ghi chú',
      submittedAt: new Date().toLocaleString('vi-VN'),
    };

    setSubmitted(true);
    if (scriptUrl) {
      try {
        await fetch(scriptUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
      } catch (err) {
        console.warn('RSVP post error:', err);
      }
    }
    setSubmitting(false);
  };

  return createPortal(
    <div className="hydo-modal-backdrop" onClick={onClose}>
      <div className="hydo-modal-dialog" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="hydo-modal-close" onClick={onClose} aria-label="Đóng">
          ✕
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '16px 4px' }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>🎉</div>
            <h3 className="hydo-modal-title">Xác Nhận Thành Công!</h3>
            <p className="hydo-modal-sub">
              Cảm ơn <strong>{name}</strong> đã gửi phản hồi cho Xuân Giang &amp; Kiều Chinh.
            </p>
            <button
              type="button"
              className="hydo-coral-btn"
              onClick={() => setSubmitted(false)}
              style={{ marginTop: 10 }}
            >
              Chỉnh sửa lại
            </button>
          </div>
        ) : (
          <>
            <h3 className="hydo-modal-title">Xác nhận tham dự</h3>
            <p className="hydo-modal-sub">
              Vui lòng xác nhận trước ngày 20/12/2026 để gia đình đón tiếp chu đáo nhất.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="hydo-form-group">
                <label className="hydo-form-label">Họ và tên của bạn *</label>
                <input
                  type="text"
                  required
                  className="hydo-input"
                  placeholder="VD: Anh Nam, Gia đình Bác Hùng..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="hydo-form-group">
                <label className="hydo-form-label">Số điện thoại</label>
                <input
                  type="tel"
                  className="hydo-input"
                  placeholder="Số điện thoại liên hệ..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="hydo-form-group">
                <label className="hydo-form-label">Sự kiện tham dự *</label>
                <div className="hydo-choice-list">
                  <button
                    type="button"
                    className={`hydo-choice-item ${attendance === 'trai' ? 'active' : ''}`}
                    onClick={() => setAttendance('trai')}
                  >
                    <strong>👑 Tiệc &amp; Lễ Nhà Trai</strong>
                    <span>CN 27.12 (16:30) • T2 28.12 (13:00) — Phú Bình, Thái Nguyên</span>
                  </button>
                  <button
                    type="button"
                    className={`hydo-choice-item ${attendance === 'gai' ? 'active' : ''}`}
                    onClick={() => setAttendance('gai')}
                  >
                    <strong>🌸 Tiệc &amp; Lễ Nhà Gái</strong>
                    <span>CN 27.12 (16:30) — Tiệc cưới Tiến Phát, 132 Vân Trì, Hà Nội</span>
                  </button>
                  <button
                    type="button"
                    className={`hydo-choice-item ${attendance === 'both' ? 'active' : ''}`}
                    onClick={() => setAttendance('both')}
                  >
                    <strong>💕 Cả Hai Ngày (27 &amp; 28/12)</strong>
                    <span>Chung vui trọn vẹn cùng cả hai gia đình</span>
                  </button>
                  <button
                    type="button"
                    className={`hydo-choice-item ${attendance === 'decline' ? 'active' : ''}`}
                    onClick={() => setAttendance('decline')}
                  >
                    <strong>💐 Không thể tham dự</strong>
                    <span>Gửi lời chúc phúc từ xa</span>
                  </button>
                </div>
              </div>

              {attendance !== 'decline' && (
                <div className="hydo-form-group">
                  <label className="hydo-form-label">Số người tham dự</label>
                  <div className="hydo-pill-row">
                    {['1', '2', '3-4'].map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        className={`hydo-pill ${guestsCount === cnt ? 'active' : ''}`}
                        onClick={() => setGuestsCount(cnt)}
                      >
                        {cnt === '1' ? '1 người' : cnt === '2' ? '2 người' : '3–4 người'}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="hydo-form-group">
                <label className="hydo-form-label">Lời nhắn gửi Dâu Rể</label>
                <textarea
                  rows={2}
                  className="hydo-textarea"
                  placeholder="Gửi lời chúc hoặc ghi chú..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="hydo-coral-btn"
                style={{ width: '100%' }}
                disabled={submitting || !name.trim()}
              >
                {submitting ? 'Đang gửi...' : 'Gửi xác nhận'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>,
    document.body
  );
};

export const InlineWishesCard = ({ scriptUrl, defaultGuestName = '' }) => {
  const [wishes, setWishes] = useState([]);
  const [loading, setLoading] = useState(Boolean(scriptUrl));
  const [name, setName] = useState(defaultGuestName);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sentNotice, setSentNotice] = useState(false);

  useEffect(() => {
    if (!scriptUrl) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetch(scriptUrl)
      .then((r) => r.json())
      .then((json) => {
        if (!cancelled && json?.status === 'success' && Array.isArray(json.data)) {
          setWishes(json.data);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [scriptUrl]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim() || submitting) return;
    setSubmitting(true);

    const newWish = {
      id: 'local-' + Date.now(),
      name: name.trim(),
      message: message.trim(),
      createdAt: 'Vừa xong',
    };

    setWishes((prev) => [newWish, ...prev]);
    setName(defaultGuestName);
    setMessage('');
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 3200);

    if (scriptUrl) {
      try {
        await fetch(scriptUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ name: newWish.name, message: newWish.message, side: 'chung' }),
        });
      } catch (err) {
        console.warn('Wish post error:', err);
      }
    }
    setSubmitting(false);
  };

  return (
    <section className="hydo-wishes-section" id="wishes" data-aos="fade-up">
      <div className="hydo-elevated-card hydo-wishes-card">
        <div className="hydo-rsvp-kicker">GUESTBOOK</div>
        <h2 className="hydo-rsvp-title">Sổ Lưu Bút Yêu Thương</h2>
        <p className="hydo-rsvp-desc" style={{ marginBottom: 18 }}>
          Gửi lời chúc phúc tốt đẹp nhất đến Xuân Giang &amp; Kiều Chinh
        </p>

        <form onSubmit={handleSubmit} className="hydo-wishes-form">
          <div className="hydo-form-group" style={{ marginBottom: 10 }}>
            <input
              type="text"
              required
              className="hydo-input"
              placeholder="Tên của bạn / Gia đình..."
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="hydo-form-group" style={{ marginBottom: 12 }}>
            <textarea
              rows={2}
              required
              className="hydo-textarea"
              placeholder="Viết lời chúc tốt đẹp..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="hydo-coral-btn"
            style={{ width: '100%' }}
            disabled={submitting || !name.trim() || !message.trim()}
          >
            {submitting ? 'Đang gửi...' : '💌 Gửi lời chúc'}
          </button>
          {sentNotice && (
            <div className="hydo-wish-sent-toast">✓ Đã gửi lời chúc của bạn! Cảm ơn bạn thật nhiều.</div>
          )}
        </form>

        <div className="hydo-wishes-list">
          {loading && wishes.length === 0 ? (
            <p className="hydo-modal-sub" style={{ textAlign: 'center', margin: '8px 0 0' }}>
              Đang tải lời chúc...
            </p>
          ) : wishes.length === 0 ? (
            <p className="hydo-modal-sub" style={{ textAlign: 'center', margin: '8px 0 0' }}>
              Chưa có lời chúc nào. Hãy là người đầu tiên gửi lời chúc phúc!
            </p>
          ) : (
            wishes.map((w, idx) => (
              <div key={w.id || idx} className="hydo-wish-item">
                <div className="hydo-wish-head">
                  <strong>{w.name}</strong>
                  <span>{w.createdAt || 'Vừa xong'}</span>
                </div>
                <p className="hydo-wish-msg">{w.message}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export const GiftModal = ({ isOpen, onClose, groom, bride }) => {
  const [tab, setTab] = useState('groom');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const person = tab === 'groom' ? groom : bride;

  const handleCopy = () => {
    if (!person?.accountNumber) return;
    navigator.clipboard?.writeText(person.accountNumber).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return createPortal(
    <div className="hydo-modal-backdrop" onClick={onClose}>
      <div className="hydo-modal-dialog" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="hydo-modal-close" onClick={onClose} aria-label="Đóng">
          ✕
        </button>

        <h3 className="hydo-modal-title">Hộp Quà Yêu Thương</h3>
        <p className="hydo-modal-sub">Cảm ơn tình cảm và lời chúc phúc của quý khách!</p>

        <div className="hydo-gift-tabs">
          <button
            type="button"
            className={`hydo-gift-tab ${tab === 'groom' ? 'active' : ''}`}
            onClick={() => { setTab('groom'); setCopied(false); }}
          >
            👑 Chú Rể ({groom?.shortName || 'Xuân Giang'})
          </button>
          <button
            type="button"
            className={`hydo-gift-tab ${tab === 'bride' ? 'active' : ''}`}
            onClick={() => { setTab('bride'); setCopied(false); }}
          >
            🌸 Cô Dâu ({bride?.shortName || 'Kiều Chinh'})
          </button>
        </div>

        <div className="hydo-gift-info-box">
          {person?.qrUrl && <img src={person.qrUrl} alt={`QR ${person.fullName}`} />}
          <p>
            <strong>{person?.fullName}</strong>
          </p>
          <p>Ngân hàng: <strong>{person?.bank || 'Đang cập nhật'}</strong></p>
          <p>STK: <strong>{person?.accountNumber || 'Đang cập nhật'}</strong></p>
          {person?.accountName && <p>Chủ TK: {person.accountName}</p>}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12, alignItems: 'center' }}>
            {person?.accountNumber && (
              <button
                type="button"
                className="hydo-coral-btn"
                onClick={handleCopy}
                style={{ width: '100%' }}
              >
                {copied ? '✓ Đã sao chép STK' : '📋 Sao chép số tài khoản'}
              </button>
            )}
            {person?.qrUrl && (
              <a
                href={person.qrUrl}
                download={`VietQR_${person.accountName || person.shortName}.jpg`}
                className="hydo-album-btn"
                style={{ width: '100%', justifyContent: 'center', textDecoration: 'none' }}
              >
                📥 Tải mã QR về máy
              </a>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export const AlbumLightbox = ({ photos, selectedIdx, onSelect, onClose }) => {
  useEffect(() => {
    if (selectedIdx === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onSelect((selectedIdx - 1 + photos.length) % photos.length);
      if (e.key === 'ArrowRight') onSelect((selectedIdx + 1) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIdx, photos.length, onSelect, onClose]);

  if (selectedIdx === null || !photos[selectedIdx]) return null;
  const current = photos[selectedIdx];

  return createPortal(
    <div className="hydo-lightbox-backdrop" onClick={onClose}>
      <button type="button" className="hydo-lightbox-close" onClick={onClose} aria-label="Đóng">
        ✕
      </button>

      <div className="hydo-lightbox-stage" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="hydo-lightbox-nav"
          onClick={() => onSelect((selectedIdx - 1 + photos.length) % photos.length)}
          aria-label="Ảnh trước"
        >
          ‹
        </button>
        <img src={current.url} alt={current.title || 'Ảnh cưới'} className="hydo-lightbox-img" />
        <button
          type="button"
          className="hydo-lightbox-nav"
          onClick={() => onSelect((selectedIdx + 1) % photos.length)}
          aria-label="Ảnh sau"
        >
          ›
        </button>
      </div>

      <p className="hydo-lightbox-caption">
        {selectedIdx + 1} / {photos.length} • {current.title}
      </p>

      <div className="hydo-lightbox-thumbs" onClick={(e) => e.stopPropagation()}>
        {photos.map((p, idx) => (
          <button
            key={p.id || idx}
            type="button"
            className={`hydo-lightbox-thumb ${idx === selectedIdx ? 'active' : ''}`}
            onClick={() => onSelect(idx)}
          >
            <img src={p.url} alt="" />
          </button>
        ))}
      </div>
    </div>,
    document.body
  );
};
