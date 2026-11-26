import { useState, useRef, useEffect } from "react";
import "./App.css";

import evaPhoto from "./assets/eva.jpg";
import myPhoto from "./assets/me.jpg";
import togetherPhoto from "./assets/together.jpg";

/* =========================================================
   FLOATING HEARTS (Continuous Ambient Romantic Atmosphere)
========================================================= */

const AMBIENT_HEARTS = [
  { symbol: "♥", color: "rgba(244, 114, 182, 0.75)" },
  { symbol: "💕", color: "rgba(251, 113, 133, 0.85)" },
  { symbol: "💖", color: "rgba(244, 63, 94, 0.75)" },
  { symbol: "💗", color: "rgba(236, 72, 153, 0.8)" },
  { symbol: "🌸", color: "rgba(253, 164, 175, 0.85)" },
  { symbol: "✨", color: "rgba(251, 191, 36, 0.85)" },
  { symbol: "♡", color: "rgba(225, 29, 72, 0.7)" },
];

function FloatingHearts() {
  const [hearts] = useState(() =>
    Array.from({ length: 40 }, (_, i) => {
      const item = AMBIENT_HEARTS[i % AMBIENT_HEARTS.length];
      return {
        id: i,
        symbol: item.symbol,
        color: item.color,
        left: `${(i * 2.6 + (i * 7) % 11) % 96}%`,
        // Negative delay so hearts are already flowing across the screen from second 0!
        delay: `${-1 * ((i * 1.6) % 11)}s`,
        duration: `${7.5 + ((i * 1.3) % 6)}s`,
        size: `${10 + ((i * 5) % 10)}px`,
        drift: `${-40 + ((i * 23) % 80)}px`,
      };
    })
  );

  return (
    <div className="floating-hearts" aria-hidden="true">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="floating-heart"
          style={{
            "--left": h.left,
            "--delay": h.delay,
            "--duration": h.duration,
            "--size": h.size,
            "--drift": h.drift,
            color: h.color,
          }}
        >
          {h.symbol}
        </span>
      ))}
    </div>
  );
}

/* =========================================================
   INTERACTIVE HEART BURSTS (On Tap / Click Anywhere)
========================================================= */

