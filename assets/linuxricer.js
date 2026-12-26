/* LinuxRicer page: the apply card in the hero, "try a rice", and copyable commands. */
(() => {
  const { L, still, $, ring, addPath, tabs, panelTabs } = window.HR;
  const T = {
    en: {
      of: (i, n) => `${i} of ${n}`,
      written: "written", set: "set", reloaded: "reloaded", ready: (n) => `${n} changes, undo ready`,
      current: "Your current setup",
      newFile: "new file", lines: (n) => `${n} lines change`, same: "no changes",
      noDiff: "Nothing to write: this is the rice you have.",
      pick: "That picture is a preview. Nothing is written until you press Apply; the diff shows exactly what would change.",
      preview: (p) => `${p}, preview`, onDesk: (p) => `${p}, on your desktop`, alt: (p) => `Preview of a desktop in ${p}`,
      already: (p) => `${p} is what you have now. Pick another rice to see what would change.`,
      s1: "Saving the old bytes of both files in a backup folder.",
      s2: "Writing each file to a temporary copy, then swapping it in, so a crash can't leave half a file.",
      s3: "Kitty gets a signal and reloads its open windows.",
      s4: (p) => `Applied ${p}. The backup stays, so Undo can put back exactly what was there.`,
      undone: (p) => `Undone. Back to ${p}, byte for byte.`,
    },
    it: {
      of: (i, n) => `${i} di ${n}`,
      written: "scritto", set: "impostato", reloaded: "ricaricato", ready: (n) => `${n} modifiche, annullabili`,
      current: "La tua configurazione attuale",
      newFile: "file nuovo", lines: (n) => `${n} righe cambiano`, same: "nessuna modifica",
      noDiff: "Niente da scrivere: è il rice che hai già.",
      pick: "L'immagine è un'anteprima. Non viene scritto nulla finché non premi Applica; il diff mostra esattamente cosa cambierebbe.",
      preview: (p) => `${p}, anteprima`, onDesk: (p) => `${p}, sul tuo desktop`, alt: (p) => `Anteprima di un desktop in ${p}`,
      already: (p) => `${p} è quello che hai ora. Scegli un altro rice per vedere cosa cambierebbe.`,
      s1: "Salva i vecchi byte di entrambi i file in una cartella di backup.",
      s2: "Scrive ogni file in una copia temporanea e poi la mette al suo posto, così un crash non lascia mezzo file.",
      s3: "Kitty riceve un segnale e ricarica le finestre aperte.",
      s4: (p) => `${p} applicato. Il backup resta, così Annulla può rimettere esattamente ciò che c'era.`,
      undone: (p) => `Annullato. Di nuovo ${p}, byte per byte.`,
    },
  }[L];
  const wait = (ms) => new Promise((r) => setTimeout(r, still ? 0 : ms));

  /* rices as LinuxRicer ships them, with their colours: bg, bg_alt, surface, border, fg, muted, accent, accent2, cursor, selection, 8 ANSI */
  const P = {
    arcane: ["Arcane Rift", "#111a20", "#0c1218", "#070a10", "#35484a", "#eee7d8", "#c4bdaf", "#23d9ed", "#ef4f91", "#6eeaf5", "#3a2951",
      ["#343b3d", "#ef5c77", "#79d878", "#d5b15d", "#5a9bea", "#c45df4", "#5ce7f1", "#d3cec2"]],
    koi: ["Neon Koi Pond", "#070f12", "#0e1a20", "#0a1418", "#1b2e36", "#d8ebef", "#7a9aa3", "#ff7a4d", "#35d0c5", "#ff7a4d", "#38251f",
      ["#283235", "#ff6b6b", "#74d69e", "#ffd166", "#5fb2e6", "#b79ce8", "#35d0c5", "#bfd1d4"]],
    fontaine: ["Fontaine", "#070c1d", "#0c1430", "#111b3e", "#263566", "#e9effa", "#aab9dc", "#4da3e8", "#e0955c", "#4da3e8", "#1d3c5e",
      ["#2b3040", "#e0708a", "#6fcf9b", "#d9b878", "#5b9be0", "#9b8ce0", "#6ecbe8", "#ced4df"]],
    net: ["CyberNetrunner", "#090b10", "#11151e", "#171d29", "#2c3747", "#eaf2f4", "#89949e", "#ff4056", "#68e4ed", "#ff4056", "#17343a",
      ["#070a0f", "#ff4056", "#5ddaa4", "#ffe15a", "#55a9ff", "#c28cff", "#68e4ed", "#d8e1e5"]],
    aquarium: ["Sea Aquarium", "#0a2c40", "#082233", "#0c3349", "#1c4f66", "#eaf7ff", "#c2e2f2", "#00bfff", "#ffb45e", "#00bfff", "#075879",
      ["#2e4c5f", "#ff7d8d", "#3cb371", "#ffd47e", "#66a6ff", "#b28dff", "#00bfff", "#cfdfe8"]],
    cats: ["Orange Cats", "#251a0f", "#1e150b", "#1a1207", "#40311c", "#f5ecdd", "#cbb99d", "#ff9e4a", "#5fc8be", "#ff9e4a", "#623f20",
      ["#463c30", "#f06449", "#8cc573", "#ffc94a", "#6fa8e8", "#b48ce0", "#5fc8be", "#dcd3c4"]],
    cappadocia: ["Cappadocia Morning", "#fff8ef", "#eee1d5", "#ddd0c2", "#cbb39f", "#3a2d29", "#5d4b45", "#c87547", "#5c7e91", "#80502f", "#e0d6d4",
      ["#4e413d", "#a74f3d", "#687554", "#8c662b", "#58758d", "#77637b", "#5c7e91", "#c4bbb4"]],
    solar: ["Solarpunk Canopy", "#30373a", "#1d4b37", "#153b2d", "#667176", "#f0f5e7", "#d8d0bf", "#f1bd4f", "#83d9cf", "#ffd982", "#55515e",
      ["#4f5556", "#f08a72", "#94d47c", "#f6d46e", "#8bbdd4", "#d1a7d8", "#83d9cf", "#d9ded2"]],
    sanguis: ["Sanguis", "#120708", "#190a0c", "#210d0f", "#3d1719", "#efe0d0", "#c4a896", "#c41e1e", "#5b9aa3", "#c41e1e", "#741414",
      ["#352a28", "#d13b34", "#6f9c5b", "#d9a441", "#5b7fa3", "#8a6aa3", "#5b9aa3", "#d4c6b8"]],
    halloween: ["Halloween", "#201927", "#17121f", "#100d17", "#514057", "#f3e7d8", "#cbbace", "#f78c3c", "#ccadff", "#ffb16b", "#483b59",
      ["#423a43", "#ff9e9b", "#bbd886", "#edcf8b", "#aac6ff", "#ccadff", "#96d8cf", "#dacec3"]],
    erebus: ["Erebus Day", "#f5f0e8", "#efe8de", "#e6ded2", "#cbbfaf", "#201412", "#5c4a44", "#c2410c", "#7852ee", "#c2410c", "#e6d5a4",
      ["#352a27", "#e93147", "#06953f", "#ac8400", "#086ddd", "#7852ee", "#009895", "#b5aea8"]],
    wild: ["Wildstyle Graffiti", "#0b1026", "#0f1533", "#141b3f", "#2e3b78", "#f2f5ff", "#8892c4", "#c6ff3d", "#ff3d9e", "#ff3d9e", "#2a3570",
      ["#1a2350", "#ff3d9e", "#c6ff3d", "#ffd84d", "#5b8cff", "#a45cff", "#22e6f2", "#b9c3e8"]],
  };
  // before anything is applied: a stock GNOME look, the kind of setup people start from
  const START = [T.current, "#242424", "#1e1e1e", "#303030", "#454545", "#ffffff", "#9a9996", "#3584e4", "#9141ac", "#ffffff", "#3a3a3a",
    ["#171421", "#c01c28", "#26a269", "#a2734c", "#12488b", "#a347ba", "#2aa1b3", "#d0cfcc"]];

  /* ===== hero: an Apply Rice working through its plan ===== */
  {
    const wm = $("watermark");
    for (let i = 0; i < 26; i++) addPath(wm, ring(150 + i * 5.4, 6, 26, i * .34, 1.4, 5, i * .12));
    const acts = [
      ["~/.config/gtk-4.0/gtk.css", T.written], ["~/.config/kitty/linuxricer.conf", T.written],
      ["~/.config/alacritty/linuxricer.toml", T.written], ["~/.config/btop/themes/linuxricer.theme", T.written],
      ["~/.config/tmux/linuxricer.conf", T.written], ["gsettings gtk-theme", T.set],
      ["kitty", T.reloaded], ["tmux", T.reloaded],
    ];
    const log = $("review-log"), count = $("review-count"), bar = $("review-bar");
    const row = (f, ok, cls) => {
      const li = document.createElement("li");
      if (cls) li.className = cls;
      const a = document.createElement("span"); a.className = "f"; a.textContent = f; li.appendChild(a);
      if (ok) { const b = document.createElement("span"); b.className = "ok"; b.textContent = ok + " ✓"; li.appendChild(b); }
      log.appendChild(li);
      while (log.children.length > 3) log.firstChild.remove();
    };
    const frames = [];
    acts.forEach(([f, ok], i) => frames.push(() => {
      count.textContent = T.of(i + 1, acts.length);
      bar.style.setProperty("--p", ((i + 1) / acts.length) * 100 + "%");
      row(f, ok);
    }));
    frames.push(() => row(T.ready(acts.length), "", "end"), () => {}, () => {}, () => { bar.style.setProperty("--p", "0%"); });
    let k = 0;
    const step = () => { frames[k](); k = (k + 1) % frames.length; };
    if (still) { while (k < acts.length + 1) step(); }
    else {
      for (let i = 0; i < 3; i++) step();
      let timer = null;
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !timer) timer = setInterval(step, 900);
        if (!e.isIntersecting && timer) { clearInterval(timer); timer = null; }
      }).observe($("hero-visual"));
      if (matchMedia("(pointer: fine)").matches) {
        const hero = document.querySelector(".hero"), screen = document.querySelector(".screen"), card = document.querySelector(".review"), chip = document.querySelector(".chip");
        hero.addEventListener("pointermove", (e) => {
          const r = hero.getBoundingClientRect();
          const dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
          screen.style.transform = `translate(${dx * 8}px, ${dy * 8}px)`;
          card.style.transform = `translate(${dx * 22}px, ${dy * 18}px)`;
          chip.style.transform = `translate(${dx * 16}px, ${dy * 14}px)`;
        });
        hero.addEventListener("pointerleave", () => { screen.style.transform = card.style.transform = chip.style.transform = ""; });
      }
    }
  }

  /* ===== hero: the page dressed in a rice. It rotates every 7 s: a CSS fill on the checked pill
     is the timer. A pick by hand shows that rice and the rotation goes on from there; only the pause button
     stops it, and then the rice showing is remembered. The head script has already applied a paused one. ===== */
  {
    const box = $("rices");
    if (box) {
      const d = document.documentElement, radios = [...box.querySelectorAll('input[name="rice"]')], play = $("rices-play");
      const screen = document.querySelector(".screen"), card = document.querySelector(".review-rice");
      const dark = () => (d.dataset.theme ? d.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
      const now = () => radios.find((r) => r.checked);
      // "screenshot|rice name" for the page's mode; a rice with no day version would show its night one
      const look = (r) => {
        const [file, name] = ((!dark() && r.dataset.light) || r.dataset.dark).split("|");
        return { src: "/assets/linuxricer/" + file, name, alt: box.dataset.alt.replace("{rice}", name) };
      };
      // the next rice in the rotation; by day it skips the ones that only come dark
      const next = () => {
        const i = radios.indexOf(now());
        for (let k = 1; k < radios.length; k++) { const r = radios[(i + k) % radios.length]; if (dark() || r.dataset.light) return r; }
        return now();
      };
      const warm = (r) => { new Image().src = look(r).src; };
      const shot = (wipe) => {
        const { src, name, alt } = look(now());
        card.textContent = name;
        const top = screen.querySelector("img:last-of-type");
        if (top.getAttribute("src") === src) return;
        if (!wipe) { top.src = src; top.alt = alt; return; }
        const img = new Image(1280, 800);
        img.decoding = "async"; img.alt = alt; img.src = src;
        const put = () => {
          if (look(now()).src !== src) return;
          const drop = () => { while (img.previousElementSibling) img.previousElementSibling.remove(); };
          if (!still) { img.className = "in"; img.addEventListener("animationend", drop, { once: true }); }
          screen.appendChild(img);
          if (still) drop();
        };
        img.decode().then(put, put);
      };
      const wear = (r, wipe) => {
        if (r.value === "wild") delete d.dataset.rice; else d.dataset.rice = r.value;
        shot(wipe);
        warm(next());
      };

      // the first screenshot came from <picture> (system mode); from here on the script picks it
      let kept = null;
      try { kept = localStorage.getItem("rice-paused"); } catch (e) {}
      const saved = radios.find((r) => r.value === kept);
      if (saved) saved.checked = true;
      const pic = screen.querySelector("picture");
      if (pic) { const img = pic.querySelector("img"); img.src = look(now()).src; img.alt = look(now()).alt; pic.replaceWith(img); }
      wear(now(), false);

      // rotating or not, and what holds it for a moment
      const auto = (on) => {
        box.classList.toggle("auto", on);
        play.title = on ? play.dataset.pause : play.dataset.play;
        play.setAttribute("aria-label", play.title);
      };
      const holds = new Set();
      const hold = (why, on) => { if (on) holds.add(why); else holds.delete(why); box.classList.toggle("hold", holds.size > 0); };
      box.addEventListener("animationend", (e) => {
        if (e.animationName !== "rice-timer") return;
        const r = next(); r.checked = true; wear(r, true);
      });
      // someone walking the rices with the keyboard isn't interrupted; a mouse click doesn't count
      box.addEventListener("focusin", (e) => hold("keys", e.target.name === "rice" && e.target.matches(":focus-visible")));
      box.addEventListener("focusout", () => hold("keys", false));
      document.addEventListener("visibilitychange", () => hold("hidden", document.hidden));
      const keep = (on) => { try { if (on) localStorage.setItem("rice-paused", now().value); else localStorage.removeItem("rice-paused"); } catch (e) {} };
      radios.forEach((r) => r.addEventListener("change", () => {
        wear(r, true);
        if (!box.classList.contains("auto")) keep(true);
      }));
      play.addEventListener("click", () => {
        const on = !box.classList.contains("auto");
        auto(on); keep(!on);
      });
      auto(!saved && !still);

      // light or dark switched: the same rice, in the other mode's screenshot
      const flip = () => shot(true);
      new MutationObserver(flip).observe(d, { attributes: true, attributeFilter: ["data-theme"] });
      matchMedia("(prefers-color-scheme: dark)").addEventListener("change", flip);
    }
  }

  /* ===== try a rice: preview the desktop and the diff, apply it, undo it ===== */
  {
    const radios = [...document.querySelectorAll('input[name="try-rice"]')];
    const desk = $("desk"), tag = $("mini-name"), diff = $("diff"), meta = $("change-meta"), status = $("try-status");
    const go = $("apply-go"), undo = $("apply-undo"), steps = [...$("apply-steps").children];
    let applied = null, running = false;
    const history = [];

    // swatch strips next to each rice name
    radios.forEach((r) => {
      const p = P[r.value], sw = r.closest("label").querySelector(".sw");
      sw.innerHTML = [p[1], p[3], p[7], p[8], ...p[11].slice(1, 5)].map((c) => `<i style="background:${c}"></i>`).join("");
    });

    const pal = (key) => (key ? P[key] : START);
    const name = (key) => pal(key)[0];
    // the lines LinuxRicer writes to ~/.config/kitty/linuxricer.conf for a rice (colours only)
    const kitty = (key) => {
      if (!key) return null;
      const [, bg, , , border, fg, , accent, , cursor, sel, a] = P[key];
      return [["foreground", fg], ["background", bg], ["selection_background", sel], ["cursor", cursor],
        ["url_color", accent], ["active_border_color", accent], ["inactive_border_color", border],
        ...a.map((c, i) => ["color" + i, c])];
    };
    const line = (cls, sign, k, v) => {
      const d = document.createElement("div"); d.className = cls;
      d.textContent = `${sign} ${k.padEnd(22)}${v}`;
      if (v.startsWith("#")) { const s = document.createElement("i"); s.className = "sw-dot"; s.style.background = v; d.appendChild(s); }
      return d;
    };
    const showDiff = () => {
      const want = radios.find((r) => r.checked).value;
      const a = kitty(applied), b = kitty(want);
      diff.replaceChildren();
      if (applied === want) {
        const n = document.createElement("div"); n.className = "none"; n.textContent = T.noDiff; diff.appendChild(n);
        meta.textContent = T.same; return;
      }
      let changed = 0;
      b.forEach(([k, v], i) => {
        const old = a && a[i][1];
        if (old === v) { diff.appendChild(line("same", " ", k, v)); return; }
        changed++;
        if (old) diff.appendChild(line("del", "-", k, old));
        diff.appendChild(line("add", "+", k, v));
      });
      meta.textContent = a ? T.lines(changed) : T.newFile;
      diff.scrollTop = 0;
    };
    // the desktop pictures were drawn by LinuxRicer's own preview code, one per rice
    const dir = desk.querySelector("img").getAttribute("src").replace(/desk-start\.webp$/, "");
    const src = (key) => `${dir}desk-${key || "start"}.webp`;
    let shown = null;
    const label = () => {
      const on = shown === applied;
      tag.className = "desk-tag" + (on ? " on" : "");
      tag.replaceChildren(document.createElement("i"), !shown ? T.current : on ? T.onDesk(name(shown)) : T.preview(name(shown)));
    };
    const show = (key) => {
      if (key === shown) return label();
      shown = key; label();
      const img = new Image(1280, 800);
      img.decoding = "async"; img.alt = key ? T.alt(name(key)) : desk.querySelector("img").alt; img.src = src(key);
      const put = () => {
        if (shown !== key) return;
        const drop = () => { while (img.previousElementSibling) img.previousElementSibling.remove(); };
        if (!still) { img.className = "in"; img.addEventListener("animationend", drop, { once: true }); }
        desk.appendChild(img);
        if (still) drop();
      };
      img.decode().then(put, put);
    };
    // fetch the other pictures once the section is close, so a pick changes the desktop at once
    new IntersectionObserver((es, io) => {
      if (!es.some((e) => e.isIntersecting)) return;
      io.disconnect();
      radios.forEach((r) => { new Image().src = src(r.value); });
    }, { rootMargin: "600px 0px" }).observe(desk);
    // when the desktop comes into view, the checked rice wipes in over the stock one
    new IntersectionObserver((es, io) => {
      if (!es.some((e) => e.isIntersecting)) return;
      io.disconnect();
      setTimeout(() => { if (shown === null && !running && !applied) show(radios.find((r) => r.checked).value); }, still ? 0 : 600);
    }, { threshold: 0.6 }).observe(desk);
    const setStep = (i, s) => { steps[i].classList.remove("now", "done"); if (s) steps[i].classList.add(s); };
    const idle = () => {
      const want = radios.find((r) => r.checked).value;
      showDiff();
      go.disabled = want === applied;
      status.textContent = want === applied ? T.already(name(want)) : T.pick;
    };
    radios.forEach((r) => r.addEventListener("change", () => {
      if (running) return;
      steps.forEach((_, i) => setStep(i)); show(r.value); idle();
    }));

    go.addEventListener("click", async () => {
      if (running) return;
      const want = radios.find((r) => r.checked).value;
      if (want === applied) return;
      running = true; go.disabled = true; undo.hidden = true;
      radios.forEach((r) => (r.disabled = true));
      const texts = [T.s1, T.s2, T.s3];
      for (let i = 0; i < 3; i++) {
        setStep(i, "now"); status.textContent = texts[i];
        if (i === 2) { history.push(applied); applied = want; label(); }
        await wait(1000);
        setStep(i, "done");
      }
      setStep(3, "done");
      status.textContent = T.s4(name(want));
      showDiff();
      radios.forEach((r) => (r.disabled = false));
      undo.hidden = false; running = false;
    });
    undo.addEventListener("click", () => {
      if (running || !history.length) return;
      applied = history.pop();
      show(applied);
      steps.forEach((_, i) => setStep(i));
      showDiff();
      const want = radios.find((r) => r.checked).value;
      go.disabled = want === applied;
      status.textContent = T.undone(name(applied));
      undo.hidden = !history.length;
      if (undo.hidden) go.focus({ preventScroll: true });
    });
    label(); idle();
  }

  /* ===== screens and ways to install ===== */
  tabs($("shot-tabs"), (id) => document.querySelectorAll(".viewer figure").forEach((f) => f.classList.toggle("active", f.id === id)));
  panelTabs($("way-tabs"));
})();
