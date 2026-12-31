document.addEventListener("DOMContentLoaded", () => {
  const coverOverlay = document.getElementById("coverOverlay");
  const openCardBtn = document.getElementById("openCardBtn");
  const toast = document.getElementById("toast");

  // 1. Opening Baroque Plaque Reveal
  openCardBtn.addEventListener("click", () => {
    coverOverlay.classList.add("is-hidden");
  });

  // 2. Interactive Heart Scratch-to-Reveal Canvas
  const canvas = document.getElementById("scratchCanvas");
  const scratchHint = document.getElementById("scratchHint");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  let isDrawing = false;
  let isCleared = false;
  let pointerMoved = false;

  function initScratchFoil() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(200, Math.floor(rect.width * dpr));
    canvas.height = Math.max(185, Math.floor(rect.height * dpr));

    const w = canvas.width;
    const h = canvas.height;

    // Base sage-green metallic gradient
    const grad = ctx.createRadialGradient(w * 0.42, h * 0.38, w * 0.05, w * 0.5, h * 0.5, w * 0.65);
    grad.addColorStop(0, "#d7dfd0");
    grad.addColorStop(0.35, "#9aa98d");
    grad.addColorStop(0.75, "#748567");
    grad.addColorStop(1, "#55644a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Metallic speckle texture
    for (let i = 0; i < 1800; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const r = Math.random() * 1.6 * dpr;
      ctx.fillStyle =
        Math.random() > 0.5
          ? `rgba(255, 255, 255, ${0.15 + Math.random() * 0.45})`
          : `rgba(42, 52, 35, ${0.12 + Math.random() * 0.3})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function scratchAt(clientX, clientY) {
    if (isCleared) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22 * (canvas.width / 240), 0, Math.PI * 2);
    ctx.fill();
  }

  function checkRevealProgress() {
    if (isCleared) return;
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    const step = 16;
    const totalSampled = Math.floor(pixels.length / (4 * step));
    for (let i = 3; i < pixels.length; i += 4 * step) {
      if (pixels[i] < 128) transparent++;
    }
    if (transparent / totalSampled > 0.38) {
      revealHeart();
    }
  }

  function revealHeart() {
    if (isCleared) return;
    isCleared = true;
    canvas.classList.add("is-cleared");
    scratchHint.textContent = "17 January 2027 • Evening 4:00 PM";
  }

  canvas.addEventListener("pointerdown", (e) => {
    isDrawing = true;
    pointerMoved = false;
    canvas.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!isDrawing) return;
    pointerMoved = true;
    scratchAt(e.clientX, e.clientY);
  });

  canvas.addEventListener("pointerup", () => {
    if (!isDrawing) return;
    isDrawing = false;
    if (!pointerMoved) {
      revealHeart();
    } else {
      checkRevealProgress();
    }
  });

  canvas.addEventListener("pointercancel", () => {
    isDrawing = false;
  });

  initScratchFoil();

  // 3. Live Countdown to 17 January 2027, 4:00 PM IST
  const targetTime = new Date("2027-01-17T16:00:00+05:30").getTime();
  const cdDays = document.getElementById("cdDays");
  const cdHours = document.getElementById("cdHours");
  const cdMinutes = document.getElementById("cdMinutes");
  const cdSeconds = document.getElementById("cdSeconds");

  function updateCountdown() {
    const diff = Math.max(0, targetTime - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    cdDays.textContent = String(days).padStart(2, "0");
    cdHours.textContent = String(hours).padStart(2, "0");
    cdMinutes.textContent = String(minutes).padStart(2, "0");
    cdSeconds.textContent = String(seconds).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 4. Auto-Scroll Toggle
  const autoScrollBtn = document.getElementById("autoScrollBtn");
  const scrollPlayIcon = document.getElementById("scrollPlayIcon");
  const scrollPauseIcon = document.getElementById("scrollPauseIcon");
  let autoScrolling = false;
  let scrollRaf = null;

  function setAutoScroll(active) {
    autoScrolling = active;
    scrollPlayIcon.hidden = active;
    scrollPauseIcon.hidden = !active;
    if (!active && scrollRaf) {
      cancelAnimationFrame(scrollRaf);
      scrollRaf = null;
    } else if (active) {
      const step = () => {
        if (!autoScrolling) return;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (window.scrollY >= maxScroll - 2) {
          setAutoScroll(false);
          return;
        }
        window.scrollBy(0, 1);
        scrollRaf = requestAnimationFrame(step);
      };
      scrollRaf = requestAnimationFrame(step);
    }
  }

  autoScrollBtn.addEventListener("click", () => {
    setAutoScroll(!autoScrolling);
  });

  window.addEventListener("wheel", () => autoScrolling && setAutoScroll(false), { passive: true });
  window.addEventListener("touchstart", () => autoScrolling && setAutoScroll(false), { passive: true });

  // 5. Toast & Share Buttons
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  async function handleShare() {
    const shareText =
      "You're invited to the wedding of Ameen M K & Nooha K on 17 January 2027 (Sunday) at 4:00 PM — EP Gardene.";

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Ameen M K & Nooha K — Wedding Invitation",
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(`${shareText} ${window.location.href}`);
      showToast("Invitation details copied!");
    } catch {
      showToast("Ready to share: Ameen M K & Nooha K");
    }
  }

  document.getElementById("shareBtn").addEventListener("click", handleShare);
  document.getElementById("floatingShareBtn").addEventListener("click", handleShare);
});
