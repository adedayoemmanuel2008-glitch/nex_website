(function () {
  // Direct GitHub Release download URL for NEX v3.0 Android APK
  const ANDROID_RELEASE_URL =
    "https://github.com/adedayoemmanuel2008-glitch/nex_website/releases/download/v3.0/application-90c8f38e-de4b-496f-8818-e868df6ab758.1.apk";
  const APK_FILENAME = "NEX-v3.0.apk";

  // Paste your PalmStore URL here once approved (leave empty to keep "Coming Soon")
  const PALMSTORE_URL = "";

  const topDownloadBtn = document.getElementById("top-download-btn");
  const androidBtn = document.getElementById("android-download-btn");
  const palmBtn = document.getElementById("palmstore-btn");
  const statusEl = document.getElementById("download-status");

  const downloadButtons = [topDownloadBtn, androidBtn].filter(Boolean);

  if (downloadButtons.length) {
    if (ANDROID_RELEASE_URL.trim()) {
      downloadButtons.forEach((btn) => {
        btn.href = ANDROID_RELEASE_URL.trim();
        btn.setAttribute("download", APK_FILENAME);
        btn.addEventListener("click", () => {
          if (statusEl) {
            statusEl.textContent =
              "Starting NEX v3.0 APK download...";
          }
        });
      });
    } else {
      downloadButtons.forEach((btn) => {
        btn.addEventListener("click", (event) => {
          event.preventDefault();
          if (statusEl) {
            statusEl.textContent =
              "Download link is being prepared for NEX v3.0. Check back shortly.";
          }
        });
      });
    }
  }

  if (palmBtn) {
    if (PALMSTORE_URL.trim()) {
      const liveLink = document.createElement("a");
      liveLink.id = "palmstore-btn";
      liveLink.className = "btn btn-secondary";
      liveLink.href = PALMSTORE_URL.trim();
      liveLink.target = "_blank";
      liveLink.rel = "noopener noreferrer";
      liveLink.textContent = "Get on PalmStore";
      palmBtn.replaceWith(liveLink);
    } else {
      palmBtn.addEventListener("click", () => {
        if (statusEl) {
          statusEl.textContent =
            "PalmStore is coming soon. Use Download for Android for the current release.";
        }
      });
    }
  }
})();