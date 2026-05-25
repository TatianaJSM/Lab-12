const template = document.createElement("template");

template.innerHTML = `
  <style>
    :host {
      display: block;
      --weather-bg: #c7f2d4;
      --weather-color: #1f2937;
    }

    .weather {
      background: var(--weather-bg);
      color: var(--weather-color);
      border-radius: 18px;
      padding: 1.4rem;
      text-align: center;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.12);
    }

    h2 {
      margin: 0;
      font-size: 1.5rem;
    }

    .temperature {
      font-size: 2.2rem;
      font-weight: bold;
      margin: 0.5rem 0;
    }

    .status {
      margin: 0;
    }
  </style>

  <section class="weather" part="weather">
    <h2 part="city"></h2>
    <p class="temperature" part="temperature"></p>
    <p class="status" part="status"></p>
  </section>
`;

class WeatherTime extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    if (this.shadowRoot.children.length > 0) return;

    const html = template.content.cloneNode(true);
    this.shadowRoot.append(html);

    this.shadowRoot.querySelector("h2").textContent =
      this.getAttribute("city") || "Ciudad";

    this.shadowRoot.querySelector(".temperature").textContent =
      this.getAttribute("temperature") || "-- °C";

    this.shadowRoot.querySelector(".status").textContent =
      this.getAttribute("status") || "Sin estado";
  }
}

customElements.define("weather-time", WeatherTime);