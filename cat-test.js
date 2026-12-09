class GTCatTest extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div style="text-align:center;padding:30px;">
        <div style="font-size:80px;">🐱</div>
        <h1>Gibbons Therapy</h1>
      </div>
    `;
  }
}

if (!customElements.get("gt-cat-test")) {
  customElements.define("gt-cat-test", GTCatTest);
}
