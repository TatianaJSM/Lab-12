(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=document.createElement(`template`);e.innerHTML=`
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
`;var t=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:`open`})}connectedCallback(){if(this.shadowRoot.children.length>0)return;let t=e.content.cloneNode(!0);this.shadowRoot.append(t);let n=this.getAttribute(`avatar`)||`https://i.pravatar.cc/120`,r=this.getAttribute(`name`)||`Usuario`,i=this.getAttribute(`role`)||`Sin rol`;this.shadowRoot.querySelector(`img`).src=n,this.shadowRoot.querySelector(`img`).alt=r,this.shadowRoot.querySelector(`h2`).textContent=r,this.shadowRoot.querySelector(`p`).textContent=i,this.shadowRoot.querySelector(`button`).addEventListener(`click`,()=>{this.dispatchEvent(new CustomEvent(`user-greet`,{bubbles:!0,composed:!0,detail:{message:`Hola, ${r}`,user:r}}))})}};customElements.define(`user-card`,t);var n=document.createElement(`template`);n.innerHTML=`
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
    <h2 part="city">Cargando...</h2>
    <p class="temperature" part="temperature">-- °C</p>
    <p class="status" part="status">Consultando clima</p>
  </section>
`;var r=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:`open`})}connectedCallback(){if(this.shadowRoot.children.length>0)return;let e=n.content.cloneNode(!0);this.shadowRoot.append(e),this.loadWeather()}async loadWeather(){let e=this.getAttribute(`city`)||`Liberia`;try{let t=await(await fetch(`https://api.open-meteo.com/v1/forecast?latitude=10.635&longitude=-85.4377&current_weather=true`)).json(),n=t.current_weather.temperature,r=t.current_weather.weathercode;this.shadowRoot.querySelector(`h2`).textContent=e,this.shadowRoot.querySelector(`.temperature`).textContent=`${n} °C`,this.shadowRoot.querySelector(`.status`).textContent=this.getWeatherStatus(r)}catch{this.shadowRoot.querySelector(`h2`).textContent=e,this.shadowRoot.querySelector(`.temperature`).textContent=this.getAttribute(`temperature`)||`31 °C`,this.shadowRoot.querySelector(`.status`).textContent=this.getAttribute(`status`)||`Sunny`}}getWeatherStatus(e){return{0:`Sunny`,1:`Mostly clear`,2:`Partly cloudy`,3:`Cloudy`,45:`Fog`,48:`Fog`,51:`Light drizzle`,53:`Drizzle`,55:`Heavy drizzle`,61:`Rain`,63:`Moderate rain`,65:`Heavy rain`,80:`Rain showers`,95:`Thunderstorm`}[e]||`Weather available`}};customElements.define(`weather-time`,r);var i=document.createElement(`template`);i.innerHTML=`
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
`;var a=class extends HTMLElement{static get observedAttributes(){return[`pulsing`]}constructor(){super(),this.attachShadow({mode:`open`})}connectedCallback(){if(this.shadowRoot.children.length>0)return;let e=i.content.cloneNode(!0);this.shadowRoot.append(e)}attributeChangedCallback(e,t,n){e===`pulsing`&&this.dispatchEvent(new CustomEvent(`pulsing-change`,{bubbles:!0,composed:!0,detail:{pulsing:this.hasAttribute(`pulsing`)}}))}};customElements.define(`warning-badge`,a);var o=document.createElement(`template`);o.innerHTML=`
  <style>
    :host {
      display: block;
      --dashboard-bg: #f3c4d8;
      --dashboard-border: #c48aa5;
    }

    .dashboard {
      background: var(--dashboard-bg);
      border: 3px solid var(--dashboard-border);
      border-radius: 22px;
      padding: 2rem;
      width: min(720px, 94vw);
      min-height: 420px;
      display: grid;
      place-items: center;
      box-shadow: 0 18px 38px rgba(0, 0, 0, 0.12);
    }

    .content {
      width: 100%;
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-template-areas:
        "card weather"
        "badge badge";
      gap: 3rem;
      align-items: center;
      justify-items: center;
    }

    ::slotted(user-card) {
      grid-area: card;
      width: 220px;
    }

    ::slotted(weather-time) {
      grid-area: weather;
      width: 260px;
    }

    ::slotted(warning-badge) {
      grid-area: badge;
      width: 340px;
    }

    @media (max-width: 760px) {
      .content {
        grid-template-columns: 1fr;
        grid-template-areas:
          "card"
          "weather"
          "badge";
      }
    }
  </style>

  <section class="dashboard" part="dashboard">
    <div class="content" part="content">
      <slot></slot>
    </div>
  </section>
`;var s=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:`open`})}connectedCallback(){if(this.shadowRoot.children.length>0)return;let e=o.content.cloneNode(!0);this.shadowRoot.append(e),this.addEventListener(`user-greet`,e=>{let t=this.querySelector(`warning-badge`);t&&(t.textContent=e.detail.message,t.setAttribute(`pulsing`,``),this.launchConfetti())})}launchConfetti(){let e=[`#2563eb`,`#f59e0b`,`#22c55e`,`#ef4444`,`#a855f7`];for(let t=0;t<35;t++){let t=document.createElement(`span`);t.textContent=`•`,t.style.position=`fixed`,t.style.left=`${Math.random()*100}%`,t.style.top=`-10px`,t.style.color=e[Math.floor(Math.random()*e.length)],t.style.fontSize=`${Math.random()*18+14}px`,t.style.zIndex=`9999`,t.style.pointerEvents=`none`,t.style.animation=`fall ${Math.random()*1.5+1.5}s linear forwards`,document.body.appendChild(t),setTimeout(()=>{t.remove()},3e3)}}};customElements.define(`user-dashboard`,s);