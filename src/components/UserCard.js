const template = document.createElement("template");

template.innerHTML = `
  <style>
    :host {
      display: block;
      --card-bg: #ffffff;
      --card-color: #1f2937;
      --card-accent: #2563eb;
    }

    .card {
      background: var(--card-bg);
      color: var(--card-color);
      border-radius: 18px;
      padding: 1.2rem;
      display: grid;
      place-items: center;
      gap: 0.5rem;
      text-align: center;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.12);
    }

    img {
      width: 70px;
      height: 70px;
      border-radius: 50%;
      object-fit: cover;
      border: 4px solid var(--card-accent);
    }

    h2 {
      margin: 0;
      font-size: 1.4rem;
    }

    p {
      margin: 0;
      color: #4b5563;
    }

    button {
      margin-top: 0.5rem;
      background: var(--card-accent);
      color: white;
      border: none;
      border-radius: 10px;
      padding: 0.65rem 1rem;
      font-weight: bold;
      cursor: pointer;
    }
  </style>

  <article class="card" part="card">
    <img part="avatar" />
    <h2 part="name"></h2>
    <p part="role"></p>
    <button part="button">Saludar</button>
  </article>
`;

class UserCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    if (this.shadowRoot.children.length > 0) return;

    const html = template.content.cloneNode(true);
    this.shadowRoot.append(html);

    const avatar = this.getAttribute("avatar") || "https://i.pravatar.cc/120";
    const name = this.getAttribute("name") || "Usuario";
    const role = this.getAttribute("role") || "Sin rol";

    this.shadowRoot.querySelector("img").src = avatar;
    this.shadowRoot.querySelector("img").alt = name;
    this.shadowRoot.querySelector("h2").textContent = name;
    this.shadowRoot.querySelector("p").textContent = role;

    this.shadowRoot.querySelector("button").addEventListener("click", () => {
      this.dispatchEvent(
        new CustomEvent("user-greet", {
          bubbles: true,
          composed: true,
          detail: {
            message: `Hola, ${name}`,
            user: name
          }
        })
      );
    });
  }
}

customElements.define("user-card", UserCard);