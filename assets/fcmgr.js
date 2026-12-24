(function () {
  "use strict";
  const { L, still, $, ring, addPath, tabs, panelTabs } = window.HR;

  const T = {
    en: {
      term: [
        ["c", "# make sure the machine is ready"],
        ["p", "fcmgr doctor"],
        ["c", "# a Debian 13 guest, then a shell"],
        ["p", "fcmgr create dev"],
        ["p", "fcmgr start dev"],
        ["p", "fcmgr ssh dev"],
        ["s", "you@dev:~$ "]
      ]
    },
    it: {
      term: [
        ["c", "# controlla che la macchina sia pronta"],
        ["p", "fcmgr doctor"],
        ["c", "# un guest Debian 13, poi una shell"],
        ["p", "fcmgr create dev"],
        ["p", "fcmgr start dev"],
        ["p", "fcmgr ssh dev"],
        ["s", "tu@dev:~$ "]
      ]
    }
  }[L] || { term: [] };

  {
    const wm = $("watermark");
    if (wm) {
      for (let i = 0; i < 26; i++) addPath(wm, ring(140 + i * 6, 6, 26, i * .34, 0, 1, 0));
    }
    if (!still && matchMedia("(pointer: fine)").matches) {
      const hero = document.querySelector(".hero"), shot = document.querySelector(".shot"),
        chip = document.querySelector(".chip"), mon = document.querySelector(".mon");
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
        shot.style.transform = `translate(${dx * 8}px, ${dy * 8}px) rotate(${dx * 1.2}deg)`;
        chip.style.transform = `translate(${dx * 16}px, ${dy * 14}px)`;
        if (mon) mon.style.transform = `translate(${dx * 22}px, ${dy * 18}px)`;
      });
      hero.addEventListener("pointerleave", () => { shot.style.transform = chip.style.transform = ""; if (mon) mon.style.transform = ""; });
    }
  }

  tabs($("shot-tabs"), (id) => document.querySelectorAll(".viewer figure").forEach((f) => f.classList.toggle("active", f.id === id)));
  panelTabs($("way-tabs"));

  if (!still && T.term.length) {
    const term = $("term"), lines = T.term;
    let li = 0, ci = 0;
    const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const render = (li, ci) => {
      let h = "";
      for (let i = 0; i <= li; i++) {
        const [k, s] = lines[i];
        const txt = i < li ? s : s.slice(0, ci);
        h += (i ? "\n" : "") +
          (k === "c" ? `<span class="c">${esc(txt)}</span>`
            : k === "p" ? `<span class="p">$ </span>${esc(txt)}`
            : esc(txt));
      }
      term.innerHTML = h + '<span class="cursor"></span>';
    };
    const type = () => {
      if (li >= lines.length) return;
      const s = lines[li][1];
      if (ci <= s.length) {
        render(li, ci);
        ci++;
        setTimeout(type, lines[li][0] === "c" ? 18 : 34);
      } else {
        li++;
        ci = 0;
        setTimeout(type, 380);
      }
    };
    render(0, 0);
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { io.disconnect(); setTimeout(type, 300); }
    }, { threshold: .5 });
    io.observe(term);
  }

  if (!still) {
    const wave = document.querySelector(".mon-wave");
    if (wave && wave.children.length) {
      const bars = wave.children, n = bars.length;
      setInterval(() => {
        if (document.hidden) return;
        const k = 2 + Math.floor(Math.random() * 4);
        for (let j = 0; j < k; j++) {
          bars[Math.floor(Math.random() * n)].style.setProperty("--s", (.16 + Math.random() * .82).toFixed(2));
        }
      }, 1300);
    }

    const reveal = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("revealed"); reveal.unobserve(e.target); } });
    }, { threshold: 0, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".cadence > div, .checks li").forEach((el) => {
      el.classList.add("pre-reveal");
      reveal.observe(el);
    });
  }
})();
