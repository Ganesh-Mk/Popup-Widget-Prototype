(function () {
  "use strict";

  // Get configuration from window object
  const config = window.POPUP_CONFIG || {};

  // Check if modal should be shown based on frequency rules
  function shouldShowModal() {
    const frequency = config.displayFrequency || "once";
    const storageKey = "popup-widget-shown";

    if (frequency === "everytime") {
      return true;
    }

    if (frequency === "once") {
      const shown = sessionStorage.getItem(storageKey);
      return !shown;
    }

    if (frequency === "daily") {
      const lastShown = localStorage.getItem(storageKey);
      if (!lastShown) return true;

      const lastShownDate = new Date(parseInt(lastShown));
      const today = new Date();
      return lastShownDate.toDateString() !== today.toDateString();
    }

    return true;
  }

  // Check if current page matches target pages
  function matchesTargetPages() {
    if (config.targetPages === "all") return true;

    if (config.targetPages === "specific" && config.specificUrl) {
      const currentPath = window.location.pathname;
      const targetPaths = config.specificUrl.split(",").map((p) => p.trim());
      return targetPaths.some((path) => currentPath.includes(path));
    }

    return true;
  }

  // Mark modal as shown
  function markAsShown() {
    const frequency = config.displayFrequency || "once";
    const storageKey = "popup-widget-shown";

    if (frequency === "once") {
      sessionStorage.setItem(storageKey, "true");
    } else if (frequency === "daily") {
      localStorage.setItem(storageKey, Date.now().toString());
    }
  }

  // Create and inject modal HTML
  function createModal() {
    const positionClasses = {
      center: "align-items: center; justify-content: center;",
      top: "align-items: flex-start; justify-content: center; padding-top: 80px;",
      bottom:
        "align-items: flex-end; justify-content: center; padding-bottom: 80px;",
      "bottom-right":
        "align-items: flex-end; justify-content: flex-end; padding: 32px;",
    };

    const position = positionClasses[config.position] || positionClasses.center;

    // Create overlay
    const overlay = document.createElement("div");
    overlay.id = "popup-widget-overlay";
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: rgba(0, 0, 0, 0.5);
      display: flex;
      ${position}
      z-index: 999999;
      animation: fadeIn 0.3s ease-in;
    `;

    // Create modal container
    const modal = document.createElement("div");
    modal.style.cssText = `
      background-color: ${config.backgroundColor || "#ffffff"};
      color: ${config.textColor || "#000000"};
      border-radius: 8px;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
      max-width: 448px;
      width: 100%;
      margin: 16px;
      position: relative;
      animation: slideIn 0.3s ease-out;
    `;

    // Create close button
    const closeBtn = document.createElement("button");
    closeBtn.innerHTML = "&times;";
    closeBtn.style.cssText = `
      position: absolute;
      top: 16px;
      right: 16px;
      background: transparent;
      border: none;
      font-size: 24px;
      cursor: pointer;
      color: ${config.textColor || "#000000"};
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.2s;
    `;
    closeBtn.onmouseover = () =>
      (closeBtn.style.backgroundColor = "rgba(0, 0, 0, 0.1)");
    closeBtn.onmouseout = () =>
      (closeBtn.style.backgroundColor = "transparent");

    // Create content container
    const content = document.createElement("div");
    content.style.cssText = "padding: 32px;";

    const title = document.createElement("h3");
    title.textContent = config.title || "Welcome!";
    title.style.cssText = `
      font-size: 24px;
      font-weight: bold;
      margin-bottom: 16px;
      margin-top: 0;
    `;

    const message = document.createElement("p");
    message.textContent = config.message || "This is your custom popup message";
    message.style.cssText = `
      margin-bottom: 24px;
      white-space: pre-wrap;
      line-height: 1.5;
    `;

    const button = document.createElement("button");
    button.textContent = config.buttonText || "Got it!";
    button.style.cssText = `
      background-color: ${config.buttonColor || "#3b82f6"};
      color: white;
      padding: 8px 24px;
      border-radius: 6px;
      border: none;
      font-weight: 500;
      cursor: pointer;
      transition: opacity 0.2s;
    `;
    button.onmouseover = () => (button.style.opacity = "0.9");
    button.onmouseout = () => (button.style.opacity = "1");

    // Assemble modal
    content.appendChild(title);
    content.appendChild(message);
    content.appendChild(button);
    modal.appendChild(closeBtn);
    modal.appendChild(content);
    overlay.appendChild(modal);

    // Close handlers
    const closeModal = () => {
      overlay.style.animation = "fadeOut 0.3s ease-out";
      setTimeout(() => {
        document.body.removeChild(overlay);
        document.body.style.overflow = "unset";
      }, 300);
      markAsShown();
    };

    closeBtn.onclick = closeModal;
    button.onclick = closeModal;
    overlay.onclick = (e) => {
      if (e.target === overlay) closeModal();
    };

    return overlay;
  }

  // Add CSS animations
  function addStyles() {
    if (document.getElementById("popup-widget-styles")) return;

    const style = document.createElement("style");
    style.id = "popup-widget-styles";
    style.textContent = `
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
      }
      @keyframes slideIn {
        from { 
          transform: scale(0.9);
          opacity: 0;
        }
        to { 
          transform: scale(1);
          opacity: 1;
        }
      }
    `;
    document.head.appendChild(style);
  }

  // Initialize widget
  function init() {
    if (!shouldShowModal() || !matchesTargetPages()) {
      return;
    }

    addStyles();

    const delay = config.displayDelay || 2000;
    setTimeout(() => {
      const modal = createModal();
      document.body.appendChild(modal);
      document.body.style.overflow = "hidden";
    }, delay);
  }

  // Run when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
