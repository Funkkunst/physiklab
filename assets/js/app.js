/* =========================================================
   PhysikLab – App-Logik
   Reines Vanilla-JS. Alles läuft lokal im Browser.
   ========================================================= */

(function () {
  "use strict";

  const D = window.PHYSIK;
  const V = window.PHYSIK_VIDEOS || [];
  const $ = function (sel, root) { return (root || document).querySelector(sel); };
  const $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------------- Helpers ---------------- */

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function pct(c, t) { return t ? Math.round((c / t) * 100) : 0; }
  function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }
  function fmt(n, d) {
    if (!isFinite(n)) return "–";
    const p = Math.pow(10, d == null ? 1 : d);
    return String(Math.round(n * p) / p).replace(".", ",");
  }
  function timeLabel(sec) {
    sec = Math.max(0, Math.round(Number(sec) || 0));
    return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
  }
  function dayKey(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function dayOfYear() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    return Math.floor((now - start) / 86400000);
  }
  function yesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return dayKey(d);
  }
  function topicById(id) { return D.topics.find(function (t) { return t.id === id; }); }
  function areaOf(id) { return D.areas[id] || D.areas.mechanik; }
  function areaVars(id) {
    const a = areaOf(id);
    return "--area:" + a.color + ";--area-soft:" + a.soft + ";";
  }
  function topicQuestions(t) {
    return t.quiz.map(function (q) {
      return Object.assign({}, q, { _topic: t.id, _topicTitle: t.title, _area: t.area });
    });
  }
  function allQuestions() {
    return D.topics.reduce(function (acc, t) { return acc.concat(topicQuestions(t)); }, []);
  }
  function totalQuestions() { return D.topics.reduce(function (n, t) { return n + t.quiz.length; }, 0); }
  function totalLessons() { return D.topics.reduce(function (n, t) { return n + t.lessons.length; }, 0); }
  function lessonKey(topicId, lessonId) { return topicId + "/" + lessonId; }
  function lessonsDone(t) {
    return t.lessons.filter(function (l) { return s.lessons[lessonKey(t.id, l.id)]; }).length;
  }
  function videoById(id) { return V.find(function (v) { return v.id === id; }); }
  function videoForTopic(topicId) { return V.find(function (v) { return v.topic === topicId; }); }
  function simForTopic(topicId) {
    const map = {
      bewegungen: "bewegung",
      kraefte: "kraft",
      "newtonsche-gesetze": "kraft",
      "arbeit-energie": "bewegung",
      stromkreis: "stromkreis",
      widerstand: "stromkreis",
      "elektrische-energie": "stromkreis",
      "licht-reflexion": "linse",
      "brechung-linsen": "linse",
      "waerme-energie": "waerme"
    };
    return map[topicId] || null;
  }

  const ICONS = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20 20"/>',
    check: '<path d="m5 12.5 4.2 4.2L19 7"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h6"/>',
    cards: '<rect x="3" y="6" width="13" height="15" rx="2"/><path d="M7 3h11a2 2 0 0 1 2 2v12"/>',
    progress: '<path d="M4 19V5M4 19h16"/><path d="M8 16v-5M12 16V8M16 16v-9"/>',
    play: '<path d="M8 5.5v13l10-6.5z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H4v2a4 4 0 0 0 4 4M16 5h4v2a4 4 0 0 1-4 4M12 13v5M8 21h8M9 18h6"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',
    spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
    reset: '<path d="M4 4v6h6"/><path d="M4.5 10a8 8 0 1 1 2 8.5"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M19 14v6H4V5h6"/>',
    motion: '<path d="M2 17h8l2.5-9H17l2.5 9H21"/><circle cx="6" cy="18.5" r="1.6"/><circle cx="17" cy="18.5" r="1.6"/>',
    force: '<path d="M4 18 20 6"/><path d="m16 5 4 1-1 4"/><path d="M4 6v12h12"/>',
    newton: '<circle cx="12" cy="6" r="2.2"/><path d="M12 8.2v7M9 11h6M9 19l3-3.8 3 3.8"/>',
    energy: '<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
    pressure: '<path d="M4 17h16M6 17V9h12v8"/><path d="m8 6 4-3 4 3M12 3v13"/>',
    circuit: '<path d="M4 7h6v10H4zM14 7h6v10h-6z"/><path d="M10 12h4M2 12h2M20 12h2"/>',
    resistor: '<path d="M3 12h4l2-4 3 8 3-8 2 4h4"/>',
    bolt: '<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
    light: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3 11v4h6v-4a6 6 0 0 0-3-11z"/>',
    lens: '<path d="M12 3c4 4 4 14 0 18-4-4-4-14 0-18z"/><path d="M3 12h18"/>',
    heat: '<path d="M10 14V6a2 2 0 0 1 4 0v8a4 4 0 1 1-4 0z"/><path d="M12 17V9"/>',
    ruler: '<path d="m4 20 16-16 2 2L6 22z"/><path d="m8 16 2 2M11 13l2 2M14 10l2 2M17 7l2 2"/>',
    atom: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/>',
    wave: '<path d="M2 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0"/>'
  };
  function icon(name, cls) {
    const body = ICONS[name] || ICONS.spark;
    return '<svg class="ico ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  }

  /* ---------------- Store ---------------- */

  const KEY = "physiklab.v1";

  const BADGES = [
    { id: "first", mark: "01", name: "Erste Messung", desc: "Erste Aufgabe gelöst", test: function (st) { return st.answered >= 1; } },
    { id: "ten", mark: "10", name: "Durchstarter", desc: "10 Aufgaben geschafft", test: function (st) { return st.answered >= 10; } },
    { id: "fifty", mark: "50", name: "Forscher", desc: "50 Aufgaben geschafft", test: function (st) { return st.answered >= 50; } },
    { id: "mechanik", mark: "F", name: "Kraftprotz", desc: "5 richtige in Mechanik", test: function () { return areaCorrect("mechanik") >= 5; } },
    { id: "elektrizitaet", mark: "I", name: "Stromkreis", desc: "5 richtige in Elektrizität", test: function () { return areaCorrect("elektrizitaet") >= 5; } },
    { id: "optik", mark: "L", name: "Lichtblick", desc: "5 richtige in Optik", test: function () { return areaCorrect("optik") >= 5; } },
    { id: "waerme", mark: "Q", name: "Wärmebild", desc: "5 richtige in Wärme", test: function () { return areaCorrect("waerme") >= 5; } },
    { id: "sim", mark: "SIM", name: "Laborassistent", desc: "Drei Simulationen ausprobiert", test: function (st) { return st.sims.length >= 3; } },
    { id: "film", mark: "FILM", name: "Filmfan", desc: "Drei Lernvideos gesehen", test: function (st) { return st.videosWatched.length >= 3; } },
    { id: "pruefung", mark: "KA", name: "Prüfling", desc: "Eine Klassenarbeit simuliert", test: function (st) { return st.exams.length >= 1; } },
    { id: "streak3", mark: "3T", name: "Dreitagebart", desc: "3 Tage in Folge gelernt", test: function (st) { return st.streak >= 3 || st.bestStreak >= 3; } },
    { id: "perfect", mark: "100", name: "Perfekt", desc: "Eine Runde mit 100 %", test: function (st) { return st.perfectRuns >= 1; } },
    { id: "level5", mark: "L5", name: "Level 5", desc: "600 XP gesammelt", test: function (st) { return st.xp >= 600; } },
    { id: "allround", mark: "A", name: "Allrounder", desc: "In allen vier Bereichen geübt", test: function () {
      return Object.keys(D.areas).every(function (a) {
        return D.topics.some(function (t) { return t.area === a && stat(t.id).t > 0; });
      });
    } }
  ];

  const Store = {
    data: null,
    load: function () {
      const base = {
        xp: 0, answered: 0, correct: 0, streak: 0, bestStreak: 0, lastDay: "",
        combo: 0, bestCombo: 0, perfectRuns: 0, topics: {}, lessons: {}, badges: [],
        sims: [], videosWatched: [], glossaryKnown: [], exams: [], days: {},
        daily: { date: "", done: false, correct: false, pick: -1 }
      };
      try {
        const raw = localStorage.getItem(KEY);
        if (!raw) { this.data = base; return; }
        const parsed = JSON.parse(raw);
        this.data = Object.assign(base, parsed);
        this.data.topics = Object.assign({}, parsed.topics || {});
        this.data.lessons = Object.assign({}, parsed.lessons || {});
        this.data.days = Object.assign({}, parsed.days || {});
        this.data.badges = Array.isArray(parsed.badges) ? parsed.badges : [];
        this.data.sims = Array.isArray(parsed.sims) ? parsed.sims : [];
        this.data.videosWatched = Array.isArray(parsed.videosWatched) ? parsed.videosWatched : [];
        this.data.glossaryKnown = Array.isArray(parsed.glossaryKnown) ? parsed.glossaryKnown : [];
        this.data.exams = Array.isArray(parsed.exams) ? parsed.exams : [];
        this.data.daily = Object.assign(base.daily, parsed.daily || {});
      } catch (e) { this.data = base; }
    },
    save: function () {
      try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { /* Speicher voll oder gesperrt */ }
    }
  };
  const s = {};

  function stat(id) {
    if (!s.topics[id]) s.topics[id] = { t: 0, c: 0 };
    return s.topics[id];
  }
  function areaCorrect(areaId) {
    return D.topics.filter(function (t) { return t.area === areaId; }).reduce(function (n, t) { return n + stat(t.id).c; }, 0);
  }
  function touchDay() {
    const today = dayKey();
    if (s.lastDay !== today) {
      s.streak = s.lastDay === yesterdayKey() ? (s.streak || 0) + 1 : 1;
      s.bestStreak = Math.max(s.bestStreak || 0, s.streak);
      s.lastDay = today;
    }
    s.days[today] = s.days[today] || 0;
  }
  function addXp(n) {
    s.xp = (s.xp || 0) + n;
    Store.save();
    updateHeader();
  }
  function level() { return Math.floor(s.xp / 150) + 1; }
  function levelPct() { return Math.round(((s.xp % 150) / 150) * 100); }

  function recordAnswer(topicId, correct) {
    s.answered = (s.answered || 0) + 1;
    if (correct) {
      s.correct = (s.correct || 0) + 1;
      s.combo = (s.combo || 0) + 1;
      s.bestCombo = Math.max(s.bestCombo || 0, s.combo);
    } else {
      s.combo = 0;
    }
    if (topicId) {
      const st = stat(topicId);
      st.t += 1;
      if (correct) st.c += 1;
    }
    touchDay();
    s.days[dayKey()] = (s.days[dayKey()] || 0) + 1;
    addXp(correct ? 10 : 3);
    Store.save();
    checkBadges();
    updateHeader();
  }

  function checkBadges() {
    BADGES.forEach(function (b) {
      if (s.badges.indexOf(b.id) === -1 && b.test(s)) {
        s.badges.push(b.id);
        Store.save();
        toast("Abzeichen freigeschaltet: " + b.name, "badge", "✓");
        SFX.play("level");
      }
    });
  }

  function markLessonDone(topic, lesson) {
    const k = lessonKey(topic.id, lesson.id);
    if (s.lessons[k]) return false;
    s.lessons[k] = true;
    addXp(8);
    Store.save();
    checkBadges();
    toast("Lektion gelernt · +8 XP", "xp", "✓");
    SFX.play("level");
    return true;
  }
  function markVideoWatched(id) {
    if (s.videosWatched.indexOf(id) === -1) {
      s.videosWatched.push(id);
      addXp(10);
      Store.save();
      checkBadges();
      toast("Lernvideo gesehen · +10 XP", "xp", "▶");
    }
  }
  function markSimUsed(id) {
    if (s.sims.indexOf(id) === -1) {
      s.sims.push(id);
      addXp(5);
      Store.save();
      checkBadges();
    }
  }
  function markTermKnown(term) {
    if (s.glossaryKnown.indexOf(term) === -1) {
      s.glossaryKnown.push(term);
      addXp(2);
      Store.save();
    }
  }

  function overallPct() { return Math.min(100, Math.round(((s.answered || 0) / totalQuestions()) * 100)); }

  function updateHeader() {
    const st = $("#hdrStreak"); if (st) st.textContent = s.streak || 0;
    const xp = $("#hdrXp"); if (xp) xp.textContent = s.xp || 0;
  }

  /* ---------------- UI helpers ---------------- */

  function toast(msg, type, mark) {
    const wrap = $("#toasts");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = "toast" + (type ? " " + type : "");
    el.innerHTML = '<span class="t-ico">' + esc(mark || "✓") + "</span><span>" + esc(msg) + "</span>";
    wrap.appendChild(el);
    setTimeout(function () { el.style.opacity = "0"; el.style.transform = "translateY(6px)"; }, 3400);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3900);
  }

  function confetti() {
    const canvas = $("#confetti");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const colors = ["#f2711c", "#2563c9", "#0e7a6b", "#b23b3b", "#ffd166", "#ffffff"];
    const parts = [];
    for (let i = 0; i < 110; i++) {
      parts.push({
        x: window.innerWidth / 2 + (Math.random() - 0.5) * 260,
        y: window.innerHeight * 0.36 + (Math.random() - 0.5) * 60,
        vx: (Math.random() - 0.5) * 9,
        vy: -Math.random() * 9 - 2,
        size: 4 + Math.random() * 6,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        life: 1
      });
    }
    let raf = 0;
    function frame() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = 0;
      parts.forEach(function (p) {
        p.vy += 0.22;
        p.vx *= 0.995;
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        p.life -= 0.008;
        if (p.life <= 0 || p.y > window.innerHeight + 30) return;
        alive++;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      });
      if (alive) raf = requestAnimationFrame(frame);
      else { ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); cancelAnimationFrame(raf); }
    }
    cancelAnimationFrame(raf);
    frame();
  }

  /* ---------------- Figures ---------------- */

  function svgFig(inner, caption, cls) {
    return '<figure class="fig ' + (cls || "") + '"><svg viewBox="0 0 640 300" role="img" aria-label="' + esc(caption) + '">' + inner + '</svg><figcaption>' + esc(caption) + "</figcaption></figure>";
  }

  function figMotionGraphs() {
    return svgFig(
      '<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 6 3 0 6z" fill="#7d7261"/></marker></defs>' +
      '<g stroke="#7d7261" stroke-width="1.6" fill="none" marker-end="url(#ar)">' +
        '<path d="M50 250V40M50 250h260"/><path d="M360 250V40M360 250h240"/>' +
      "</g>" +
      '<g font-family="Inter, sans-serif" font-size="12" fill="#4a4035">' +
        '<text x="52" y="32">s</text><text x="310" y="268">t</text>' +
        '<text x="362" y="32">v</text><text x="596" y="268">t</text>' +
      "</g>" +
      '<path d="M50 250 300 70" stroke="#f2711c" stroke-width="3.2" fill="none"/>' +
      '<path d="M360 150h220" stroke="#2563c9" stroke-width="3.2" fill="none"/>' +
      '<g font-family="Inter, sans-serif" font-size="11" fill="#7d7261"><text x="64" y="268">gleichförmig: Gerade</text><text x="374" y="268">v bleibt konstant</text></g>',
      "Weg-Zeit- und Geschwindigkeits-Zeit-Diagramm einer gleichförmigen Bewegung."
    );
  }

  function figForceVector() {
    return svgFig(
      '<defs><marker id="fa" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0 0 7 3.5 0 7z" fill="#f2711c"/></marker></defs>' +
      '<g stroke="#7d7261" stroke-width="1.2" stroke-dasharray="4 4"><path d="M90 240h470M90 240V40"/></g>' +
      '<g stroke="#f2711c" stroke-width="4" fill="none" marker-end="url(#fa)"><path d="M90 240 430 80"/></g>' +
      '<g font-family="Inter, sans-serif" font-size="14" fill="#4a4035"><text x="330" y="60">F = 10 N</text><text x="96" y="268">Angriffspunkt</text></g>' +
      '<circle cx="90" cy="240" r="4" fill="#f2711c"/>',
      "Eine Kraft als Pfeil: Länge entspricht dem Betrag, die Spitze zeigt die Richtung."
    );
  }

  function figNewtonCart() {
    return svgFig(
      '<rect x="150" y="180" width="220" height="70" rx="10" fill="#fdeee3" stroke="#f2711c" stroke-width="2"/>' +
      '<circle cx="195" cy="258" r="15" fill="#211c16"/><circle cx="325" cy="258" r="15" fill="#211c16"/>' +
      '<defs><marker id="na" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0 0 7 3.5 0 7z" fill="#2563c9"/></marker></defs>' +
      '<path d="M380 215h140" stroke="#2563c9" stroke-width="5" marker-end="url(#na)" fill="none"/>' +
      '<text x="390" y="200" font-family="Inter, sans-serif" font-size="14" fill="#2563c9">F</text>' +
      '<text x="250" y="220" font-family="Inter, sans-serif" font-size="14" fill="#4a4035">m</text>' +
      '<g stroke="#7d7261" stroke-width="1.5"><path d="M80 275h480"/></g>',
      "Ein Wagen der Masse m wird durch die Kraft F beschleunigt: F = m · a."
    );
  }

  function figEnergyChain() {
    return svgFig(
      '<g font-family="Inter, sans-serif" font-size="13" fill="#4a4035">' +
        '<rect x="40" y="90" width="150" height="80" rx="14" fill="#fdeee3" stroke="#f2711c" stroke-width="2"/><text x="72" y="125">Lageenergie</text><text x="76" y="145">m · g · h</text>' +
        '<rect x="245" y="90" width="150" height="80" rx="14" fill="#e6eefb" stroke="#2563c9" stroke-width="2"/><text x="267" y="125">Bewegungsenergie</text><text x="273" y="145">½ · m · v²</text>' +
        '<rect x="450" y="90" width="150" height="80" rx="14" fill="#f9e8e5" stroke="#b23b3b" stroke-width="2"/><text x="480" y="125">Wärme</text><text x="492" y="145">Reibung</text>' +
      "</g>" +
      '<defs><marker id="ea" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0 0 7 3.5 0 7z" fill="#7d7261"/></marker></defs>' +
      '<path d="M190 130h50M395 130h50" stroke="#7d7261" stroke-width="2.4" marker-end="url(#ea)"/>',
      "Energie wird umgewandelt: aus Lageenergie wird Bewegungsenergie, ein Teil geht als Wärme verloren."
    );
  }

  function figPressure() {
    return svgFig(
      '<path d="M90 90h460v150H90z" fill="#e6eefb" stroke="#2563c9" stroke-width="2"/>' +
      '<path d="M90 90h460" stroke="#2563c9" stroke-width="3"/>' +
      '<rect x="260" y="180" width="120" height="60" rx="6" fill="#fdeee3" stroke="#f2711c" stroke-width="2"/>' +
      '<path d="M320 180V70" stroke="#f2711c" stroke-width="2" stroke-dasharray="5 4"/>' +
      '<text x="330" y="130" font-family="Inter, sans-serif" font-size="13" fill="#4a4035">h</text>' +
      '<text x="270" y="215" font-family="Inter, sans-serif" font-size="12" fill="#4a4035">Körper</text>' +
      '<text x="130" y="120" font-family="Inter, sans-serif" font-size="13" fill="#2563c9">Flüssigkeit</text>',
      "Der hydrostatische Druck hängt von der Tiefe h und der Dichte der Flüssigkeit ab."
    );
  }

  function figCircuitSeries() {
    return svgFig(
      '<g fill="none" stroke="#4a4035" stroke-width="3">' +
        '<path d="M90 80h100M250 80h150M460 80h90v160h-90M460 240H250M190 240H90V80"/>' +
      "</g>" +
      '<rect x="190" y="62" width="60" height="36" rx="5" fill="#e6eefb" stroke="#2563c9" stroke-width="2"/>' +
      '<text x="202" y="86" font-family="Inter, sans-serif" font-size="13" fill="#2563c9">R₁</text>' +
      '<rect x="350" y="62" width="60" height="36" rx="5" fill="#e6eefb" stroke="#2563c9" stroke-width="2"/>' +
      '<text x="362" y="86" font-family="Inter, sans-serif" font-size="13" fill="#2563c9">R₂</text>' +
      '<rect x="95" y="150" width="44" height="40" rx="6" fill="#fdeee3" stroke="#f2711c" stroke-width="2"/>' +
      '<text x="104" y="175" font-family="Inter, sans-serif" font-size="13" fill="#f2711c">U</text>' +
      '<circle cx="460" cy="160" r="18" fill="#fff3c4" stroke="#b8860b" stroke-width="2"/>' +
      '<text x="440" y="205" font-family="Inter, sans-serif" font-size="12" fill="#7d7261">Lampe</text>' +
      '<text x="235" y="290" font-family="Inter, sans-serif" font-size="12" fill="#7d7261">ein Weg · gleiche Stromstärke</text>',
      "Reihenschaltung: Alle Bauteile liegen auf einem einzigen Stromweg."
    );
  }

  function figCircuitParallel() {
    return svgFig(
      '<g fill="none" stroke="#4a4035" stroke-width="3">' +
        '<path d="M90 80h370v160H90V80M270 80v60M270 140v100M370 80v60M370 140v100"/>' +
      "</g>" +
      '<rect x="95" y="150" width="44" height="40" rx="6" fill="#fdeee3" stroke="#f2711c" stroke-width="2"/>' +
      '<text x="104" y="175" font-family="Inter, sans-serif" font-size="13" fill="#f2711c">U</text>' +
      '<rect x="235" y="130" width="70" height="34" rx="5" fill="#e6eefb" stroke="#2563c9" stroke-width="2"/>' +
      '<text x="252" y="153" font-family="Inter, sans-serif" font-size="12" fill="#2563c9">R₁</text>' +
      '<rect x="335" y="130" width="70" height="34" rx="5" fill="#e6eefb" stroke="#2563c9" stroke-width="2"/>' +
      '<text x="352" y="153" font-family="Inter, sans-serif" font-size="12" fill="#2563c9">R₂</text>' +
      '<circle cx="270" cy="220" r="13" fill="#fff3c4" stroke="#b8860b" stroke-width="2"/>' +
      '<circle cx="370" cy="220" r="13" fill="#fff3c4" stroke="#b8860b" stroke-width="2"/>' +
      '<text x="190" y="290" font-family="Inter, sans-serif" font-size="12" fill="#7d7261">zwei Wege · gleiche Spannung</text>',
      "Parallelschaltung: Jeder Zweig hat denselben Spannungsabfall."
    );
  }

  function figShadow() {
    return svgFig(
      '<circle cx="100" cy="70" r="24" fill="#ffd166"/>' +
      '<path d="M120 70 470 180M120 70 560 230M120 70 390 240" stroke="#e0c76a" stroke-width="1.4" stroke-dasharray="5 4" fill="none"/>' +
      '<rect x="250" y="150" width="50" height="70" fill="#4a4035"/>' +
      '<path d="M300 180 470 180 390 240 300 220z" fill="#8a8177" opacity=".85"/>' +
      '<path d="M300 160 560 230 470 250 300 200z" fill="#4a4035" opacity=".25"/>' +
      '<text x="80" y="120" font-family="Inter, sans-serif" font-size="12" fill="#7d7261">Lichtquelle</text>' +
      '<text x="410" y="200" font-family="Inter, sans-serif" font-size="12" fill="#7d7261">Kernschatten</text>',
      "Eine ausgedehnte Lichtquelle erzeugt einen Kernschatten und einen Halbschatten."
    );
  }

  function figReflection() {
    return svgFig(
      '<path d="M80 210h480" stroke="#0e7a6b" stroke-width="5"/>' +
      '<path d="M320 210V50" stroke="#7d7261" stroke-width="1.6" stroke-dasharray="6 4"/>' +
      '<path d="M150 90 320 210" stroke="#f2711c" stroke-width="3"/>' +
      '<path d="M320 210 490 90" stroke="#f2711c" stroke-width="3"/>' +
      '<path d="M150 90 320 210" stroke="#f2711c" stroke-width="3" opacity=".25"/>' +
      '<text x="330" y="70" font-family="Inter, sans-serif" font-size="12" fill="#7d7261">Normale</text>' +
      '<text x="190" y="130" font-family="Inter, sans-serif" font-size="12" fill="#f2711c">einfallend</text>' +
      '<text x="400" y="130" font-family="Inter, sans-serif" font-size="12" fill="#f2711c">reflektiert</text>' +
      '<text x="80" y="240" font-family="Inter, sans-serif" font-size="12" fill="#0e7a6b">Spiegel</text>',
      "Reflexionsgesetz: Einfallswinkel und Ausfallswinkel sind gleich groß."
    );
  }

  function figRefraction() {
    return svgFig(
      '<rect x="70" y="40" width="500" height="100" fill="#eef6ff"/>' +
      '<rect x="70" y="140" width="500" height="120" fill="#d8eef5"/>' +
      '<path d="M70 140h500" stroke="#2563c9" stroke-width="2"/>' +
      '<path d="M320 140V40M320 240V140" stroke="#7d7261" stroke-width="1.4" stroke-dasharray="6 4"/>' +
      '<path d="M160 70 320 140" stroke="#f2711c" stroke-width="3"/>' +
      '<path d="M320 140 430 230" stroke="#f2711c" stroke-width="3"/>' +
      '<text x="90" y="65" font-family="Inter, sans-serif" font-size="12" fill="#2563c9">Luft</text>' +
      '<text x="90" y="190" font-family="Inter, sans-serif" font-size="12" fill="#0e7a6b">Wasser</text>' +
      '<text x="330" y="105" font-family="Inter, sans-serif" font-size="12" fill="#7d7261">Lot</text>',
      "Brechung: Beim Übergang in Wasser wird der Lichtstrahl zum Lot hin geknickt."
    );
  }

  function figLens() {
    return svgFig(
      '<path d="M320 40c38 55 38 165 0 220-38-55-38-165 0-220z" fill="#e2f3ef" stroke="#0e7a6b" stroke-width="2"/>' +
      '<path d="M40 150h560" stroke="#7d7261" stroke-width="1.4"/>' +
      '<path d="M320 150v-70" stroke="#f2711c" stroke-width="4"/>' +
      '<path d="M320 80 500 150M320 80 320 150M320 80 140 150" stroke="#f2711c" stroke-width="1.8" fill="none"/>' +
      '<circle cx="420" cy="150" r="4" fill="#0e7a6b"/><circle cx="220" cy="150" r="4" fill="#0e7a6b"/>' +
      '<text x="408" y="180" font-family="Inter, sans-serif" font-size="12" fill="#0e7a6b">F</text>' +
      '<text x="208" y="180" font-family="Inter, sans-serif" font-size="12" fill="#0e7a6b">F</text>' +
      '<text x="290" y="55" font-family="Inter, sans-serif" font-size="12" fill="#f2711c">Gegenstand</text>',
      "Strahlengang an einer Sammellinse. Parallelstrahlen werden im Brennpunkt gebündelt."
    );
  }

  function figThermometer() {
    return svgFig(
      '<rect x="290" y="50" width="40" height="190" rx="20" fill="#fff" stroke="#b23b3b" stroke-width="2"/>' +
      '<rect x="300" y="150" width="20" height="110" rx="10" fill="#b23b3b"/>' +
      '<circle cx="310" cy="250" r="25" fill="#b23b3b"/>' +
      '<g stroke="#7d7261" stroke-width="1.4"><path d="M330 80h28M330 110h20M330 140h28M330 170h20M330 200h28"/></g>' +
      '<g font-family="Inter, sans-serif" font-size="12" fill="#4a4035"><text x="366" y="84">100 °C</text><text x="366" y="144">50 °C</text><text x="366" y="204">0 °C</text></g>' +
      '<text x="120" y="160" font-family="Inter, sans-serif" font-size="13" fill="#7d7261">Temperatur = mittlere</text>' +
      '<text x="120" y="180" font-family="Inter, sans-serif" font-size="13" fill="#7d7261">Teilchenbewegung</text>',
      "Temperatur misst die mittlere Bewegungsenergie der Teilchen."
    );
  }

  function figureHTML(kind) {
    switch (kind) {
      case "motion-graphs": return figMotionGraphs();
      case "force-vector": return figForceVector();
      case "newton-cart": return figNewtonCart();
      case "energy-chain": return figEnergyChain();
      case "pressure": return figPressure();
      case "circuit-series": return figCircuitSeries();
      case "circuit-parallel": return figCircuitParallel();
      case "shadow": return figShadow();
      case "reflection": return figReflection();
      case "refraction": return figRefraction();
      case "lens": return figLens();
      case "thermometer": return figThermometer();
      default: return "";
    }
  }

  /* ---------------- Shared render pieces ---------------- */

  function topicCard(t) {
    const st = stat(t.id);
    const qp = pct(st.c, t.quiz.length);
    const lp = pct(lessonsDone(t), t.lessons.length);
    return '<a class="topic-card" href="#/thema/' + t.id + '" style="' + areaVars(t.area) + '">' +
      '<div class="topic-top"><span class="topic-icon">' + icon(t.icon) + '</span><span class="topic-years">' + esc(areaOf(t.area).name) + "</span></div>" +
      "<h3>" + esc(t.title) + "</h3>" +
      "<p>" + esc(t.short) + "</p>" +
      '<div class="topic-meta"><span>' + icon("clock") + t.minutes + " Min.</span><span>" + icon("book") + t.lessons.length + " Lektionen</span><span>" + icon("target") + t.quiz.length + " Fragen</span></div>" +
      '<div class="topic-progress"><i style="width:' + lp + '%"></i></div>' +
      '<div class="topic-mini"><span>' + lp + '% gelernt</span><span>' + qp + "% Quiz</span></div>" +
      '<span class="arrow">' + icon("chevron") + "</span>" +
      "</a>";
  }

  function videoCard(v) {
    const t = topicById(v.topic);
    const seen = s.videosWatched.indexOf(v.id) !== -1;
    return '<a class="video-card" href="#/video/' + v.id + '" style="' + areaVars(t ? t.area : "mechanik") + '">' +
      '<div class="video-poster"><img src="' + v.poster + '" alt="" loading="lazy"><span class="video-play">' + icon("play") + '</span><span class="video-duration">' + esc(v.durationLabel) + "</span>" + (seen ? '<span class="video-seen">gesehen</span>' : "") + "</div>" +
      '<div class="video-body"><span class="video-ep">Folge ' + String(v.episode).padStart(2, "0") + " · " + esc(t ? t.title : "") + "</span><h3>" + esc(v.title) + "</h3><p>" + esc(v.subtitle) + '</p><span class="text-link">Video ansehen ' + icon("arrow") + "</span></div>" +
      "</a>";
  }

  function areaCard(id) {
    const a = areaOf(id);
    return '<a class="era-card" href="#/themen/' + id + '" style="' + areaVars(id) + '">' +
      "<b>" + esc(a.name) + "</b><small>" + esc(a.desc) + "</small><span>" + esc(a.span) + " →</span>" +
      "</a>";
  }

  function sectionHead(kicker, title, text, linkHref, linkText) {
    return '<div class="section-head"><div><p class="eyebrow">' + esc(kicker) + "</p><h2>" + title + "</h2></div>" +
      (text ? "<p>" + esc(text) + "</p>" : "") +
      (linkHref ? '<a class="text-link" href="' + linkHref + '">' + esc(linkText) + " " + icon("arrow") + "</a>" : "") +
      "</div>";
  }

  /* ---------------- Home ---------------- */

  function dailyQuestion() {
    const qs = allQuestions();
    return qs[dayOfYear() % qs.length];
  }

  function renderDaily() {
    const q = dailyQuestion();
    const done = s.daily && s.daily.date === dayKey() && s.daily.done;
    const options = q.options.map(function (o, i) {
      let cls = "daily-opt";
      if (done) {
        if (i === q.a) cls += " correct";
        if (i === s.daily.pick && i !== q.a) cls += " wrong";
      }
      return '<button class="' + cls + '" type="button" data-i="' + i + '"' + (done ? " disabled" : "") + ">" + esc(o) + "</button>";
    }).join("");
    return '<div class="daily-card" id="dailyCard">' +
      '<p class="eyebrow">Tagesfrage · ' + new Date().toLocaleDateString("de-DE", { day: "2-digit", month: "long" }) + "</p>" +
      '<p class="daily-q">' + esc(q.q) + "</p>" +
      '<div class="daily-opts">' + options + "</div>" +
      (done ? '<p class="daily-feedback">' + (s.daily.correct ? "Richtig! " : "Nicht ganz. ") + esc(q.e) + "</p>" : "") +
      "</div>";
  }

  function renderHome() {
    const p = overallPct();
    const qs = allQuestions();
    return '<div class="page">' +
      '<section class="hero"><div class="container hero-grid">' +
        '<div class="hero-copy">' +
          '<p class="eyebrow"><span class="pulse-dot"></span> Klasse 9 · Gymnasium · G9</p>' +
          "<h1>Physik <em>verstehen</em>,<br>nicht nur Formeln.</h1>" +
          '<p class="lead">Von der gleichförmigen Bewegung bis zur Linse: Erklärungen, Simulationen, Formeln und Training – ruhig, anschaulich und ohne Anmeldung.</p>' +
          '<div class="hero-cta"><a class="btn btn-primary" href="#/themen">' + icon("play") + " Themen starten</a>" +
          '<a class="btn btn-ghost" href="#/simulationen">' + icon("atom") + " Simulationslabor</a></div>" +
          '<div class="hero-stats"><span><b>' + D.topics.length + "</b> Themen</span><span><b>" + totalLessons() + "</b> Lektionen</span><span><b>" + qs.length + "</b> Quizfragen</span><span><b>5</b> Simulationen</span></div>" +
        "</div>" +
        '<div class="hero-visual">' +
          '<span class="chip chip-1">F = m · a</span><span class="chip chip-2">U = R · I</span><span class="chip chip-3">v = s / t</span>' +
          '<div class="messkarte"><div class="messkarte-head"><span class="lab-dots"><i></i><i></i><i></i></span> PhysikLab · Versuch 01 <span class="mess-status">live</span></div>' +
            '<div class="pendel-stage"><svg viewBox="0 0 300 230" aria-hidden="true">' +
              '<path d="M34 30h232" stroke="#16243c" stroke-width="3" stroke-linecap="round" opacity=".45"/>' +
              '<g class="pendel-arm"><path d="M150 30 150 175" stroke="#16243c" stroke-width="3.5"/><circle cx="150" cy="185" r="20" fill="#f2711c" stroke="#16243c" stroke-width="3"/></g>' +
              '<circle cx="150" cy="30" r="5" fill="#16243c"/>' +
              '<path d="M52 205h196" stroke="#16243c" stroke-width="1.2" stroke-dasharray="4 5" opacity=".28"/>' +
            "</svg></div>" +
            '<div class="mess-values"><div><b>1,00 m</b><span>Fadenlänge</span></div><div><b>2,01 s</b><span>Periode</span></div><div><b>9,81</b><span>m/s²</span></div></div>' +
          "</div>" +
          '<p class="hero-note">' + icon("check") + " Keine Anmeldung · Fortschritt bleibt in deinem Browser</p>" +
        "</div>" +
      "</div></section>" +

      '<section class="section tight"><div class="container">' +
        sectionHead("Die vier Bereiche", "Physik ist <em>überall</em>", "Mechanik, Elektrizität, Optik und Wärme – vier Zugänge zur Welt.", "#/themen", "Alle Themen") +
        '<div class="era-strip">' + Object.keys(D.areas).map(areaCard).join("") + "</div>" +
      "</div></section>" +

      '<section class="section"><div class="container">' +
        sectionHead("Dein Lernweg", "Themen, die <em>aufeinander aufbauen</em>", "Jedes Thema verbindet Erklärung, Beispiele, Quiz und passende Simulationen.", "#/themen", "Alle Themen") +
        '<div class="topic-grid">' + D.topics.slice(0, 6).map(topicCard).join("") + "</div>" +
      "</div></section>" +

      '<section class="section alt"><div class="container">' +
        sectionHead("Simulationslabor", "Ausprobieren statt <em>nur lesen</em>", "Verändere Werte und beobachte sofort, was passiert. Keine Installation, kein Plugin.") +
        '<div class="sim-teaser">' +
          '<a class="sim-teaser-card" href="#/simulation/bewegung" style="--area:#f2711c"><span class="sim-ico">' + icon("motion") + "</span><b>Bewegungslabor</b><p>Geschwindigkeit und Beschleunigung einstellen – Weg und v-t-Diagramm live verfolgen.</p><span>Simulation öffnen →</span></a>" +
          '<a class="sim-teaser-card" href="#/simulation/kraft" style="--area:#f2711c"><span class="sim-ico">' + icon("force") + "</span><b>Kräftelabor</b><p>Zwei Kräfte im Winkel addieren und die resultierende Kraft sehen.</p><span>Simulation öffnen →</span></a>" +
          '<a class="sim-teaser-card" href="#/simulation/stromkreis" style="--area:#2563c9"><span class="sim-ico">' + icon("circuit") + "</span><b>Stromkreislabor</b><p>Reihe und Parallel vergleichen: Spannung, Strom und Widerstand berechnen.</p><span>Simulation öffnen →</span></a>" +
          '<a class="sim-teaser-card" href="#/simulation/linse" style="--area:#0e7a6b"><span class="sim-ico">' + icon("lens") + "</span><b>Linsenlabor</b><p>Gegenstandsweite und Brennweite verändern – Bild und Strahlengang beobachten.</p><span>Simulation öffnen →</span></a>" +
        "</div>" +
      "</div></section>" +

      '<section class="section"><div class="container">' +
        sectionHead("Lernvideos", "In einer Minute <em>durch ein Thema</em>", "Vier kurze Filme mit Sprecher, echten Bildern und den wichtigsten Formeln – ideal als Einstieg oder Wiederholung.", "#/videos", "Alle Videos") +
        '<div class="video-grid">' + V.map(videoCard).join("") + "</div>" +
      "</div></section>" +

      '<section class="section"><div class="container">' +
        '<div class="daily-grid"><div id="dailyHost">' + renderDaily() + "</div>" +
          '<div class="daily-card dark quote-card"><div><div class="quote-mark">„</div><blockquote>' + esc(D.quotes[dayOfYear() % D.quotes.length].t) + '</blockquote></div><cite>' + esc(D.quotes[dayOfYear() % D.quotes.length].s) + "</cite></div>" +
        "</div>" +
      "</div></section>" +

      '<section class="section tight"><div class="container">' +
        '<div class="cta-band"><div><p class="kicker light">Bereit für die Klassenarbeit?</p><h2>Prüfe dein Wissen in <em>20 Fragen</em>.</h2><p>Die Klassenarbeit simuliert 20 Minuten Prüfung mit Timer, Note und Auswertung. Ohne Anmeldung, direkt im Browser.</p></div><a class="btn btn-gold" href="#/training">Klassenarbeit starten ' + icon("arrow") + "</a></div>" +
      "</div></section>" +
    "</div>";
  }

  function mountHome() {
    mountDaily();
  }

  function mountDaily() {
    const card = $("#dailyCard");
    if (!card) return;
    card.querySelectorAll(".daily-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const q = dailyQuestion();
        const pick = Number(btn.dataset.i);
        const ok = pick === q.a;
        s.daily = { date: dayKey(), done: true, correct: ok, pick: pick };
        Store.save();
        recordAnswer(q._topic, ok);
        SFX.play(ok ? "correct" : "wrong");
        if (ok) confetti();
        const host = $("#dailyHost");
        if (host) { host.innerHTML = renderDaily(); mountDaily(); }
      });
    });
  }

  /* ---------------- Themen ---------------- */

  let topicFilter = "all";

  function renderThemen(initialArea) {
    topicFilter = initialArea && (initialArea === "all" || D.areas[initialArea]) ? initialArea : "all";
    const chips = [{ id: "all", name: "Alle" }].concat(Object.keys(D.areas).map(function (k) {
      return { id: k, name: D.areas[k].name };
    })).map(function (c) {
      return '<button class="filter-chip' + (topicFilter === c.id ? " active" : "") + '" type="button" data-area="' + c.id + '">' + esc(c.name) + "</button>";
    }).join("");
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Themen</span></div>' +
        '<p class="eyebrow">Klasse 9 · G9</p><h1>Alle Themen im <em>Überblick</em></h1>' +
        '<p class="lead">Elf Themen aus vier Bereichen. Wähle einen Schwerpunkt oder filtere nach Bereich.</p>' +
        '<div class="filter-bar">' + chips + '<div class="search-wrap">' + icon("search") + '<input id="topicSearch" type="search" placeholder="Thema suchen …" aria-label="Themen durchsuchen"></div></div>' +
      "</div></section>" +
      '<section class="section tight"><div class="container">' +
        '<div class="row-between" style="margin-bottom:14px"><p class="small muted" id="topicCount">' + D.topics.length + " Themen</p><p class=\"small muted\">" + totalQuestions() + " Quizfragen</p></div>" +
        '<div class="topic-grid" id="topicGrid">' + D.topics.map(function (t) {
          return '<div class="topic-wrap" data-area="' + t.area + '" data-search="' + esc((t.title + " " + t.short + " " + areaOf(t.area).name).toLowerCase()) + '">' + topicCard(t) + "</div>";
        }).join("") + "</div>" +
        '<div class="empty-note hidden" id="topicEmpty">Kein Thema gefunden. Ändere den Filter oder den Suchbegriff.</div>' +
      "</div></section>" +
    "</div>";
  }

  function mountThemen() {
    const grid = $("#topicGrid");
    const search = $("#topicSearch");
    let q = "";
    function apply() {
      let shown = 0;
      $$(".topic-wrap", grid).forEach(function (w) {
        const areaOk = topicFilter === "all" || w.dataset.area === topicFilter;
        const searchOk = !q || w.dataset.search.indexOf(q) !== -1;
        const show = areaOk && searchOk;
        w.hidden = !show;
        if (show) shown++;
      });
      $("#topicCount").textContent = shown + (shown === 1 ? " Thema" : " Themen");
      $("#topicEmpty").classList.toggle("hidden", shown > 0);
    }
    $$(".filter-chip").forEach(function (b) {
      b.addEventListener("click", function () {
        topicFilter = b.dataset.area;
        $$(".filter-chip").forEach(function (x) { x.classList.toggle("active", x === b); });
        apply();
      });
    });
    if (search) search.addEventListener("input", function () { q = search.value.trim().toLowerCase(); apply(); });
    apply();
  }

  /* ---------------- Topic page ---------------- */

  function renderTopic(t) {
    const a = areaOf(t.area);
    const st = stat(t.id);
    const qp = pct(st.c, t.quiz.length);
    const lp = pct(lessonsDone(t), t.lessons.length);
    const idx = D.topics.indexOf(t);
    const prev = D.topics[(idx - 1 + D.topics.length) % D.topics.length];
    const next = D.topics[(idx + 1) % D.topics.length];
    const simId = simForTopic(t.id);
    const video = videoForTopic(t.id);
    const areaFormulas = D.formulas.filter(function (f) { return f.area === t.area; }).slice(0, 5);
    return '<div class="page" style="' + areaVars(t.area) + '">' +
      '<section class="topic-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><a href="#/themen">Themen</a><span class="sep">/</span><span>' + esc(t.title) + "</span></div>" +
        '<div class="topic-hero-grid"><div>' +
          '<p class="eyebrow" style="color:' + a.color + '">' + esc(a.name) + " · Klasse 9</p>" +
          "<h1>" + esc(t.title) + "</h1>" +
          '<p class="lead">' + esc(t.intro) + "</p>" +
          '<div class="topic-facts"><span class="fact-pill">' + icon("clock") + t.minutes + " Minuten</span><span class=\"fact-pill\">" + icon("book") + t.lessons.length + " Lektionen</span><span class=\"fact-pill\">" + icon("target") + t.quiz.length + " Quizfragen</span><span class=\"fact-pill\">" + icon("progress") + "Level " + t.level + "</span></div>" +
          '<div class="hero-cta"><a class="btn btn-primary" href="#/lektion/' + t.id + "/" + t.lessons[0].id + '">Erste Lektion starten ' + icon("arrow") + "</a>" +
          (video ? '<a class="btn btn-ghost" href="#/video/' + video.id + '">' + icon("play") + " Lernvideo</a>" : "") +
          (simId ? '<a class="btn btn-quiet" href="#/simulation/' + simId + '">' + icon("atom") + " Simulation</a>" : "") + "</div>" +
        "</div>" +
        '<aside class="topic-aside"><h3>Das kannst du danach</h3><ul class="goal-list">' + t.goals.map(function (g, i) {
          return "<li><i>" + (i + 1) + "</i><span>" + esc(g) + "</span></li>";
        }).join("") + '</ul><div class="progress-row"><div class="pr-top"><span>Lektionen</span><b>' + lp + '%</b></div><div class="progress-bar"><i style="width:' + lp + '%"></i></div><div class="pr-top" style="margin-top:8px"><span>Quiz</span><b>' + qp + '%</b></div><div class="progress-bar"><i style="width:' + qp + '%"></i></div></div></aside>' +
        "</div>" +
      "</div></section>" +

      '<section class="section tight"><div class="container lesson-layout">' +
        '<div class="lesson-main">' +
          '<div class="lesson-list">' + t.lessons.map(function (l, i) {
            const done = !!s.lessons[lessonKey(t.id, l.id)];
            return '<a class="lesson-row' + (done ? " done" : "") + '" href="#/lektion/' + t.id + "/" + l.id + '"><span class="lesson-num">' + (done ? "✓" : i + 1) + '</span><span class="lesson-txt"><b>' + esc(l.title) + "</b><small>" + l.minutes + " Minuten · " + l.blocks.length + " Bausteine</small></span>" + icon("chevron") + "</a>";
          }).join("") + "</div>" +
          '<div class="merksatz"><b>Merke</b><p>' + esc(t.merksatz) + "</p></div>" +
          '<article class="lesson-card" id="quiz"><div class="quiz-head"><h3>Quiz zu diesem Thema</h3><span class="quiz-count" id="lessonQuizCount">' + t.quiz.length + " Fragen</span></div><div id=\"lessonQuiz\"></div></article>" +
          '<div class="row-between" style="margin-top:6px"><a class="btn btn-quiet small" href="#/thema/' + prev.id + '">← ' + esc(prev.title) + '</a><a class="btn btn-ghost small" href="#/thema/' + next.id + '">' + esc(next.title) + " →</a></div>" +
        "</div>" +
        '<aside class="lesson-side">' +
          '<div class="side-card"><h4>Lektionen</h4><nav class="side-nav">' + t.lessons.map(function (l, i) {
            return '<a href="#/lektion/' + t.id + "/" + l.id + '"><i></i>' + esc(l.title) + "</a>";
          }).join("") + '<a href="#quiz" data-scroll="quiz"><i></i>Quiz</a></nav></div>' +
          (video ? '<div class="side-card"><h4>Lernvideo</h4><p class="small muted">' + esc(video.subtitle) + ' · ' + esc(video.durationLabel) + '</p><a class="text-link" style="margin-top:8px" href="#/video/' + video.id + '">Video ansehen ' + icon("arrow") + "</a></div>" : "") +
          (simId ? '<div class="side-card"><h4>Simulation</h4><p class="small muted">Probiere die passende Simulation aus und verändere die Werte selbst.</p><a class="text-link" style="margin-top:8px" href="#/simulation/' + simId + '">Zum Labor ' + icon("arrow") + "</a></div>" : "") +
          '<div class="side-card"><h4>Formeln</h4>' + areaFormulas.map(function (f) {
            return '<p class="side-formula"><b>' + esc(f.name) + '</b><code>' + esc(f.formula) + "</code></p>";
          }).join("") + '<a class="text-link" style="margin-top:10px" href="#/formeln">Alle Formeln ' + icon("arrow") + "</a></div>" +
        "</aside>" +
      "</div></section>" +
    "</div>";
  }

  function mountTopic(t) {
    $$("[data-scroll]").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        const el = document.getElementById(a.dataset.scroll);
        if (el) {
          const y = el.getBoundingClientRect().top + window.pageYOffset - 92;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      });
    });
    const root = $("#lessonQuiz");
    if (!root) return;
    root.innerHTML = '<div class="quiz-result" style="padding:22px 8px"><div class="big">' + t.quiz.length + '</div><h3>Fragen warten auf dich</h3><p>Beantworte die Fragen und merke dir die Begründungen. Falsche Antworten kosten nichts – sie zeigen dir, wo du nachlesen solltest.</p><button class="btn btn-primary" id="startLessonQuiz" type="button">' + icon("play") + " Quiz starten</button></div>";
    $("#startLessonQuiz").addEventListener("click", function () {
      SFX.play("click");
      startQuiz(root, topicQuestions(t), { mode: "topic", topicId: t.id, title: t.title, total: t.quiz.length });
    });
  }

  /* ---------------- Lesson page ---------------- */

  function blockHTML(b) {
    switch (b.t) {
      case "p":
        return "<p>" + esc(b.text) + "</p>";
      case "def":
        return '<div class="def-box"><span class="def-label">Definition</span><p><b>' + esc(b.term) + "</b> – " + esc(b.text) + "</p></div>";
      case "note":
        return '<aside class="note-box"><span class="note-icon">' + icon("spark") + "</span><div><b>" + esc(b.label || "Merke") + "</b><p>" + esc(b.text) + "</p></div></aside>";
      case "list":
        return '<ul class="lesson-list-ul">' + b.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>";
      case "formula":
        return '<div class="formula-box"><div class="formula-lines">' + b.lines.map(function (l) { return "<code>" + esc(l) + "</code>"; }).join("") + "</div>" + (b.caption ? "<small>" + esc(b.caption) + "</small>" : "") + "</div>";
      case "example":
        return '<div class="example-box"><h4>' + icon("target") + "<span>" + esc(b.title) + "</span></h4><ol>" + b.steps.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ol><div class="example-result"><b>Ergebnis</b><span>' + esc(b.result) + "</span></div></div>";
      case "figure":
        return figureHTML(b.kind) + (b.caption ? "" : "");
      case "table":
        return '<table class="data-table"><thead><tr>' + b.head.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" + b.rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
      default:
        return "";
    }
  }

  function renderLesson(t, lesson) {
    const a = areaOf(t.area);
    const idx = t.lessons.indexOf(lesson);
    const prev = idx > 0 ? t.lessons[idx - 1] : null;
    const next = idx < t.lessons.length - 1 ? t.lessons[idx + 1] : null;
    const done = !!s.lessons[lessonKey(t.id, lesson.id)];
    return '<div class="page" style="' + areaVars(t.area) + '">' +
      '<section class="page-hero" style="padding-bottom:20px"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><a href="#/themen">Themen</a><span class="sep">/</span><a href="#/thema/' + t.id + '">' + esc(t.title) + '</a><span class="sep">/</span><span>Lektion ' + (idx + 1) + "</span></div>" +
        '<p class="eyebrow" style="color:' + a.color + '">' + esc(a.name) + " · " + esc(t.title) + "</p>" +
        '<h1 style="font-family:var(--display);font-size:clamp(34px,4.6vw,56px);letter-spacing:-.045em;line-height:1;margin-top:10px">' + esc(lesson.title) + "</h1>" +
        '<p class="lead" style="font-size:15px;margin-top:12px">' + lesson.minutes + " Minuten · " + t.lessons.length + " Lektionen im Thema</p>" +
      "</div></section>" +
      '<section class="section tight"><div class="container lesson-layout">' +
        '<div class="lesson-main">' +
          '<article class="lesson-card">' + lesson.blocks.map(blockHTML).join("") + "</article>" +
          '<div class="lesson-actions"><button class="btn ' + (done ? "btn-quiet" : "btn-primary") + '" id="markLesson" type="button" data-topic="' + t.id + '" data-lesson="' + lesson.id + '">' + (done ? icon("check") + " Gelernt" : icon("check") + " Lektion abschließen") + "</button>" +
          (next ? '<a class="btn btn-ghost" href="#/lektion/' + t.id + "/" + next.id + '">Nächste Lektion ' + icon("arrow") + "</a>" : '<a class="btn btn-primary" href="#/thema/' + t.id + '">Zum Quiz ' + icon("arrow") + "</a>") + "</div>" +
          '<div class="row-between lesson-nav-row">' + (prev ? '<a class="lesson-nav-link" href="#/lektion/' + t.id + "/" + prev.id + '">← <span><small>Vorherige Lektion</small><b>' + esc(prev.title) + "</b></span></a>" : "<span></span>") +
          '<a class="lesson-nav-link right" href="#/thema/' + t.id + '"><span><small>Zurück zum Thema</small><b>' + esc(t.title) + "</b></span> →</a></div>" +
        "</div>" +
        '<aside class="lesson-side">' +
          '<div class="side-card"><h4>In diesem Thema</h4><nav class="side-nav">' + t.lessons.map(function (l, i) {
            const d = !!s.lessons[lessonKey(t.id, l.id)];
            return '<a href="#/lektion/' + t.id + "/" + l.id + '"' + (l.id === lesson.id ? ' class="active"' : "") + '><i></i>' + (d ? "✓ " : "") + esc(l.title) + "</a>";
          }).join("") + "</nav></div>" +
          '<div class="side-card"><h4>Merksatz</h4><p class="side-quote">„' + esc(t.merksatz) + "“</p></div>" +
          '<div class="side-card"><h4>Weiterüben</h4><p class="small muted">Teste dich mit den ' + t.quiz.length + " Fragen zu diesem Thema.</p><a class=\"text-link\" style=\"margin-top:8px\" href=\"#/thema/" + t.id + '">Zum Quiz ' + icon("arrow") + "</a></div>" +
        "</aside>" +
      "</div></section>" +
    "</div>";
  }

  function mountLesson(t, lesson) {
    const btn = $("#markLesson");
    if (btn) btn.addEventListener("click", function () {
      const was = !!s.lessons[lessonKey(t.id, lesson.id)];
      if (was) { toast("Diese Lektion hast du schon abgeschlossen.", "xp", "✓"); return; }
      markLessonDone(t, lesson);
      btn.className = "btn btn-quiet";
      btn.innerHTML = icon("check") + " Gelernt";
    });
  }

  /* ---------------- Quiz engine ---------------- */

  let activeTimer = null;

  function clearActiveTimer() {
    if (activeTimer) { clearInterval(activeTimer); activeTimer = null; }
  }

  function gradeFor(p) {
    if (p >= 92) return 1;
    if (p >= 81) return 2;
    if (p >= 66) return 3;
    if (p >= 50) return 4;
    if (p >= 30) return 5;
    return 6;
  }
  function gradeLabel(g) {
    return { 1: "sehr gut", 2: "gut", 3: "befriedigend", 4: "ausreichend", 5: "mangelhaft", 6: "ungenügend" }[g];
  }

  function startQuiz(root, questions, opts) {
    clearActiveTimer();
    opts = opts || {};
    const total = questions.length;
    const state = { i: 0, score: 0, answers: [], done: false, remaining: opts.seconds || 0 };
    let timerEl = null;

    function drawTimer() {
      if (!timerEl) return;
      const m = Math.floor(state.remaining / 60);
      const sec = state.remaining % 60;
      timerEl.textContent = String(m).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
      timerEl.classList.toggle("warn", state.remaining <= 60);
    }

    function startTimer() {
      if (!opts.seconds) return;
      activeTimer = setInterval(function () {
        state.remaining -= 1;
        drawTimer();
        if (state.remaining <= 0) { clearActiveTimer(); finish(true); }
      }, 1000);
    }

    function draw() {
      if (state.done) return;
      const q = questions[state.i];
      const letters = ["A", "B", "C", "D"];
      root.innerHTML = '<div class="quiz-card" style="' + (q._area ? areaVars(q._area) : "") + '">' +
        '<div class="quiz-head"><h3>' + esc(opts.title || "Training") + '</h3><div style="display:flex;align-items:center;gap:9px"><span class="quiz-count">Frage ' + (state.i + 1) + " / " + total + "</span>" + (opts.seconds ? '<span class="timer" id="quizTimer">--:--</span>' : "") + "</div></div>" +
        '<div class="quiz-progress"><i style="width:' + Math.round((state.i / total) * 100) + '%"></i></div>' +
        '<p class="q-text">' + esc(q.q) + "</p>" +
        '<div class="options">' + q.options.map(function (o, i) {
          return '<button class="opt" type="button" data-i="' + i + '"><span class="key">' + letters[i] + "</span><span>" + esc(o) + "</span></button>";
        }).join("") + "</div>" +
        '<div class="explain" id="quizExplain" hidden></div>' +
        '<div class="quiz-foot"><span class="hint" id="quizHint">Antippen, um zu antworten.</span><button class="btn btn-primary small" id="quizNext" type="button" hidden>Weiter ' + icon("arrow") + "</button></div>" +
        "</div>";
      timerEl = $("#quizTimer");
      drawTimer();
      let answered = false;
      $$(".opt", root).forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (answered) return;
          answered = true;
          const pick = Number(btn.dataset.i);
          const ok = pick === q.a;
          $$(".opt", root).forEach(function (b, i) {
            b.disabled = true;
            if (i === q.a) b.classList.add("correct");
            if (i === pick && !ok) b.classList.add("wrong");
          });
          state.answers.push({ q: q, pick: pick, ok: ok });
          if (ok) state.score++;
          recordAnswer(q._topic || opts.topicId, ok);
          SFX.play(ok ? "correct" : "wrong");
          const ex = $("#quizExplain");
          ex.hidden = false;
          ex.textContent = (ok ? "Richtig. " : "Richtig ist: " + q.options[q.a] + ". ") + q.e;
          const next = $("#quizNext");
          next.hidden = false;
          next.innerHTML = (state.i === total - 1 ? "Ergebnis ansehen " : "Weiter ") + icon("arrow");
          next.addEventListener("click", function () {
            SFX.play("click");
            state.i++;
            if (state.i >= total) finish(false);
            else draw();
          });
          $("#quizHint").textContent = ok ? "Stark! Weiter geht's." : "Kurz nachlesen lohnt sich.";
        });
      });
    }

    function finish(timeUp) {
      if (state.done) return;
      state.done = true;
      clearActiveTimer();
      const correct = state.score;
      const p = pct(correct, total);
      const grade = gradeFor(p);
      const wrong = state.answers.filter(function (a) { return !a.ok; });
      if (p === 100) { s.perfectRuns = (s.perfectRuns || 0) + 1; }
      if (opts.mode === "exam") {
        s.exams.push({ date: new Date().toISOString(), pct: p, correct: correct, total: total, grade: grade });
        if (s.exams.length > 12) s.exams = s.exams.slice(-12);
      }
      addXp(20 + (p >= 80 ? 20 : 0));
      Store.save();
      checkBadges();
      if (p >= 80) { confetti(); SFX.play("finish"); }
      else SFX.play("click");
      const title = p >= 92 ? "Sehr stark!" : p >= 66 ? "Das sitzt schon gut." : p >= 50 ? "Bestanden – mit Lücken." : "Noch eine Runde?";
      root.innerHTML = '<div class="quiz-card" style="' + (opts.mode === "exam" ? areaVars("mechanik") : "") + '"><div class="quiz-result">' +
        '<div class="big">' + p + "%</div>" +
        "<h3>" + title + "</h3>" +
        "<p>" + (timeUp ? "Die Zeit ist abgelaufen. " : "") + "Du hast " + correct + " von " + total + " Fragen richtig beantwortet." + (opts.mode === "exam" ? " Note: <b>" + grade + " (" + gradeLabel(grade) + ")</b>." : "") + "</p>" +
        '<div class="score-line"><div><b>' + correct + "</b><span>richtig</span></div><div><b>" + (total - correct) + "</b><span>falsch</span></div><div><b>+" + (20 + (p >= 80 ? 20 : 0)) + "</b><span>XP</span></div></div>" +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center"><button class="btn btn-primary" id="quizAgain" type="button">' + icon("reset") + ' Nochmal</button><a class="btn btn-ghost" href="#/themen">Zu den Themen</a><a class="btn btn-quiet" href="#/fortschritt">Fortschritt</a></div>' +
        (wrong.length ? '<div class="review-list"><h4 style="font-family:var(--display);font-size:13px;margin:6px 0 2px">Das solltest du nachlesen</h4>' + wrong.map(function (a) {
          return '<div class="review-item"><b>' + esc(a.q.q) + '</b><span class="no">Deine Antwort: ' + esc(a.q.options[a.pick]) + '</span><br><span class="ok">Richtig: ' + esc(a.q.options[a.q.a]) + "</span></div>";
        }).join("") + "</div>" : "") +
        "</div></div>";
      const again = $("#quizAgain");
      if (again) again.addEventListener("click", function () { startQuiz(root, questions, opts); });
    }

    draw();
    startTimer();
  }

  /* ---------------- Videos ---------------- */

  function renderVideos() {
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Videos</span></div>' +
        '<p class="eyebrow">Lernvideos</p><h1>Physik in <em>Bewegung</em></h1>' +
        '<p class="lead">Vier kurze Lernfilme mit deutscher Sprecherstimme, echten Bildern und den wichtigsten Formeln. Jeder Film dauert etwa eine Minute – perfekt als Einstieg oder zum Wiederholen.</p>' +
      "</div></section>" +
      '<section class="section tight"><div class="container"><div class="video-grid large">' + V.map(videoCard).join("") + "</div>" +
        '<div class="video-note"><span class="video-note-ico">' + icon("play") + '</span><div><b>So funktionieren die Filme</b><p>Jeder Film hat Kapitelmarken und ein Transkript. Du kannst direkt zu einer Stelle springen oder den Film einfach laufen lassen. Die Bilder stammen von Wikimedia Commons und sind unter den jeweiligen Lizenzen frei nutzbar; die Musik wurde eigens für PhysikLab synthetisiert. Die Nachweise stehen auf jeder Videoseite.</p></div></div>' +
      "</div></section>" +
    "</div>";
  }

  function renderVideo(id) {
    const v = videoById(id);
    if (!v) return null;
    const t = topicById(v.topic);
    return '<div class="page" style="' + areaVars(t ? t.area : "mechanik") + '">' +
      '<section class="page-hero" style="padding-bottom:18px"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><a href="#/videos">Videos</a><span class="sep">/</span><span>' + esc(v.title) + "</span></div>" +
        '<p class="eyebrow" style="color:' + (t ? areaOf(t.area).color : "var(--oxblood)") + '">Folge ' + String(v.episode).padStart(2, "0") + " · " + esc(t ? areaOf(t.area).name : "Physik") + "</p>" +
        '<h1 style="font-family:var(--display);font-size:clamp(34px,4.8vw,58px);letter-spacing:-.045em;line-height:1;margin-top:10px">' + esc(v.title) + "</h1>" +
        '<p class="lead" style="font-size:15px;margin-top:12px">' + esc(v.subtitle) + " · " + esc(v.durationLabel) + " Minuten</p>" +
      "</div></section>" +
      '<section class="section tight"><div class="container">' +
        '<div class="video-player-wrap"><video id="videoPlayer" controls preload="metadata" poster="' + v.poster + '"><source src="' + v.src + '" type="video/mp4"></video></div>' +
        '<div class="video-layout">' +
          '<div class="video-main"><div class="video-description"><h2>Worum geht es?</h2><p>' + esc(v.description) + "</p></div>" +
            '<div class="panel"><h3>Kapitel</h3><div class="chapter-list">' + v.chapters.map(function (c, i) {
              return '<button class="chapter-row" type="button" data-t="' + c.t + '"><span class="chapter-no">' + String(i + 1).padStart(2, "0") + '</span><span class="chapter-txt"><b>' + esc(c.title) + "</b><small>" + esc(c.label) + " · " + timeLabel(c.t) + "</small></span><span class=\"chapter-time\">" + timeLabel(c.t) + "</span></button>";
            }).join("") + "</div></div>" +
            '<details class="panel transcript"><summary>Transkript anzeigen</summary><div class="transcript-body">' + v.chapters.map(function (c) {
              return "<p><b>" + esc(c.title) + ".</b> " + esc(c.text) + "</p>";
            }).join("") + "</div></details>" +
          "</div>" +
          '<aside class="video-side">' +
            '<div class="side-card"><h4>Passendes Thema</h4><p class="small muted">' + esc(t ? t.short : "") + '</p><a class="text-link" style="margin-top:8px" href="#/thema/' + v.topic + '">Zum Thema ' + icon("arrow") + "</a></div>" +
            '<div class="side-card"><h4>Bild &amp; Musik</h4><ul class="credit-list">' + v.credits.map(function (c) {
              return "<li><b>" + esc(c.artist) + "</b><span>" + esc(c.license) + '</span><a href="' + esc(c.page) + '" target="_blank" rel="noopener">Wikimedia Commons ↗</a></li>';
            }).join("") + "</ul><p class=\"credit-music\"><b>" + esc(v.music || "PhysikLab Theme") + "</b><span>" + esc(v.musicNote || "Eigene Komposition.") + "</span></p></div>" +
            '<div class="side-card"><h4>Weiterlernen</h4><p class="small muted">Teste dein Wissen mit den Quizfragen zu diesem Thema.</p><a class="text-link" style="margin-top:8px" href="#/thema/' + v.topic + '">Zum Quiz ' + icon("arrow") + "</a></div>" +
          "</aside>" +
        "</div>" +
        '<div class="row-between mt-24"><a class="btn btn-ghost small" href="#/videos">← Alle Videos</a><a class="btn btn-primary small" href="#/thema/' + v.topic + '">Thema öffnen ' + icon("arrow") + "</a></div>" +
      "</div></section></div>";
  }

  function mountVideo(id) {
    const v = videoById(id);
    const player = $("#videoPlayer");
    if (!v || !player) return;
    let marked = false;
    function seen() {
      if (marked) return;
      marked = true;
      markVideoWatched(v.id);
    }
    player.addEventListener("play", seen);
    player.addEventListener("ended", seen);
    $$(".chapter-row").forEach(function (b) {
      b.addEventListener("click", function () {
        const t = Number(b.dataset.t);
        if (isFinite(t)) {
          player.currentTime = t;
          player.play().catch(function () {});
          seen();
          SFX.play("click");
        }
      });
    });
  }

  /* ---------------- Simulations ---------------- */

  let activeCleanup = null;

  const SIMS = [
    { id: "bewegung", area: "mechanik", name: "Bewegungslabor", icon: "motion", desc: "Geschwindigkeit und Beschleunigung einstellen, Weg und v-t-Diagramm live beobachten.", topic: "bewegungen" },
    { id: "kraft", area: "mechanik", name: "Kräftelabor", icon: "force", desc: "Zwei Kräfte im Winkel addieren und die resultierende Kraft sichtbar machen.", topic: "kraefte" },
    { id: "stromkreis", area: "elektrizitaet", name: "Stromkreislabor", icon: "circuit", desc: "Reihen- und Parallelschaltung vergleichen: U, I, R und Leistung berechnen.", topic: "widerstand" },
    { id: "linse", area: "optik", name: "Linsenlabor", icon: "lens", desc: "Gegenstandsweite und Brennweite verändern – Bild und Strahlengang beobachten.", topic: "brechung-linsen" },
    { id: "waerme", area: "waerme", name: "Mischungslabor", icon: "heat", desc: "Warmes und kaltes Wasser mischen und die Mischungstemperatur berechnen.", topic: "waerme-energie" }
  ];

  function renderSims() {
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Simulationen</span></div>' +
        '<p class="eyebrow">Simulationslabor</p><h1>Physik zum <em>Anfassen</em></h1>' +
        '<p class="lead">Verändere die Werte und beobachte sofort die Wirkung. Die Simulationen laufen komplett in deinem Browser – ohne Installation und ohne Datenübertragung.</p>' +
      "</div></section>" +
      '<section class="section tight"><div class="container"><div class="sim-grid">' + SIMS.map(function (sim) {
        return '<a class="sim-card" href="#/simulation/' + sim.id + '" style="' + areaVars(sim.area) + '"><span class="sim-card-top"><span class="sim-ico">' + icon(sim.icon) + "</span>" + (s.sims.indexOf(sim.id) !== -1 ? '<span class="sim-done">ausprobiert</span>' : "") + "</span><h3>" + esc(sim.name) + "</h3><p>" + esc(sim.desc) + '</p><span class="text-link">Labor öffnen ' + icon("arrow") + "</span></a>";
      }).join("") + "</div></div></section>" +
    "</div>";
  }

  function renderSim(id) {
    const sim = SIMS.find(function (x) { return x.id === id; });
    if (!sim) return null;
    const a = areaOf(sim.area);
    let body = "";
    if (id === "bewegung") {
      body = '<div class="sim-layout"><div class="sim-stage"><canvas id="motionCanvas" width="900" height="420"></canvas></div>' +
        '<aside class="sim-panel"><h3>Steuerung</h3>' +
          '<label class="sim-control"><span>Anfangsgeschwindigkeit v₀ <b id="v0Out">10 m/s</b></span><input id="v0" type="range" min="0" max="30" step="1" value="10"></label>' +
          '<label class="sim-control"><span>Beschleunigung a <b id="aOut">0 m/s²</b></span><input id="acc" type="range" min="-4" max="4" step="0.5" value="0"></label>' +
          '<div class="sim-buttons"><button class="btn btn-primary small" id="simStart" type="button">' + icon("play") + ' Start</button><button class="btn btn-ghost small" id="simPause" type="button">Pause</button><button class="btn btn-quiet small" id="simReset" type="button">' + icon("reset") + ' Zurücksetzen</button></div>' +
          '<div class="sim-readout"><div><span>Zeit t</span><b id="roT">0,0 s</b></div><div><span>Weg s</span><b id="roS">0,0 m</b></div><div><span>Geschwindigkeit v</span><b id="roV">10,0 m/s</b></div></div>' +
          '<p class="small muted">Das Diagramm zeigt die Geschwindigkeit über der Zeit. Eine waagerechte Linie bedeutet gleichförmige Bewegung, eine Gerade mit Steigung bedeutet Beschleunigung.</p>' +
        "</aside></div>" +
        '<div class="sim-explain"><h3>Was passiert?</h3><p>Der Wagen startet mit v₀. Ist a = 0, bleibt die Geschwindigkeit konstant und der Weg wächst linear. Bei positivem a wird der Wagen schneller, bei negativem a bremst er. Die Fläche unter der v-t-Kurve entspricht dem zurückgelegten Weg.</p></div>';
    } else if (id === "kraft") {
      body = '<div class="sim-layout"><div class="sim-stage sim-stage-pad"><div id="forceSvg" class="force-svg"></div></div>' +
        '<aside class="sim-panel"><h3>Steuerung</h3>' +
          '<label class="sim-control"><span>Kraft F₁ <b id="f1Out">6 N</b></span><input id="f1" type="range" min="0" max="10" step="0.5" value="6"></label>' +
          '<label class="sim-control"><span>Kraft F₂ <b id="f2Out">4 N</b></span><input id="f2" type="range" min="0" max="10" step="0.5" value="4"></label>' +
          '<label class="sim-control"><span>Winkel α <b id="angOut">60°</b></span><input id="ang" type="range" min="0" max="180" step="5" value="60"></label>' +
          '<label class="sim-control"><span>Masse m <b id="mOut">2 kg</b></span><input id="mass" type="range" min="1" max="20" step="0.5" value="2"></label>' +
          '<div class="sim-readout"><div><span>Resultierende</span><b id="roFR">8,7 N</b></div><div><span>Richtung</span><b id="roDir">23°</b></div><div><span>Beschleunigung</span><b id="roA">4,4 m/s²</b></div></div>' +
          '<p class="small muted">Die resultierende Kraft ist die Diagonale des Kräfteparallelogramms. Die Beschleunigung folgt aus F = m · a.</p>' +
        "</aside></div>" +
        '<div class="sim-explain"><h3>Was passiert?</h3><p>Zwei Kräfte, die am selben Punkt angreifen, werden vektoriell addiert. Bei gleicher Richtung (0°) addieren sich die Beträge, bei Gegenrichtung (180°) subtrahieren sie sich. Dazwischen liegt die Resultierende auf der Diagonale des Parallelogramms.</p></div>';
    } else if (id === "stromkreis") {
      body = '<div class="sim-layout"><div class="sim-stage sim-stage-pad"><div id="circuitSvg" class="circuit-svg"></div></div>' +
        '<aside class="sim-panel"><h3>Steuerung</h3>' +
          '<label class="sim-control"><span>Spannung U <b id="uOut">6 V</b></span><input id="u" type="range" min="1.5" max="12" step="1.5" value="6"></label>' +
          '<label class="sim-control"><span>Widerstand R₁ <b id="r1Out">20 Ω</b></span><input id="r1" type="range" min="5" max="100" step="5" value="20"></label>' +
          '<label class="sim-control"><span>Widerstand R₂ <b id="r2Out">30 Ω</b></span><input id="r2" type="range" min="5" max="100" step="5" value="30"></label>' +
          '<div class="sim-tabs"><button class="filter-chip active" type="button" data-mode="series">Reihe</button><button class="filter-chip" type="button" data-mode="parallel">Parallel</button></div>' +
          '<div class="sim-readout"><div><span>Gesamtwiderstand</span><b id="roR">50 Ω</b></div><div><span>Stromstärke I</span><b id="roI">0,12 A</b></div><div><span>Leistung P</span><b id="roP">0,72 W</b></div></div>' +
          '<p class="small muted">In der Reihenschaltung addieren sich die Widerstände. Parallel ist der Gesamtwiderstand kleiner als der kleinste Einzelwiderstand.</p>' +
        "</aside></div>" +
        '<div class="sim-explain"><h3>Was passiert?</h3><p>Die Spannungsquelle treibt einen Strom durch den Kreis. Bei Reihenschaltung ist der Strom überall gleich und die Spannung teilt sich auf. Bei Parallelschaltung liegt an beiden Widerständen dieselbe Spannung, und die Ströme addieren sich.</p></div>';
    } else if (id === "linse") {
      body = '<div class="sim-layout"><div class="sim-stage"><canvas id="lensCanvas" width="900" height="460"></canvas></div>' +
        '<aside class="sim-panel"><h3>Steuerung</h3>' +
          '<label class="sim-control"><span>Brennweite f <b id="fOut">10 cm</b></span><input id="focal" type="range" min="5" max="20" step="1" value="10"></label>' +
          '<label class="sim-control"><span>Gegenstandsweite g <b id="gOut">30 cm</b></span><input id="dist" type="range" min="5" max="60" step="1" value="30"></label>' +
          '<label class="sim-control"><span>Gegenstandshöhe G <b id="hOut">4 cm</b></span><input id="objh" type="range" min="1" max="6" step="0.5" value="4"></label>' +
          '<div class="sim-readout"><div><span>Bildweite b</span><b id="roB">15,0 cm</b></div><div><span>Abbildungsmaßstab</span><b id="roScale">0,50</b></div><div><span>Bild</span><b id="roType">reell, umgekehrt</b></div></div>' +
          '<p class="small muted">Die Linsengleichung lautet 1/f = 1/g + 1/b. Liegt g knapp über f, wird das Bild sehr weit entfernt und stark vergrößert.</p>' +
        "</aside></div>" +
        '<div class="sim-explain"><h3>Was passiert?</h3><p>Parallel zur Achse einfallende Strahlen werden durch den Brennpunkt gebündelt. Strahlen durch die Linsenmitte verlaufen geradlinig weiter. Aus dem Schnittpunkt der Strahlen entsteht das Bild. Bei g &lt; f ist das Bild virtuell, aufrecht und vergrößert – so arbeitet die Lupe.</p></div>';
    } else if (id === "waerme") {
      body = '<div class="sim-layout"><div class="sim-stage sim-stage-pad"><div id="heatSvg" class="heat-svg"></div></div>' +
        '<aside class="sim-panel"><h3>Steuerung</h3>' +
          '<label class="sim-control"><span>Wassermenge 1 <b id="m1Out">1,0 kg</b></span><input id="m1" type="range" min="0.1" max="2" step="0.1" value="1"></label>' +
          '<label class="sim-control"><span>Temperatur 1 <b id="t1Out">80 °C</b></span><input id="t1" type="range" min="5" max="95" step="1" value="80"></label>' +
          '<label class="sim-control"><span>Wassermenge 2 <b id="m2Out">2,0 kg</b></span><input id="m2" type="range" min="0.1" max="2" step="0.1" value="2"></label>' +
          '<label class="sim-control"><span>Temperatur 2 <b id="t2Out">20 °C</b></span><input id="t2" type="range" min="5" max="95" step="1" value="20"></label>' +
          '<div class="sim-readout"><div><span>Mischungstemperatur</span><b id="roTm">40,0 °C</b></div><div><span>Wärmeabgabe</span><b id="roQ">167 kJ</b></div></div>' +
          '<p class="small muted">Beide Mengen sind Wasser, daher kürzt sich die spezifische Wärmekapazität. Die Mischungstemperatur ist das gewichtete Mittel.</p>' +
        "</aside></div>" +
        '<div class="sim-explain"><h3>Was passiert?</h3><p>Das wärmere Wasser gibt Energie ab, das kältere nimmt sie auf. Im Idealfall ohne Verluste gilt: c · m₁ · (T₁ − T_m) = c · m₂ · (T_m − T₂). Nach T_m aufgelöst ergibt sich ein mit den Massen gewichtetes Mittel.</p></div>';
    }
    return '<div class="page" style="' + areaVars(sim.area) + '">' +
      '<section class="page-hero" style="padding-bottom:20px"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><a href="#/simulationen">Simulationen</a><span class="sep">/</span><span>' + esc(sim.name) + "</span></div>" +
        '<p class="eyebrow" style="color:' + a.color + '">' + esc(a.name) + " · Interaktiv</p>" +
        '<h1 style="font-family:var(--display);font-size:clamp(34px,4.8vw,58px);letter-spacing:-.045em;line-height:1;margin-top:10px">' + esc(sim.name) + "</h1>" +
        '<p class="lead" style="font-size:15px;margin-top:12px">' + esc(sim.desc) + "</p>" +
      "</div></section>" +
      '<section class="section tight"><div class="container">' + body +
        '<div class="row-between mt-24"><a class="btn btn-ghost small" href="#/simulationen">← Alle Simulationen</a><a class="btn btn-primary small" href="#/thema/' + sim.topic + '">Passendes Thema ' + icon("arrow") + "</a></div>" +
      "</div></section></div>";
  }

  function mountSim(id) {
    markSimUsed(id);
    if (id === "bewegung") mountMotionSim();
    if (id === "kraft") mountForceSim();
    if (id === "stromkreis") mountCircuitSim();
    if (id === "linse") mountLensSim();
    if (id === "waerme") mountHeatSim();
  }

  function mountMotionSim() {
    const canvas = $("#motionCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const v0El = $("#v0"), aEl = $("#acc");
    const outV0 = $("#v0Out"), outA = $("#aOut");
    const roT = $("#roT"), roS = $("#roS"), roV = $("#roV");
    let v0 = Number(v0El.value), a = Number(aEl.value);
    let t = 0, running = false, last = 0, raf = 0;
    const history = [];
    let lastDraw = 0;

    function reset() {
      t = 0; history.length = 0; running = false;
      draw();
    }
    function updateLabels() {
      outV0.textContent = fmt(v0, 0) + " m/s";
      outA.textContent = fmt(a, 1) + " m/s²";
      roT.textContent = fmt(t, 1) + " s";
      roS.textContent = fmt(v0 * t + 0.5 * a * t * t, 1) + " m";
      roV.textContent = fmt(v0 + a * t, 1) + " m/s";
    }
    function draw() {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      const sVal = v0 * t + 0.5 * a * t * t;
      const vVal = v0 + a * t;
      if (running && t - lastDraw > 0.15) { history.push([t, vVal]); lastDraw = t; }
      if (history.length > 240) history.shift();
      const maxS = Math.max(30, Math.abs(sVal) * 1.15);
      // sky
      ctx.fillStyle = "#f7f3ec"; ctx.fillRect(0, 0, W, 260);
      // road
      ctx.fillStyle = "#e7e0d4"; ctx.fillRect(0, 190, W, 70);
      ctx.strokeStyle = "#cfc5b5"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 190); ctx.lineTo(W, 190); ctx.moveTo(0, 260); ctx.lineTo(W, 260); ctx.stroke();
      ctx.setLineDash([18, 16]); ctx.strokeStyle = "#b8ad9c"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, 228); ctx.lineTo(W, 228); ctx.stroke(); ctx.setLineDash([]);
      // distance markers
      ctx.fillStyle = "#8a8177"; ctx.font = "12px Inter, sans-serif"; ctx.textAlign = "center";
      for (let i = 0; i <= 5; i++) {
        const x = 70 + (i / 5) * 760;
        ctx.fillRect(x, 190, 1, 70);
        ctx.fillText(Math.round((maxS * i) / 5) + " m", x, 282);
      }
      // car
      const cx = 70 + clamp(Math.abs(sVal) / maxS, 0, 1) * 760;
      ctx.save();
      ctx.translate(cx, 208);
      ctx.fillStyle = "#f2711c";
      ctx.beginPath();
      ctx.roundRect(-46, -16, 92, 32, 8);
      ctx.fill();
      ctx.fillStyle = "#ffd166";
      ctx.beginPath(); ctx.roundRect(-20, -34, 38, 20, 6); ctx.fill();
      ctx.fillStyle = "#211c16";
      ctx.beginPath(); ctx.arc(-28, 18, 10, 0, Math.PI * 2); ctx.arc(28, 18, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#7d7261";
      ctx.beginPath(); ctx.arc(-28, 18, 4, 0, Math.PI * 2); ctx.arc(28, 18, 4, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      // graph panel
      const gx = 70, gy = 320, gw = 760, gh = 70;
      ctx.fillStyle = "#fffdf8"; ctx.strokeStyle = "#e3d9c6"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.roundRect(gx - 10, gy - 12, gw + 20, gh + 32, 12); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#cfc2aa"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.stroke();
      ctx.fillStyle = "#8a8177"; ctx.font = "11px Inter, sans-serif"; ctx.textAlign = "left";
      ctx.fillText("v in m/s", gx, gy - 2); ctx.textAlign = "right"; ctx.fillText("t in s", gx + gw, gy + gh + 16);
      const maxT = Math.max(5, t * 1.1);
      const maxV = Math.max(10, Math.abs(vVal) * 1.2);
      ctx.strokeStyle = "#2563c9"; ctx.lineWidth = 2.5; ctx.beginPath();
      history.forEach(function (p, i) {
        const x = gx + (p[0] / maxT) * gw;
        const y = gy + gh - (p[1] / maxV) * gh;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
      updateLabels();
    }
    function frame(ts) {
      if (!running) return;
      if (!last) last = ts;
      const dt = Math.min(0.05, (ts - last) / 1000);
      last = ts;
      t += dt;
      draw();
      raf = requestAnimationFrame(frame);
    }
    function start() {
      if (running) return;
      running = true; last = 0;
      raf = requestAnimationFrame(frame);
    }
    function pause() { running = false; cancelAnimationFrame(raf); draw(); }
    v0El.addEventListener("input", function () { v0 = Number(v0El.value); reset(); });
    aEl.addEventListener("input", function () { a = Number(aEl.value); reset(); });
    $("#simStart").addEventListener("click", start);
    $("#simPause").addEventListener("click", pause);
    $("#simReset").addEventListener("click", reset);
    reset();
    activeCleanup = function () { running = false; cancelAnimationFrame(raf); };
  }

  function mountForceSim() {
    const host = $("#forceSvg");
    if (!host) return;
    const f1El = $("#f1"), f2El = $("#f2"), angEl = $("#ang"), mEl = $("#mass");
    const out1 = $("#f1Out"), out2 = $("#f2Out"), outAng = $("#angOut"), outM = $("#mOut");
    const roFR = $("#roFR"), roDir = $("#roDir"), roA = $("#roA");
    function draw() {
      const F1 = Number(f1El.value), F2 = Number(f2El.value), ang = Number(angEl.value) * Math.PI / 180, m = Number(mEl.value);
      const FR = Math.sqrt(F1 * F1 + F2 * F2 + 2 * F1 * F2 * Math.cos(ang));
      const dir = FR > 0 ? Math.atan2(F2 * Math.sin(ang), F1 + F2 * Math.cos(ang)) * 180 / Math.PI : 0;
      out1.textContent = fmt(F1, 1) + " N"; out2.textContent = fmt(F2, 1) + " N";
      outAng.textContent = Math.round(ang * 180 / Math.PI) + "°"; outM.textContent = fmt(m, 1) + " kg";
      roFR.textContent = fmt(FR, 1) + " N"; roDir.textContent = fmt(dir, 0) + "°";
      roA.textContent = fmt(FR / m, 1) + " m/s²";
      const ox = 170, oy = 330, scale = 24;
      const p1 = { x: ox + F1 * scale, y: oy };
      const p2 = { x: ox + F2 * Math.cos(ang) * scale, y: oy - F2 * Math.sin(ang) * scale };
      const pr = { x: ox + FR * Math.cos(dir * Math.PI / 180) * scale, y: oy - FR * Math.sin(dir * Math.PI / 180) * scale };
      const par = { x: p1.x + (p2.x - ox), y: p1.y + (p2.y - oy) };
      host.innerHTML = '<svg viewBox="0 0 700 420" role="img" aria-label="Kräfteparallelogramm">' +
        '<defs><marker id="af1" markerWidth="10" markerHeight="10" refX="8" refY="4" orient="auto"><path d="M0 0 8 4 0 8z" fill="#f2711c"/></marker><marker id="af2" markerWidth="10" markerHeight="10" refX="8" refY="4" orient="auto"><path d="M0 0 8 4 0 8z" fill="#2563c9"/></marker><marker id="afr" markerWidth="10" markerHeight="10" refX="8" refY="4" orient="auto"><path d="M0 0 8 4 0 8z" fill="#0e7a6b"/></marker></defs>' +
        '<rect x="0" y="0" width="700" height="420" fill="#fffdf8"/>' +
        '<g stroke="#e3d9c6" stroke-width="1"><path d="M0 330h700M170 0v420"/></g>' +
        '<g stroke="#cfc2aa" stroke-width="1.4" stroke-dasharray="5 5" fill="none"><path d="M' + p1.x + ' ' + p1.y + 'L' + par.x + ' ' + par.y + 'L' + p2.x + ' ' + p2.y + '"/></g>' +
        '<g stroke="#f2711c" stroke-width="5" marker-end="url(#af1)"><path d="M' + ox + ' ' + oy + 'L' + p1.x + ' ' + p1.y + '"/></g>' +
        '<g stroke="#2563c9" stroke-width="5" marker-end="url(#af2)"><path d="M' + ox + ' ' + oy + 'L' + p2.x + ' ' + p2.y + '"/></g>' +
        '<g stroke="#0e7a6b" stroke-width="5" marker-end="url(#afr)"><path d="M' + ox + ' ' + oy + 'L' + pr.x + ' ' + pr.y + '"/></g>' +
        '<circle cx="' + ox + '" cy="' + oy + '" r="6" fill="#211c16"/>' +
        '<g font-family="Inter, sans-serif" font-size="14" fill="#4a4035"><text x="' + (p1.x + 8) + '" y="' + (p1.y - 10) + '" fill="#f2711c">F₁</text><text x="' + (p2.x + 8) + '" y="' + (p2.y - 8) + '" fill="#2563c9">F₂</text><text x="' + (pr.x + 8) + '" y="' + (pr.y - 10) + '" fill="#0e7a6b">F<tspan baseline-shift="sub" font-size="10">res</tspan></text></g>' +
        '<text x="24" y="30" font-family="Inter, sans-serif" font-size="12" fill="#8a8177">Kräfteparallelogramm · Pfeillänge ∝ Kraft</text>' +
        "</svg>";
    }
    [f1El, f2El, angEl, mEl].forEach(function (el) { el.addEventListener("input", draw); });
    draw();
  }

  function mountCircuitSim() {
    const host = $("#circuitSvg");
    if (!host) return;
    const uEl = $("#u"), r1El = $("#r1"), r2El = $("#r2");
    const outU = $("#uOut"), outR1 = $("#r1Out"), outR2 = $("#r2Out");
    const roR = $("#roR"), roI = $("#roI"), roP = $("#roP");
    let mode = "series";
    function draw() {
      const U = Number(uEl.value), R1 = Number(r1El.value), R2 = Number(r2El.value);
      let R, I, P;
      if (mode === "series") { R = R1 + R2; I = U / R; P = U * I; }
      else { R = (R1 * R2) / (R1 + R2); I = U / R; P = U * I; }
      outU.textContent = fmt(U, 1) + " V"; outR1.textContent = R1 + " Ω"; outR2.textContent = R2 + " Ω";
      roR.textContent = fmt(R, 1) + " Ω"; roI.textContent = fmt(I, 2) + " A"; roP.textContent = fmt(P, 2) + " W";
      const glow = clamp(I / 0.5, 0.15, 1);
      const series = mode === "series";
      host.innerHTML = '<svg viewBox="0 0 700 430" role="img" aria-label="Stromkreis">' +
        '<rect x="0" y="0" width="700" height="430" fill="#fffdf8"/>' +
        '<g fill="none" stroke="#3f444f" stroke-width="3.4" stroke-linecap="round">' +
          (series
            ? '<path d="M130 110h460v210H130V110"/>'
            : '<path d="M130 110h460v210H130V110"/><path d="M130 190h460M130 270h460"/>') +
        "</g>" +
        '<rect x="108" y="190" width="44" height="52" rx="7" fill="#fdeee3" stroke="#f2711c" stroke-width="2"/>' +
        '<text x="122" y="221" font-family="Inter, sans-serif" font-size="14" fill="#f2711c">U</text>' +
        '<text x="98" y="184" font-family="Inter, sans-serif" font-size="11" fill="#8a8177">+</text>' +
        '<text x="98" y="252" font-family="Inter, sans-serif" font-size="11" fill="#8a8177">−</text>' +
        (series
          ? '<rect x="240" y="92" width="84" height="36" rx="6" fill="#e6eefb" stroke="#2563c9" stroke-width="2"/><text x="271" y="115" font-family="Inter, sans-serif" font-size="13" fill="#2563c9">R₁</text>' +
            '<rect x="400" y="92" width="84" height="36" rx="6" fill="#e6eefb" stroke="#2563c9" stroke-width="2"/><text x="431" y="115" font-family="Inter, sans-serif" font-size="13" fill="#2563c9">R₂</text>' +
            '<circle cx="360" cy="320" r="21" fill="rgba(255,209,102,' + glow + ')" stroke="#b8860b" stroke-width="2"/>' +
            '<text x="336" y="360" font-family="Inter, sans-serif" font-size="11" fill="#8a8177">Lampe</text>'
          : '<rect x="270" y="172" width="84" height="36" rx="6" fill="#e6eefb" stroke="#2563c9" stroke-width="2"/><text x="301" y="195" font-family="Inter, sans-serif" font-size="13" fill="#2563c9">R₁</text>' +
            '<rect x="270" y="252" width="84" height="36" rx="6" fill="#e6eefb" stroke="#2563c9" stroke-width="2"/><text x="301" y="275" font-family="Inter, sans-serif" font-size="13" fill="#2563c9">R₂</text>' +
            '<circle cx="480" cy="190" r="18" fill="rgba(255,209,102,' + glow + ')" stroke="#b8860b" stroke-width="2"/>' +
            '<circle cx="480" cy="270" r="18" fill="rgba(255,209,102,' + glow + ')" stroke="#b8860b" stroke-width="2"/>' +
            '<text x="458" y="318" font-family="Inter, sans-serif" font-size="11" fill="#8a8177">Lampen</text>') +
        '<text x="24" y="30" font-family="Inter, sans-serif" font-size="12" fill="#8a8177">' + (series ? "Reihenschaltung · ein Stromweg" : "Parallelschaltung · zwei Stromwege") + '</text>' +
        '<text x="24" y="56" font-family="Inter, sans-serif" font-size="12" fill="#8a8177">I = ' + fmt(I, 2) + ' A · R = ' + fmt(R, 1) + ' Ω · P = ' + fmt(P, 2) + ' W</text>' +
        "</svg>";
    }
    $$(".sim-tabs .filter-chip").forEach(function (b) {
      b.addEventListener("click", function () {
        mode = b.dataset.mode;
        $$(".sim-tabs .filter-chip").forEach(function (x) { x.classList.toggle("active", x === b); });
        draw();
      });
    });
    [uEl, r1El, r2El].forEach(function (el) { el.addEventListener("input", draw); });
    draw();
  }

  function mountLensSim() {
    const canvas = $("#lensCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const fEl = $("#focal"), gEl = $("#dist"), hEl = $("#objh");
    const outF = $("#fOut"), outG = $("#gOut"), outH = $("#hOut");
    const roB = $("#roB"), roScale = $("#roScale"), roType = $("#roType");
    function draw() {
      const f = Number(fEl.value), g = Number(gEl.value), G = Number(hEl.value);
      const b = Math.abs(g - f) < 0.001 ? Infinity : 1 / (1 / f - 1 / g);
      const A = isFinite(b) ? -b / g : Infinity;
      outF.textContent = f + " cm"; outG.textContent = g + " cm"; outH.textContent = fmt(G, 1) + " cm";
      roB.textContent = isFinite(b) ? fmt(b, 1) + " cm" : "∞";
      roScale.textContent = isFinite(A) ? fmt(Math.abs(A), 2) : "∞";
      roType.textContent = !isFinite(b) ? "kein Bild" : b > 0 ? "reell, umgekehrt" : "virtuell, aufrecht";
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#fffdf8"; ctx.fillRect(0, 0, W, H);
      const cx = W / 2, cy = H / 2;
      const maxLen = Math.max(g, isFinite(b) ? Math.abs(b) : 0, 2 * f, 10);
      const scale = Math.min(7, 380 / maxLen);
      // axis
      ctx.strokeStyle = "#cfc2aa"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(40, cy); ctx.lineTo(W - 40, cy); ctx.stroke();
      // lens
      ctx.fillStyle = "#e2f3ef"; ctx.strokeStyle = "#0e7a6b"; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 150);
      ctx.bezierCurveTo(cx + 34, cy - 90, cx + 34, cy + 90, cx, cy + 150);
      ctx.bezierCurveTo(cx - 34, cy + 90, cx - 34, cy - 90, cx, cy - 150);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // focal points
      [-f, f].forEach(function (x) {
        ctx.fillStyle = "#0e7a6b";
        ctx.beginPath(); ctx.arc(cx + x * scale, cy, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#7d7261"; ctx.font = "12px Inter, sans-serif"; ctx.textAlign = "center";
        ctx.fillText("F", cx + x * scale, cy + 20);
      });
      // object
      const ox = cx - g * scale;
      const oyTop = cy - G * scale;
      ctx.strokeStyle = "#f2711c"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(ox, cy); ctx.lineTo(ox, oyTop); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ox - 6, oyTop + 8); ctx.lineTo(ox, oyTop); ctx.lineTo(ox + 6, oyTop + 8); ctx.stroke();
      ctx.fillStyle = "#f2711c"; ctx.font = "12px Inter, sans-serif"; ctx.textAlign = "center";
      ctx.fillText("Gegenstand", ox, cy + 26);
      // rays
      const rightEdge = W - 40;
      const iyTop = isFinite(b) ? cy + (-b / g) * (oyTop - cy) : cy;
      const yFar = oyTop + (cy - oyTop) * ((rightEdge - cx) / (f * scale));
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = "rgba(242,113,28,.72)";
      // Parallelstrahl: waagerecht zur Linse, dann durch den Brennpunkt
      ctx.beginPath(); ctx.moveTo(ox, oyTop); ctx.lineTo(cx, oyTop); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, oyTop); ctx.lineTo(rightEdge, yFar); ctx.stroke();
      // Mittelpunktstrahl: geradlinig durch die Linsenmitte
      const yCenter = cy + (cy - oyTop) * ((rightEdge - cx) / (g * scale));
      ctx.beginPath(); ctx.moveTo(ox, oyTop); ctx.lineTo(cx, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(rightEdge, yCenter); ctx.stroke();
      // Brennpunktstrahl: durch den nahen Brennpunkt, hinter der Linse parallel
      if (g > f) {
        const yLens = cy + (cy - oyTop) * (f / (g - f));
        ctx.beginPath(); ctx.moveTo(ox, oyTop); ctx.lineTo(cx, yLens); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, yLens); ctx.lineTo(rightEdge, yLens); ctx.stroke();
      }
      // image
      if (isFinite(b)) {
        const ix = cx + b * scale;
        if (b < 0) {
          ctx.save();
          ctx.setLineDash([6, 5]);
          ctx.strokeStyle = "rgba(37,99,201,.55)";
          ctx.beginPath(); ctx.moveTo(cx, oyTop); ctx.lineTo(ix, iyTop); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ix, iyTop); ctx.stroke();
          ctx.restore();
        }
        ctx.strokeStyle = b > 0 ? "#0e7a6b" : "#2563c9"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(ix, cy); ctx.lineTo(ix, iyTop); ctx.stroke();
        const dir = iyTop < cy ? 1 : -1;
        ctx.beginPath(); ctx.moveTo(ix - 6, iyTop + 8 * dir); ctx.lineTo(ix, iyTop); ctx.lineTo(ix + 6, iyTop + 8 * dir); ctx.stroke();
        ctx.fillStyle = b > 0 ? "#0e7a6b" : "#2563c9"; ctx.font = "12px Inter, sans-serif"; ctx.textAlign = "center";
        ctx.fillText(b > 0 ? "Bild (reell)" : "Bild (virtuell)", ix, cy + 26);
      } else {
        ctx.fillStyle = "#7d7261"; ctx.font = "13px Inter, sans-serif"; ctx.textAlign = "center";
        ctx.fillText("Strahlen verlaufen parallel – kein Bild", cx, 40);
      }
      ctx.fillStyle = "#8a8177"; ctx.font = "12px Inter, sans-serif"; ctx.textAlign = "left";
      ctx.fillText("f = " + f + " cm · g = " + g + " cm · b = " + (isFinite(b) ? fmt(b, 1) + " cm" : "∞"), 24, 26);
    }
    [fEl, gEl, hEl].forEach(function (el) { el.addEventListener("input", draw); });
    draw();
  }

  function mountHeatSim() {
    const host = $("#heatSvg");
    if (!host) return;
    const m1El = $("#m1"), t1El = $("#t1"), m2El = $("#m2"), t2El = $("#t2");
    const outM1 = $("#m1Out"), outT1 = $("#t1Out"), outM2 = $("#m2Out"), outT2 = $("#t2Out");
    const roTm = $("#roTm"), roQ = $("#roQ");
    function draw() {
      const m1 = Number(m1El.value), T1 = Number(t1El.value), m2 = Number(m2El.value), T2 = Number(t2El.value);
      const Tm = (m1 * T1 + m2 * T2) / (m1 + m2);
      const Q = 4.18 * m1 * Math.abs(T1 - Tm);
      outM1.textContent = fmt(m1, 1) + " kg"; outT1.textContent = T1 + " °C";
      outM2.textContent = fmt(m2, 1) + " kg"; outT2.textContent = T2 + " °C";
      roTm.textContent = fmt(Tm, 1) + " °C"; roQ.textContent = fmt(Q, 0) + " kJ";
      const h = function (T) { return 220 - clamp((T - 0) / 100, 0, 1) * 170; };
      host.innerHTML = '<svg viewBox="0 0 700 420" role="img" aria-label="Mischungstemperatur">' +
        '<rect x="0" y="0" width="700" height="420" fill="#fffdf8"/>' +
        '<g font-family="Inter, sans-serif" font-size="12" fill="#8a8177"><text x="24" y="30">Zwei Wassermengen werden gemischt.</text></g>' +
        '<rect x="90" y="70" width="130" height="180" rx="16" fill="#f9e8e5" stroke="#b23b3b" stroke-width="2"/>' +
        '<rect x="90" y="' + h(T1) + '" width="130" height="' + (250 - h(T1)) + '" rx="10" fill="#b23b3b" opacity=".75"/>' +
        '<text x="108" y="290" font-family="Inter, sans-serif" font-size="13" fill="#4a4035">' + fmt(m1, 1) + ' kg · ' + T1 + ' °C</text>' +
        '<rect x="290" y="70" width="130" height="180" rx="16" fill="#e6eefb" stroke="#2563c9" stroke-width="2"/>' +
        '<rect x="290" y="' + h(T2) + '" width="130" height="' + (250 - h(T2)) + '" rx="10" fill="#2563c9" opacity=".55"/>' +
        '<text x="308" y="290" font-family="Inter, sans-serif" font-size="13" fill="#4a4035">' + fmt(m2, 1) + ' kg · ' + T2 + ' °C</text>' +
        '<path d="M235 160h40" stroke="#7d7261" stroke-width="3"/><path d="m268 152 10 8-10 8" fill="#7d7261"/>' +
        '<rect x="480" y="70" width="150" height="180" rx="16" fill="#f7f3ec" stroke="#0e7a6b" stroke-width="2"/>' +
        '<rect x="480" y="' + h(Tm) + '" width="150" height="' + (250 - h(Tm)) + '" rx="10" fill="#0e7a6b" opacity=".6"/>' +
        '<text x="495" y="290" font-family="Inter, sans-serif" font-size="13" fill="#4a4035">Mischung · ' + fmt(Tm, 1) + ' °C</text>' +
        '<g stroke="#cfc2aa" stroke-width="1"><path d="M55 250h590"/></g>' +
        '<text x="24" y="330" font-family="Inter, sans-serif" font-size="13" fill="#4a4035">Wärmeabgabe = Wärmeaufnahme · c kürzt sich bei gleichem Stoff.</text>' +
        "</svg>";
    }
    [m1El, t1El, m2El, t2El].forEach(function (el) { el.addEventListener("input", draw); });
    draw();
  }

  /* ---------------- Formeln ---------------- */

  let formulaArea = "all";

  function renderFormeln() {
    const chips = [{ id: "all", name: "Alle" }].concat(Object.keys(D.areas).map(function (k) { return { id: k, name: D.areas[k].name }; })).map(function (c) {
      return '<button class="filter-chip' + (formulaArea === c.id ? " active" : "") + '" type="button" data-area="' + c.id + '">' + esc(c.name) + "</button>";
    }).join("");
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Formeln</span></div>' +
        '<p class="eyebrow">Formelsammlung</p><h1>Die Formeln, die <em>zählen</em></h1>' +
        '<p class="lead">' + D.formulas.length + ' Formeln aus vier Bereichen – mit Bedeutung der Variablen und einem Hinweis zur Anwendung. Durchsuchbar und nach Bereich filterbar.</p>' +
        '<div class="filter-bar">' + chips + '<div class="search-wrap">' + icon("search") + '<input id="formulaSearch" type="search" placeholder="Formel oder Größe suchen …" aria-label="Formeln durchsuchen"></div></div>' +
      "</div></section>" +
      '<section class="section tight"><div class="container"><div class="formula-grid" id="formulaGrid">' + D.formulas.map(function (f) {
        return '<div class="formula-card" data-area="' + f.area + '" data-search="' + esc((f.name + " " + f.formula + " " + f.vars).toLowerCase()) + '" style="' + areaVars(f.area) + '"><span class="formula-area">' + esc(areaOf(f.area).name) + '</span><h3>' + esc(f.name) + '</h3><div class="formula-main"><code>' + esc(f.formula) + '</code></div><p class="formula-vars">' + esc(f.vars) + '</p><p class="formula-note">' + esc(f.note) + "</p></div>";
      }).join("") + '</div><div class="empty-note hidden" id="formulaEmpty">Keine Formel gefunden.</div></div></section>' +
    "</div>";
  }

  function mountFormeln() {
    let q = "";
    function apply() {
      let n = 0;
      $$(".formula-card").forEach(function (c) {
        const areaOk = formulaArea === "all" || c.dataset.area === formulaArea;
        const qOk = !q || c.dataset.search.indexOf(q) !== -1;
        const show = areaOk && qOk;
        c.hidden = !show;
        if (show) n++;
      });
      $("#formulaEmpty").classList.toggle("hidden", n > 0);
    }
    $$(".filter-chip").forEach(function (b) {
      b.addEventListener("click", function () {
        formulaArea = b.dataset.area;
        $$(".filter-chip").forEach(function (x) { x.classList.toggle("active", x === b); });
        apply();
      });
    });
    const search = $("#formulaSearch");
    if (search) search.addEventListener("input", function () { q = search.value.trim().toLowerCase(); apply(); });
    apply();
  }

  /* ---------------- Glossary / flashcards ---------------- */

  let glossArea = "all";
  let glossLetter = "all";
  let flashIndex = 0;
  let flashRevealed = false;

  function renderBegriffe() {
    const chips = [{ id: "all", name: "Alle" }].concat(Object.keys(D.areas).map(function (k) { return { id: k, name: D.areas[k].name }; })).map(function (c) {
      return '<button class="filter-chip' + (glossArea === c.id ? " active" : "") + '" type="button" data-area="' + c.id + '">' + esc(c.name) + "</button>";
    }).join("");
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Begriffe</span></div>' +
        '<p class="eyebrow">Fachsprache</p><h1>Begriffe, die <em>tragen</em></h1>' +
        '<p class="lead">' + D.glossary.length + ' Fachbegriffe aus Mechanik, Elektrizität, Optik und Wärme. Lerne sie als Liste oder im Karteikartenmodus.</p>' +
        '<div class="glossary-tools">' + chips + '<button class="btn btn-ghost small" id="flashToggle" type="button">' + icon("cards") + ' Karteikarten</button><div class="search-wrap">' + icon("search") + '<input id="glossSearch" type="search" placeholder="Begriff suchen …" aria-label="Begriffe durchsuchen"></div></div>' +
      "</div></section>" +
      '<section class="section tight"><div class="container">' +
        '<div id="glossList">' +
          '<div class="alpha-index" id="alphaIndex">' + letters.map(function (l) {
            const has = D.glossary.some(function (g) { return g.t.charAt(0).toUpperCase() === l; });
            return '<button type="button" data-letter="' + l + '"' + (has ? "" : " disabled") + ">" + l + "</button>";
          }).join("") + "</div>" +
          '<div class="glossary-grid" id="glossGrid">' + D.glossary.map(function (g) {
            return '<div class="term-wrap" data-area="' + g.area + '" data-letter="' + esc(g.t.charAt(0).toUpperCase()) + '" data-search="' + esc((g.t + " " + g.d).toLowerCase()) + '" style="' + areaVars(g.area) + '"><div class="term-card"><b>' + esc(g.t) + "</b><p>" + esc(g.d) + '</p><span class="term-era">' + esc(areaOf(g.area).name) + "</span></div></div>";
          }).join("") + "</div>" +
          '<div class="empty-note hidden" id="glossEmpty">Kein Begriff gefunden.</div>' +
        "</div>" +
        '<div id="flashMode" class="hidden"><div class="flash-wrap"><div class="flashcard" id="flashcard"><span class="fc-label">Karteikarte · <span id="flashCounter">1 / ' + D.glossary.length + '</span></span><div class="fc-term" id="flashTerm">–</div><div class="fc-def" id="flashDef" hidden></div><span class="fc-hint" id="flashHint">Antippen, um die Definition zu zeigen</span></div></div>' +
          '<div class="flash-controls"><button class="btn btn-quiet small" id="flashPrev" type="button">← Zurück</button><button class="btn btn-ghost small" id="flashKnow" type="button">' + icon("check") + ' Gewusst</button><button class="btn btn-primary small" id="flashNext" type="button">Weiter ' + icon("arrow") + "</button></div>" +
          '<p class="center small muted mt-16"><button class="text-link" id="flashExit" type="button" style="background:none;border:0">Zur Liste zurück</button></p>' +
        "</div>" +
      "</div></section>" +
    "</div>";
  }

  function mountGlossary() {
    let q = "";
    function apply() {
      let n = 0;
      $$(".term-wrap").forEach(function (w) {
        const areaOk = glossArea === "all" || w.dataset.area === glossArea;
        const letterOk = glossLetter === "all" || w.dataset.letter === glossLetter;
        const qOk = !q || w.dataset.search.indexOf(q) !== -1;
        const show = areaOk && letterOk && qOk;
        w.hidden = !show;
        if (show) n++;
      });
      $("#glossEmpty").classList.toggle("hidden", n > 0);
    }
    $$(".filter-chip").forEach(function (b) {
      b.addEventListener("click", function () {
        glossArea = b.dataset.area;
        $$(".filter-chip").forEach(function (x) { x.classList.toggle("active", x === b); });
        apply();
      });
    });
    $$("#alphaIndex button").forEach(function (b) {
      b.addEventListener("click", function () {
        glossLetter = glossLetter === b.dataset.letter ? "all" : b.dataset.letter;
        $$("#alphaIndex button").forEach(function (x) {
          x.style.background = x === b && glossLetter !== "all" ? "var(--ink)" : "";
          x.style.color = x === b && glossLetter !== "all" ? "#fff" : "";
        });
        apply();
      });
    });
    const search = $("#glossSearch");
    if (search) search.addEventListener("input", function () { q = search.value.trim().toLowerCase(); apply(); });

    function drawFlash() {
      const g = D.glossary[flashIndex % D.glossary.length];
      $("#flashCounter").textContent = (flashIndex % D.glossary.length + 1) + " / " + D.glossary.length;
      $("#flashTerm").textContent = g.t;
      $("#flashDef").textContent = g.d;
      $("#flashDef").hidden = !flashRevealed;
      $("#flashHint").textContent = flashRevealed ? "Antippen, um die Definition zu verbergen" : "Antippen, um die Definition zu zeigen";
      $("#flashcard").style.setProperty("--area", areaOf(g.area).color);
    }
    function showFlash(on) {
      $("#glossList").classList.toggle("hidden", on);
      $("#flashMode").classList.toggle("hidden", !on);
      if (on) { flashRevealed = false; drawFlash(); }
      $("#flashToggle").innerHTML = on ? icon("book") + " Zur Liste" : icon("cards") + " Karteikarten";
    }
    $("#flashToggle").addEventListener("click", function () {
      showFlash($("#flashMode").classList.contains("hidden"));
      SFX.play("click");
    });
    $("#flashExit").addEventListener("click", function () { showFlash(false); });
    $("#flashcard").addEventListener("click", function () { flashRevealed = !flashRevealed; drawFlash(); SFX.play("tap"); });
    $("#flashPrev").addEventListener("click", function () { flashIndex = (flashIndex - 1 + D.glossary.length) % D.glossary.length; flashRevealed = false; drawFlash(); });
    $("#flashNext").addEventListener("click", function () { flashIndex = (flashIndex + 1) % D.glossary.length; flashRevealed = false; drawFlash(); });
    $("#flashKnow").addEventListener("click", function () {
      const g = D.glossary[flashIndex % D.glossary.length];
      markTermKnown(g.t);
      SFX.play("coin");
      flashIndex = (flashIndex + 1) % D.glossary.length;
      flashRevealed = false;
      drawFlash();
    });
    apply();
  }

  /* ---------------- Training ---------------- */

  function renderTraining() {
    const areaChips = Object.keys(D.areas).map(function (k) {
      return '<button class="filter-chip" type="button" data-area="' + k + '">' + esc(D.areas[k].name) + "</button>";
    }).join("");
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Training</span></div>' +
        '<p class="eyebrow">Üben & Prüfen</p><h1>Dein Wissen <em>auf die Probe</em></h1>' +
        '<p class="lead">Drei Modi: eine kurze Runde, ein Training pro Bereich oder die große Klassenarbeit mit Timer und Note.</p>' +
      "</div></section>" +
      '<section class="section tight"><div class="container training-shell" id="trainingStage">' +
        '<div class="mode-grid">' +
          '<button class="mode-card" type="button" data-mode="quick"><span class="mode-tag">10 Fragen</span><h3>Schnellrunde</h3><p>Zehn zufällige Fragen aus allen Bereichen. Ideal für zwischendurch – ohne Timer.</p><span class="mode-meta"><span>+10 XP pro Treffer</span><span>ca. 4 Min.</span></span></button>' +
          '<button class="mode-card" type="button" data-mode="area"><span class="mode-tag">12 Fragen</span><h3>Bereichs-Training</h3><p>Konzentriere dich auf Mechanik, Elektrizität, Optik oder Wärme. Wähle unten deinen Schwerpunkt.</p><span class="mode-meta"><span>+10 XP pro Treffer</span><span>ca. 5 Min.</span></span></button>' +
          '<button class="mode-card" type="button" data-mode="exam"><span class="mode-tag">Klassenarbeit</span><h3>Prüfungssimulation</h3><p>20 Fragen, 20 Minuten, Note und Auswertung. Wie in der Schule – nur ohne Nervosität.</p><span class="mode-meta"><span>20 Fragen</span><span>20 Min.</span></span></button>' +
        "</div>" +
        '<div class="panel mt-16" id="areaPicker"><div class="row-between"><h3 style="margin-bottom:0">Bereich wählen</h3><span class="pill">Für das Bereichs-Training</span></div><div class="pill-row mt-8" id="areaChips">' + areaChips + '</div></div>' +
        '<div class="exam-intro mt-16"><span><b>So funktioniert\'s:</b> Antwort antippen, Begründung lesen, weiter.</span><span><b>Tipp:</b> Erst raten, dann nachlesen bringt mehr als nur lesen.</span></div>' +
        '<div class="panel mt-24"><h3>Deine letzten Ergebnisse</h3>' + (s.exams.length ? '<div class="review-list" style="margin-top:0">' + s.exams.slice(-4).reverse().map(function (e) {
          return '<div class="review-item row-between"><span>' + new Date(e.date).toLocaleDateString("de-DE") + " · " + e.correct + "/" + e.total + " richtig</span><b>Note " + e.grade + " · " + e.pct + "%</b></div>";
        }).join("") + "</div>" : '<p class="small muted">Noch keine Klassenarbeit geschrieben. Starte oben mit der Prüfungssimulation.</p>') + "</div>" +
      "</div></section>" +
    "</div>";
  }

  function mountTraining() {
    let area = "mechanik";
    $$(".filter-chip[data-area]").forEach(function (b) {
      b.addEventListener("click", function () {
        area = b.dataset.area;
        $$(".filter-chip[data-area]").forEach(function (x) { x.classList.toggle("active", x === b); });
      });
    });
    $$(".mode-card").forEach(function (b) {
      b.addEventListener("click", function () {
        const mode = b.dataset.mode;
        const stage = $("#trainingStage");
        SFX.play("whoosh");
        if (mode === "quick") {
          startQuiz(stage, shuffle(allQuestions()).slice(0, 10), { mode: "quick", title: "Schnellrunde", total: 10 });
        } else if (mode === "area") {
          const qs = shuffle(allQuestions().filter(function (q) { return q._area === area; })).slice(0, 12);
          startQuiz(stage, qs, { mode: "area", title: "Bereichs-Training · " + areaOf(area).name, total: 12 });
        } else {
          startQuiz(stage, shuffle(allQuestions()).slice(0, 20), { mode: "exam", title: "Klassenarbeit", total: 20, seconds: 20 * 60 });
        }
        window.scrollTo({ top: stage.getBoundingClientRect().top + window.pageYOffset - 90, behavior: "smooth" });
      });
    });
    const first = $$(".filter-chip[data-area]")[0];
    if (first) first.classList.add("active");
  }

  /* ---------------- Progress ---------------- */

  function renderProgress() {
    const acc = s.answered ? Math.round((s.correct / s.answered) * 100) : 0;
    const week = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      week.push({ key: dayKey(d), label: d.toLocaleDateString("de-DE", { weekday: "short" }).replace(".", ""), n: s.days[dayKey(d)] || 0, today: i === 0 });
    }
    const max = Math.max.apply(null, week.map(function (w) { return w.n; }).concat([1]));
    const known = s.glossaryKnown.length;
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Fortschritt</span></div>' +
        '<p class="eyebrow">Dein Lernstand</p><h1>Was du schon <em>kannst</em></h1>' +
        '<p class="lead">Alles bleibt lokal in deinem Browser gespeichert. Kein Konto, keine Übertragung.</p>' +
      "</div></section>" +
      '<section class="section tight"><div class="container">' +
        '<div class="stat-grid">' +
          '<div class="stat-card"><span class="sc-label">Level</span><div class="sc-value">' + level() + '</div><div class="sc-sub">' + s.xp + " XP · noch " + (150 - (s.xp % 150)) + " bis Level " + (level() + 1) + '</div><div class="progress-bar mt-8"><i style="width:' + levelPct() + '%;background:var(--area, #f2711c)"></i></div></div>' +
          '<div class="stat-card"><span class="sc-label">Aufgaben</span><div class="sc-value">' + (s.answered || 0) + '</div><div class="sc-sub">' + totalQuestions() + " insgesamt</div></div>" +
          '<div class="stat-card"><span class="sc-label">Trefferquote</span><div class="sc-value">' + acc + '%</div><div class="sc-sub">' + (s.correct || 0) + " richtige Antworten</div></div>" +
          '<div class="stat-card"><span class="sc-label">Serie</span><div class="sc-value">' + (s.streak || 0) + '</div><div class="sc-sub">Tage · Bestwert ' + (s.bestStreak || 0) + " Tage</div></div>" +
        "</div>" +
        '<div class="progress-cols"><div class="panel"><h3>Themen im Überblick</h3><div class="mastery-list">' + D.topics.map(function (t) {
          const lp = pct(lessonsDone(t), t.lessons.length);
          const qp = pct(stat(t.id).c, t.quiz.length);
          return '<div class="mastery-item" style="' + areaVars(t.area) + '"><div class="mastery-top"><b>' + esc(t.title) + "</b><span>" + lp + "% gelernt · " + qp + '% Quiz</span></div><div class="progress-bar"><i style="width:' + lp + '%"></i></div></div>';
        }).join("") + "</div></div>" +
        '<div class="panel"><h3>Deine Woche</h3><div class="week-chart">' + week.map(function (w) {
          return '<div class="week-col' + (w.today ? " today" : "") + '"><b>' + (w.n || "") + '</b><i style="height:' + Math.max(4, Math.round((w.n / max) * 88)) + '%"></i><span>' + w.label + "</span></div>";
        }).join("") + '</div><p class="small muted mt-16">' + (s.streak ? "Aktuelle Serie: " + s.streak + " Tag" + (s.streak === 1 ? "" : "e") + ". Dranbleiben lohnt sich." : "Beantworte eine Frage, um deine Serie zu starten.") + "</p></div></div>" +
        '<div class="progress-cols mt-16"><div class="panel"><h3>Abzeichen</h3><div class="badge-grid">' + BADGES.map(function (b) {
          const on = s.badges.indexOf(b.id) !== -1;
          return '<div class="badge' + (on ? " on" : "") + '" title="' + esc(b.desc) + '"><span class="b-mark">' + esc(b.mark) + "</span><b>" + esc(b.name) + '</b><span>' + esc(b.desc) + "</span></div>";
        }).join("") + "</div></div>" +
        '<div class="panel"><h3>Labor, Filme & Begriffe</h3><p class="small muted">Simulationen ausprobiert: <b>' + s.sims.length + " / " + SIMS.length + "</b></p><div class=\"progress-bar mt-8\"><i style=\"width:" + pct(s.sims.length, SIMS.length) + '%;background:var(--area, #0e7a6b)"></i></div>' +
        '<p class="small muted mt-16">Lernvideos gesehen: <b>' + s.videosWatched.length + " / " + V.length + "</b></p><div class=\"progress-bar mt-8\"><i style=\"width:" + pct(s.videosWatched.length, V.length) + '%;background:#2563c9"></i></div>' +
        '<p class="small muted mt-16">Begriffe gewusst: <b>' + known + " / " + D.glossary.length + "</b></p><div class=\"progress-bar mt-8\"><i style=\"width:" + pct(known, D.glossary.length) + '%;background:#b23b3b"></i></div>' +
        '<div class="divider"></div><h3 style="margin-bottom:8px">Klassenarbeiten</h3>' + (s.exams.length ? '<div class="review-list" style="margin-top:0">' + s.exams.slice(-3).reverse().map(function (e) {
          return '<div class="review-item row-between"><span>' + new Date(e.date).toLocaleDateString("de-DE") + "</span><b>Note " + e.grade + " · " + e.pct + "%</b></div>";
        }).join("") + "</div>" : '<p class="small muted">Noch keine Simulation.</p>') +
        '<div class="divider"></div><button class="btn btn-quiet danger small" id="resetProgress" type="button">' + icon("reset") + " Fortschritt löschen</button></div></div>" +
      "</div></section>" +
    "</div>";
  }

  function mountProgress() {
    const btn = $("#resetProgress");
    if (btn) btn.addEventListener("click", function () {
      if (window.confirm("Wirklich allen Fortschritt löschen? Das kann nicht rückgängig gemacht werden.")) {
        try { localStorage.removeItem(KEY); } catch (e) {}
        location.reload();
      }
    });
  }

  /* ---------------- Routing ---------------- */

  let currentRoute = "";

  function parseRoute() {
    const raw = (location.hash || "#/").replace(/^#\/?/, "");
    return raw.split("/").filter(Boolean);
  }

  function setNav(path) {
    $$(".nav a").forEach(function (a) {
      const nav = a.getAttribute("data-nav");
      const active = nav === path;
      a.classList.toggle("active", active);
      if (active) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  function handleRoute() {
    clearActiveTimer();
    if (activeCleanup) { activeCleanup(); activeCleanup = null; }
    const parts = parseRoute();
    const path = parts[0] || "";
    const app = $("#app");
    if (!app) return;
    setNav(path === "" ? "/" : "/" + path);
    const nav = $("#mainNav");
    if (nav) nav.classList.remove("open");
    const menuBtn = $("#menuBtn");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");

    let html = "";
    let mount = function () {};
    let title = "PhysikLab – Physik verstehen, nicht nur Formeln";

    if (path === "") {
      html = renderHome();
      mount = mountHome;
    } else if (path === "themen") {
      html = renderThemen(parts[1] || "all");
      mount = mountThemen;
      title = "Themen – PhysikLab";
    } else if (path === "thema" && parts[1]) {
      const t = topicById(parts[1]);
      if (!t) { html = renderNotFound(); title = "Nicht gefunden – PhysikLab"; }
      else {
        html = renderTopic(t);
        mount = function () { mountTopic(t); };
        title = t.title + " – PhysikLab";
      }
    } else if (path === "lektion" && parts[1] && parts[2]) {
      const t = topicById(parts[1]);
      const lesson = t ? t.lessons.find(function (l) { return l.id === parts[2]; }) : null;
      if (!t || !lesson) { html = renderNotFound(); title = "Nicht gefunden – PhysikLab"; }
      else {
        html = renderLesson(t, lesson);
        mount = function () { mountLesson(t, lesson); };
        title = lesson.title + " – PhysikLab";
      }
    } else if (path === "videos") {
      html = renderVideos();
      title = "Lernvideos – PhysikLab";
    } else if (path === "video" && parts[1]) {
      html = renderVideo(parts[1]);
      if (!html) { html = renderNotFound(); title = "Nicht gefunden – PhysikLab"; }
      else {
        const vid = parts[1];
        mount = function () { mountVideo(vid); };
        title = (videoById(vid) || {}).title + " – PhysikLab";
      }
    } else if (path === "simulationen") {
      html = renderSims();
      title = "Simulationen – PhysikLab";
    } else if (path === "simulation" && parts[1]) {
      html = renderSim(parts[1]);
      if (!html) { html = renderNotFound(); title = "Nicht gefunden – PhysikLab"; }
      else {
        const sid = parts[1];
        mount = function () { mountSim(sid); };
        title = (SIMS.find(function (x) { return x.id === sid; }) || {}).name + " – PhysikLab";
      }
    } else if (path === "formeln") {
      html = renderFormeln();
      mount = mountFormeln;
      title = "Formelsammlung – PhysikLab";
    } else if (path === "begriffe") {
      html = renderBegriffe();
      mount = mountGlossary;
      title = "Begriffe – PhysikLab";
    } else if (path === "training") {
      html = renderTraining();
      mount = mountTraining;
      title = "Training – PhysikLab";
    } else if (path === "fortschritt") {
      html = renderProgress();
      mount = mountProgress;
      title = "Fortschritt – PhysikLab";
    } else {
      html = renderNotFound();
      title = "Nicht gefunden – PhysikLab";
    }

    app.innerHTML = html;
    document.title = title;
    mount();
    updateHeader();
    if (currentRoute !== location.hash) {
      window.scrollTo(0, 0);
      currentRoute = location.hash;
    }
    app.focus({ preventScroll: true });
  }

  function renderNotFound() {
    return '<div class="page"><section class="page-hero"><div class="container center" style="padding:60px 0"><p class="eyebrow">404</p><h1>Diese Seite gibt es <em>nicht</em>.</h1><p class="lead" style="margin:14px auto 22px">Vielleicht wurde der Link falsch geschrieben. Zurück zum Anfang?</p><a class="btn btn-primary" href="#/">Zur Startseite</a></div></section></div>';
  }

  /* ---------------- Init ---------------- */

  function init() {
    Store.load();
    Object.keys(s).forEach(function (k) { delete s[k]; });
    Object.assign(s, Store.data);
    Store.data = s;

    const soundOn = localStorage.getItem("physiklab.sound") !== "off";
    SFX.setMuted(!soundOn);
    const soundBtn = $("#soundToggle");
    if (soundBtn) {
      soundBtn.classList.toggle("off", !soundOn);
      soundBtn.setAttribute("aria-pressed", String(soundOn));
      soundBtn.addEventListener("click", function () {
        const muted = !SFX.isMuted();
        SFX.setMuted(muted);
        localStorage.setItem("physiklab.sound", muted ? "off" : "on");
        soundBtn.classList.toggle("off", muted);
        soundBtn.setAttribute("aria-pressed", String(!muted));
        if (!muted) SFX.play("pop");
      });
    }

    const menuBtn = $("#menuBtn");
    const nav = $("#mainNav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", function () {
        const open = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
    }

    document.addEventListener("click", function (e) {
      const a = e.target.closest("a");
      if (a && a.getAttribute("href") && a.getAttribute("href").indexOf("#/") === 0) {
        SFX.play("click");
      }
    });

    window.addEventListener("hashchange", handleRoute);
    if (!location.hash) history.replaceState(null, "", "#/");
    handleRoute();
    updateHeader();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
