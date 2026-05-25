const template = document.createElement("template");

template.innerHTML = `
  <style>
    :host {
      display: block;
      --warning-bg: #dff2c7;
      --warning-color: #1f2937;
    }

    .badge {
      background: var(--warning-bg);
      color: var(--warning-color);
      border-radius: 18px;
      padding: 1rem 1.5rem;
      font-weight: bold;
      text-align: center;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.12);
    }

    :host([pulsing]) .badge {
      animation: pulse 1s infinite;
    }

    @keyframes pulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.05); }
      100% { transform: scale(1); }
    }
  </style>

  <div class="badge" part="badge">
    <slot>Advertencia</slot>
  </div>
`;

class WarningBadge extends HTMLElement {
  static get observedAttributes() {
    return ["pulsing"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    if (this.shadowRoot.children.length > 0) return;

    const html = template.content.cloneNode(true);
    this.shadowRoot.append(html);
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === "pulsing") {
      this.dispatchEvent(
        new CustomEvent("pulsing-change", {
          bubbles: true,
          composed: true,
          detail: {
            pulsing: this.hasAttribute("pulsing")
          }
        })
      );
    }
  }
}

customElements.define("warning-badge", WarningBadge);