const styleTag = document.createElement("style");
styleTag.innerHTML = `
  .viewport-badge {
      position: fixed;
      bottom: 1rem;
      right: 1rem;
      z-index: 50;
      background-color: rgba(15, 23, 42, 0.94);
      color: #ffffff;
      border: 1px solid #334155;
      border-radius: 0.75rem;
      padding: 0.5rem 0.875rem;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
      font-size: 0.75rem;
      display: flex;
      align-items: center;
      gap: 0.625rem;
      box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.12);
      backdrop-filter: blur(4px);
      user-select: none;
  }

  .status-dot {
      width: 0.5rem;
      height: 0.5rem;
      border-radius: 9999px;
      background-color: #34d399;
      animation: pulseDot 2s infinite;
  }

  .bp-tier-text {
      font-weight: 700;
      color: #6ee7b7;
  }

  .bp-divider {
      color: #64748b;
  }

  .bp-width-text {
      color: #e2e8f0;
  }

  @keyframes pulseDot {
      0%,
      100% {
          opacity: 1;
      }

      50% {
          opacity: 0.35;
      }
  }
`;

const viewport_badge = document.createElement("div");
viewport_badge.classList.add("viewport-badge");
viewport_badge.id = "viewport-badge";
viewport_badge.title = "Live Device Tier & Viewport Width";
viewport_badge.innerHTML = `
    <span class="status-dot"></span>
    <span id="bp-tier" class="bp-tier-text">MOBILE &lt; 768px</span>
    <span class="bp-divider">|</span>
    <span id="bp-width" class="bp-width-text">0px</span>
`;
document.body.append(viewport_badge, styleTag);

var bpTierEl = viewport_badge.querySelector('#bp-tier');
var bpWidthEl = viewport_badge.querySelector('#bp-width');

function updateViewportIndicator() {
    var width = window.innerWidth;
    var tierLabel = 'MOBILE < 768px';

    if (width >= 1024) {
        tierLabel = 'DESKTOP ≥ 1024px';
    } else if (width >= 768) {
        tierLabel = 'TABLET 768px–1023px';
    }

    bpTierEl.textContent = tierLabel;
    bpWidthEl.textContent = width + 'px';
}

window.addEventListener('resize', updateViewportIndicator);
updateViewportIndicator();