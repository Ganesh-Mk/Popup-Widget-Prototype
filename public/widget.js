(function() {
  'use strict';

  // Get configuration from data attribute or window object
  function getConfig() {
    const currentScript = document.currentScript || document.querySelector('script[src*="widget.js"]');
    
    if (currentScript && currentScript.dataset.config) {
      try {
        return JSON.parse(currentScript.dataset.config.replace(/'/g, '"'));
      } catch (e) {
        console.error('Invalid widget configuration:', e);
      }
    }
    
    return window.POPUP_CONFIG || {};
  }

  const config = getConfig();

  function shouldShowModal() {
    const frequency = config.displayFrequency || 'once';
    const storageKey = 'popup-widget-shown-' + (config.widgetId || 'default');
    
    if (frequency === 'everytime') {
      return true;
    }
    
    if (frequency === 'once') {
      const shown = sessionStorage.getItem(storageKey);
      return !shown;
    }
    
    if (frequency === 'daily') {
      const lastShown = localStorage.getItem(storageKey);
      if (!lastShown) return true;
      
      const lastShownDate = new Date(parseInt(lastShown));
      const today = new Date();
      return lastShownDate.toDateString() !== today.toDateString();
    }
    
    return true;
  }

  function matchesTargetPages() {
    if (config.targetPages === 'all') return true;
    
    if (config.targetPages === 'specific' && config.specificUrl) {
      const currentPath = window.location.pathname;
      const targetPaths = config.specificUrl.split(',').map(p => p.trim());
      return targetPaths.some(path => currentPath.includes(path));
    }
    
    return true;
  }

  function markAsShown() {
    const frequency = config.displayFrequency || 'once';
    const storageKey = 'popup-widget-shown-' + (config.widgetId || 'default');
    
    if (frequency === 'once') {
      sessionStorage.setItem(storageKey, 'true');
    } else if (frequency === 'daily') {
      localStorage.setItem(storageKey, Date.now().toString());
    }
  }

  function createModal() {
    const positionClasses = {
      center: 'align-items: center; justify-content: center;',
      top: 'align-items: flex-start; justify-content: center; padding-top: 80px;',
      bottom: 'align-items: flex-end; justify-content: center; padding-bottom: 80px;',
      'bottom-right': 'align-items: flex-end; justify-content: flex-end; padding: 32px;',
    };

    const position = positionClasses[config.position] || positionClasses.center;

    const overlay = document.createElement('div');
    overlay.id = 'popup-widget-overlay-' + (config.widgetId || 'default');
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

    const modal = document.createElement('div');
    modal.style.cssText = `
      background-color: ${config.backgroundColor || '#ffffff'};
      color: ${config.textColor || '#000000'};
      border-radius: 12px;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
      max-width: 448px;
      width: 100%;
      margin: 16px;
      position: relative;
      animation: slideIn 0.3s ease-out;
    `;

    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '&times;';
    closeBtn.style.cssText = `
      position: absolute;
      top: 16px;
      right: 16px;
      background: transparent;
      border: none;
      font-size: 28px;
      cursor: pointer;
      color: ${config.textColor || '#000000'};
      width: 36px;
      height: 36px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.2s;
      font-weight: 300;
      line-height: 1;
    `;
    closeBtn.onmouseover = () => closeBtn.style.backgroundColor = 'rgba(0, 0, 0, 0.1)';
    closeBtn.onmouseout = () => closeBtn.style.backgroundColor = 'transparent';

    const content = document.createElement('div');
    content.style.cssText = 'padding: 40px 32px 32px 32px;';

    const title = document.createElement('h3');
    title.textContent = config.title || 'Welcome!';
    title.style.cssText = `
      font-size: 26px;
      font-weight: bold;
      margin-bottom: 16px;
      margin-top: 0;
      line-height: 1.3;
    `;

    const message = document.createElement('p');
    message.textContent = config.message || 'This is your custom popup message';
    message.style.cssText = `
      margin-bottom: 24px;
      white-space: pre-wrap;
      line-height: 1.6;
      font-size: 15px;
    `;

    const button = document.createElement('button');
    button.textContent = config.buttonText || 'Got it!';
    button.style.cssText = `
      background-color: ${config.buttonColor || '#3b82f6'};
      color: white;
      padding: 12px 28px;
      border-radius: 8px;
      border: none;
      font-weight: 600;
      font-size: 15px;
      cursor: pointer;
      transition: all 0.2s;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    `;
    button.onmouseover = () => {
      button.style.opacity = '0.9';
      button.style.transform = 'translateY(-1px)';
      button.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    };
    button.onmouseout = () => {
      button.style.opacity = '1';
      button.style.transform = 'translateY(0)';
      button.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
    };

    const closeModal = () => {
      overlay.style.animation = 'fadeOut 0.3s ease-out';
      setTimeout(() => {
        if (overlay.parentNode) {
          document.body.removeChild(overlay);
        }
        document.body.style.overflow = 'unset';
      }, 300);
      markAsShown();
    };

    closeBtn.onclick = closeModal;
    button.onclick = closeModal;
    overlay.onclick = (e) => {
      if (e.target === overlay) closeModal();
    };

    content.appendChild(title);
    content.appendChild(message);
    content.appendChild(button);
    modal.appendChild(closeBtn);
    modal.appendChild(content);
    overlay.appendChild(modal);

    return overlay;
  }

  function addStyles() {
    const styleId = 'popup-widget-styles-' + (config.widgetId || 'default');
    if (document.getElementById(styleId)) return;
    
    const style = document.createElement('style');
    style.id = styleId;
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
          transform: scale(0.95) translateY(-10px);
          opacity: 0;
        }
        to { 
          transform: scale(1) translateY(0);
          opacity: 1;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function init() {
    if (!shouldShowModal() || !matchesTargetPages()) {
      return;
    }

    addStyles();
    
    const delay = config.displayDelay || 2000;
    setTimeout(() => {
      const modal = createModal();
      document.body.appendChild(modal);
      document.body.style.overflow = 'hidden';
    }, delay);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