function InteractiveHeartBursts() {
  const [bursts, setBursts] = useState([]);

  useEffect(() => {
    const handlePointerDown = (e) => {
      // Don't burst on file inputs or text inputs
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;

      const x = e.clientX ?? (e.touches && e.touches[0]?.clientX);
      const y = e.clientY ?? (e.touches && e.touches[0]?.clientY);
      if (x === undefined || y === undefined) return;

      const symbols = ["♥", "💕", "💖", "✨", "💗", "🌸", "♡"];
      const newBurst = {
        id: Date.now() + Math.random(),
        x,
        y,
        particles: Array.from({ length: 8 }, (_, i) => {
          const angle = (Math.PI * 2 * i) / 8 + (Math.random() * 0.5 - 0.25);
          const speed = 40 + Math.random() * 55;
          return {
            symbol: symbols[Math.floor(Math.random() * symbols.length)],
            dx: Math.cos(angle) * speed,
            dy: Math.sin(angle) * speed - 35,
            size: 14 + Math.random() * 12,
            rot: Math.random() * 60 - 30,
          };
        }),
      };

      setBursts((prev) => [...prev.slice(-5), newBurst]);
    };

    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return (
    <div className="interactive-heart-bursts" aria-hidden="true">
      {bursts.map((b) => (
        <div key={b.id} className="click-burst" style={{ left: b.x, top: b.y }}>
          {b.particles.map((p, idx) => (
            <span
              key={idx}
              className="burst-particle"
              style={{
                "--dx": `${p.dx}px`,
                "--dy": `${p.dy}px`,
                "--rot": `${p.rot}deg`,
                fontSize: `${p.size}px`,
              }}
            >
              {p.symbol}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   PAGE TRANSITION (Cinematic Love Portal)
========================================================= */

function PageTransition({ active, title = "A moment of love... 💗" }) {
  const hearts = Array.from({ length: 36 });

  if (!active) return null;

  return (
    <div className="page-transition">
      {/* Ripple Rings */}
      <div className="transition-ripple-ring ring-1"></div>
      <div className="transition-ripple-ring ring-2"></div>
      <div className="transition-ripple-ring ring-3"></div>

      {/* Center Heart & Text */}
      <div className="transition-center-container">
        <div className="transition-center-heart-glow"></div>
        <div className="transition-center-heart">💖</div>
        <p className="transition-text">{title}</p>
      </div>

      {/* Particle Swirl */}
      <div className="transition-hearts">
        {hearts.map((_, i) => {
          const angle = (360 / hearts.length) * i;
          const distance = 180 + ((i * 37) % 320);
          const x = Math.cos((angle * Math.PI) / 180) * distance;
          const y = Math.sin((angle * Math.PI) / 180) * distance;
          const size = 14 + ((i * 7) % 22);
          const delay = (i % 8) * 0.025;
          const symbols = ["♥", "💕", "✨", "🌸", "💗", "♡"];
          const symbol = symbols[i % symbols.length];

          return (
            <span
              key={i}
              className="transition-heart"
              style={{
                "--tx": `${x}px`,
                "--ty": `${y}px`,
                "--tsize": `${size}px`,
                "--tdelay": `${delay}s`,
              }}
            >
              {symbol}
            </span>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   SOUND SYNTHESIZER (Sparkle & Chime Feedback)
========================================================= */

function playSparkleSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const freqs = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.07);
      gain.gain.setValueAtTime(0.06, now + idx * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.07);
      osc.stop(now + idx * 0.07 + 0.4);
    });
  } catch {
    // Ignore audio context error
  }
}

/* =========================================================
   SPARKLE CURSOR TRAIL (Fairy Dust Effect)
========================================================= */

function SparkleCursorTrail() {
  const [particles, setParticles] = useState([]);
  const lastPos = useRef({ x: 0, y: 0, time: 0 });

  useEffect(() => {
    const handlePointerMove = (e) => {
      const now = Date.now();
      if (now - lastPos.current.time < 35) return;
      lastPos.current.time = now;

      const x = e.clientX ?? (e.touches && e.touches[0]?.clientX);
      const y = e.clientY ?? (e.touches && e.touches[0]?.clientY);
      if (x === undefined || y === undefined) return;

      const symbols = ["✨", "✦", "🌸", "💕", "⭐", "⋆"];
      const newParticle = {
        id: Math.random(),
        x: x + (Math.random() * 14 - 7),
        y: y + (Math.random() * 14 - 7),
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
        size: 11 + Math.random() * 11,
        driftX: Math.random() * 20 - 10,
      };

      setParticles((prev) => [...prev.slice(-14), newParticle]);
    };

    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <div className="sparkle-cursor-trail" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="trail-sparkle"
          style={{
            left: p.x,
            top: p.y,
            fontSize: `${p.size}px`,
            "--drift-x": `${p.driftX}px`,
          }}
        >
          {p.symbol}
        </span>
      ))}
    </div>
  );
}

/* =========================================================
   INTERACTIVE BIRTHDAY CAKE (Tap to Blow Candles)
========================================================= */

function InteractiveBirthdayCake() {
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [confetti, setConfetti] = useState([]);

  const blowCandles = () => {
    if (candlesBlown) {
      setCandlesBlown(false);
      setConfetti([]);
      return;
    }

    setCandlesBlown(true);
    playSparkleSound();

    const colors = ["#ff6b95", "#ffb6c1", "#ffd700", "#ff69b4", "#f43f5e", "#a78bfa", "#38bdf8"];
    const pieces = Array.from({ length: 45 }, (_, i) => ({
      id: i,
      x: (Math.random() * 90 - 45) * 8,
      y: -(80 + Math.random() * 180),
      color: colors[i % colors.length],
      size: 6 + Math.random() * 8,
      rot: Math.random() * 360,
      delay: (i % 8) * 0.02,
    }));
    setConfetti(pieces);
  };

  return (
    <div className="cake-interactive-box">
      <div className="cake-card">
        {candlesBlown && (
          <div className="cake-confetti-container" aria-hidden="true">
            {confetti.map((c) => (
              <span
                key={c.id}
                className="cake-confetti-piece"
                style={{
                  "--cx": `${c.x}px`,
                  "--cy": `${c.y}px`,
                  "--crot": `${c.rot}deg`,
                  "--delay": `${c.delay}s`,
                  backgroundColor: c.color,
                  width: `${c.size}px`,
                  height: `${c.size * 1.4}px`,
                }}
              />
            ))}
          </div>
        )}

        <div className="birthday-cake" onClick={blowCandles} role="button" tabIndex={0} title="Tap cake to blow candles!">
          <div className="cake-candles">
            {[0, 1, 2].map((idx) => (
              <div key={idx} className="cake-candle">
                {!candlesBlown ? (
                  <div className="candle-flame">
                    <div className="flame-inner"></div>
                    <div className="flame-glow"></div>
                  </div>
                ) : (
                  <div className="candle-smoke">
                    <span className="smoke-puff">💨</span>
                  </div>
                )}
                <div className="candle-stick"></div>
              </div>
            ))}
          </div>

          <div className="cake-tier tier-top">
            <div className="cake-frosting-drips">
              <span></span><span></span><span></span><span></span><span></span>
            </div>
          </div>
          <div className="cake-tier tier-bottom">
            <div className="cake-strawberries">🍓 🌸 🍓 🌸 🍓</div>
          </div>
          <div className="cake-plate"></div>
        </div>

        <div className="cake-action-area">
          <p className="cake-instruction">
            {!candlesBlown
              ? "Make a wish in your heart… then tap to blow! 🎂✨"
              : "Yaaay! Happy Birthday, My Love! 🥳🎉 May all your dreams come true! 💗"}
          </p>

          <button className="cake-blow-btn" onClick={blowCandles}>
            {!candlesBlown ? "Blow the Candles 🌬️" : "Light Candles Again 🕯️✨"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   5 REASONS WHY YOU'RE SPECIAL (3D Flip Cards)
========================================================= */

const REASONS = [
  {
    icon: "🌸",
    title: "Your Cute Smile",
    frontHint: "Reason #1",
    message: "That one smile of yours can turn any boring or tough day into the happiest one. Never stop smiling! 💗",
  },
  {
    icon: "🥺",
    title: "Your Cute Little Things",
    frontHint: "Reason #2",
    message: "Nobody in this entire world looks as adorably cute as you do when you get angry,that angry snap i will never forget chello😂💗",
  },
  {
    icon: "🌙",
    title: "Our Endless Talks",
    frontHint: "Reason #3",
    message: "Hours fly by like seconds when we talk.I never get tired of hearing your cute voice.Every little thing you share with me makes me feel special.",
  },
  {
    icon: "🫶",
    title: "Your Caring Heart",
    frontHint: "Reason #4",
    message: "You may not realise it, but the little ways you care mean more than words can ever explain.",
  },
  {
    icon: "✨",
    title: "Just Being YOU",
    frontHint: "Reason #5",
    message: "Never change for anything. You are one of a kind, my favorite person, and you're mine and Iam yours forever. 💗",
  },
];

function ReasonsWhyCards() {
  const [flipped, setFlipped] = useState({});

  const toggleFlip = (index) => {
    setFlipped((prev) => ({ ...prev, [index]: !prev[index] }));
    playSparkleSound();
  };

  return (
    <div className="reasons-section">
      <div className="section-subheading">
        <p className="eyebrow">Just between us ✨</p>
        <h3>5 Reasons Why You’re My Favorite 💌</h3>
        <span className="hint-subtitle">Tap each card to flip and read ♡</span>
      </div>

      <div className="reasons-grid">
        {REASONS.map((r, i) => (
          <div
            key={i}
            className={`reason-card-container ${flipped[i] ? "is-flipped" : ""}`}
            onClick={() => toggleFlip(i)}
          >
            <div className="reason-card-inner">
              <div className="reason-card-front">
                <span className="card-hint-badge">{r.frontHint}</span>
                <span className="card-icon">{r.icon}</span>
                <h4>{r.title}</h4>
                <p className="card-tap-label">Tap to reveal 💌</p>
              </div>

              <div className="reason-card-back">
                <span className="card-back-icon">♥</span>
                <p className="reason-message">“{r.message}”</p>
                <span className="card-flip-back">Tap to flip ↩</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   "OPEN WHEN..." VIRTUAL ENVELOPES
========================================================= */

const OPEN_WHEN_LETTERS = [
  {
    id: 1,
    icon: "🥺",
    tag: "Miss Me",
    title: "Open when you miss me",
    content:
      "Close your eyes, take a deep breath, and remember that no matter where I am, you are always on my mind and in my heart. You're never alone, chellomeee! Call or text me right now! 💗",
  },
  {
    id: 2,
    icon: "😔",
    tag: "Feeling Low",
    title: "Open when you're feeling down",
    content:
      "Remember how strong, resilient, and wonderful girl you are. Bad days pass, but my love and support for you will never change ma. Sending you the warmest, tightest hug right now! 🫂✨",
  },
  {
    id: 3,
    icon: "🙈",
    tag: "Angry at Me",
    title: "Open when you're angry at me",
    content:
      "Okay, I surrender! 🙈 Whatever silly thing I did, please forgive me? Your smile is way too precious to waste on anger.I'll buy you chicken rice, okay Deal? Now please forgive me!  😂💗",
  },
  {
    id: 4,
    icon: "🎂",
    tag: "Today!",
    title: "Open on your birthday",
    content:
      "Today is all about celebrating YOU — the kindest, cutest, most special girl. I'm so lucky to have you in my life. Happy Birthday Keerthana! May this year bring endless smiles to your face! En chellooo 🥳💖",
  },
];

function OpenWhenLetters() {
  const [activeLetter, setActiveLetter] = useState(null);

  const openLetter = (letter) => {
    setActiveLetter(letter);
    playSparkleSound();
  };

  return (
    <div className="open-when-container">
      <div className="section-subheading">
        <p className="eyebrow">For whenever you need me 💌</p>
        <h3>“Open When…” Letters</h3>
        <span className="hint-subtitle">Tap any letter whenever you feel this way ♡</span>
      </div>

      <div className="open-when-grid">
        {OPEN_WHEN_LETTERS.map((letter) => (
          <button
            key={letter.id}
            className={`open-when-envelope ${activeLetter?.id === letter.id ? "active" : ""}`}
            onClick={() => openLetter(letter)}
          >
            <div className="envelope-stamp">{letter.icon}</div>
            <div className="envelope-tag-pill">{letter.tag}</div>
            <h4>{letter.title}</h4>
            <span className="envelope-open-text">Read letter ✉️</span>
          </button>
        ))}
      </div>

      {activeLetter && (
        <div className="open-when-modal-backdrop" onClick={() => setActiveLetter(null)}>
          <div className="open-when-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveLetter(null)}>✕</button>
            <div className="modal-letter-header">
              <span className="modal-icon">{activeLetter.icon}</span>
              <h3>{activeLetter.title}</h3>
            </div>
            <div className="modal-letter-body">
              <p>“{activeLetter.content}”</p>
            </div>
            <div className="modal-letter-footer">
              <span>Always here for you — Aravind 🫶</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   BIRTHDAY WISH FORM (Tell Me Your Wish)
========================================================= */

const WISH_RECIPIENT_EMAIL = "aravindhans770@gmail.com";

function BirthdayWishForm() {
  const [wish, setWish] = useState(() => {
    return localStorage.getItem("keerthana_birthday_wish") || "";
  });
  const [submitted, setSubmitted] = useState(() => {
    return !!localStorage.getItem("keerthana_birthday_wish");
  });
  const [isSending, setIsSending] = useState(false);
  const [emailStatus, setEmailStatus] = useState(() => {
    return localStorage.getItem("keerthana_wish_email_status") || "";
  });
  const [lifelongModal, setLifelongModal] = useState(false);
  const [lifelongTriggered, setLifelongTriggered] = useState(false);
  const [shakeInput, setShakeInput] = useState(false);

  const quickIdeas = [
    "🍕 Treat me to my favorite food",
    "✈️ A fun trip together",
    "🎁 A cute surprise gift",
    "🌙 Late night long talks",
    "🥺 Always stay by my side",
    "🎬 Movie date with snacks",
  ];

  const isLifelongWish = (text) => {
    if (!text) return false;
    const clean = text
      .toLowerCase()
      .trim()
      .replace(/['’]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ");

    const directPhrases = [
      "life long",
      "lifelong",
      "life time",
      "lifetime",
      "stay by my side",
      "stay with me",
      "stay forever",
      "stay together",
      "always with me",
      "always be with me",
      "always stay",
      "never leave",
      "dont leave",
      "together forever",
      "forever together",
      "be mine forever",
      "with me forever",
      "kuda irukanum",
      "kuda irukkanum",
      "kooda irukanum",
      "kooda irukkanum",
      "kudave irukanum",
      "koodave irukanum",
      "enkuda irukanum",
      "enkooda irukanum",
      "enkuda iru",
      "enkooda iru",
      "kudave iru",
      "koodave iru",
      "en kudave irupala",
      "enkudave irupala",
      "en koodave irupala",
      "enkoodave irupala",
      "en kudave irupiya",
      "enkudave irupiya",
      "en koodave irupiya",
      "enkoodave irupiya",
      "kudave irupala",
      "koodave irupala",
      "kudave irupiya",
      "koodave irupiya",
      "en kuda irupala",
      "enkuda irupala",
      "en kuda irupiya",
      "enkuda irupiya",
      "en kooda irupala",
      "enkooda irupala",
      "en kooda irupiya",
      "enkooda irupiya",
      "eppovum irukanum",
      "eppavum irukanum",
      "eppovum enkuda",
      "eppavum enkuda",
      "eppovum en kooda",
      "eppavum en kooda",
      "en vitu pogamatala",
      "en vittu pogamatala",
      "en vitu poga matala",
      "en vittu poga matala",
      "enna vitu pogamatala",
      "enna vittu pogamatala",
      "ennai vittu pogamatala",
      "vitu pogamatala",
      "vittu pogamatala",
      "vitu poga matala",
      "vittu poga matala",
      "en vitu pogamatiya",
      "en vittu pogamatiya",
      "vitu pogamatiya",
      "vittu pogamatiya",
      "vittu pogatha",
      "vitu pogatha",
      "en vitu pogatha",
      "enna vitu pogatha",
      "leave pannatha",
      "leave panatha",
      "piriya koodathu",
      "piriya kudathu",
    ];

    for (const phrase of directPhrases) {
      if (clean.includes(phrase)) return true;
    }

    const irupaVariants = "iruk+anum|iruk+a\\b|irup+(?:a+l+a+|i+ya+(?:l+a+)?|e+ya+(?:l+a+)?|e+l+a+|ingala|e+nga(?:la)?|a+)\\b";
    const hasWithMe = /(?:en\s*kuda(?:ve)?|en\s*kooda(?:ve)?|ennoda|enkuda(?:ve)?|enkooda(?:ve)?|kudave|koodave|with\s*me|by\s*my\s*side)/i.test(clean);
    const hasLifelongOrStay = new RegExp(`(?:life\\s*long|lifelong|lifetime|life\\s*time|${irupaVariants}|ep+ovum|ep+avum|ep+othum|stay|forever|always)`, "i").test(clean);
    if (hasWithMe && hasLifelongOrStay) return true;

    const hasAlways = /(?:ep+ovum|ep+avum|ep+othum|ep+ozhuthum|always|life\s*long|lifelong|forever)/i.test(clean);
    const hasStay = new RegExp(`(?:${irupaVariants}|iru\\b|stay|vaazhanum|vazhanum)`, "i").test(clean);
    if (hasAlways && hasStay) return true;

    // Catch "en/enna/ennai vitu poga..." or "vitu pogamatala / pogamatiya / pogatha / poidatha"
    const hasLeaveMe = /(?:en+|enna|ennai)\s*vit+u\s*.*?(?:poga|po+va|poid|poyid|leave|piri)/i.test(clean);
    const hasVituDontLeave = /vit+u\s*.*?(?:pogam+a+t+|poga\s*m+a+t+|pogath|pogaath|poidath|poyidath|povam+a+t+|pova\s*m+a+t+|poviya|poiduviya|koodathu|kudathu|m+a+t+iya|m+a+t+ala)/i.test(clean);
    if (hasLeaveMe || hasVituDontLeave) return true;

    return false;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedWish = wish.trim();
    if (!trimmedWish || isSending) return;

    if (isLifelongWish(trimmedWish)) {
      setShakeInput(true);
      setTimeout(() => setShakeInput(false), 600);
      setLifelongModal(true);
      setLifelongTriggered(true);
      return;
    }

    setIsSending(true);
    let status = "sent";
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 9000);

    try {
      const payload = {
        _subject: "🎂 Keerthana's Birthday Wish! 💌",
        _template: "table",
        _captcha: "false",
        From: "Keerthana 💗",
        "Birthday Wish": trimmedWish,
        "Submitted At": new Date().toLocaleString("en-IN", {
          dateStyle: "medium",
          timeStyle: "short",
        }),
      };

      if (typeof window !== "undefined" && window.location?.href?.startsWith("http")) {
        payload._url = window.location.href;
      }

      const response = await fetch(`https://formsubmit.co/ajax/${WISH_RECIPIENT_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => null);
      const needsActivation = data && String(data.message || "").toLowerCase().includes("activation");
      if (!response.ok || (data && (data.success === false || data.success === "false") && !needsActivation)) {
        status = "fallback";
      }
    } catch {
      status = "fallback";
    } finally {
      clearTimeout(timeoutId);
    }

    localStorage.setItem("keerthana_birthday_wish", trimmedWish);
    localStorage.setItem("keerthana_wish_email_status", status);
    setEmailStatus(status);
    setSubmitted(true);
    setLifelongTriggered(false);
    setIsSending(false);
  };

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    `Hey Aravind! 🎂 Here is my birthday wish:\n\n"${wish}"\n\nNow you have to make it happen! 😌💗`
  )}`;

  const mailtoUrl = `mailto:${WISH_RECIPIENT_EMAIL}?subject=${encodeURIComponent(
    "🎂 Keerthana's Birthday Wish! 💌"
  )}&body=${encodeURIComponent(
    `Hey Aravind!\n\nHere is my birthday wish:\n\n"${wish}"\n\nWith love,\nKeerthana 💗`
  )}`;

  return (
    <div className="wish-box-container">
      <div className="wish-box-header">
        <span className="wish-sparkle-icon">🎂✨</span>
        <h3>Make a Birthday Wish</h3>
        <p className="wish-box-subtitle">
          Tell me your wish, Chellooo... What do you want from me or wish for this year? (I promise to make it come true!) 💗
        </p>
      </div>

      {lifelongTriggered && !lifelongModal && (
        <div className="lifelong-inline-reminder">
          <span>🤭 Reminder:</span> “Life long unkuda thaan iruppen, sariya! Athu already promised! Vera wish kelu 💗”
        </div>
      )}

      {!submitted ? (
        <form onSubmit={handleSubmit} className={`wish-form ${shakeInput ? "wish-form-shake" : ""}`}>
          <div className="quick-wishes">
            <span className="quick-label">Tap for ideas:</span>
            <div className="quick-tags">
              {quickIdeas.map((idea, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="quick-tag"
                  disabled={isSending}
                  onClick={() => setWish(idea)}
                >
                  {idea}
                </button>
              ))}
            </div>
          </div>

          <div className="wish-textarea-wrapper">
            <textarea
              className={`wish-textarea ${shakeInput ? "textarea-error" : ""}`}
              value={wish}
              onChange={(e) => setWish(e.target.value)}
              placeholder="Type your wish here, Chellooo... 💭💗 (ethavathu kekkanuma? Ask me!)"
              rows={4}
              maxLength={400}
              disabled={isSending}
              required
            />
            <span className="wish-counter">{wish.length}/400</span>
          </div>

          <button type="submit" className="wish-submit-btn" disabled={isSending}>
            {isSending ? "Sending your wish to Aravind… 💌✨" : "Send My Wish to Aravind 💌✨"}
          </button>
        </form>
      ) : (
        <div className="wish-submitted-card">
          <div className="submitted-tape"></div>
          <span className="submitted-seal">🔐💗</span>
          <h4>Your Wish Is Sealed!</h4>

          {emailStatus === "sent" && (
            <div className="wish-email-badge sent">
              ✉️ Sent directly to Aravind’s email! 💌
            </div>
          )}
          {emailStatus === "fallback" && (
            <div className="wish-email-badge fallback">
              💌 Saved! Tap below to send directly to Aravind:
            </div>
          )}

          <div className="saved-wish-text">
            “{wish}”
          </div>
          <p className="promise-note">
            “I have locked this in my heart. Your happiness is my favorite thing, Chellomeee. I’ll do whatever it takes to make this wish come true! — Aravind 🫶”
          </p>

          <div className="wish-card-actions">
            {emailStatus === "fallback" && (
              <a
                href={mailtoUrl}
                className="email-fallback-btn"
              >
                Send via Email ✉️
              </a>
            )}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-send-btn"
            >
              Send on WhatsApp to Aravind 💬
            </a>
            <button
              type="button"
              className="wish-edit-btn"
              onClick={() => setSubmitted(false)}
            >
              Edit Wish ✏️
            </button>
          </div>
        </div>
      )}

      {/* LIFELONG ROMANTIC INTERCEPT MODAL */}
      {lifelongModal && (
        <div className="lifelong-modal-backdrop" onClick={() => setLifelongModal(false)}>
          <div className="lifelong-modal" onClick={(e) => e.stopPropagation()}>
            <div className="lifelong-modal-tape"></div>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setLifelongModal(false)}
              aria-label="Close"
            >
              ✕
            </button>

            <div className="lifelong-badge-pill">🔒 PROMISED FOREVER 💗</div>
            <div className="lifelong-bounce-icon">🥺👉👈</div>

            <h3 className="lifelong-modal-title">Aiyoo en chellomeee! 💗</h3>

            <div className="lifelong-message-card">
              <p className="lifelong-quote-tamil">
                “Naan unkuda thaan iruppen life long, sariya! Athula unakku enna doubt-uh chello? 🫶”
              </p>
              <div className="lifelong-card-divider"></div>
              <p className="lifelong-promise-sub">
                Unna vittu engayum poga maaten… Iam yours chello ,ethala wish kedayathu! 😌❤️
              </p>
              <p className="lifelong-real-hint">
                Ippo vera ethachi nalla birthday wish anupu... Gift, fun trip, or treat maari ethavathu kelu! 🎁✈️🍰✨
              </p>
            </div>

            <button
              type="button"
              className="lifelong-modal-btn"
              onClick={() => {
                setLifelongModal(false);
                setWish("");
              }}
            >
              Sari, vera wish kekuren! 🙈✨
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   APP
========================================================= */

const THERI_BUS_LOVE_BGM = {
  title: "Theri - Bus Love (Pt. 1)",
  src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/b6/ee/0f/b6ee0f8d-df46-48c6-4b94-6568d1399d0d/mzaf_17591641057060319553.plus.aac.p.m4a",
};

function App() {
  /* =======================================================
     MAIN STATES
  ======================================================= */

  const [opened, setOpened] = useState(false);
  const [showSurprise, setShowSurprise] = useState(false);

  /*
    Surprise pages:
    1 = Memories
    2 = Birthday Note
    3 = One Last Thing
  */
  const [surprisePage, setSurprisePage] = useState(1);
  const [showSecret, setShowSecret] = useState(false);
  const [secretAnswer, setSecretAnswer] = useState("");
  const [finalHeartBurst, setFinalHeartBurst] = useState(false);

  /* TRANSITIONS & TITLES */
  const [pageTransition, setPageTransition] = useState(false);
  const [transitionTitle, setTransitionTitle] = useState("A moment of love... 💗");

  /* TOGETHER PHOTO STATE */
  const [togetherImg, setTogetherImg] = useState(togetherPhoto);
  const [togetherImgError, setTogetherImgError] = useState(false);
  const fileInputRef = useRef(null);

  const handleTogetherImgChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setTogetherImg(url);
      setTogetherImgError(false);
    }
  };

  /* ENVELOPE + MUSIC */
  const [envelopePassed, setEnvelopePassed] = useState(false);
  const [envelopeAnimating, setEnvelopeAnimating] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [usingSynthFallback, setUsingSynthFallback] = useState(false);
  const audioRef = useRef(null);
  const synthTimerRef = useRef(null);

  const startSynthMelody = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [
        { f: 523.25, d: 0.4 }, // C5
        { f: 587.33, d: 0.4 }, // D5
        { f: 659.25, d: 0.6 }, // E5
        { f: 783.99, d: 0.8 }, // G5
        { f: 659.25, d: 0.5 }, // E5
        { f: 880.00, d: 0.8 }, // A5
        { f: 783.99, d: 1.0 }, // G5
      ];
      const playPhrase = () => {
        let t = ctx.currentTime;
        notes.forEach((n) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(n.f, t);
          gain.gain.setValueAtTime(0.028, t);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + n.d);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + n.d + 0.1);
          t += n.d + 0.15;
        });
      };
      playPhrase();
      if (!synthTimerRef.current) {
        synthTimerRef.current = setInterval(playPhrase, 5500);
      }
    } catch {
      // ignore
    }
  };

  const stopSynthMelody = () => {
    if (synthTimerRef.current) {
      clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
  };

  const playBgm = async () => {
    if (audioRef.current) {
      try {
        audioRef.current.volume = 0.55;
        await audioRef.current.play();
        setUsingSynthFallback(false);
        setMusicPlaying(true);
        return;
      } catch {
        // Fallback to soft synth melody if audio stream is blocked/offline
      }
    }
    setUsingSynthFallback(true);
    startSynthMelody();
    setMusicPlaying(true);
  };

  const handleAudioError = () => {
    if (musicPlaying && !usingSynthFallback) {
      setUsingSynthFallback(true);
      startSynthMelody();
    }
  };

  useEffect(() => () => stopSynthMelody(), []);

  const openEnvelope = () => {
    if (envelopeAnimating || envelopePassed) return;
    setEnvelopeAnimating(true);

    setTimeout(() => {
      startPageTransition(() => setEnvelopePassed(true), "Unwrapping your birthday surprise... 💌");
    }, 2100);

    playBgm();
  };

  const toggleMusic = async () => {
    if (musicPlaying) {
      if (audioRef.current) audioRef.current.pause();
      stopSynthMelody();
      setMusicPlaying(false);
    } else {
      await playBgm();
    }
  };

  /* =======================================================
     PAGE TRANSITION
  ======================================================= */

  const startPageTransition = (callback, title = "A moment of love... 💗") => {
    if (pageTransition) return;
    setTransitionTitle(title);
    setPageTransition(true);

    setTimeout(() => {
      callback();
      window.scrollTo({
        top: 0,
        behavior: "instant",
      });
    }, 700);

    setTimeout(() => {
      setPageTransition(false);
    }, 1400);
  };

  /* =======================================================
     BIRTHDAY → QUESTION PAGE
  ======================================================= */

  const continueFromBirthday = () => {
    startPageTransition(() => {
      setOpened(true);
    }, "One little question... 🤭💗");
  };

  /* =======================================================
     QUESTION → MEMORIES
  ======================================================= */

  const handleYes = () => {
    startPageTransition(() => {
      setShowSurprise(true);
      setSurprisePage(1);
      setShowSecret(false);
      setSecretAnswer("");
    }, "Our favorite memories... 📸✨");
  };

  /* =======================================================
     SURPRISE PAGE NAVIGATION
  ======================================================= */

  const goToSurprisePage = (page, title = "A special moment for you... 💗") => {
    startPageTransition(() => {
      setSurprisePage(page);
      setShowSecret(false);
      setSecretAnswer("");
    }, title);
  };


  /* =======================================================
     FINAL YES
  ======================================================= */

  const handleFinalYes = () => {

    setSecretAnswer("yes");

    setFinalHeartBurst(true);

    setTimeout(() => {

      setFinalHeartBurst(false);

    }, 2200);

  };


  /* =======================================================
     NO BUTTON
  ======================================================= */

  const moveNoButton = (e) => {

    const button =
      e.currentTarget;

    const x =
      Math.random() * 220 - 110;

    const y =
      Math.random() * 140 - 70;

    button.style.transform =
      `translate(${x}px, ${y}px)`;

  };


  const moveNoButtonTouch = (e) => {

    const button =
      e.currentTarget;

    const x =
      Math.random() * 180 - 90;

    const y =
      Math.random() * 120 - 60;

    button.style.transform =
      `translate(${x}px, ${y}px)`;

  };


  /* =======================================================
     RETURN
  ======================================================= */

  return (

    <main className="page">

      {/* One audio player stays mounted so music continues across pages */}
      <audio
        ref={audioRef}
        src={THERI_BUS_LOVE_BGM.src}
        preload="auto"
        loop
        onError={handleAudioError}
      />

      {/* FAIRY DUST SPARKLE CURSOR TRAIL */}
      <SparkleCursorTrail />

      {/* CUTE MUSIC CAPSULE CONTROLLER */}
      <div className={`music-capsule ${musicPlaying ? "playing" : ""}`}>
        <button
          className="music-capsule-btn"
          onClick={toggleMusic}
          aria-label={musicPlaying ? "Pause music" : "Play music"}
          title={musicPlaying ? "Pause music" : "Play music"}
        >
          <div className="vinyl-disc">
            <span className="vinyl-groove"></span>
            <span className="vinyl-heart">♥</span>
          </div>
          <div className="music-capsule-info">
            <span className="music-capsule-title">
              {usingSynthFallback ? "Birthday Melody 💗" : `${THERI_BUS_LOVE_BGM.title} 💗`}
            </span>
            <span className="music-capsule-status">{musicPlaying ? "Playing ♪" : "Tap to Play ♫"}</span>
          </div>
        </button>
      </div>

      {/* ENVELOPE INTRO */}
      {!envelopePassed && (
        <section className={`envelope-intro ${envelopeAnimating ? "intro-opening" : ""}`}>
          <div className={`envelope-intro-copy ${envelopeAnimating ? "fading-out" : ""}`}>
            <p>Something special is waiting… 🫶</p>
            <h2>For you, with love</h2>
          </div>

          <button
            className={`envelope-scene ${envelopeAnimating ? "envelope-opening" : ""}`}
            onClick={openEnvelope}
            disabled={envelopeAnimating}
            aria-label="Open the envelope"
          >
            <div className="envelope-back"></div>
            <div className="envelope-letter">
              <div className="envelope-letter-paper">
                <div className="letter-top-row">
                  <span className="letter-stamp-tag">✦ FOR KEERTHANA ✦</span>
                  <span className="letter-top-heart">💌</span>
                </div>
                <div className="letter-body">
                  <h3 className="letter-greeting">Happy Birthday! 🌸</h3>
                   
                  <p className="letter-sub">
                    My Love 💌
                  </p>
                </div>
                <div className="letter-footer-row">
                  <span className="letter-sign">With all my love ♡</span>
                </div>
              </div>
            </div>
            <div className="envelope-flap"></div>
            <div className="envelope-pocket"></div>
            <div className="envelope-seal">♥</div>
          </button>

          <p className={`envelope-tap ${envelopeAnimating ? "opening-text" : ""}`}>
            {envelopeAnimating ? "Opening your birthday surprise… 💌✨" : "Tap the envelope to open 💌"}
          </p>
        </section>
      )}


      {/* ==================================================
          ALWAYS-ON FLOATING HEARTS & INTERACTIVE BURSTS
      ================================================== */}
      <FloatingHearts />
      <InteractiveHeartBursts />

      {/* ==================================================
          PAGE TRANSITION
      ================================================== */}
      <PageTransition
        active={pageTransition}
        title={transitionTitle}
      />


      {!opened ? (

        envelopePassed && (

          <section className="birthday-reveal envelope-birthday-reveal">

            <div className="birthday-sparkles">✦ ✧ ✦</div>

            <p className="birthday-small">
              A little surprise for you...
            </p>

            <h1>
              Happy Birthday,
              <span>Keerthana 💗</span>
            </h1>

            <p className="birthday-message">
              You deserve a lifetime of happiness, love, and little moments that make you smile. 💗
            </p>

            <p className="birthday-quote">
              “Some people come into our lives and quietly make everything brighter. I'm glad you came into my life and became mine 🫶”
            </p>

            {/* INTERACTIVE BIRTHDAY CAKE */}
            <InteractiveBirthdayCake />

            <button
              className="continue-button"
              onClick={continueFromBirthday}
            >
              Open Your Surprise 💕
            </button>

            <footer>
              Made with a little love, a lot of thought, and you in mind 💗
            </footer>

          </section>

        )

      ) : !showSurprise ? (


        /* ==================================================
           PAGE 2
           QUESTION PAGE
        ================================================== */

        <section className="hero opened question-page">

          <p className="eyebrow">
            Okay… one little question ✨
          </p>

          <h1>

            You’re my cute

            <span>
              Panni Kutty, right?
            </span>

          </h1>


          <div className="question-buttons">

            <button
              className="yes-button"
              onClick={handleYes}
            >
              Yes 💗
            </button>


            <button
              className="no-button"
              onMouseEnter={moveNoButton}
              onTouchStart={moveNoButtonTouch}
            >
              No 🙈
            </button>

          </div>


          <p className="hint">
            There’s only one button
            that wants to cooperate 😄
          </p>

        </section>


      ) : (


        /* ==================================================
           SURPRISE SECTION
        ================================================== */

        <>

          {/* SHARED SURPRISE STEPPER NAV */}
          {(() => {
            const stepper = (
              <nav className="surprise-stepper" aria-label="Surprise sections">
                <button
                  className={`step-pill ${surprisePage === 1 ? "active" : ""}`}
                  onClick={() => goToSurprisePage(1, "Our Favorite Memories 📸✨")}
                >
                  <span className="step-icon">📸</span>
                  <span className="step-text">Memories</span>
                </button>
                <div className="step-divider">♥</div>
                <button
                  className={`step-pill ${surprisePage === 2 ? "active" : ""}`}
                  onClick={() => goToSurprisePage(2, "A Note From The Heart 💌")}
                >
                  <span className="step-icon">💌</span>
                  <span className="step-text">Birthday Note</span>
                </button>
                <div className="step-divider">♥</div>
                <button
                  className={`step-pill ${surprisePage === 3 ? "active" : ""}`}
                  onClick={() => goToSurprisePage(3, "One Last Surprise ✨")}
                >
                  <span className="step-icon">🎁</span>
                  <span className="step-text">One Last Thing</span>
                </button>
              </nav>
            );

            return null;
          })()}

          {/* ==================================================
              SURPRISE PAGE 1
              MEMORIES
          ================================================== */}

          {surprisePage === 1 && (

            <section
              id="memories"
              className="section memories surprise-page"
            >

              <nav className="surprise-stepper" aria-label="Surprise sections">
                <button
                  className={`step-pill ${surprisePage === 1 ? "active" : ""}`}
                  onClick={() => goToSurprisePage(1, "Our Favorite Memories 📸✨")}
                >
                  <span className="step-icon">📸</span>
                  <span className="step-text">Memories</span>
                </button>
                <div className="step-divider">♥</div>
                <button
                  className={`step-pill ${surprisePage === 2 ? "active" : ""}`}
                  onClick={() => goToSurprisePage(2, "A Note From The Heart 💌")}
                >
                  <span className="step-icon">💌</span>
                  <span className="step-text">Birthday Note</span>
                </button>
                <div className="step-divider">♥</div>
                <button
                  className={`step-pill ${surprisePage === 3 ? "active" : ""}`}
                  onClick={() => goToSurprisePage(3, "One Last Surprise ✨")}
                >
                  <span className="step-icon">🎁</span>
                  <span className="step-text">One Last Thing</span>
                </button>
              </nav>

              <div className="section-heading">

                <p className="eyebrow">
                  Just a little something ✨
                </p>

                <h2>
                  You’re always my favorite person 💗
                </h2>

              </div>


              {/* POLAROIDS */}

              <div className="polaroid-grid">

                <article
                  className="polaroid rotate-left"
                >
                  <div className="polaroid-tape"></div>
                  <div className="polaroid-img-wrapper">
                    <img
                      src={evaPhoto}
                      alt="Keerthana"
                    />
                    <div className="polaroid-shine"></div>
                  </div>

                  <p>
                    “Am I cute?” 🥺
                  </p>

                </article>


                <article
                  className="polaroid rotate-right"
                >
                  <div className="polaroid-tape"></div>
                  <div className="polaroid-img-wrapper">
                    <img
                      src={myPhoto}
                      alt="Birthday surprise"
                    />
                    <div className="polaroid-shine"></div>
                  </div>

                  <p>
                    “Of course you are! 😂💗”
                  </p>

                </article>

                {/* CENTERED TOGETHER POLAROID */}
                <article
                  className="polaroid together-polaroid"
                >
                  <div className="polaroid-tape taped-center"></div>
                  <div className="polaroid-badge">Our Memory 💖</div>

                  <div
                    className="polaroid-img-wrapper together-img-box"
                    onClick={() => fileInputRef.current?.click()}
                    title="Click here to pick or change our photo 📸"
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      accept="image/*"
                      style={{ display: "none" }}
                      onChange={handleTogetherImgChange}
                    />

                    {!togetherImgError ? (
                      <img
                        src={togetherImg}
                        alt="A photo together"
                        onError={() => setTogetherImgError(true)}
                      />
                    ) : (
                      <div className="polaroid-fallback">
                        <div className="fallback-glow"></div>
                        <span className="fallback-sparkle">✨</span>
                        <div className="fallback-hearts">📸 💕 🫶</div>
                        <h4 className="fallback-title">Us, Together</h4>
                        <p className="fallback-quote">“Best moments are spent with you”</p>
                        <span className="fallback-action">Tap to pick our photo 🌸</span>
                      </div>
                    )}
                    <div className="polaroid-shine"></div>
                  </div>

                  <p>
                    “One picture, countless memories. ♡”
                  </p>
                </article>

              </div>

              {/* 5 REASONS WHY YOU'RE SPECIAL FLIP CARDS */}
              <ReasonsWhyCards />

              {/* NEXT */}
              <div className="surprise-next">

                <button
                  className="continue-button"
                  onClick={() =>
                    goToSurprisePage(2, "A Note From The Heart 💌")
                  }
                >
                  I have more to say… 🥹💗
                </button>

              </div>

            </section>

          )}


          {/* ==================================================
              SURPRISE PAGE 2
              NOTE
          ================================================== */}

          {surprisePage === 2 && (

            <section
              className="section note-section surprise-page"
            >

              <nav className="surprise-stepper" aria-label="Surprise sections">
                <button
                  className={`step-pill ${surprisePage === 1 ? "active" : ""}`}
                  onClick={() => goToSurprisePage(1, "Our Favorite Memories 📸✨")}
                >
                  <span className="step-icon">📸</span>
                  <span className="step-text">Memories</span>
                </button>
                <div className="step-divider">♥</div>
                <button
                  className={`step-pill ${surprisePage === 2 ? "active" : ""}`}
                  onClick={() => goToSurprisePage(2, "A Note From The Heart 💌")}
                >
                  <span className="step-icon">💌</span>
                  <span className="step-text">Birthday Note</span>
                </button>
                <div className="step-divider">♥</div>
                <button
                  className={`step-pill ${surprisePage === 3 ? "active" : ""}`}
                  onClick={() => goToSurprisePage(3, "One Last Surprise ✨")}
                >
                  <span className="step-icon">🎁</span>
                  <span className="step-text">One Last Thing</span>
                </button>
              </nav>

              <div className="note">

                <div className="tape"></div>


                


                <h2>
                  A little note from my heart. 💌
                </h2>


                <p>
                  Happy Birthday My Love! 💗
                </p>
                <p>  
                  I’m really happy that we met and that
                  you became such a special part of
                  my life and Iam want to spend the rest 
                  of my life with you ma 🫶.You mean
                  so much to me, and I'm always grateful 
                  to have you in my life. 🥰
                </p>


                <p>
                  We’ve shared so many little moments
                  that I’ll always remember - Our first meetting,
                  our first selfie and our first kiss.😚✨
                </p>

               
                <p>
                  I'm really sorry that I couldn't be with 
                  you on your birthday. I wish I could have 
                  been there to celebrate your special day with 
                  you. But even though I couldn't be there, my thoughts 
                  were with you throughout the day. ❤️
                </p>
 


                <p >
                Whatever the situation may be, whether good or bad, 
                happy or difficult, we'll face it together. No matter 
                where life takes us, I hope we keep creating beautiful 
                memories together. Thank you for being you.
                </p>
                
                <p>
                  En chello pulla , you're my first child, and you'll always be special to me ma❤️
                  I Love you so much, di pondatii😘, my favourite person and my comfort zone!
                  You deserve all the happiness in the world chello. ✨

                </p>
                <div className="signature">
                 <h2> Forever yours,</h2>
                  <h3>- Aravind 💗</h3>
                </div>

              </div>

              {/* "OPEN WHEN..." VIRTUAL ENVELOPES */}
              <OpenWhenLetters />

              {/* ACTIONS */}
              <div className="surprise-actions">

                <button
                  className="back-button"
                  onClick={() =>
                    goToSurprisePage(1, "Back to Memories 📸")
                  }
                >
                  ← Back to Photos
                </button>

                <button
                  className="continue-button"
                  onClick={() =>
                    goToSurprisePage(3, "One Last Surprise ✨")
                  }
                >
                  A little more… 💗
                </button>

              </div>

            </section>

          )}


          {/* ==================================================
              SURPRISE PAGE 3
              ONE LAST THING
          ================================================== */}

          {surprisePage === 3 && (

            <section
              className="section final surprise-page"
            >

              <nav className="surprise-stepper" aria-label="Surprise sections">
                <button
                  className={`step-pill ${surprisePage === 1 ? "active" : ""}`}
                  onClick={() => goToSurprisePage(1, "Our Favorite Memories 📸✨")}
                >
                  <span className="step-icon">📸</span>
                  <span className="step-text">Memories</span>
                </button>
                <div className="step-divider">♥</div>
                <button
                  className={`step-pill ${surprisePage === 2 ? "active" : ""}`}
                  onClick={() => goToSurprisePage(2, "A Note From The Heart 💌")}
                >
                  <span className="step-icon">💌</span>
                  <span className="step-text">Birthday Note</span>
                </button>
                <div className="step-divider">♥</div>
                <button
                  className={`step-pill ${surprisePage === 3 ? "active" : ""}`}
                  onClick={() => goToSurprisePage(3, "One Last Surprise ✨")}
                >
                  <span className="step-icon">🎁</span>
                  <span className="step-text">One Last Thing</span>
                </button>
              </nav>

              <div className="final-sparkle">
                ✨
              </div>


              <h1>
                This little website took some time
                to make... but seeing you smile would
                make it worth it. 💗
              </h1>


              {/* SECRET BUTTON */}

              <button
                className="secret-button"
                onClick={() => {

                  setShowSecret(!showSecret);

                  setSecretAnswer("");

                }}
              >
                💌 One last thing...
              </button>


              {/* ==================================================
                  SECRET QUESTION
              ================================================== */}

              {showSecret && (

                <div className="secret-message">

                  <span className="secret-icon">
                    ✨
                  </span>


                  <h3>
                    Oi chello, intha surprise
                    pudichirukka? 👀😂
                  </h3>


                  {!secretAnswer ? (

                    <div className="secret-buttons">

                      <button
                        className="secret-yes"
                        onClick={handleFinalYes}
                      >
                        Yes 💗
                      </button>


                      <button
                        className="secret-no"
                        onClick={() =>
                          setSecretAnswer("no")
                        }
                      >
                        No 🙈
                      </button>

                    </div>


                  ) : secretAnswer === "yes" ? (


                    <div className="answer-reveal">

                      <h3>
                        Ethu pothum 😌
                      </h3>

                      <h3>
                        Aravind happy aayitan! 💗
                      </h3>

                    </div>


                  ) : (


                    <div className="answer-reveal">

                      <h3>
                        Aiyo 😭😂
                      </h3>

                      <p>
                        Seri seri… konjam yosichitu
                        sollu 😌😂💗
                      </p>

                    </div>

                  )}

                </div>

              )}


              {/* ==================================================
                  BIRTHDAY WISH FORM (Tell Me Your Wish)
              ================================================== */}
              <BirthdayWishForm />

              {/* ACTIONS */}
              <div className="surprise-actions">
                <button
                  className="back-button"
                  onClick={() =>
                    goToSurprisePage(2, "Back to Note 💌")
                  }
                >
                  ← Back to Note
                </button>
              </div>


              {/* ==================================================
                  FINAL HEART BURST
              ================================================== */}

              {finalHeartBurst && (

                <div
                  className="final-heart-burst"
                  aria-hidden="true"
                >

                  {Array.from({
                    length: 24
                  }).map((_, i) => {

                    const angle =
                      (360 / 24) * i;

                    const distance =
                      120 + ((i * 17) % 100);

                    const x =
                      Math.cos(
                        (angle * Math.PI) / 180
                      ) * distance;

                    const y =
                      Math.sin(
                        (angle * Math.PI) / 180
                      ) * distance;

                    return (

                      <span
                        key={i}
                        className="final-burst-heart"
                        style={{
                          "--x": `${x}px`,
                          "--y": `${y}px`,
                          "--delay": `${(i % 6) * 0.04}s`,
                        }}
                      >
                        ♥
                      </span>

                    );

                  })}

                </div>

              )}


              {/* ==================================================
                  FOOTER
              ================================================== */}

              <footer>
                Made with lots of love and care 💗
              </footer>

            </section>

          )}

        </>

      )}

    </main>
  );
}
export default App;