import React, { useState, useEffect, useRef, useMemo } from 'react';
import useScrollReveal from './useScrollReveal';
import {
  SongHyIcon,
  OrnamentDivider,
  OutlineHeartsRow,
  HeartCircleSvg,
  GiftBoxIllustration,
  ThankYouCoupleIllustration,
} from './HyDoIllustrations';
import {
  RsvpModal,
  InlineWishesCard,
  GiftModal,
  AlbumLightbox,
} from './HyDoModals';
import './HyDoInvitation.css';

/**
 * WeddingInvitationView:
 * Giao diện "Hỷ Đỏ Nền Trắng" gọn gàng theo preview cho Xuân Giang & Kiều Chinh (27–28.12.2026).
 * Bố cục: Save the date Hero → Nhà Trai/Gái & Lễ Thành Hôn → Lịch → Thơ & Đếm ngược → Timeline → Album Ảnh → RSVP → Lời Chúc → Hộp Quà → Thank You.
 */
const WeddingInvitationView = ({
  invitationData,
  audioPlaying,
  onToggleAudio,
}) => {
  const [guestName] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return (
      params.get('to') ||
      params.get('guest') ||
      params.get('k') ||
      params.get('khach') ||
      params.get('name') ||
      ''
    );
  });

  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useScrollReveal('[data-aos], .reveal-on-scroll', true);

  useEffect(() => {
    document.body.classList.add('is-invitation-mode');
    document.documentElement.classList.add('is-invitation-mode');
    return () => {
      document.body.classList.remove('is-invitation-mode');
      document.documentElement.classList.remove('is-invitation-mode');
    };
  }, []);

  // Đếm ngược tới 28/12/2026 08:00
  useEffect(() => {
    const target = new Date('2026-12-28T08:00:00+07:00').getTime();
    const update = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  // Thanh tiến trình cuộn trang
  const scrollProgressRef = useRef(null);
  useEffect(() => {
    let ticking = false;
    const updateProgress = () => {
      const top = window.scrollY || document.documentElement.scrollTop || 0;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(Math.max(top / docH, 0), 1) : 0;
      if (scrollProgressRef.current) {
        scrollProgressRef.current.style.transform = `scaleX(${pct})`;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Hiệu ứng cánh hoa rơi nhẹ
  const petals = useMemo(
    () =>
      Array.from({ length: 12 }).map((_, i) => ({
        left: `${(i * 8.5 + 4) % 96}%`,
        duration: `${10 + (i % 5) * 2.5}s`,
        delay: `-${(i * 1.7) % 10}s`,
        sway: `${(i % 2 === 0 ? 1 : -1) * (25 + (i % 4) * 12)}px`,
      })),
    []
  );

  // Lịch Tháng 12 / 2026 (ngày 1/12 rơi vào Thứ 3 -> 1 ô trống đầu tuần)
  const calendarGrid = useMemo(() => {
    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    return [null, ...days];
  }, []);

  const groom = invitationData.groom || {};
  const bride = invitationData.bride || {};
  const gallery = invitationData.gallery || [];
  const schedule = invitationData.schedule || {};

  const scrollToTimeline = () => {
    const el = document.getElementById('timeline');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const renderPhotoSlot = (slotIdx, altText, imgClassName = '') => {
    const photo = gallery[slotIdx];
    if (photo && photo.url) {
      return (
        <img
          src={photo.url}
          alt={photo.title || altText}
          className={imgClassName}
          loading={slotIdx === 0 ? 'eager' : 'lazy'}
        />
      );
    }
    return (
      <div className="hydo-photo-placeholder">
        <span className="hydo-photo-placeholder-icon">囍</span>
        <span className="hydo-photo-placeholder-text">
          {groom.shortName || 'Xuân Giang'} &amp; {bride.shortName || 'Kiều Chinh'}
        </span>
      </div>
    );
  };

  const openPhotoIfExists = (slotIdx) => {
    if (gallery[slotIdx]?.url) {
      setLightboxIdx(slotIdx);
    }
  };

  const calendarPhoto = gallery[1]?.url;

  return (
    <div className="hydo-public-root">
      {/* Thanh tiến trình cuộn */}
      <div className="hydo-progress-track" aria-hidden="true">
        <div ref={scrollProgressRef} className="hydo-progress-fill" />
      </div>

      {/* Hiệu ứng cánh hoa rơi nhẹ */}
      <div className="hydo-petals-layer" aria-hidden="true">
        {petals.map((p, idx) => (
          <span
            key={idx}
            className="hydo-petal"
            style={{
              left: p.left,
              animationDuration: p.duration,
              animationDelay: p.delay,
              '--sway': p.sway,
            }}
          />
        ))}
      </div>

      {/* Nút nhạc nền góc trên phải */}
      <div className="hydo-floating-music">
        <button
          type="button"
          className={`hydo-music-btn ${audioPlaying ? 'is-playing' : ''}`}
          onClick={onToggleAudio}
          title={audioPlaying ? `Tắt nhạc: ${invitationData.songTitle}` : `Phát nhạc: ${invitationData.songTitle}`}
          aria-label="Bật/Tắt nhạc nền"
        >
          {audioPlaying ? '♫' : '♪'}
        </button>
      </div>

      {/* Thanh công cụ nổi góc dưới phải */}
      <div className="hydo-floating-toolbar">
        <button
          type="button"
          className="hydo-tool-fab"
          onClick={() =>
            document.getElementById('wishes')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
          }
          title="Đi tới khung lời chúc"
          aria-label="Sổ lưu bút lời chúc"
        >
          💌
        </button>
        <button
          type="button"
          className="hydo-tool-fab"
          onClick={() => setGiftOpen(true)}
          title="Gửi quà mừng cưới"
          aria-label="Hộp quà yêu thương"
        >
          🎁
        </button>
        <button
          type="button"
          className="hydo-tool-fab is-primary"
          onClick={() => setRsvpOpen(true)}
          title="Xác nhận tham dự"
          aria-label="Xác nhận tham dự"
        >
          ✓
        </button>
      </div>

      {/* Khung Canvas 430px Nền Trắng */}
      <main className="hydo-canvas invitation-main-content">
        {/* ===================================================
            1. SAVE THE DATE HERO
           =================================================== */}
        <header className="hydo-hero">
          <h1 className="hydo-save-title" data-aos="fade-up">
            Save the date
          </h1>

          <div className="hydo-save-meta" data-aos="fade-up" data-aos-delay="80">
            <span className="hydo-meta-blue">Wedding Invitation</span>
            <span className="hydo-meta-date">28/12/2026</span>
            <span className="hydo-meta-date">08:00</span>
          </div>

          <div className="hydo-couple-line" data-aos="fade-up" data-aos-delay="140">
            <span>{groom.shortName || 'Xuân Giang'}</span>
            <span className="hydo-amp">và</span>
            <span>{bride.shortName || 'Kiều Chinh'}</span>
          </div>

          <div className="hydo-hero-photo-stage" data-aos="fade-up" data-aos-delay="180">
            <div className="hydo-hero-photo-frame" onClick={() => openPhotoIfExists(0)}>
              {renderPhotoSlot(0, `${groom.shortName} & ${bride.shortName}`, 'hydo-hero-img')}
            </div>

            {/* Ngày cưới đỏ đè mép phải ảnh */}
            <div className="hydo-side-date-overlay" data-aos="fade-in" data-aos-delay="260">
              <span>28</span>
              <span className="slash">/</span>
              <span>12</span>
            </div>
          </div>

          {guestName && (
            <div className="hydo-guest-pill" data-aos="zoom-in">
              <span>Trân Trọng Kính Mời</span>
              <strong>{guestName}</strong>
            </div>
          )}

          {/* Chữ Hỷ đỏ + INVITATION + Đường kẻ trang trí */}
          <div className="hydo-invitation-emblem" data-aos="fade-up">
            <SongHyIcon size={36} color="#A62121" />
            <div className="hydo-invitation-word">INVITATION</div>
            <OrnamentDivider />
          </div>
        </header>

        {/* ===================================================
            2. THÔNG TIN HAI BÊN GIA ĐÌNH & LỄ THÀNH HÔN
           =================================================== */}
        <section className="hydo-formal-section" id="invitation">
          <div className="hydo-parents-grid" data-aos="fade-up">
            <div className="hydo-parent-col">
              <h3>Nhà Trai</h3>
              <p>Ông : {groom.father || 'Phạm Xuân Thuyết'}</p>
              <p>Bà : {groom.mother || 'Thạc Thị Kiều'}</p>
            </div>
            <div className="hydo-parent-col">
              <h3>Nhà Gái</h3>
              <p>Ông : {bride.father || 'Lê Đình Chẫm'}</p>
              <p>Bà : {bride.mother || 'Lại Thị Loan'}</p>
            </div>
          </div>

          <div className="hydo-announce-kicker" data-aos="fade-up">
            <div>TRÂN TRỌNG THÔNG BÁO</div>
            <div>LỄ THÀNH HÔN CỦA 2 CON CHÚNG TÔI</div>
          </div>

          <div className="hydo-ceremony-time" data-aos="fade-up">
            13:00, THỨ 2
          </div>

          <div className="hydo-big-date-row" data-aos="zoom-in">
            <div className="hydo-date-wing">THÁNG 12</div>
            <div className="hydo-date-center-num">28</div>
            <div className="hydo-date-wing">NĂM 2026</div>
          </div>

          <p className="hydo-lunar-line" data-aos="fade-up">
            nhằm ngày 20 tháng 11 năm Bính Ngọ
          </p>

          <div className="hydo-at-label" data-aos="fade-up">
            TẠI
          </div>
          <h2 className="hydo-venue-title" data-aos="fade-up">
            TƯ GIA NHÀ TRAI
          </h2>
          <p className="hydo-venue-address" data-aos="fade-up">
            Xóm Đại Lễ, xã Phú Bình, thành phố Thái Nguyên
          </p>

          {/* Bản đồ Tư Gia Nhà Trai */}
          <div className="hydo-map-card" data-aos="fade-up">
            <iframe
              title="Bản đồ Tư gia Nhà Trai"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                schedule.day2?.mapEmbedQuery || 'Nhà văn hóa xóm Đại Lễ, Phú Bình, Thái Nguyên'
              )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              className="hydo-map-iframe"
              loading="lazy"
            />
            <div className="hydo-map-footer">
              <span>📍 Xóm Đại Lễ, xã Phú Bình, TP. Thái Nguyên</span>
              <a
                href={schedule.day2?.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hydo-map-link"
              >
                Mở bản đồ ↗
              </a>
            </div>
          </div>
        </section>

        {/* ===================================================
            3. LỊCH THÁNG 12 / 2026 (GỌN, KHOANH TIM NGÀY 27 & 28)
           =================================================== */}
        <section className="hydo-calendar-bleed" id="calendar" data-aos="fade-in">
          {calendarPhoto && (
            <img
              src={calendarPhoto}
              alt="Lịch tháng 12 năm 2026"
              className="hydo-calendar-bg-img"
              loading="lazy"
            />
          )}
          <div className="hydo-calendar-scrim" />

          <div className="hydo-calendar-overlay">
            <div className="hydo-calendar-month-label">THÁNG 12 • 2026</div>
            <div className="hydo-cal-grid">
              {calendarGrid.map((day, idx) => {
                if (day === null) {
                  return <div key={`blank-${idx}`} className="hydo-cal-cell" />;
                }
                const isMarked = day === 27 || day === 28;
                return (
                  <div
                    key={day}
                    className={`hydo-cal-cell ${isMarked ? 'is-marked' : ''}`}
                    onClick={isMarked ? scrollToTimeline : undefined}
                    title={
                      day === 27
                        ? '27/12/2026: Tiệc Cưới Nhà Gái & Nhà Trai (16:30)'
                        : day === 28
                        ? '28/12/2026: Lễ Ăn Hỏi (08:00) & Lễ Thành Hôn (13:00)'
                        : undefined
                    }
                  >
                    {isMarked && <HeartCircleSvg />}
                    <span className="hydo-cal-num">{day}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================
            4. THƠ & 4 Ô ĐẾM NGƯỢC ĐỎ
           =================================================== */}
        <section className="hydo-countdown-section" id="countdown">
          <div className="hydo-poetic-right" data-aos="fade-up">
            <div>Tôi đố em ngày nào là ngày đẹp nhất?</div>
            <div>Em lắc đầu bảo em chẳng biết đâu</div>
            <div>Tôi xoay người khẽ hôn lên mí mắt:</div>
            <div>“Chính là ngày tôi và nàng cưới nhau.” 💍</div>
          </div>

          <div className="hydo-countdown-boxes" data-aos="zoom-in">
            <div className="hydo-cd-box">
              <span className="hydo-cd-num">{timeLeft.days}</span>
              <span className="hydo-cd-label">ngày</span>
            </div>
            <div className="hydo-cd-box">
              <span className="hydo-cd-num">{timeLeft.hours}</span>
              <span className="hydo-cd-label">giờ</span>
            </div>
            <div className="hydo-cd-box">
              <span className="hydo-cd-num">{timeLeft.minutes}</span>
              <span className="hydo-cd-label">phút</span>
            </div>
            <div className="hydo-cd-box">
              <span className="hydo-cd-num">{timeLeft.seconds}</span>
              <span className="hydo-cd-label">giây</span>
            </div>
          </div>
        </section>

        {/* ===================================================
            5. TIMELINE & TƯ GIA NHÀ GÁI
           =================================================== */}
        <section className="hydo-timeline-section" id="timeline">
          <h2 className="hydo-timeline-heading" data-aos="fade-up">
            TIMELINE
          </h2>

          <div className="hydo-timeline-track-wrap" data-aos="fade-up">
            <div className="hydo-timeline-row is-day-header">
              <div className="hydo-tl-left" />
              <div className="hydo-tl-axis">
                <span className="hydo-tl-pin">♥</span>
              </div>
              <div className="hydo-tl-right">
                <span className="hydo-tl-day-title">Ngày 27/12/2026</span>
              </div>
            </div>

            <div className="hydo-timeline-row">
              <div className="hydo-tl-left">
                <span className="tl-time">16:30</span>
              </div>
              <div className="hydo-tl-axis">
                <span className="hydo-tl-pin">•</span>
              </div>
              <div className="hydo-tl-right">
                <strong>Tiệc nhà Gái: Tiệc cưới Tiến Phát</strong>
                <span className="tl-sub">132 đường Vân Trì, xã Phúc Thịnh, thành phố Hà Nội</span>
                <div style={{ marginTop: 8 }}>
                  <strong>Tiệc cưới nhà Trai: tại tư gia</strong>
                  <span className="tl-sub">Xóm Đại Lễ, xã Phú Bình, thành phố Thái Nguyên</span>
                </div>
              </div>
            </div>

            <div className="hydo-timeline-row is-day-header">
              <div className="hydo-tl-left" />
              <div className="hydo-tl-axis">
                <span className="hydo-tl-pin">♥</span>
              </div>
              <div className="hydo-tl-right">
                <span className="hydo-tl-day-title">Ngày 28/12/2026</span>
              </div>
            </div>

            <div className="hydo-timeline-row">
              <div className="hydo-tl-left">
                <span className="tl-time">08:00</span>
              </div>
              <div className="hydo-tl-axis">
                <span className="hydo-tl-pin">•</span>
              </div>
              <div className="hydo-tl-right">
                <strong>Lễ ăn hỏi (tư gia nhà gái)</strong>
              </div>
            </div>

            <div className="hydo-timeline-row">
              <div className="hydo-tl-left">
                <span className="tl-time">09:00</span>
              </div>
              <div className="hydo-tl-axis">
                <span className="hydo-tl-pin">•</span>
              </div>
              <div className="hydo-tl-right">
                <strong>Làm lễ xin dâu (tư gia nhà gái)</strong>
              </div>
            </div>

            <div className="hydo-timeline-row">
              <div className="hydo-tl-left">
                <span className="tl-time">11:00</span>
              </div>
              <div className="hydo-tl-axis">
                <span className="hydo-tl-pin">•</span>
              </div>
              <div className="hydo-tl-right">
                <strong>Đưa dâu về nhà trai</strong>
              </div>
            </div>

            <div className="hydo-timeline-row">
              <div className="hydo-tl-left">
                <span className="tl-time">13:00</span>
              </div>
              <div className="hydo-tl-axis">
                <span className="hydo-tl-pin">✿</span>
              </div>
              <div className="hydo-tl-right">
                <strong>Làm lễ thành hôn</strong>
                <span className="tl-sub">Tại tư gia nhà trai — Xóm Đại Lễ, Phú Bình, Thái Nguyên</span>
              </div>
            </div>
          </div>

          <div className="hydo-bride-house-box" data-aos="fade-up">
            <h3 className="hydo-bride-house-title">Tư gia nhà Gái</h3>
            <div className="hydo-map-card">
              <iframe
                title="Bản đồ Tư gia nhà Gái & Tiệc cưới Tiến Phát"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  schedule.day1?.mapEmbedQuery || '132 đường Vân Trì, xã Phúc Thịnh, thành phố Hà Nội'
                )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                className="hydo-map-iframe"
                loading="lazy"
              />
              <div className="hydo-map-footer">
                <span>📍 Tiệc cưới Tiến Phát — 132 Vân Trì, Phúc Thịnh, Hà Nội</span>
                <a
                  href={schedule.day1?.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hydo-map-link"
                >
                  Mở bản đồ ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================
            6. ALBUM ẢNH CƯỚI (DẠNG THU GỌN — BẤM VÀO XEM FULL)
           =================================================== */}
        <section className="hydo-album-section" id="album" data-aos="fade-up">
          <div className="hydo-album-header">
            <h2 className="hydo-album-title">ALBUM ẢNH</h2>
            <div className="hydo-album-sub">My heart belongs to you</div>
            <OutlineHeartsRow align="center" />
          </div>

          <div className="hydo-album-preview-grid">
            <div
              className="hydo-photo-card"
              style={{ height: '100%' }}
              onClick={() => openPhotoIfExists(2)}
            >
              {renderPhotoSlot(2, 'Xuân Giang & Kiều Chinh')}
            </div>

            <div className="hydo-album-preview-side">
              <div
                className="hydo-photo-card"
                style={{ height: '100%' }}
                onClick={() => openPhotoIfExists(3)}
              >
                {renderPhotoSlot(3, 'Xuân Giang & Kiều Chinh')}
              </div>

              <div
                className="hydo-photo-card hydo-album-more-tile"
                style={{ height: '100%' }}
                onClick={() => openPhotoIfExists(4)}
              >
                {renderPhotoSlot(4, 'Ánh Nhìn Yêu Thương')}
                {gallery.length > 3 && (
                  <div className="hydo-album-more-overlay">
                    <strong>+{gallery.length - 3} ảnh</strong>
                    <span>Chạm để xem</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {gallery.length > 0 && (
            <div className="hydo-album-btn-wrap">
              <button type="button" className="hydo-album-btn" onClick={() => setLightboxIdx(0)}>
                <span>Xem toàn bộ Album ({gallery.length} ảnh)</span>
                <span>✦</span>
              </button>
            </div>
          )}
        </section>

        {/* ===================================================
            7. THẺ NỔI R.S.V.P.
           =================================================== */}
        <section className="hydo-floating-card-wrap" id="rsvp" data-aos="fade-up">
          <div className="hydo-elevated-card">
            <div className="hydo-rsvp-kicker">R.S.V.P.</div>
            <h2 className="hydo-rsvp-title">Xác nhận tham dự</h2>
            <p className="hydo-rsvp-desc">
              Vui lòng xác nhận tham dự để chúng mình chuẩn bị lễ cưới được thuận lợi và trọn vẹn nhất.
            </p>
            <button
              type="button"
              className="hydo-coral-btn"
              onClick={() => setRsvpOpen(true)}
            >
              <span>🪑 Gửi xác nhận</span>
            </button>
          </div>
        </section>

        {/* ===================================================
            7B. KHUNG LỜI CHÚC TRỰC TIẾP (SỔ LƯU BÚT)
           =================================================== */}
        <InlineWishesCard
          scriptUrl={invitationData.wishesScriptUrl}
          defaultGuestName={guestName}
        />

        {/* ===================================================
            8. GỬI QUÀ MỪNG CÔ DÂU - CHÚ RỂ
           =================================================== */}
        <section className="hydo-gift-section" id="gift" data-aos="fade-up">
          <h2 className="hydo-gift-heading">GỬI QUÀ MỪNG CÔ DÂU - CHÚ RỂ</h2>
          <div
            className="hydo-gift-card"
            onClick={() => setGiftOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setGiftOpen(true);
            }}
          >
            <GiftBoxIllustration />
            <div className="hydo-gift-tap-hint">Chạm để mở hộp quà yêu thương</div>
          </div>
        </section>

        {/* ===================================================
            9. THANK YOU FOOTER
           =================================================== */}
        <footer className="hydo-thankyou-footer" id="thankyou" data-aos="fade-up">
          <ThankYouCoupleIllustration />
          <div className="hydo-thankyou-text">THANK YOU</div>
          <div className="hydo-thankyou-sub">
            {groom.shortName || 'Xuân Giang'} &amp; {bride.shortName || 'Kiều Chinh'} • 27 – 28.12.2026
          </div>
        </footer>
      </main>

      {/* Modals & Lightbox */}
      <RsvpModal
        isOpen={rsvpOpen}
        onClose={() => setRsvpOpen(false)}
        scriptUrl={invitationData.wishesScriptUrl}
        defaultGuestName={guestName}
      />
      <GiftModal
        isOpen={giftOpen}
        onClose={() => setGiftOpen(false)}
        groom={groom}
        bride={bride}
      />
      <AlbumLightbox
        photos={gallery}
        selectedIdx={lightboxIdx}
        onSelect={setLightboxIdx}
        onClose={() => setLightboxIdx(null)}
      />
    </div>
  );
};

export default WeddingInvitationView;
