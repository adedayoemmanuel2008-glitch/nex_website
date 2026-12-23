(function () {
  // Paste your direct download URL for NEX.apk here
  const ANDROID_RELEASE_URL = "";

  // Paste your PalmStore URL here once approved (leave empty to keep "Coming Soon")
  const PALMSTORE_URL = "";

  const androidBtn = document.getElementById("android-download-btn");
  const palmBtn = document.getElementById("palmstore-btn");
  const statusEl = document.getElementById("download-status");

  if (androidBtn) {
    if (ANDROID_RELEASE_URL.trim()) {
      androidBtn.href = ANDROID_RELEASE_URL.trim();
    } else {
      androidBtn.addEventListener("click", (event) => {
        event.preventDefault();
        if (statusEl) {
          statusEl.textContent =
            "Download link is being prepared for NEX v3.0. Check back shortly.";
        }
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