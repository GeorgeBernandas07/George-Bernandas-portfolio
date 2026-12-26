// Initialize Lucide icons
lucide.createIcons();

// Visitor counter stored in localStorage for demo purposes
const viewCountEl = document.getElementById("view-count");
let views = parseInt(localStorage.getItem("gb_portfolio_views") || "1240", 10) + 1;
localStorage.setItem("gb_portfolio_views", views);
if (viewCountEl) viewCountEl.textContent = views.toLocaleString();

// Edit Mode Toggle
const editToggle = document.getElementById("edit-toggle");
const uploadPanel = document.getElementById("image-upload-panel");
const addApkForm = document.getElementById("add-apk-form");
let editMode = false;

editToggle?.addEventListener("click", () => {
  editMode = !editMode;
  uploadPanel.classList.toggle("hidden", !editMode);
  addApkForm.classList.toggle("hidden", !editMode);
  document.getElementById("owner-name").contentEditable = editMode;
  document.getElementById("owner-bio").contentEditable = editMode;
  editToggle.querySelector("span").textContent = editMode ? "Done Editing" : "Edit Mode";
});

// Profile Photo Preview Upload
document.getElementById("upload-profile")?.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    document.getElementById("profile-img").src = ev.target.result;
  };
  reader.readAsDataURL(file);
});

// Full Background Image Preview Upload
document.getElementById("upload-bg")?.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const bg = document.getElementById("hero-bg");
    bg.style.backgroundImage = `url('${ev.target.result}')`;
    document.getElementById("eclipse-ring").style.display = "none";
  };
  reader.readAsDataURL(file);
});

// Add New APK Entry Dynamically
addApkForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("apk-name").value.trim();
  const url = document.getElementById("apk-url").value.trim();
  if (!name || !url) return;

  const card = document.createElement("div");
  card.className = "rounded-xl border border-white/15 bg-black/65 p-4 flex items-center justify-between gap-3";
  card.innerHTML = `
    <div class="text-sm font-medium text-white">${name}</div>
    <a href="${url}" download class="px-3 py-1.5 rounded-md bg-orange-500 hover:bg-orange-600 text-[11px] font-bold uppercase tracking-wider text-white transition">Download</a>
  `;
  document.getElementById("apk-list").appendChild(card);
  addApkForm.reset();
});

// Install Guide Modal
const guideModal = document.getElementById("guide-modal");
document.getElementById("open-guide-btn")?.addEventListener("click", () => guideModal.classList.remove("hidden"));
document.getElementById("close-guide-btn")?.addEventListener("click", () => guideModal.classList.add("hidden"));
guideModal?.addEventListener("click", (e) => {
  if (e.target === guideModal) guideModal.classList.add("hidden");
});
