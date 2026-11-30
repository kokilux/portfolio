/* ============================================================
   KOKILUX ARCADE — メインスクリプト
   Three.js背景 / GSAPアニメーション / 効果音 / 施錠エリア / コイン制プレイ
   ============================================================ */
(function () {
  "use strict";

  /* ===== 設定 ===== */
  const SECRET_PASSCODE = "1986"; // ツールエリアのパスコード（変更可）
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (sel, el) => (el || document).querySelector(sel);
  const $$ = (sel, el) => Array.from((el || document).querySelectorAll(sel));

  /* ==========================================================
     効果音（Web Audio / 8bit風）
     ========================================================== */
  const Sound = {
    ctx: null,
    on: true,
    ensure() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
    },
    tone(freq, dur, type, vol, delay) {
      if (!this.on) return;
      this.ensure();
      if (!this.ctx) return;
      dur = dur || 0.08; type = type || "square"; vol = vol || 0.04; delay = delay || 0;
      const t = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain).connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.03);
    },
    blip() { this.tone(880, 0.06); },
    coin() { this.tone(988, 0.07); this.tone(1319, 0.28, "square", 0.045, 0.07); },
    start() { [523, 659, 784].forEach((f, i) => this.tone(f, 0.1, "square", 0.05, i * 0.08)); },
    unlock() { [523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(f, 0.14, "square", 0.05, i * 0.09)); },
    error() { this.tone(110, 0.28, "sawtooth", 0.06); this.tone(98, 0.28, "sawtooth", 0.05, 0.05); }
  };

  const soundToggle = $("#sound-toggle");
  soundToggle.addEventListener("click", () => {
    Sound.on = !Sound.on;
    soundToggle.textContent = Sound.on ? "SOUND: ON" : "SOUND: OFF";
    soundToggle.classList.toggle("off", !Sound.on);
    if (Sound.on) Sound.blip();
  });

  /* ==========================================================
     外部リンクを確実に開く
     （ポップアップブロック時は同タブで開くフォールバック付き）
     ========================================================== */
  function openURL(url) {
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[target="_blank"]');
    if (!a) return;
    e.preventDefault();
    if (a.classList.contains("play")) tryPlay(a.href);
    else openURL(a.href);
  });

  /* ==========================================================
     カード描画
     ========================================================== */
  function cardHTML(p) {
    const playBtn = p.play
      ? '<a class="btn play" href="' + p.play + '" target="_blank" rel="noopener">▶ PLAY (1C)</a>'
      : "";
    const badge = p.badge ? '<span class="card-badge">' + p.badge + "</span>" : "";
    const tags = p.tech.map((t) => '<span class="tag">' + t + "</span>").join("");
    const playOverlay = p.play ? '<span class="screen-play">▶ PLAY</span>' : "";
    const screenClass = p.play ? "screen playable" : "screen";
    return (
      '<article class="card" data-id="' + p.id + '"' + (p.play ? ' data-play="' + p.play + '"' : "") + ">" +
        '<div class="' + screenClass + '">' +
          '<img src="' + p.thumb + '" alt="' + p.title + " のスクリーンショット風イラスト" + '" loading="lazy">' +
          '<span class="card-no">NO.' + p.no + "</span>" + badge + playOverlay +
        "</div>" +
        '<div class="card-body">' +
          '<h3 class="card-title">' + p.title + "</h3>" +
          '<p class="card-jp">' + p.jp + " ・ " + p.genre + "</p>" +
          '<p class="card-desc">' + p.desc + "</p>" +
          '<div class="tags">' + tags + "</div>" +
          '<div class="card-btns">' + playBtn +
            '<a class="btn" href="' + p.github + '" target="_blank" rel="noopener">&lt;/&gt; GITHUB</a>' +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderCards(key, gridId) {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    grid.innerHTML = PROJECTS[key].map(cardHTML).join("");
    bindCardFX(grid);
  }

  /* カードのホバー演出（チルト＋音） */
  function bindCardFX(scope) {
    $$(".card", scope).forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        if (reducedMotion) return;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          "translateY(-6px) rotateY(" + (x * 9).toFixed(2) + "deg) rotateX(" + (-y * 9).toFixed(2) + "deg)";
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
      card.addEventListener("click", () => Sound.blip());
      const screen = $(".screen", card);
      if (card.dataset.play && screen) {
        screen.addEventListener("click", () => tryPlay(card.dataset.play));
      }
    });
  }

  renderCards("game", "grid-game");
  renderCards("board", "grid-board");
  renderCards("site", "grid-site");

  /* ==========================================================
     ティッカー
     ========================================================== */
  (function buildMarquee() {
    const all = [...PROJECTS.game, ...PROJECTS.board, ...PROJECTS.site];
    const items = all.map((p, i) => {
      const cls = i % 3 === 0 ? "mq-cyan" : i % 3 === 1 ? "mq-pink" : "";
      return '<span class="' + cls + '">' + p.title + '</span><span class="mq-star">★</span>';
    }).join("");
    const track = $("#marquee-track");
    track.innerHTML = items + items; // ループ用に2倍
  })();

  /* ==========================================================
     コイン投入 & クレジット（1コイン = 1プレイ）
     ========================================================== */
  let credits = 0;
  const creditNum = $("#credit-num");
  const coinBtn = $("#coin-btn");
  const hudCoin = $("#hud-coin");
  const toast = $("#toast");
  let toastTimer = null;

  function updateCredit(pop) {
    creditNum.textContent = String(credits).padStart(2, "0");
    if (pop && window.gsap && !reducedMotion) {
      gsap.fromTo(creditNum, { scale: 1.7 }, { scale: 1, duration: 0.35, ease: "back.out(2)" });
    }
  }

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
  }

  function pulseCoinButtons() {
    [coinBtn, hudCoin].forEach((b) => {
      if (!b) return;
      b.classList.remove("pulse");
      void b.offsetWidth;
      b.classList.add("pulse");
    });
    setTimeout(() => {
      [coinBtn, hudCoin].forEach((b) => { if (b) b.classList.remove("pulse"); });
    }, 1100);
  }

  function addCredit() {
    credits++;
    updateCredit(true);
    Sound.coin();
    showToast("+1 CREDIT");
  }

  /* ゲームをプレイ（1クレジット消費） */
  function tryPlay(url) {
    if (credits > 0) {
      credits--;
      updateCredit(true);
      Sound.start();
      openURL(url);
    } else {
      Sound.error();
      showToast("NO CREDIT — INSERT COIN!");
      pulseCoinButtons();
    }
  }

  const COIN_LABEL = coinBtn.textContent;
  let coinTimer = null;
  coinBtn.addEventListener("click", () => {
    addCredit();
    coinBtn.textContent = "THANK YOU!";
    clearTimeout(coinTimer);
    coinTimer = setTimeout(() => { coinBtn.textContent = COIN_LABEL; }, 900);
  });
  if (hudCoin) hudCoin.addEventListener("click", addCredit);

  $("#press-start").addEventListener("click", () => Sound.start());

  /* ==========================================================
     施錠エリア（ツール）
     ========================================================== */
  const modal = $("#modal");
  const modalBox = $("#modal-box");
  const passInput = $("#passcode-input");
  const passMsg = $("#passcode-msg");
  const lockedArea = $("#locked-area");
  const toolGrid = $("#grid-tool");
  let toolRendered = false;

  function openModal() {
    modal.hidden = false;
    passInput.value = "";
    passMsg.textContent = "";
    setTimeout(() => passInput.focus(), 50);
  }
  function closeModal() { modal.hidden = true; }

  function revealTools(animate) {
    lockedArea.hidden = true;
    toolGrid.hidden = false;
    if (!toolRendered) {
      renderCards("tool", "grid-tool");
      toolRendered = true;
    }
    if (animate && window.gsap && !reducedMotion) {
      gsap.fromTo(
        $$(".card", toolGrid),
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out", clearProps: "transform" }
      );
    }
  }

  function tryUnlock() {
    if (passInput.value === SECRET_PASSCODE) {
      Sound.unlock();
      closeModal();
      try { sessionStorage.setItem("kokilux-tool-unlocked", "1"); } catch (e) {}
      revealTools(true);
      document.getElementById("tool").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    } else {
      Sound.error();
      passMsg.textContent = "WRONG PASSCODE... TRY AGAIN";
      modalBox.classList.remove("shake");
      void modalBox.offsetWidth; // アニメーション再発火
      modalBox.classList.add("shake");
      passInput.select();
    }
  }

  /* 筐体全体をクリック可能に（ボタンからのバブリングも含む） */
  $("#locked-cabinet").addEventListener("click", () => { Sound.blip(); openModal(); });
  $("#secret-link").addEventListener("click", openModal);
  $("#passcode-ok").addEventListener("click", tryUnlock);
  $("#passcode-cancel").addEventListener("click", closeModal);
  passInput.addEventListener("keydown", (e) => { if (e.key === "Enter") tryUnlock(); });
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  /* コナミコマンドでモーダルを開く（隠しコマンド） */
  const KONAMI = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
  let konamiIdx = 0;
  document.addEventListener("keydown", (e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    konamiIdx = key === KONAMI[konamiIdx] ? konamiIdx + 1 : (key === KONAMI[0] ? 1 : 0);
    if (konamiIdx === KONAMI.length) { konamiIdx = 0; openModal(); }
  });

  /* セッション内で解放済みなら即表示 */
  try {
    if (sessionStorage.getItem("kokilux-tool-unlocked") === "1") revealTools(false);
  } catch (e) {}

  /* ==========================================================
     Three.js 背景（星空ワープ / ワイヤーフレームキューブ / グリッド / ピクセルスプライト）
     ========================================================== */
  function makePixelTexture(rows, color) {
    const c = document.createElement("canvas");
    c.width = 16; c.height = 16;
    const ctx = c.getContext("2d");
    ctx.fillStyle = color;
    const yOff = Math.floor((16 - rows.length) / 2);
    rows.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        if (row[x] === "X") ctx.fillRect(x, y + yOff, 1, 1);
      }
    });
    const tex = new THREE.CanvasTexture(c);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    return tex;
  }

  const HEART = [
    "....XX....XX....",
    "...XXXX..XXXX...",
    "..XXXXXXXXXXXX..",
    "..XXXXXXXXXXXX..",
    "..XXXXXXXXXXXX..",
    "...XXXXXXXXXX...",
    "....XXXXXXXX....",
    ".....XXXXXX.....",
    "......XXXX......",
    ".......XX......."
  ];
  const SPARKLE = [
    ".......XX.......",
    ".......XX.......",
    ".......XX.......",
    ".......XX.......",
    ".......XX.......",
    "..XXXXXXXXXX....",
    "..XXXXXXXXXX....",
    "..XXXXXXXXXX....",
    "..XXXXXXXXXX....",
    "..XXXXXXXXXX....",
    ".......XX.......",
    ".......XX.......",
    ".......XX.......",
    ".......XX.......",
    ".......XX.......",
    ".......XX......."
  ];
  const COIN = [
    "....XXXXXX......",
    "..XXXXXXXXXX....",
    ".XXXXXXXXXXXX...",
    ".XX..XXXX..XX...",
    ".XX..XXXX..XX...",
    ".XX..XXXX..XX...",
    ".XX..XXXX..XX...",
    ".XX..XXXX..XX...",
    ".XX..XXXX..XX...",
    ".XX..XXXX..XX...",
    ".XX..XXXX..XX...",
    ".XX..XXXX..XX...",
    ".XXXXXXXXXXXX...",
    "..XXXXXXXXXX....",
    "....XXXXXX......"
  ];

  function initThree() {
    if (typeof THREE === "undefined") return;
    const canvas = $("#bg-canvas");
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050510, 0.03);
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 120);
    camera.position.set(0, 0, 8);

    /* 星空 */
    const N = 900;
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    const palette = [0x00f0ff, 0xff2d95, 0xffe600, 0xffffff, 0xb537f2].map((h) => new THREE.Color(h));
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 44;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 32;
      const c = palette[(Math.random() * palette.length) | 0];
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ size: 0.09, vertexColors: true, transparent: true, opacity: 0.9 })
    );
    scene.add(stars);

    /* ワイヤーフレームキューブ */
    const cubes = [];
    const cubeColors = [0x00f0ff, 0xff2d95, 0xffe600, 0xb537f2, 0x39ff14];
    for (let i = 0; i < 16; i++) {
      const s = 0.3 + Math.random() * 0.9;
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(s, s, s),
        new THREE.MeshBasicMaterial({ color: cubeColors[i % cubeColors.length], wireframe: true, transparent: true, opacity: 0.45 })
      );
      mesh.position.set((Math.random() - 0.5) * 26, (Math.random() - 0.5) * 15, -4 - Math.random() * 10);
      mesh.rotation.set(Math.random() * 3, Math.random() * 3, 0);
      mesh.userData = {
        rx: (Math.random() - 0.5) * 0.012,
        ry: (Math.random() - 0.5) * 0.012,
        bob: Math.random() * Math.PI * 2,
        y: mesh.position.y
      };
      cubes.push(mesh);
      scene.add(mesh);
    }

    /* グリッド床 */
    const grid = new THREE.GridHelper(60, 60, 0xff2d95, 0x00f0ff);
    grid.position.y = -6;
    grid.material.transparent = true;
    grid.material.opacity = 0.22;
    scene.add(grid);

    /* ピクセルスプライト */
    const texes = [
      makePixelTexture(HEART, "#ff2d95"),
      makePixelTexture(SPARKLE, "#ffe600"),
      makePixelTexture(COIN, "#ffd23f")
    ];
    const sprites = [];
    for (let i = 0; i < 12; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: texes[i % texes.length], transparent: true, opacity: 0.85 })
      );
      const sc = 0.5 + Math.random() * 0.7;
      sp.scale.set(sc, sc, 1);
      sp.position.set((Math.random() - 0.5) * 24, (Math.random() - 0.5) * 13, -2 - Math.random() * 8);
      sp.userData = { bob: Math.random() * Math.PI * 2, y: sp.position.y, rs: (Math.random() - 0.5) * 0.02 };
      sprites.push(sp);
      scene.add(sp);
    }

    /* マウスパララックス */
    let mx = 0, my = 0;
    window.addEventListener("pointermove", (e) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    });

    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const clock = new THREE.Clock();
    (function tick() {
      requestAnimationFrame(tick);
      if (document.hidden) return;
      const t = clock.getElapsedTime();

      const p = starGeo.attributes.position;
      for (let i = 0; i < N; i++) {
        p.array[i * 3 + 2] += 0.035;
        if (p.array[i * 3 + 2] > 10) p.array[i * 3 + 2] = -22;
      }
      p.needsUpdate = true;

      cubes.forEach((c) => {
        c.rotation.x += c.userData.rx;
        c.rotation.y += c.userData.ry;
        c.position.y = c.userData.y + Math.sin(t + c.userData.bob) * 0.4;
      });
      sprites.forEach((s) => {
        s.position.y = s.userData.y + Math.sin(t * 1.2 + s.userData.bob) * 0.5;
        s.material.rotation += s.userData.rs;
      });
      grid.position.z = (t * 1.1) % 1;

      camera.position.x += (mx * 1.6 - camera.position.x) * 0.04;
      camera.position.y += (-my * 1.0 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    })();
  }
  initThree();

  /* ==========================================================
     GSAP アニメーション
     ========================================================== */
  function initAnimations() {
    if (typeof gsap === "undefined") {
      const loader = $("#loader");
      if (loader) loader.style.display = "none";
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    /* ローディング */
    const fill = $("#loader-fill");
    const pct = $("#loader-pct");
    const progress = { v: 0 };
    gsap.to(progress, {
      v: 100,
      duration: reducedMotion ? 0.2 : 1.4,
      ease: "power2.inOut",
      onUpdate() {
        fill.style.width = progress.v + "%";
        pct.textContent = Math.round(progress.v) + "%";
      },
      onComplete() {
        gsap.to("#loader", {
          opacity: 0,
          duration: 0.5,
          onComplete() { $("#loader").style.display = "none"; }
        });
        heroIntro();
      }
    });

    function heroIntro() {
      if (reducedMotion) return;
      const tl = gsap.timeline();
      tl.from(".hero-kicker", { y: 24, opacity: 0, duration: 0.5, ease: "power3.out" })
        .from(".hero-title", { scale: 0.6, opacity: 0, duration: 0.7, ease: "back.out(1.6)" }, "-=0.2")
        .from(".hero-sub", { y: 20, opacity: 0, duration: 0.5 }, "-=0.3")
        .from(".hero-jp", { y: 20, opacity: 0, duration: 0.5 }, "-=0.3")
        // ボタンを個別に動かすと、一方だけが上下にずれた状態になるため親ごと動かす
        .from(".hero-actions", { y: 24, opacity: 0, duration: 0.5, clearProps: "transform" }, "-=0.2")
        .from(".hero-hint", { opacity: 0, duration: 0.5 }, "-=0.2")
        .from(".scroll-hint", { opacity: 0, duration: 0.5 }, "-=0.1");
    }

    /* スクロール出現 */
    if (!reducedMotion) {
      $$(".stage-head").forEach((el) => {
        gsap.from(el, {
          y: 40, opacity: 0, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" }
        });
      });
      $$(".card").forEach((el, i) => {
        gsap.from(el, {
          y: 56, opacity: 0, duration: 0.6, ease: "power3.out",
          delay: (i % 3) * 0.08,
          scrollTrigger: { trigger: el, start: "top 92%" }
        });
      });
      $$(".player-card, .skills").forEach((el) => {
        gsap.from(el, {
          y: 40, opacity: 0, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" }
        });
      });
    }

    /* スキルバー */
    $$(".stat-fill").forEach((bar) => {
      const level = parseFloat(bar.getAttribute("data-level")) || 0;
      gsap.to(bar, {
        width: level + "%",
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: bar, start: "top 92%" }
      });
    });
  }
  initAnimations();
})();
