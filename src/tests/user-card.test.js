import { describe, it, expect, beforeEach } from "vitest";
import "../components/UserCard.js";

describe("UserCard", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  it("renderiza el nombre y el rol del usuario", () => {
    const userCard = document.createElement("user-card");

    userCard.setAttribute("name", "Alonso");
    userCard.setAttribute("role", "Profesor");
    userCard.setAttribute("avatar", "avatar.png");

    document.body.appendChild(userCard);

    const name = userCard.shadowRoot.querySelector("h2").textContent;
    const role = userCard.shadowRoot.querySelector("p").textContent;

    expect(name).toBe("Alonso");
    expect(role).toBe("Profesor");
  });

  it("dispara el evento user-greet al presionar el botón", () => {
    const userCard = document.createElement("user-card");

    userCard.setAttribute("name", "Alonso");
    userCard.setAttribute("role", "Profesor");

    document.body.appendChild(userCard);

    let message = "";

    userCard.addEventListener("user-greet", event => {
      message = event.detail.message;
    });

    const button = userCard.shadowRoot.querySelector("button");
    button.click();

    expect(message).toBe("Hola, Alonso");
  });
});