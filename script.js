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
  const savedDate = localStorage.getItem("wedding_date_text_v2");
  const savedNote = localStorage.getItem("wedding_date_note_v2");
  if (savedDate) {
    displayDate.textContent = savedDate;
    coverDateText.textContent = savedNote ? `${savedDate} • ${savedNote}` : savedDate;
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
    const currentDate = displayDate.textContent.trim();
    const currentDay = displayDateNote.textContent.trim();
    const shareText = `You're invited to the wedding of Ameen M K & Nooh K on ${currentDate} (${currentDay}) at 4:00 PM — EP Garden, Chathalloor.`;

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
    const newNote = noteInput.value.trim() || "Sunday";
    if (!newDate) return;

    displayDate.textContent = newDate;
    displayDateNote.textContent = newNote;
    coverDateText.textContent = `${newDate} • ${newNote}`;

    localStorage.setItem("wedding_date_text_v2", newDate);
    localStorage.setItem("wedding_date_note_v2", newNote);

    dateModal.hidden = true;
    showToast(`Date updated to ${newDate}`);
  });
});
