(function () {
  "use strict";
  const { L, still, $, panelTabs } = window.HR;
  const T = { en: { copied: "copied" }, it: { copied: "copiato" } }[L];

  panelTabs($("way-tabs"));

  document.querySelectorAll(".sw[data-hex]").forEach((btn) => {
    const code = btn.querySelector("code"), hex = btn.dataset.hex;
    btn.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(hex); } catch { return; }
      code.textContent = T.copied;
      btn.classList.add("done");
      setTimeout(() => { code.textContent = hex; btn.classList.remove("done"); }, 1600);
    });
  });

  if (!still && matchMedia("(pointer: fine)").matches) {
    const hero = document.querySelector(".hero"), slap = document.querySelector(".hero-visual .slap"),
      strip = document.querySelector(".crew-strip");
    if (hero && slap) {
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
        slap.style.transform = `translate(${dx * 10}px, ${dy * 8}px) rotate(${-2.2 + dx * 1.4}deg)`;
        if (strip) strip.style.transform = `translate(${dx * 20}px, ${dy * 16}px) rotate(1.6deg)`;
      });
      hero.addEventListener("pointerleave", () => { slap.style.transform = ""; if (strip) strip.style.transform = ""; });
    }
  }
})();

/* the night and day picture: the slider moves the cut */
document.querySelectorAll(".compare input").forEach((r) => {
  const set = () => r.parentElement.style.setProperty("--x", r.value + "%");
  r.addEventListener("input", set);
  set();
});
