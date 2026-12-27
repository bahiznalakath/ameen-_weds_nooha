document.addEventListener("DOMContentLoaded", () => {
  const coverOverlay = document.getElementById("coverOverlay");
  const openCardBtn = document.getElementById("openCardBtn");
  const shareBtn = document.getElementById("shareBtn");
  const editDateBtn = document.getElementById("editDateBtn");
  const dateModal = document.getElementById("dateModal");
  const cancelModalBtn = document.getElementById("cancelModalBtn");
  const dateForm = document.getElementById("dateForm");
  const dateInput = document.getElementById("dateInput");
  const noteInput = document.getElementById("noteInput");
  const displayDate = document.getElementById("displayDate");
  const displayDateNote = document.getElementById("displayDateNote");
  const coverDateText = document.getElementById("coverDateText");
  const toast = document.getElementById("toast");
  const petalsContainer = document.getElementById("petals-container");

  // Load saved date if user updated it previously
  const savedDate = localStorage.getItem("wedding_date_text");
  const savedNote = localStorage.getItem("wedding_date_note");
  if (savedDate) {
    displayDate.textContent = savedDate;
    coverDateText.textContent = savedDate;
    dateInput.value = savedDate;
  }
  if (savedNote) {
    displayDateNote.textContent = savedNote;
    noteInput.value = savedNote;
  }

  // Open invitation cover
  openCardBtn.addEventListener("click", () => {
    coverOverlay.classList.add("is-hidden");
  });

  // Create colorful floating petals
  const petalColors = ["#D4AF37", "#E6C875", "#F3E5AB", "#7FA692", "#C59B43"];
  for (let i = 0; i < 22; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    const size = 8 + Math.random() * 10;
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 1.3}px`;
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.background = petalColors[i % petalColors.length];
    petal.style.animationDuration = `${7 + Math.random() * 8}s`;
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
    const currentDate = displayDate.textContent.trim();
    const shareText = `You're invited to the wedding of Ameen & Nooha on ${currentDate} at EP Garden, Chathalloor!`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Ameen & Nooha — Wedding Invitation",
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to clipboard if user cancels or share fails
      }
    }

    try {
      await navigator.clipboard.writeText(`${shareText} ${window.location.href}`);
      showToast("Invitation details copied!");
    } catch {
      showToast("Ready to share: Ameen & Nooha • " + currentDate);
    }
  });

  // Change Date modal
  editDateBtn.addEventListener("click", () => {
    dateInput.value = displayDate.textContent.trim();
    noteInput.value = displayDateNote.textContent.trim();
    dateModal.hidden = false;
    dateInput.focus();
  });

  cancelModalBtn.addEventListener("click", () => {
    dateModal.hidden = true;
  });

  dateModal.addEventListener("click", (e) => {
    if (e.target === dateModal) {
      dateModal.hidden = true;
    }
  });

  dateForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newDate = dateInput.value.trim();
    const newNote = noteInput.value.trim() || "Mark your calendar";
    if (!newDate) return;

    displayDate.textContent = newDate;
    coverDateText.textContent = newDate;
    displayDateNote.textContent = newNote;

    localStorage.setItem("wedding_date_text", newDate);
    localStorage.setItem("wedding_date_note", newNote);

    dateModal.hidden = true;
    showToast(`Date updated to ${newDate}`);
  });
});
