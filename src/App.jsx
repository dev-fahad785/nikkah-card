import React from "react";
import { useEffect, useMemo } from "react";
import originalHtml from "../nikkah-invitation (1).html?raw";

const styleMatch = originalHtml.match(/<style>([\s\S]*?)<\/style>/);
const bodyMatch = originalHtml.match(/<body[^>]*>([\s\S]*?)<script>/);

function runInvitationInteractions() {
  const CONFIG = {
    groom: "Fahad Gul",
    bride: "Nimra Dewan",
    eventDate: "2027-01-15T17:00:00",
    venueName: "Emerald Gardens Banquet Hall",
    venueAddress: "123 Gulberg Boulevard, Gulberg III, Lahore, Punjab, Pakistan",
  };

  function safeDecode(value) {
    try {
      return decodeURIComponent(value);
    } catch {
      return value;
    }
  }

  function toTitleName(raw) {
    return safeDecode(raw)
      .trim()
      .split(/[-_\s]+/)
      .filter(Boolean)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  }

  function getGuestName() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get("name") || params.get("guest");
    if (fromQuery) return toTitleName(fromQuery);
    const seg = window.location.pathname.replace(/\/+$/, "").split("/").pop() || "";
    if (!seg || seg === "index" || /\.html?$/i.test(seg)) return null;
    return toTitleName(seg);
  }

  const cleanups = [];
  const on = (target, event, handler, options) => {
    if (!target) return;
    target.addEventListener(event, handler, options);
    cleanups.push(() => target.removeEventListener(event, handler, options));
  };
  const interval = (handler, ms) => {
    const id = window.setInterval(handler, ms);
    cleanups.push(() => window.clearInterval(id));
    return id;
  };
  const timeout = (handler, ms) => {
    const id = window.setTimeout(handler, ms);
    cleanups.push(() => window.clearTimeout(id));
    return id;
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none)").matches;

  document.body.classList.add("loader-locked");
  on(document.getElementById("openCard"), "click", () => {
    document.getElementById("loader")?.classList.add("hide");
    document.body.classList.remove("loader-locked");
    startMusic();
  });

  const scrollbar = document.getElementById("scrollbar");
  const nav = document.getElementById("mainNav");
  function onScroll() {
    const h = document.documentElement;
    const denominator = h.scrollHeight - h.clientHeight;
    const scrolled = denominator > 0 ? (h.scrollTop / denominator) * 100 : 0;
    if (scrollbar) scrollbar.style.width = `${scrolled}%`;
    nav?.classList.toggle("scrolled", h.scrollTop > 60);
  }
  on(document, "scroll", onScroll, { passive: true });
  onScroll();

  const burger = document.getElementById("burgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  on(burger, "click", () => mobileMenu?.classList.toggle("open"));
  mobileMenu?.querySelectorAll("a").forEach((a) => {
    on(a, "click", () => mobileMenu.classList.remove("open"));
  });

  const navLinks = document.querySelectorAll("[data-nav]");
  const spySections = ["story", "invitation", "details", "venue", "gallery", "rsvp"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${e.target.id}`));
        }
      });
    },
    { rootMargin: "-45% 0px -45% 0px" },
  );
  spySections.forEach((s) => spyObserver.observe(s));
  cleanups.push(() => spyObserver.disconnect());

  document.body.classList.add("has-mobilebar");
  function syncMobileBarPadding() {
    const isDesktop = window.matchMedia("(min-width:920px)").matches;
    document.body.classList.toggle("has-mobilebar", !isDesktop);
  }
  syncMobileBarPadding();
  on(window, "resize", syncMobileBarPadding);

  const revealEls = document.querySelectorAll("[data-r]");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  revealEls.forEach((el) => io.observe(el));
  cleanups.push(() => io.disconnect());

  const heroNames = document.getElementById("heroNames");
  function buildChars(text, delayStart) {
    let html = "";
    let delay = delayStart;
    for (const ch of text) {
      html += `<span class="char" style="animation-delay:${delay}s">${ch === " " ? "&nbsp;" : ch}</span>`;
      delay += 0.035;
    }
    return { html, next: delay };
  }
  if (heroNames) {
    const g = buildChars(CONFIG.groom, 0.1);
    const b = buildChars(CONFIG.bride, g.next + 0.35);
    heroNames.innerHTML = `${g.html}<span class="amp cormorant">&amp;</span>${b.html}`;
  }

  const guestName = getGuestName();
  if (guestName) {
    const bar = document.getElementById("greetingBar");
    if (bar) {
      bar.textContent = `Dear ${guestName}, you are cordially invited to our Nikkah Ceremony.`;
      timeout(() => bar.classList.add("show"), 2700);
      timeout(() => bar.classList.remove("show"), 8200);
    }
    const loaderGuest = document.getElementById("loaderGuest");
    if (loaderGuest) {
      loaderGuest.textContent = `Dear ${guestName}`;
      loaderGuest.hidden = false;
    }
    const heroGuest = document.getElementById("heroGuest");
    if (heroGuest) {
      heroGuest.querySelector(".gn").textContent = guestName;
      heroGuest.hidden = false;
    }
    const heroSub = document.querySelector(".hero-sub");
    if (heroSub) heroSub.textContent = "You are cordially invited to their Nikkah Ceremony";
    const inviteQuote = document.querySelector(".invite-quote");
    if (inviteQuote) inviteQuote.innerHTML = `"Dear ${guestName}, we request the honour of your presence as we begin a new chapter in our lives through the sacred bond of Nikkah."`;
  }

  const target = new Date(CONFIG.eventDate).getTime();
  function renderCountdown(container, big) {
    if (!container) return;
    container.innerHTML = "";
    ["Days", "Hours", "Minutes", "Seconds"].forEach((label) => {
      const cell = document.createElement("div");
      cell.className = big ? "cd-cell-lg" : "cd-cell";
      cell.innerHTML = `<div class="cd-inner"><div class="${big ? "cd-num-lg" : "cd-num"}" data-unit="${label}">00</div><div class="cd-label">${label}</div></div>`;
      container.appendChild(cell);
    });
  }
  const cdHero = document.getElementById("cd-hero");
  const cdMain = document.getElementById("cd-main");
  renderCountdown(cdHero, false);
  renderCountdown(cdMain, true);

  function tick() {
    let diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const vals = { Days: d, Hours: h, Minutes: m, Seconds: s };
    [cdHero, cdMain].forEach((container) => {
      container?.querySelectorAll("[data-unit]").forEach((el) => {
        const unit = el.dataset.unit;
        const newVal = String(vals[unit]).padStart(2, "0");
        if (el.textContent !== newVal) {
          el.textContent = newVal;
          if (!reduceMotion) {
            el.classList.remove("flip");
            void el.offsetWidth;
            el.classList.add("flip");
          }
        }
      });
    });
  }
  tick();
  interval(tick, 1000);

  on(document.getElementById("openInvite"), "click", () => {
    document.getElementById("story")?.scrollIntoView({ behavior: "smooth" });
  });

  if (!isTouch && !reduceMotion) {
    document.querySelectorAll(".magnetic").forEach((btn) => {
      on(btn, "mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
      });
      on(btn, "mouseleave", () => {
        btn.style.transform = "translate(0,0)";
      });
    });

    const glow = document.getElementById("cursorGlow");
    let gx = 0;
    let gy = 0;
    let cx = 0;
    let cy = 0;
    let cursorFrame = 0;
    on(window, "mousemove", (e) => {
      gx = e.clientX;
      gy = e.clientY;
      if (glow) glow.style.opacity = "1";
    });
    on(document.querySelector(".hero"), "mouseleave", () => {
      if (glow) glow.style.opacity = "0";
    });
    function loop() {
      cx += (gx - cx) * 0.12;
      cy += (gy - cy) * 0.12;
      if (glow) glow.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`;
      cursorFrame = requestAnimationFrame(loop);
    }
    loop();
    cleanups.push(() => cancelAnimationFrame(cursorFrame));

    document.querySelectorAll(".g-item, .ev-card, .t-card").forEach((card) => {
      on(card, "mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(700px) rotateX(${py * -6}deg) rotateY(${px * 6}deg) translateY(-4px)`;
      });
      on(card, "mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  const canvas = document.getElementById("petals");
  const ctx = canvas?.getContext("2d");
  let W = 0;
  let H = 0;
  let petals = [];
  let petalsFrame = 0;
  function resizeCanvas() {
    if (!canvas) return;
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resizeCanvas();
  on(window, "resize", resizeCanvas);

  function makePetal() {
    return {
      x: Math.random() * W,
      y: -20 - Math.random() * 200,
      r: 5 + Math.random() * 6,
      speed: 0.4 + Math.random() * 0.8,
      drift: Math.random() * 1 - 0.5,
      rot: Math.random() * Math.PI,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      opacity: 0.35 + Math.random() * 0.4,
    };
  }
  if (ctx && !reduceMotion) {
    for (let i = 0; i < 24; i++) petals.push(makePetal());
    function draw() {
      ctx.clearRect(0, 0, W, H);
      petals.forEach((p) => {
        p.y += p.speed;
        p.x += p.drift;
        p.rot += p.rotSpeed;
        if (p.y > H + 20) Object.assign(p, makePetal(), { y: -20 });
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = "#D4AF37";
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      petalsFrame = requestAnimationFrame(draw);
    }
    draw();
    cleanups.push(() => cancelAnimationFrame(petalsFrame));
  }

  const galleryData = [
    { cat: "engagement", label: "Engagement", h: 220 },
    { cat: "engagement", label: "Ring Exchange", h: 280 },
    { cat: "family", label: "Family Gathering", h: 250 },
    { cat: "family", label: "Blessings", h: 200 },
    { cat: "prewedding", label: "Pre-Wedding", h: 300 },
    { cat: "prewedding", label: "Golden Hour", h: 230 },
    { cat: "memories", label: "Laughter", h: 210 },
    { cat: "memories", label: "Together", h: 260 },
    { cat: "engagement", label: "The Proposal", h: 240 },
    { cat: "memories", label: "Tea & Talks", h: 220 },
  ];
  const masonry = document.getElementById("masonry");
  const lightbox = document.getElementById("lightbox");
  const lbContent = document.getElementById("lbContent");
  function openLightbox(label) {
    if (lbContent) lbContent.innerHTML = `<span style="font-size:.85rem;letter-spacing:1px;opacity:.8;">${label}</span>`;
    lightbox?.classList.add("open");
  }
  function paintGallery(filter) {
    if (!masonry) return;
    masonry.innerHTML = "";
    galleryData
      .filter((g) => filter === "all" || g.cat === filter)
      .forEach((g) => {
        const item = document.createElement("div");
        item.className = "g-item reveal";
        item.dataset.r = "";
        item.innerHTML = `
          <div class="g-ph" style="height:${g.h}px;">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 21v-7a2 2 0 012-2h12a2 2 0 012 2v7M4 21h16M9 12V4a1 1 0 011-1h4a1 1 0 011 1v8"/></svg>
            <span style="font-size:.7rem;letter-spacing:1px;opacity:.75;">${g.label}</span>
          </div>
          <div class="g-overlay">${g.label}</div>`;
        on(item, "click", () => openLightbox(g.label));
        masonry.appendChild(item);
        io.observe(item);
        requestAnimationFrame(() => item.classList.add("in"));
        if (!isTouch && !reduceMotion) {
          on(item, "mousemove", (e) => {
            const r = item.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            item.style.transform = `perspective(700px) rotateX(${py * -6}deg) rotateY(${px * 6}deg)`;
          });
          on(item, "mouseleave", () => {
            item.style.transform = "";
          });
        }
      });
  }
  paintGallery("all");
  document.querySelectorAll(".g-filter").forEach((btn) => {
    on(btn, "click", () => {
      document.querySelectorAll(".g-filter").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      paintGallery(btn.dataset.f);
    });
  });
  on(document.getElementById("lbClose"), "click", () => lightbox?.classList.remove("open"));
  on(lightbox, "click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("open");
  });

  const wishGrid = document.getElementById("wishGrid");
  let wishes = [
    { name: "Uncle Bilal", msg: "May Allah bless this union with love, mercy and endless barakah. Congratulations to you both!" },
    { name: "Zainab", msg: "So happy for you two! Wishing you a lifetime of laughter and tranquility, insha'Allah." },
  ];
  function paintWishes() {
    if (!wishGrid) return;
    wishGrid.innerHTML = "";
    wishes.forEach((w) => {
      const card = document.createElement("div");
      card.className = "wish-card reveal";
      card.dataset.r = "";
      card.innerHTML = `<div class="wish-name">${w.name}</div><div class="wish-msg">${w.msg}</div>`;
      wishGrid.appendChild(card);
      io.observe(card);
      requestAnimationFrame(() => card.classList.add("in"));
    });
  }
  paintWishes();
  on(document.getElementById("wishForm"), "submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("wishName")?.value.trim();
    const msg = document.getElementById("wishMsg")?.value.trim();
    if (!name || !msg) return;
    wishes.unshift({ name, msg });
    paintWishes();
    e.target.reset();
  });

  function fireConfetti() {
    const colors = ["#D4AF37", "#0F5132", "#F7E7CE"];
    for (let i = 0; i < 60; i++) {
      const el = document.createElement("div");
      const size = 6 + Math.random() * 6;
      el.style.cssText = `position:fixed;top:-20px;left:${Math.random() * 100}vw;width:${size}px;height:${size}px;background:${colors[Math.floor(Math.random() * colors.length)]};z-index:9998;border-radius:${Math.random() > 0.5 ? "50%" : "2px"};pointer-events:none;`;
      document.body.appendChild(el);
      const fall = el.animate(
        [
          { transform: "translateY(0) rotate(0deg)", opacity: 1 },
          { transform: `translateY(${window.innerHeight + 40}px) rotate(${360 + Math.random() * 360}deg)`, opacity: 0 },
        ],
        { duration: 2600 + Math.random() * 1600, easing: "cubic-bezier(.2,.6,.4,1)" },
      );
      fall.onfinish = () => el.remove();
    }
  }
  const rsvpForm = document.getElementById("rsvpForm");
  on(rsvpForm, "submit", (e) => {
    e.preventDefault();
    e.target.style.display = "none";
    const success = document.getElementById("rsvp-success");
    if (success) success.style.display = "block";
    fireConfetti();
  });
  on(document.getElementById("declineBtn"), "click", () => {
    const attendSelect = document.getElementById("attendSelect");
    if (attendSelect) attendSelect.value = "no";
    rsvpForm?.requestSubmit();
  });

  const quotes = [
    {
      text: "And among His signs is that He created for you mates from among yourselves, that you may find tranquility in them, and He placed between you affection and mercy.",
      src: "Qur'an 30:21",
    },
    { text: "The best of you are those who are best to their wives, and I am the best among you to my wives.", src: "Prophet Muhammad ﷺ" },
    { text: "They are a garment for you and you are a garment for them.", src: "Qur'an 2:187" },
  ];
  const quoteWrap = document.getElementById("quoteWrap");
  let qIndex = 0;
  if (quoteWrap) {
    quoteWrap.innerHTML = "";
    quotes.forEach((q, i) => {
      const div = document.createElement("div");
      div.className = `quote-item${i === 0 ? " active" : ""}`;
      div.innerHTML = `<p class="quote-text">"${q.text}"</p><p class="quote-src">${q.src}</p>`;
      quoteWrap.appendChild(div);
    });
    const dotsWrap = document.createElement("div");
    dotsWrap.className = "quote-dots";
    quotes.forEach((_, i) => {
      const d = document.createElement("span");
      d.className = `qd${i === 0 ? " active" : ""}`;
      dotsWrap.appendChild(d);
    });
    quoteWrap.parentElement.appendChild(dotsWrap);
    cleanups.push(() => dotsWrap.remove());
    interval(() => {
      const items = quoteWrap.querySelectorAll(".quote-item");
      const dots = dotsWrap.querySelectorAll(".qd");
      items[qIndex]?.classList.remove("active");
      dots[qIndex]?.classList.remove("active");
      qIndex = (qIndex + 1) % quotes.length;
      items[qIndex]?.classList.add("active");
      dots[qIndex]?.classList.add("active");
    }, 5500);
  }

  on(document.getElementById("calendarBtn"), "click", () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      `SUMMARY:${CONFIG.groom} & ${CONFIG.bride} - Nikkah Ceremony`,
      "DTSTART:20270115T170000",
      "DTEND:20270115T230000",
      `LOCATION:${CONFIG.venueAddress}`,
      "DESCRIPTION:Together with our families, we invite you to celebrate our Nikkah.",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\n");
    const blob = new Blob([ics], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Nikkah-Ceremony.ics";
    a.click();
    URL.revokeObjectURL(url);
  });

  on(document.getElementById("shareBtn"), "click", async () => {
    const shareData = {
      title: `${CONFIG.groom} & ${CONFIG.bride}'s Nikkah`,
      text: "Together with our families, we invite you to celebrate our Nikkah.",
      url: window.location.href,
    };
    try {
      if (navigator.share) await navigator.share(shareData);
      else {
        await navigator.clipboard.writeText(shareData.url);
        alert("Invitation link copied to clipboard!");
      }
    } catch {
      /* user cancelled share */
    }
  });

  let playing = false;
  const musicToggle = document.getElementById("musicToggle");
  const audio = new Audio("/audio.mp3");
  audio.loop = true;
  audio.preload = "auto";

  function setMusicButton(active) {
    if (musicToggle) musicToggle.style.opacity = active ? "1" : ".7";
  }

  async function startMusic() {
    try {
      await audio.play();
      playing = true;
      setMusicButton(true);
      return true;
    } catch {
      playing = false;
      setMusicButton(false);
      return false;
    }
  }

  function stopMusic() {
    audio.pause();
    playing = false;
    setMusicButton(false);
  }

  on(musicToggle, "click", () => {
    if (playing) stopMusic();
    else startMusic();
  });

  on(document.getElementById("themeToggle"), "click", () => {
    const html = document.documentElement;
    html.dataset.theme = html.dataset.theme === "dark" ? "light" : "dark";
  });

  return () => {
    cleanups.reverse().forEach((cleanup) => cleanup());
    document.body.classList.remove("has-mobilebar");
  };
}

export default function App() {
  const originalParts = useMemo(
    () => ({
      css: styleMatch?.[1] ?? "",
      body: bodyMatch?.[1] ?? "",
    }),
    [],
  );

  useEffect(() => {
    document.title = "Fahad & Nimra - Our Nikkah";
    return runInvitationInteractions();
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: originalParts.css }} />
      <div dangerouslySetInnerHTML={{ __html: originalParts.body }} />
    </>
  );
}
