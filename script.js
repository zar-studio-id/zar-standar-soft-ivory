(function () {
  const cfg = window.ZAR_CONFIG;
  if (!cfg) return;

  const $ = (id) => document.getElementById(id);
  const toastEl = $("toast");
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }
  function copyText(val) {
    if (!val) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(() => showToast("Berhasil disalin")).catch(() => fallbackCopy(val));
    } else fallbackCopy(val);
  }
  function fallbackCopy(val) {
    const ta = document.createElement("textarea");
    ta.value = val;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast("Berhasil disalin");
  }

  // Nama tamu dari URL ?to=
  const params = new URLSearchParams(window.location.search);
  const rawTo = params.get("to") || params.get("nama") || "";
  if (rawTo) $("guestName").textContent = rawTo.replace(/\+/g, " ");

  // Mode Tanpa Foto
  if (cfg.noPhotoMode) document.body.classList.add("no-photo");

  // Background & Layer Botanikal 2.5D
  if (cfg.backgroundUrl) {
    $("coverBg").style.backgroundImage = `url('${cfg.backgroundUrl}')`;
    $("heroBg").style.backgroundImage = `url('${cfg.backgroundUrl}')`;
  }
  if (cfg.layerLeafUrl) {
    ["layerCoverTr", "layerCoverBl", "layerHeroTr", "layerHeroBl", "layerProfileTr", "layerClosingBl"].forEach((id) => {
      const el = $(id);
      if (el) el.src = cfg.layerLeafUrl;
    });
  }

  // Data Acara Aqiqah
  const m = cfg.eventMeta;
  $("coverType").textContent = m.eventType;
  $("heroType").textContent = m.eventType;
  $("coverName").textContent = m.babyNick;
  $("heroName").textContent = m.babyNick;
  $("babyFullName").textContent = m.babyFullName;
  $("coverDate").textContent = m.dateDisplay;
  $("heroDate").textContent = m.fullDateDisplay;
  $("cdDate").textContent = m.fullDateDisplay;
  $("heroParents").textContent = `${m.babyOrder} ${m.parents}`;
  $("babyOrder").textContent = m.babyOrder;
  $("parentsLine").textContent = m.parents;
  $("closingParents").textContent = m.parents;

  if (!cfg.noPhotoMode) {
    if (m.babyPhoto) {
      $("babyPhotoHero").src = m.babyPhoto;
      $("babyPhotoProfile").src = m.babyPhoto;
    }
    if (m.countdownPhoto) $("countdownBgImg").src = m.countdownPhoto;
  }

  // Ayat Arab Resmi (disembunyikan otomatis bila arabic: "")
  const arEl = $("quoteArabic");
  if (arEl) {
    if (cfg.quote.arabic) {
      arEl.textContent = cfg.quote.arabic;
      arEl.style.display = "";
    } else {
      arEl.style.display = "none";
    }
  }
  $("quoteText").textContent = cfg.quote.text;
  $("quoteSource").textContent = cfg.quote.source;
  $("brandIg").href = cfg.brand.instagram;

  // Countdown + Google Calendar
  const target = new Date(m.targetDateISO);
  if (!isNaN(target.getTime())) {
    const startUTC = target.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const endUTC = new Date(target.getTime() + 3 * 3600 * 1000).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    $("calBtn").href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(m.eventType + " " + m.babyNick)}&dates=${startUTC}/${endUTC}`;

    const tick = () => {
      const diff = Math.max(0, target.getTime() - Date.now());
      $("cdD").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
      $("cdH").textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
      $("cdM").textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
      $("cdS").textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
    };
    tick();
    setInterval(tick, 1000);
  }

  // Acara
  $("eventsList").innerHTML = (cfg.events || []).map((ev, i) => `
    <div class="ev-card anim reveal-up" data-delay="${i * 140}ms">
      <h3>${ev.title}</h3>
      <p class="ev-day">${ev.day}</p>
      <p class="ev-num">${ev.dateNum}</p>
      <p class="ev-my">${ev.monthYear}</p>
      <p class="ev-time">${ev.time}</p>
      <p class="ev-venue">${ev.venue}</p>
      <p class="ev-addr">${ev.address}</p>
      <a class="btn-outline" href="${ev.mapUrl}" target="_blank" rel="noopener noreferrer">Petunjuk Lokasi</a>
    </div>
  `).join("");

  // Galeri Polaroid Strip + Lightbox
  if (!cfg.noPhotoMode && Array.isArray(cfg.gallery)) {
    $("galleryGrid").innerHTML = cfg.gallery.map((g, idx) => `
      <figure class="pol-card anim reveal-up" data-idx="${idx}" data-delay="${(idx % 2) * 140}ms">
        <img src="${g.src}" alt="${g.caption || `Foto ${idx + 1}`}" loading="lazy" />
        <figcaption class="pol-cap">${g.caption || ""}</figcaption>
      </figure>
    `).join("");

    const lb = $("lb");
    const lbImg = $("lbImg");
    $("galleryGrid").querySelectorAll(".pol-card").forEach((card) => {
      card.addEventListener("click", () => {
        lbImg.src = cfg.gallery[Number(card.dataset.idx)].src;
        lb.classList.add("open");
      });
    });
    $("lbClose").addEventListener("click", () => lb.classList.remove("open"));
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.remove("open"); });
  }

  // Amplop Digital & Kirim Kado (HANYA nama penerima + alamat, tanpa nomor WA klien)
  const giftDrawer = $("giftDrawer");
  const giftToggle = $("giftToggle");
  const bankHtml = (cfg.gifts || []).map((g) => `
    <div class="gift-card">
      <div class="gc-top">
        <strong>${g.bank}</strong>
        <button class="copy-btn" type="button" data-copy="${g.number}">Salin</button>
      </div>
      <p class="acc-num">${g.number}</p>
      <p class="acc-own">a.n. ${g.owner}</p>
    </div>
  `).join("");
  const physHtml = cfg.physicalGift ? `
    <div class="gift-card">
      <div class="gc-top">
        <strong>Kirim Kado</strong>
        <button class="copy-btn" type="button" data-copy="${cfg.physicalGift.address}">Salin</button>
      </div>
      <p class="acc-own"><strong>${cfg.physicalGift.recipient}</strong></p>
      <p class="acc-own">${cfg.physicalGift.address}</p>
    </div>
  ` : "";
  giftDrawer.innerHTML = bankHtml + physHtml;
  giftToggle.addEventListener("click", () => {
    const open = giftDrawer.classList.toggle("open");
    giftToggle.textContent = open ? "Tutup Rekening" : "Lihat Rekening";
  });
  giftDrawer.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-copy]");
    if (btn) copyText(btn.dataset.copy);
  });

  // Audio MP3 Otomatis — deteksi file .mp3 apa saja di assets/ (nama bebas & nama repo bebas!)
  const audio = $("bgAudio");
  const musicBtn = $("musicBtn");
  const bottomNav = $("bottomNav");
  let playing = false;
  let wantPlay = false;
  let readySrc = "";

  audio.loop = true;
  audio.volume = 1;
  audio.muted = false;

  function detectGitHubRepo() {
    if (cfg.audioRepo && cfg.audioRepo.trim()) return cfg.audioRepo.trim();
    const host = window.location.hostname || "";
    const parts = (window.location.pathname || "").split("/").filter(Boolean);
    if (host.endsWith(".github.io") && parts.length >= 1) {
      return `${host.replace(".github.io", "")}/${parts[0]}`;
    }
    return "";
  }

  function applyAudioSrc(src) {
    if (!src) return "";
    readySrc = src;
    if (!audio.src || audio.getAttribute("src") !== src) {
      audio.src = src;
      audio.load();
    }
    return readySrc;
  }

  (function preloadCachedMp3() {
    if (cfg.audioUrl && cfg.audioUrl.trim()) {
      applyAudioSrc(cfg.audioUrl.trim());
      return;
    }
    const repo = detectGitHubRepo();
    if (!repo) return;
    try {
      const cached = JSON.parse(sessionStorage.getItem(`zar_mp3_${repo}`) || "null");
      if (cached && cached.src && (Date.now() - cached.ts) < 10 * 60 * 1000) {
        applyAudioSrc(cached.src);
      }
    } catch (_) {}
  })();

  let resolvingPromise = null;
  function resolveAnyMp3() {
    if (readySrc) return Promise.resolve(readySrc);
    if (resolvingPromise) return resolvingPromise;
    if (cfg.audioUrl && cfg.audioUrl.trim()) {
      return Promise.resolve(applyAudioSrc(cfg.audioUrl.trim()));
    }
    const repo = detectGitHubRepo();
    if (!repo) return Promise.resolve("");

    resolvingPromise = fetch(`https://api.github.com/repos/${repo}/contents/assets`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : []))
      .then((files) => {
        if (!Array.isArray(files)) return "";
        const mp3 = files.find((f) => f && f.type === "file" && /\.mp3$/i.test(f.name));
        if (!mp3) return "";
        const found = `assets/${encodeURIComponent(mp3.name)}`;
        try { sessionStorage.setItem(`zar_mp3_${repo}`, JSON.stringify({ src: found, ts: Date.now() })); } catch (_) {}
        return applyAudioSrc(found);
      })
      .catch(() => "")
      .finally(() => { resolvingPromise = null; });
    return resolvingPromise;
  }

  resolveAnyMp3();

  function attemptPlayNow() {
    audio.muted = false;
    audio.volume = 1;
    const p = audio.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        playing = true;
        musicBtn.classList.add("playing");
        musicBtn.textContent = "♪";
      }).catch((err) => {
        playing = false;
        musicBtn.classList.remove("playing");
        musicBtn.textContent = "✕";
        if (err && err.name === "NotAllowedError") {
          showToast("Ketuk tombol ♪ untuk memutar musik");
        } else {
          showToast("Gagal memutar file .mp3");
        }
      });
    }
  }

  function playMusic() {
    wantPlay = true;
    if (readySrc) {
      attemptPlayNow();
      return;
    }
    resolveAnyMp3().then((src) => {
      if (!src) {
        playing = false;
        musicBtn.classList.remove("playing");
        musicBtn.textContent = "✕";
        showToast("Belum ada file .mp3 di folder assets/");
        return;
      }
      if (wantPlay) attemptPlayNow();
    });
  }

  audio.addEventListener("error", () => {
    const oldSrc = readySrc;
    readySrc = "";
    try {
      const repo = detectGitHubRepo();
      if (repo) sessionStorage.removeItem(`zar_mp3_${repo}`);
    } catch (_) {}
    if (wantPlay && oldSrc) {
      resolveAnyMp3().then((src) => {
        if (src && src !== oldSrc && wantPlay) attemptPlayNow();
        else showToast("File .mp3 tidak terbaca di folder assets/");
      });
    }
  });

  musicBtn.addEventListener("click", () => {
    if (playing) {
      wantPlay = false;
      audio.pause();
      playing = false;
      musicBtn.classList.remove("playing");
      musicBtn.textContent = "✕";
    } else {
      playMusic();
    }
  });

  $("openBtn").addEventListener("click", () => {
    $("cover").classList.add("opened");
    $("homeSection").classList.add("hero-zoom-in");
    document.body.classList.remove("locked");
    musicBtn.classList.add("visible");
    bottomNav.classList.add("visible");
    window.scrollTo({ top: 0, behavior: "instant" });
    playMusic();
  });

  // Reveal berulang setiap scroll naik/turun
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        if (en.target.dataset.delay) en.target.style.transitionDelay = en.target.dataset.delay;
        en.target.classList.add("in");
      } else {
        if (en.target.dataset.delay) en.target.style.transitionDelay = "0ms";
        en.target.classList.remove("in");
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".anim").forEach((el) => io.observe(el));

  // Highlight tab aktif bottom nav
  const navLinks = Array.from(bottomNav.querySelectorAll("a"));
  const navSections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const navIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        const id = "#" + en.target.id;
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
  navSections.forEach((sec) => navIO.observe(sec));

  // RSVP Live Google Apps Script (3 Opsi Seragam)
  const STORE = "zar_si_v4_wishes";
  let wishes = [];
  try {
    const s = JSON.parse(localStorage.getItem(STORE) || "null");
    wishes = Array.isArray(s) && s.length ? s : [...(cfg.initialWishes || [])];
  } catch { wishes = [...(cfg.initialWishes || [])]; }
  const esc = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  function renderWishes() {
    let ok = 0, maybe = 0, no = 0;
    wishes.forEach((w) => {
      if (w.attendance === "Hadir") ok++;
      else if (w.attendance === "Belum Pasti") maybe++;
      else no++;
    });
    $("cHadir").textContent = ok;
    $("cRagu").textContent = maybe;
    $("cTidak").textContent = no;
    $("wishList").innerHTML = wishes.map((w) => `
      <div class="wish-card">
        <div class="w-head">
          <strong>${esc(w.name)}</strong>
          <span class="w-badge">${esc(w.attendance)}</span>
        </div>
        <p class="w-msg">${esc(w.message)}</p>
        <p class="w-time">${esc(w.time || "Baru saja")}</p>
      </div>
    `).join("");
  }
  renderWishes();

  const themeName = (cfg.brand && cfg.brand.theme) || "Soft Ivory";
  const clientKey = cfg.clientId || themeName;
  const endpoint = cfg.rsvpEndpoint;

  function loadRemoteWishes() {
    if (!endpoint) return;
    fetch(endpoint)
      .then((r) => r.json())
      .then((rows) => {
        if (!Array.isArray(rows)) return;
        const remote = rows
          .filter((row) => (!row.Klien || row.Klien === clientKey) || (row.Tema === themeName && !row.Klien))
          .reverse()
          .map((row) => ({
            name: row.Nama || "Pengunjung",
            attendance: row.Kehadiran || "Hadir",
            message: row.Ucapan || "",
            time: row.Timestamp || "Live"
          }))
          .filter((x) => x.message);
        if (remote.length) {
          wishes = [...remote, ...(cfg.initialWishes || [])];
          renderWishes();
        }
      })
      .catch(() => {});
  }
  loadRemoteWishes();

  $("rsvpForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("wName").value.trim();
    const attendance = $("wAtt").value;
    const message = $("wMsg").value.trim();
    if (!name || !message) return;

    const btn = $("wSubmit");
    btn.disabled = true;
    btn.textContent = "Mengirim...";

    const nowStr = new Date().toLocaleString("id-ID");
    const item = { name, attendance, message, time: "Baru saja" };
    if (endpoint) {
      try {
        const row = { Timestamp: nowStr, Tema: themeName, Klien: clientKey, Nama: name, Kehadiran: attendance, Ucapan: message };
        const isAppsScript = endpoint.includes("script.google.com");
        await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": isAppsScript ? "text/plain;charset=utf-8" : "application/json" },
          body: JSON.stringify({ data: [row] })
        });
      } catch {}
    }

    wishes.unshift(item);
    try { localStorage.setItem(STORE, JSON.stringify(wishes.slice(0, 50))); } catch {}
    renderWishes();
    e.target.reset();
    btn.disabled = false;
    btn.textContent = "Kirim Ucapan";
    showToast("Terima kasih! Ucapan Anda tampil untuk semua pengunjung.");
  });
})();