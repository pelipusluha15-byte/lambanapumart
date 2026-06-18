function showDocsToast(message) {
  document.querySelector(".app-toast")?.remove();

  const toast = document.createElement("div");
  toast.className = "app-toast";
  toast.textContent = message;
  document.body.appendChild(toast);

  window.setTimeout(() => toast.remove(), 2600);
}

function initDocsThemeToggle() {
  const toggle = document.querySelector("#themeToggle");
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("lambanapu-theme");

  if (savedTheme) {
    root.dataset.theme = savedTheme;
    if (toggle) {
      toggle.innerHTML = savedTheme === "dark" ? '<i class="bi bi-brightness-high"></i>' : '<i class="bi bi-moon-stars"></i>';
    }
  }

  toggle?.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = nextTheme;
    localStorage.setItem("lambanapu-theme", nextTheme);
    toggle.innerHTML = nextTheme === "dark" ? '<i class="bi bi-brightness-high"></i>' : '<i class="bi bi-moon-stars"></i>';
  });
}

document.addEventListener("click", async event => {
  const copyButton = event.target.closest("[data-doc-copy]");
  const actionButton = event.target.closest("[data-doc-action]");

  if (copyButton) {
    const target = document.querySelector(copyButton.dataset.docCopy);
    const text = target?.textContent.trim();

    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      showDocsToast("Struktur folder berhasil disalin.");
    } catch {
      showDocsToast("Struktur folder siap disalin dari blok dokumentasi.");
    }
  }

  if (actionButton) {
    showDocsToast(actionButton.dataset.docAction);
  }
});

document.addEventListener("DOMContentLoaded", initDocsThemeToggle);
