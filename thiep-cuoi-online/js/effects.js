/**
 * =========================================================================
 * AMBIENT GOLD FLECKS, SILK PETALS & CELEBRATION SPARKLE FX
 * - Hiệu ứng ánh vàng & cánh hoa lụa bay cực nhẹ, tinh tế (60fps)
 * - Hiệu ứng pháo hoa ánh vàng champagne khi mở niêm phong sáp hoặc gửi RSVP
 * =========================================================================
 */

(function () {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. AMBIENT FLOATING PETALS & GOLD DUST
  const ambientCanvas = document.getElementById("ambient-canvas");
  if (ambientCanvas && !prefersReduced) {
    const ctx = ambientCanvas.getContext("2d");
    let w = (ambientCanvas.width = window.innerWidth);
    let h = (ambientCanvas.height = window.innerHeight);

    const resize = () => {
      w = ambientCanvas.width = window.innerWidth;
      h = ambientCanvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    const count = Math.min(28, Math.max(14, Math.floor(w / 55)));
    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      isPetal: i % 3 === 0,
      size: i % 3 === 0 ? 4 + Math.random() * 5 : 1.2 + Math.random() * 2.2,
      speedY: 0.18 + Math.random() * 0.42,
      speedX: -0.25 + Math.random() * 0.5,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.008 + Math.random() * 0.015,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: -0.012 + Math.random() * 0.024,
      alpha: 0.2 + Math.random() * 0.4
    }));

    function drawAmbient() {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.wobble += p.wobbleSpeed;
        p.x += p.speedX + Math.sin(p.wobble) * 0.3;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;

        if (p.y > h + 20) {
          p.y = -20;
          p.x = Math.random() * w;
        }
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.isPetal) {
          // Soft translucent ivory-champagne silk petal
          ctx.fillStyle = `rgba(232, 209, 178, ${p.alpha * 0.85})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Shimmering antique gold dust fleck
          const twinkle = 0.6 + 0.4 * Math.sin(p.wobble * 2.2);
          ctx.fillStyle = `rgba(214, 182, 129, ${p.alpha * twinkle})`;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      requestAnimationFrame(drawAmbient);
    }
    requestAnimationFrame(drawAmbient);
  }

  // 2. ONE-SHOT GOLD SPARKLE & CHAMPAGNE CONFETTI BURST
  const fxCanvas = document.getElementById("fx-canvas");
  let bursts = [];
  let fxAnimating = false;

  if (fxCanvas) {
    const fctx = fxCanvas.getContext("2d");
    const resizeFx = () => {
      fxCanvas.width = window.innerWidth;
      fxCanvas.height = window.innerHeight;
    };
    resizeFx();
    window.addEventListener("resize", resizeFx);

    function animateBursts() {
      fctx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
      bursts = bursts.filter((p) => p.life > 0);

      for (const p of bursts) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.985;
        p.rotation += p.vRot;
        p.life -= p.decay;

        fctx.save();
        fctx.globalAlpha = Math.max(0, p.life);
        fctx.translate(p.x, p.y);
        fctx.rotate(p.rotation);
        fctx.fillStyle = p.color;

        if (p.shape === "rect") {
          fctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        } else {
          fctx.beginPath();
          fctx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2);
          fctx.fill();
        }
        fctx.restore();
      }

      if (bursts.length > 0) {
        requestAnimationFrame(animateBursts);
      } else {
        fxAnimating = false;
      }
    }

    window.triggerLuxuryBurst = function (originX, originY, amount = 55) {
      if (prefersReduced) return;
      const cx = originX ?? window.innerWidth / 2;
      const cy = originY ?? window.innerHeight / 2;
      const colors = ["#D6B681", "#E8D5B5", "#B58D52", "#FBF8F3", "#9C414A"];

      for (let i = 0; i < amount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.2 + Math.random() * 6.5;
        bursts.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.2,
          gravity: 0.11 + Math.random() * 0.06,
          w: 4 + Math.random() * 5,
          h: 2.5 + Math.random() * 4,
          color: colors[Math.floor(Math.random() * colors.length)],
          shape: Math.random() > 0.4 ? "rect" : "dot",
          rotation: Math.random() * Math.PI * 2,
          vRot: -0.15 + Math.random() * 0.3,
          life: 1,
          decay: 0.011 + Math.random() * 0.01
        });
      }

      if (!fxAnimating) {
        fxAnimating = true;
        requestAnimationFrame(animateBursts);
      }
    };
  }
})();
