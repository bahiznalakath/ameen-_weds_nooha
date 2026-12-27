document.addEventListener("DOMContentLoaded", () => {
  const coverOverlay = document.getElementById("coverOverlay");
  const openCardBtn = document.getElementById("openCardBtn");
  const shareBtn = document.getElementById("shareBtn");
  const toast = document.getElementById("toast");
  const petalsContainer = document.getElementById("petals-container");

  // Open invitation cover
  openCardBtn.addEventListener("click", () => {
    coverOverlay.classList.add("is-hidden");
  });

  // Create subtle gold & off-white floating particles
  const particleColors = ["#E5C158", "#C99E32", "#F7F4EC", "#D4AF37"];
  for (let i = 0; i < 20; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    const size = 5 + Math.random() * 6;
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.background = particleColors[i % particleColors.length];
    petal.style.animationDuration = `${8 + Math.random() * 9}s`;
    petal.style.animationDelay = `${Math.random() * 6}s`;
    petalsContainer.appendChild(petal);
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  // Share button
  shareBtn.addEventListener("click", async () => {
    const shareText =
      "You're invited to the wedding of Ameen M K & Nooh K on 17 January 2027 (Sunday) at 4:00 PM — EP Garden, Chathalloor.";

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Ameen M K & Nooh K — Wedding Invitation",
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
      showToast("Ready to share: Ameen M K & Nooh K");
    }
  });
});
