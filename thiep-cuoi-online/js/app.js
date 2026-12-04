/**
 * =========================================================================
 * MAIN WEDDING INVITATION CONTROLLER
 * - Dynamic data binding from WEDDING_CONFIG (js/config.js)
 * - URL personalization (?guest=Ten+Khach)
 * - 3D Wax-Seal Envelope Opening Choreography
 * - Live Countdown + .ics Calendar File Generator
 * - Story Timeline Progress & Scroll Parallax
 * - Editorial Bento Gallery & Fullscreen Lightbox (Keyboard + Touch Swipe)
 * - Interactive RSVP + Live Guestbook (localStorage + optional webhook)
 * - Gift Box VietQR Modal + One-Click Account Copy
 * - Host Personalized Guest Link Generator
 * =========================================================================
 */

(function () {
  const cfg = window.WEDDING_CONFIG;
  if (!cfg) return;

  const STORAGE_KEY_WISHES = "wedding_wishes_v1";
  const STORAGE_KEY_LIKED = "wedding_liked_wishes_v1";

  // Helper: nested path lookup (e.g. "couple.groomShortName")
  function getByPath(obj, path) {
    return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  // Helper: escape HTML
  function escapeHtml(str = "") {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-shown"), 2800);
  }

  // -----------------------------------------------------------------------
  // 1. BIND CONFIG TEXT & IMAGES
  // -----------------------------------------------------------------------
  function hydrateConfig() {
    document.title = `Thiệp Cưới Online (${cfg.sideLabel || "Nhà Trai"}) — ${cfg.couple.groomShortName} & ${cfg.couple.brideShortName}`;

    document.querySelectorAll("[data-bind]").forEach((el) => {
      const val = getByPath(cfg, el.getAttribute("data-bind"));
      if (val !== undefined && val !== null) {
        el.textContent = val;
      }
    });

    const heroImg = document.getElementById("hero-img");
    if (heroImg && cfg.images.hero) heroImg.src = cfg.images.hero;

    const portraitImg = document.getElementById("couple-portrait-img");
    if (portraitImg && cfg.images.couplePortrait) portraitImg.src = cfg.images.couplePortrait;
  }

  // -----------------------------------------------------------------------
  // 2. PERSONALIZED GUEST NAME (?name=... or ?guest=...)
  // -----------------------------------------------------------------------
  function applyGuestPersonalization(customName) {
    const params = new URLSearchParams(window.location.search);
    const urlGuestParam = params.get("name") || params.get("guest");
    const guestFromUrl = customName !== undefined ? customName : urlGuestParam;
    const displayName =
      guestFromUrl && guestFromUrl.trim() !== ""
        ? guestFromUrl.trim()
        : cfg.invitation.defaultGuestName;

    const envGuestEl = document.getElementById("envelope-guest-name");
    if (envGuestEl) envGuestEl.textContent = displayName;

    const heroPill = document.getElementById("hero-guest-pill");
    const heroGuestEl = document.getElementById("hero-guest-name");
    const rsvpNameInput = document.getElementById("rsvp-name");
    const openHostBtn = document.getElementById("open-host-tool-btn");

    if (guestFromUrl && guestFromUrl.trim() !== "") {
      if (heroGuestEl) heroGuestEl.textContent = displayName;
      if (heroPill) heroPill.hidden = false;
      if (rsvpNameInput && !rsvpNameInput.value) rsvpNameInput.value = displayName;
    } else if (heroPill) {
      heroPill.hidden = true;
    }

    if (openHostBtn && urlGuestParam && urlGuestParam.trim() !== "") {
      openHostBtn.hidden = true;
      openHostBtn.style.display = "none";
    }
  }

  // -----------------------------------------------------------------------
  // 3. ENVELOPE OPENING CHOREOGRAPHY & MUSIC
  // -----------------------------------------------------------------------
  const musicPlayer = new window.WeddingMusicPlayer(cfg.music);
  let envelopeOpened = false;

  function openEnvelope(withMusic = true) {
    if (envelopeOpened) return;
    envelopeOpened = true;

    const envelope = document.getElementById("luxury-envelope");
    const screen = document.getElementById("envelope-screen");
    const seal = document.getElementById("wax-seal-btn");
    const musicCtrl = document.getElementById("music-control");

    if (seal && window.triggerLuxuryBurst) {
      const rect = seal.getBoundingClientRect();
      window.triggerLuxuryBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 58);
    }

    if (envelope) envelope.classList.add("is-opening");

    if (withMusic && cfg.music.enabled) {
      musicPlayer.start();
    }

    if (musicCtrl && cfg.music.enabled) {
      musicCtrl.hidden = false;
    }

    setTimeout(() => {
      if (screen) screen.classList.add("is-dismissed");
      document.body.classList.remove("is-locked");
      document.body.classList.add("is-opened");
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 2600);
  }

  function resetEnvelopePreview() {
    envelopeOpened = false;
    const envelope = document.getElementById("luxury-envelope");
    const screen = document.getElementById("envelope-screen");
    window.scrollTo({ top: 0, behavior: "instant" });
    if (envelope) envelope.classList.remove("is-opening");
    if (screen) screen.classList.remove("is-dismissed");
    document.body.classList.add("is-locked");
    document.body.classList.remove("is-opened");
  }

  function setupEnvelopeListeners() {
    const envelope = document.getElementById("luxury-envelope");
    const openBtn = document.getElementById("open-invite-btn");
    const silentBtn = document.getElementById("open-silent-btn");
    const musicToggle = document.getElementById("music-toggle");
    const replayBtn = document.getElementById("replay-envelope-btn");

    if (envelope) {
      envelope.addEventListener("click", () => openEnvelope(true));
      envelope.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openEnvelope(true);
        }
      });
    }
    if (openBtn) openBtn.addEventListener("click", () => openEnvelope(true));
    if (silentBtn) silentBtn.addEventListener("click", () => openEnvelope(false));
    if (musicToggle) musicToggle.addEventListener("click", () => musicPlayer.toggle());
    if (replayBtn) replayBtn.addEventListener("click", resetEnvelopePreview);
  }

  // -----------------------------------------------------------------------
  // 4. LIVE COUNTDOWN & .ICS CALENDAR EXPORT
  // -----------------------------------------------------------------------
  function setupCountdown() {
    const targetTs = new Date(cfg.weddingDate.iso).getTime();
    const dEl = document.getElementById("cd-days");
    const hEl = document.getElementById("cd-hours");
    const mEl = document.getElementById("cd-minutes");
    const sEl = document.getElementById("cd-seconds");

    function pad(n) {
      return String(Math.max(0, n)).padStart(2, "0");
    }

    function tick() {
      const diff = targetTs - Date.now();
      if (diff <= 0) {
        dEl.textContent = "00";
        hEl.textContent = "00";
        mEl.textContent = "00";
        sEl.textContent = "00";
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      dEl.textContent = pad(days);
      hEl.textContent = pad(hours);
      mEl.textContent = pad(minutes);
      sEl.textContent = pad(seconds);
    }

    tick();
    setInterval(tick, 1000);

    // .ics Calendar download
    const calBtn = document.getElementById("add-calendar-btn");
    if (calBtn) {
      calBtn.addEventListener("click", () => {
        const start = new Date(cfg.weddingDate.iso);
        const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);
        const fmt = (d) =>
          d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

        const ics = [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//ThiepCuoiOnline//VI",
          "BEGIN:VEVENT",
          `DTSTART:${fmt(start)}`,
          `DTEND:${fmt(end)}`,
          `SUMMARY:${cfg.weddingDate.calendarTitle}`,
          `LOCATION:${cfg.weddingDate.calendarLocation}`,
          `DESCRIPTION:${cfg.weddingDate.calendarDescription}`,
          "END:VEVENT",
          "END:VCALENDAR"
        ].join("\r\n");

        const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "le-cuoi-save-the-date.ics";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast("Đã tải tệp Lịch (.ics) — Chạm để lưu vào máy!");
      });
    }
  }

  // -----------------------------------------------------------------------
  // 5. RENDER LOVE STORY, EVENTS, SCHEDULE, DRESS CODE & GALLERY
  // -----------------------------------------------------------------------
  function renderLoveStory() {
    const container = document.getElementById("story-timeline");
    if (!container) return;

    const html = cfg.loveStory
      .map(
        (item, idx) => `
      <article class="story-item reveal" data-delay="${idx * 80}">
        <span class="story-dot" aria-hidden="true"></span>
        <div class="story-media">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />
        </div>
        <div class="story-body">
          <span class="story-year">${escapeHtml(item.year)}</span>
          <h3 class="story-title">${escapeHtml(item.title)}</h3>
          <p class="story-desc">${escapeHtml(item.description)}</p>
        </div>
      </article>
    `
      )
      .join("");

    container.insertAdjacentHTML("beforeend", html);
  }

  function renderEvents() {
    const grid = document.getElementById("events-grid");
    if (grid) {
      grid.innerHTML = cfg.events
        .map(
          (ev, idx) => `
        <article class="event-card reveal" data-delay="${idx * 120}">
          <span class="event-badge">${escapeHtml(ev.badge)}</span>
          <h3 class="event-title">${escapeHtml(ev.title)}</h3>
          <div class="event-datetime">
            <span class="event-time">${escapeHtml(ev.time)}</span>
            <span class="event-date-solar">${escapeHtml(ev.dateSolar)}</span>
            <span class="event-date-lunar">${escapeHtml(ev.dateLunar)}</span>
          </div>
          <h4 class="event-venue-name">${escapeHtml(ev.venueName)}</h4>
          <p class="event-address">${escapeHtml(ev.address)}</p>
          <p class="event-note">${escapeHtml(ev.note)}</p>
          ${
            ev.mapUrl
              ? `<a href="${escapeHtml(ev.mapUrl)}" target="_blank" rel="noopener noreferrer" class="event-btn-map">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Chỉ Đường Bản Đồ</span>
          </a>`
              : ""
          }
        </article>
      `
        )
        .join("");
    }

    const rail = document.getElementById("schedule-rail");
    if (rail) {
      rail.innerHTML = cfg.schedule
        .map(
          (s) => `
        <div class="sched-item">
          <span class="sched-time">${escapeHtml(s.time)}</span>
          <h4 class="sched-title">${escapeHtml(s.title)}</h4>
          <p class="sched-desc">${escapeHtml(s.desc)}</p>
        </div>
      `
        )
        .join("");
    }

    const swatches = document.getElementById("dresscode-swatches");
    if (swatches) {
      swatches.innerHTML = cfg.dressCode.colors
        .map(
          (c) => `
        <div class="swatch-item">
          <span class="swatch-circle" style="background:${escapeHtml(c.hex)}" title="${escapeHtml(c.name)}"></span>
          <span class="swatch-name">${escapeHtml(c.name)}</span>
        </div>
      `
        )
        .join("");
    }
  }

  // -----------------------------------------------------------------------
  // 6. GALLERY & FULLSCREEN LIGHTBOX
  // -----------------------------------------------------------------------
  let currentPhotoIdx = 0;

  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    grid.innerHTML = cfg.images.gallery
      .map(
        (photo, idx) => `
      <button type="button" class="gallery-card reveal" data-photo-idx="${idx}" aria-label="Xem ảnh: ${escapeHtml(photo.caption)}">
        <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.caption)}" loading="lazy" />
        <span class="gallery-overlay">
          <span class="gallery-caption">${escapeHtml(photo.caption)}</span>
          <span class="gallery-expand" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
        </span>
      </button>
    `
      )
      .join("");

    grid.querySelectorAll(".gallery-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(Number(btn.dataset.photoIdx));
      });
    });
  }

  function openLightbox(idx) {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    currentPhotoIdx = (idx + cfg.images.gallery.length) % cfg.images.gallery.length;
    updateLightboxView();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    lb.hidden = true;
    document.body.style.overflow = "";
  }

  function updateLightboxView() {
    const item = cfg.images.gallery[currentPhotoIdx];
    const img = document.getElementById("lightbox-img");
    const text = document.getElementById("lightbox-text");
    const counter = document.getElementById("lightbox-counter");
    if (!item || !img) return;
    img.src = item.src;
    img.alt = item.caption;
    if (text) text.textContent = item.caption;
    if (counter) counter.textContent = `${currentPhotoIdx + 1} / ${cfg.images.gallery.length}`;
  }

  function setupLightbox() {
    const lb = document.getElementById("lightbox");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", () => openLightbox(currentPhotoIdx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => openLightbox(currentPhotoIdx + 1));

    if (lb) {
      lb.addEventListener("click", (e) => {
        if (e.target === lb) closeLightbox();
      });

      // Touch swipe support
      let touchStartX = 0;
      lb.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].clientX;
      }, { passive: true });
      lb.addEventListener("touchend", (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) {
          openLightbox(currentPhotoIdx + (dx < 0 ? 1 : -1));
        }
      }, { passive: true });
    }

    document.addEventListener("keydown", (e) => {
      if (lb && !lb.hidden) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") openLightbox(currentPhotoIdx - 1);
        if (e.key === "ArrowRight") openLightbox(currentPhotoIdx + 1);
      }
    });
  }

  // -----------------------------------------------------------------------
  // 7. RSVP & LIVE WISHES WALL
  // -----------------------------------------------------------------------
  let remoteWishes = null;

  async function fetchSharedWishes() {
    if (!cfg.rsvp?.webhookUrl) return;
    try {
      const res = await fetch(cfg.rsvp.webhookUrl, { method: "GET" });
      if (!res.ok) return;
      const data = await res.json();
      const list = Array.isArray(data) ? data : Array.isArray(data.wishes) ? data.wishes : [];
      remoteWishes = list
        .filter((w) => w && w.name && w.message)
        .slice(0, 100);
      renderWishes(false);
    } catch {
      // Fallback to localStorage wishes if offline or endpoint unavailable
    }
  }

  function loadWishes() {
    if (remoteWishes !== null) {
      return remoteWishes.slice(0, 100);
    }
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_WISHES) || "[]");
      return [...saved, ...cfg.initialWishes].slice(0, 100);
    } catch {
      return [...cfg.initialWishes];
    }
  }

  function loadLikedSet() {
    try {
      return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_LIKED) || "[]"));
    } catch {
      return new Set();
    }
  }

  function saveWish(wishObj) {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_WISHES) || "[]");
      saved.unshift(wishObj);
      localStorage.setItem(STORAGE_KEY_WISHES, JSON.stringify(saved.slice(0, 100)));
    } catch {
      // Ignore storage quota issues
    }
  }

  function renderWishes(highlightNewest = false) {
    const list = document.getElementById("wishes-list");
    const countEl = document.getElementById("wishes-count");
    if (!list) return;

    const wishes = loadWishes();
    const liked = loadLikedSet();
    if (countEl) countEl.textContent = String(wishes.length);

    if (wishes.length === 0) {
      list.innerHTML = `<p style="text-align:center;color:var(--ink-subtle);padding:24px 12px;font-size:0.9rem;">Chưa có lời chúc nào — hãy là người đầu tiên gửi lời chúc đến Cô Dâu &amp; Chú Rể!</p>`;
      return;
    }

    list.innerHTML = wishes
      .map((w, idx) => {
        const id = w.id || `init-${idx}`;
        const isLiked = liked.has(id);
        const likeNum = (w.likes || 1) + (isLiked ? 1 : 0);
        return `
        <article class="wish-item ${highlightNewest && idx === 0 ? "is-new" : ""}">
          <div class="wish-top">
            <h4 class="wish-author">${escapeHtml(w.name)}</h4>
            ${w.relation ? `<span class="wish-relation">${escapeHtml(w.relation)}</span>` : ""}
          </div>
          <p class="wish-msg">${escapeHtml(w.message)}</p>
          <div class="wish-footer">
            <span>${escapeHtml(w.time || "Vừa xong")}</span>
            <button type="button" class="wish-like-btn ${isLiked ? "is-liked" : ""}" data-wish-id="${escapeHtml(id)}">
              <span>${isLiked ? "♥" : "♡"}</span>
              <span>${likeNum}</span>
            </button>
          </div>
        </article>
      `;
      })
      .join("");

    list.querySelectorAll(".wish-like-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.wishId;
        const set = loadLikedSet();
        if (set.has(id)) {
          set.delete(id);
        } else {
          set.add(id);
        }
        try {
          localStorage.setItem(STORAGE_KEY_LIKED, JSON.stringify([...set]));
        } catch {}
        renderWishes(false);
      });
    });
  }

  function setupRsvp() {
    const form = document.getElementById("rsvp-form");
    const successEl = document.getElementById("rsvp-success");
    const successMsg = document.getElementById("rsvp-success-msg");
    const resetBtn = document.getElementById("rsvp-reset-btn");
    const minusBtn = document.getElementById("guest-minus");
    const plusBtn = document.getElementById("guest-plus");
    const countVal = document.getElementById("guest-count-val");
    const countInput = document.getElementById("rsvp-guests");
    const eventSelectGroup = document.getElementById("event-select-group");

    let guestCount = 1;
    const syncCount = () => {
      if (countVal) countVal.textContent = String(guestCount);
      if (countInput) countInput.value = String(guestCount);
    };

    if (minusBtn) {
      minusBtn.addEventListener("click", () => {
        guestCount = Math.max(1, guestCount - 1);
        syncCount();
      });
    }
    if (plusBtn) {
      plusBtn.addEventListener("click", () => {
        guestCount = Math.min(10, guestCount + 1);
        syncCount();
      });
    }

    document.querySelectorAll('input[name="attendance"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        if (eventSelectGroup) {
          eventSelectGroup.style.display = radio.value === "no" && radio.checked ? "none" : "";
        }
      });
    });

    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const name = String(fd.get("name") || "").trim();
        const relation = String(fd.get("relation") || "").trim();
        const guestSide = cfg.sideLabel || "Nhà Trai";
        const attendance = String(fd.get("attendance") || "yes");
        const eventChoice = String(fd.get("eventChoice") || "Tiệc Rượu Chung Vui");
        const guests = Number(fd.get("guests") || 1);
        const wish = String(fd.get("wish") || "").trim();

        if (!name) {
          showToast("Vui lòng nhập tên của bạn trước khi gửi nhé!");
          document.getElementById("rsvp-name")?.focus();
          return;
        }

        const payload = {
          name,
          relation,
          guestSide,
          attendance,
          eventChoice,
          guests: attendance === "yes" ? guests : 0,
          diet: guestSide,
          wish,
          submittedAt: new Date().toISOString()
        };

        const submitBtn = document.getElementById("rsvp-submit-btn");
        if (submitBtn?.disabled) return;
        const originalBtnHtml = submitBtn ? submitBtn.innerHTML : "";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.classList.add("is-loading");
          submitBtn.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span><span>Đang gửi...</span>`;
        }

        try {
          // Optional external webhook POST (text/plain avoids CORS preflight on Google Apps Script)
          if (cfg.rsvp.webhookUrl) {
            try {
              await fetch(cfg.rsvp.webhookUrl, {
                method: "POST",
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify(payload)
              });
            } catch {
              // Continue gracefully
            }
          }

          // Save wish to live guestbook if written
          if (wish) {
            const newWish = {
              id: `u-${Date.now()}`,
              name,
              relation: relation || `${guestSide} · ${attendance === "yes" ? `Tham dự (${guests} khách)` : "Gửi lời chúc từ xa"}`,
              message: wish,
              time: "Vừa xong",
              likes: 1
            };
            saveWish(newWish);
            if (remoteWishes !== null) {
              remoteWishes.unshift(newWish);
            }
            renderWishes(true);
          }

          if (window.triggerLuxuryBurst) {
            const rect = submitBtn ? submitBtn.getBoundingClientRect() : null;
            window.triggerLuxuryBurst(
              rect ? rect.left + rect.width / 2 : window.innerWidth / 2,
              rect ? rect.top : window.innerHeight / 2,
              72
            );
          }

          if (successMsg) {
            successMsg.textContent =
              attendance === "yes"
                ? `Cảm ơn ${name}! Chúng tôi rất mong chờ được đón tiếp bạn (${guests} khách · ${eventChoice}) trong ngày vui trọng đại.`
                : `Cảm ơn ${name} đã gửi phản hồi và lời chúc tốt đẹp đến gia đình chúng tôi.`;
          }

          form.hidden = true;
          if (successEl) successEl.hidden = false;
          showToast("Đã gửi xác nhận thành công!");
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.classList.remove("is-loading");
            submitBtn.innerHTML = originalBtnHtml;
          }
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (form) {
          form.reset();
          guestCount = 1;
          syncCount();
          form.hidden = false;
        }
        if (successEl) successEl.hidden = true;
        if (eventSelectGroup) eventSelectGroup.style.display = "";
      });
    }
  }

  // -----------------------------------------------------------------------
  // 8. GIFT BOX MODAL (VIETQR + COPY ACCOUNT)
  // -----------------------------------------------------------------------
  let activeGiftSide = cfg.side === "bride" ? "bride" : "groom";

  function renderGiftCard(side) {
    activeGiftSide = side;
    const data = cfg.giftBox[side];
    if (!data) return;

    document.getElementById("gift-bank-name").textContent = data.bankName;
    document.getElementById("gift-account-name").textContent = data.accountName;
    document.getElementById("gift-account-number").textContent = data.accountNumber;

    const qrBox = document.getElementById("gift-qr-container");
    if (qrBox) {
      if (data.qrImageUrl) {
        qrBox.innerHTML = `<img src="${escapeHtml(data.qrImageUrl)}" alt="QR ${escapeHtml(data.label)}" />`;
      } else {
        // Stylized VietQR-ready URL with graceful decorative SVG fallback
        const vietQrUrl = `https://img.vietqr.io/image/${encodeURIComponent(data.bankCode)}-${encodeURIComponent(data.accountNumber)}-compact2.png?accountName=${encodeURIComponent(data.accountName)}`;
        qrBox.innerHTML = `
          <img src="${vietQrUrl}" alt="Mã VietQR ${escapeHtml(data.label)}"
               onerror="this.parentElement.innerHTML='<div style=&quot;text-align:center;color:#96897c;font-size:0.78rem;padding:12px&quot;><div style=&quot;font-family:Cormorant Garamond,serif;font-size:1.3rem;color:#231d19;margin-bottom:6px&quot;>VietQR</div>Chưa kết nối mạng hoặc cần cập nhật mã QR trong config.js</div>'" />
        `;
      }
    }

    document.querySelectorAll("[data-gift-tab]").forEach((tab) => {
      const active = tab.dataset.giftTab === side;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  function setupModals() {
    const giftModal = document.getElementById("gift-modal");
    const openGiftBtn = document.getElementById("open-gift-modal-btn");
    const copyAccBtn = document.getElementById("copy-account-btn");

    if (openGiftBtn && giftModal) {
      openGiftBtn.addEventListener("click", () => {
        renderGiftCard(activeGiftSide);
        giftModal.hidden = false;
      });
    }

    document.querySelectorAll("[data-gift-tab]").forEach((tab) => {
      tab.addEventListener("click", () => renderGiftCard(tab.dataset.giftTab));
    });

    if (copyAccBtn) {
      copyAccBtn.addEventListener("click", async () => {
        const acc = cfg.giftBox[activeGiftSide]?.accountNumber || "";
        try {
          await navigator.clipboard.writeText(acc);
          showToast(`Đã sao chép số tài khoản: ${acc}`);
        } catch {
          showToast(`Số tài khoản: ${acc}`);
        }
      });
    }

    // Host Guest Link Generator Modal
    const hostModal = document.getElementById("host-modal");
    const openHostBtn = document.getElementById("open-host-tool-btn");
    const guestInput = document.getElementById("host-guest-input");
    const urlOutput = document.getElementById("host-generated-url");
    const copyUrlBtn = document.getElementById("host-copy-url-btn");
    const previewBtn = document.getElementById("host-preview-btn");

    function updateGeneratedUrl() {
      const base = window.location.href.split("?")[0].split("#")[0];
      const currentSide = new URLSearchParams(window.location.search).get("side");
      const name = (guestInput?.value || "").trim();
      const params = new URLSearchParams();
      if (currentSide) params.set("side", currentSide);
      if (name) params.set("name", name);
      const qs = params.toString();
      const url = qs ? `${base}?${qs}` : base;
      if (urlOutput) urlOutput.value = url;
    }

    if (openHostBtn && hostModal) {
      openHostBtn.addEventListener("click", () => {
        updateGeneratedUrl();
        hostModal.hidden = false;
        setTimeout(() => guestInput?.focus(), 80);
      });
    }

    if (guestInput) {
      guestInput.addEventListener("input", updateGeneratedUrl);
    }

    if (copyUrlBtn) {
      copyUrlBtn.addEventListener("click", async () => {
        updateGeneratedUrl();
        try {
          await navigator.clipboard.writeText(urlOutput.value);
          showToast("Đã sao chép link thiệp mời cá nhân hóa!");
        } catch {
          urlOutput.select();
          document.execCommand("copy");
          showToast("Đã sao chép link thiệp!");
        }
      });
    }

    if (previewBtn) {
      previewBtn.addEventListener("click", () => {
        const name = (guestInput?.value || "").trim() || "Anh Minh Tuấn & Gia Đình";
        applyGuestPersonalization(name);
        if (hostModal) hostModal.hidden = true;
        resetEnvelopePreview();
        showToast(`Đang xem thử phong bì gửi: ${name}`);
      });
    }

    // Close modals via [data-close-modal] or backdrop click
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const modal = document.getElementById(btn.dataset.closeModal);
        if (modal) modal.hidden = true;
      });
    });

    [giftModal, hostModal].forEach((m) => {
      if (!m) return;
      m.addEventListener("click", (e) => {
        if (e.target === m) m.hidden = true;
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (giftModal && !giftModal.hidden) giftModal.hidden = true;
        if (hostModal && !hostModal.hidden) hostModal.hidden = true;
      }
    });
  }

  // -----------------------------------------------------------------------
  // 9. SCROLL REVEAL, PARALLAX, TIMELINE PROGRESS & ACTIVE NAV
  // -----------------------------------------------------------------------
  function setupScrollBehaviors() {
    // Intersection Observer for reveal elements
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const delay = Number(entry.target.dataset.delay || 0);
              setTimeout(() => entry.target.classList.add("is-revealed"), delay);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      revealEls.forEach((el) => obs.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-revealed"));
    }

    // Floating nav visibility, subtle hero parallax, story timeline spine fill
    const floatingNav = document.getElementById("floating-nav");
    const heroPhoto = document.querySelector(".hero-photo");
    const storyTimeline = document.getElementById("story-timeline");
    const timelineProgress = document.getElementById("timeline-progress");
    const sections = ["invitation", "events", "rsvp"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = document.querySelectorAll(".fnav-link");

    function onScroll() {
      const sy = window.scrollY;

      if (floatingNav) {
        floatingNav.classList.toggle("is-visible", sy > window.innerHeight * 0.55);
      }

      if (heroPhoto && sy < window.innerHeight * 1.2) {
        heroPhoto.style.transform = `translateY(${sy * 0.18}px) scale(1.02)`;
      }

      if (storyTimeline && timelineProgress) {
        const rect = storyTimeline.getBoundingClientRect();
        const vh = window.innerHeight;
        const pct = Math.min(1, Math.max(0, (vh * 0.65 - rect.top) / rect.height));
        timelineProgress.style.height = `${pct * 100}%`;
      }

      // Highlight active nav item
      let activeId = "";
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= window.innerHeight * 0.42) {
          activeId = sec.id;
        }
      }
      navLinks.forEach((a) => {
        a.classList.toggle("is-active", a.getAttribute("href") === `#${activeId}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // -----------------------------------------------------------------------
  // INIT
  // -----------------------------------------------------------------------
  hydrateConfig();
  applyGuestPersonalization();
  renderLoveStory();
  renderEvents();
  renderGallery();
  renderWishes();
  fetchSharedWishes();
  setupEnvelopeListeners();
  setupCountdown();
  setupLightbox();
  setupRsvp();
  setupModals();
  setupScrollBehaviors();
})();
