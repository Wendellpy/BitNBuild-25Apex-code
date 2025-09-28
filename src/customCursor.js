// Custom Cursor with #FF7F11 color
class CustomCursor {
  constructor() {
    this.cursor = null;
    this.mouseX = 0;
    this.mouseY = 0;
    this.init();
  }

  init() {
    // Create cursor element
    this.cursor = document.createElement('div');
    this.cursor.className = 'custom-cursor';
    this.cursor.style.cssText = `
      position: fixed;
      width: 20px;
      height: 20px;
      background: radial-gradient(circle, #FF7F11, rgba(255, 127, 17, 0.4));
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      transform: translate(-50%, -50%);
      transition: all 0.1s ease;
      box-shadow: 0 0 20px rgba(255, 127, 17, 0.6);
      mix-blend-mode: difference;
    `;
    document.body.appendChild(this.cursor);

    // Bind events
    this.bindEvents();
  }

  bindEvents() {
    document.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
      this.updateCursor();
    });

    document.addEventListener('mouseenter', () => {
      this.cursor.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
      this.cursor.style.opacity = '0';
    });

    // Hide cursor on click
    document.addEventListener('mousedown', () => {
      this.cursor.style.transform = 'translate(-50%, -50%) scale(0.8)';
    });

    document.addEventListener('mouseup', () => {
      this.cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    });
  }

  updateCursor() {
    if (this.cursor) {
      this.cursor.style.left = this.mouseX + 'px';
      this.cursor.style.top = this.mouseY + 'px';
    }
  }

  destroy() {
    if (this.cursor) {
      this.cursor.remove();
    }
  }
}

// Initialize custom cursor when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.customCursor = new CustomCursor();
});

// Clean up on page unload
window.addEventListener('beforeunload', () => {
  if (window.customCursor) {
    window.customCursor.destroy();
  }
});

export default CustomCursor;
