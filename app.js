/* =========================================================================
   INARA SAFIYA'S STUDY HUB — INTERACTIVE LOGIC (app.js)
   Handles navigation, localStorage state, homework, timetable, quizzes,
   classmates, teachers, activities, notes, stickers, themes & confetti!
   ========================================================================= */

(function () {
  "use strict";

  const DATA = window.SCHOOL_DATA;
  const STORAGE_KEY = "inara_ir_academy_state_v1";

  // Load or initialize saved state in localStorage
  function loadState() {
    const defaults = {
      theme: "lilac",
      stars: 15,
      mood: "",
      homework: JSON.parse(JSON.stringify(DATA.homework)),
      notes: JSON.parse(JSON.stringify(DATA.defaultNotes)),
      highFives: {},
      joinedActivities: DATA.activities.filter((a) => a.joined).map((a) => a.id),
      quizPlayedBonus: false
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return { ...defaults, ...parsed };
    } catch {
      return defaults;
    }
  }

  let state = loadState();
  let activeView = "home";
  let selectedDay = getDefaultSchoolDay().day;
  let hwFilter = "all";
  let assessFilter = "all";
  let activityFilter = "All";
  let quizIndex = -1; // -1 = welcome screen
  let quizScore = 0;
  let quizAnswered = false;
  let toastTimer = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in private browsing
    }
  }

  // Safely escape text from user inputs or data.js
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function addStars(amount) {
    state.stars = Math.max(0, (state.stars || 0) + amount);
    saveState();
    const countEl = document.getElementById("starCount");
    const pillEl = document.getElementById("starPill");
    countEl.textContent = state.stars;
    pillEl.classList.remove("bump");
    void pillEl.offsetWidth;
    pillEl.classList.add("bump");
    renderStickers();
    renderHomeStats();
  }

  // Pick today's school day or first school day on weekends
  function getDefaultSchoolDay() {
    const days = Object.keys(DATA.timetable);
    const todayName = new Date().toLocaleDateString("en-US", { weekday: "long" });
    if (days.includes(todayName)) {
      return { day: todayName, isWeekend: false };
    }
    return { day: days[0], isWeekend: true, todayName };
  }

  function formatDateNice(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso || "";
    const [y, m, d] = iso.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
  }

  function subjectColor(subject) {
    const map = {
      English: "berry",
      Mathematics: "plum",
      Science: "mint",
      "Creative Art": "peach",
      Computing: "lilac",
      "Language Club": "sky"
    };
    return map[subject] || "lilac";
  }

  // Crisp inline SVG icon library
  function getIconSvg(name) {
    const icons = {
      laptop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/></svg>',
      book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
      calculator: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="8.01" y2="11"/><line x1="12" y1="11" x2="12.01" y2="11"/><line x1="16" y1="11" x2="16.01" y2="11"/><line x1="8" y1="15" x2="8.01" y2="15"/><line x1="12" y1="15" x2="12.01" y2="15"/><line x1="16" y1="15" x2="16.01" y2="15"/></svg>',
      palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a10 10 0 1 1 10-10c0 2.5-1.5 3.5-3.5 3.5H16a2 2 0 0 0-2 2c0 2.5-1 4.5-2 4.5z"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="10" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/><circle cx="17" cy="11" r="1"/></svg>',
      bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
      shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
    };
    return icons[name] || icons.laptop;
  }

  // Cute original kawaii SVG animal avatars for classmates & teachers
  function getAnimalAvatarSvg(animal) {
    const stroke = "#2A183D";
    const styles = {
      bunny: `<svg viewBox="0 0 64 64"><ellipse cx="22" cy="16" rx="6" ry="12" fill="#FFF" stroke="${stroke}" stroke-width="3"/><ellipse cx="22" cy="17" rx="3" ry="7" fill="#FFB8DA"/><ellipse cx="42" cy="16" rx="6" ry="12" fill="#FFF" stroke="${stroke}" stroke-width="3"/><ellipse cx="42" cy="17" rx="3" ry="7" fill="#FFB8DA"/><circle cx="32" cy="38" r="18" fill="#FFF" stroke="${stroke}" stroke-width="3"/><circle cx="25" cy="36" r="2.7" fill="${stroke}"/><circle cx="39" cy="36" r="2.7" fill="${stroke}"/><circle cx="21" cy="42" r="3" fill="#FFC2DF"/><circle cx="43" cy="42" r="3" fill="#FFC2DF"/><path d="M29 42c1.5 2 4.5 2 6 0" fill="none" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round"/></svg>`,
      cat: `<svg viewBox="0 0 64 64"><polygon points="15,28 19,11 29,22" fill="#EDE4FF" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/><polygon points="49,28 45,11 35,22" fill="#EDE4FF" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="37" r="18" fill="#FFF" stroke="${stroke}" stroke-width="3"/><circle cx="25" cy="36" r="2.6" fill="${stroke}"/><circle cx="39" cy="36" r="2.6" fill="${stroke}"/><polygon points="32,40 29,43 35,43" fill="#FF79B8"/><path d="M12 37h7M13 42h6M45 37h7M45 42h6" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/></svg>`,
      bear: `<svg viewBox="0 0 64 64"><circle cx="17" cy="20" r="7" fill="#D5B8FF" stroke="${stroke}" stroke-width="3"/><circle cx="47" cy="20" r="7" fill="#D5B8FF" stroke="${stroke}" stroke-width="3"/><circle cx="32" cy="37" r="19" fill="#E8D8FF" stroke="${stroke}" stroke-width="3"/><ellipse cx="32" cy="42" rx="8" ry="6" fill="#FFF"/><circle cx="25" cy="34" r="2.6" fill="${stroke}"/><circle cx="39" cy="34" r="2.6" fill="${stroke}"/><circle cx="32" cy="40" r="2.4" fill="${stroke}"/><path d="M29 44c1.5 1.8 4.5 1.8 6 0" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round"/></svg>`,
      fox: `<svg viewBox="0 0 64 64"><polygon points="14,30 16,10 29,22" fill="#FFA97A" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/><polygon points="50,30 48,10 35,22" fill="#FFA97A" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="37" r="18" fill="#FFB990" stroke="${stroke}" stroke-width="3"/><path d="M15 39c6-5 12 2 17 2s11-7 17-2c-2 9-9 15-17 15s-15-6-17-15z" fill="#FFF"/><circle cx="25" cy="34" r="2.6" fill="${stroke}"/><circle cx="39" cy="34" r="2.6" fill="${stroke}"/><circle cx="32" cy="42" r="2.4" fill="${stroke}"/></svg>`,
      panda: `<svg viewBox="0 0 64 64"><circle cx="17" cy="19" r="7" fill="${stroke}"/><circle cx="47" cy="19" r="7" fill="${stroke}"/><circle cx="32" cy="37" r="19" fill="#FFF" stroke="${stroke}" stroke-width="3"/><ellipse cx="23" cy="35" rx="6" ry="5" transform="rotate(-15 23 35)" fill="${stroke}"/><ellipse cx="41" cy="35" rx="6" ry="5" transform="rotate(15 41 35)" fill="${stroke}"/><circle cx="23.5" cy="34.5" r="2" fill="#FFF"/><circle cx="40.5" cy="34.5" r="2" fill="#FFF"/><circle cx="32" cy="42" r="2.4" fill="${stroke}"/><circle cx="18" cy="43" r="3" fill="#FFC2DF"/><circle cx="46" cy="43" r="3" fill="#FFC2DF"/></svg>`,
      owl: `<svg viewBox="0 0 64 64"><ellipse cx="32" cy="36" rx="19" ry="18" fill="#CAB2FF" stroke="${stroke}" stroke-width="3"/><circle cx="24" cy="34" r="7" fill="#FFF" stroke="${stroke}" stroke-width="2.5"/><circle cx="40" cy="34" r="7" fill="#FFF" stroke="${stroke}" stroke-width="2.5"/><circle cx="24" cy="34" r="2.8" fill="${stroke}"/><circle cx="40" cy="34" r="2.8" fill="${stroke}"/><polygon points="32,37 28,43 36,43" fill="#FFCA61" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/><path d="M18 19l5 4M46 19l-5 4" stroke="${stroke}" stroke-width="3" stroke-linecap="round"/></svg>`,
      koala: `<svg viewBox="0 0 64 64"><circle cx="14" cy="28" r="9" fill="#D5CFE6" stroke="${stroke}" stroke-width="3"/><circle cx="50" cy="28" r="9" fill="#D5CFE6" stroke="${stroke}" stroke-width="3"/><circle cx="14" cy="28" r="4" fill="#FFD1E8"/><circle cx="50" cy="28" r="4" fill="#FFD1E8"/><circle cx="32" cy="36" r="18" fill="#E3DFEE" stroke="${stroke}" stroke-width="3"/><circle cx="24" cy="34" r="2.6" fill="${stroke}"/><circle cx="40" cy="34" r="2.6" fill="${stroke}"/><ellipse cx="32" cy="40" rx="5" ry="6" fill="${stroke}"/></svg>`,
      deer: `<svg viewBox="0 0 64 64"><path d="M22 20L18 9M18 14l-5-2M42 20l4-11M46 14l5-2" stroke="#8F5D46" stroke-width="3" stroke-linecap="round"/><ellipse cx="16" cy="26" rx="6" ry="4" transform="rotate(-25 16 26)" fill="#F3D2B8" stroke="${stroke}" stroke-width="2.5"/><ellipse cx="48" cy="26" rx="6" ry="4" transform="rotate(25 48 26)" fill="#F3D2B8" stroke="${stroke}" stroke-width="2.5"/><circle cx="32" cy="37" r="17" fill="#F8DEC9" stroke="${stroke}" stroke-width="3"/><circle cx="25" cy="35" r="2.5" fill="${stroke}"/><circle cx="39" cy="35" r="2.5" fill="${stroke}"/><circle cx="32" cy="41" r="2.5" fill="#FF79B8"/><circle cx="20" cy="41" r="3" fill="#FFC2DF"/><circle cx="44" cy="41" r="3" fill="#FFC2DF"/></svg>`
    };
    return styles[animal] || styles.bunny;
  }

  // Lightweight confetti burst on HTML5 Canvas
  function launchConfetti() {
    const canvas = document.getElementById("confettiCanvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#7C4DFF", "#FF6BB5", "#C3A6FF", "#FFD859", "#2A183D", "#8AD8FF"];
    const pieces = Array.from({ length: 65 }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.28,
      vx: (Math.random() - 0.5) * 11,
      vy: -(4 + Math.random() * 8),
      size: 6 + Math.random() * 7,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 14,
      gravity: 0.26,
      life: 1
    }));

    let frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rot += p.vrot;
        p.life -= 0.012;
        if (p.life > 0 && p.y < canvas.height + 20) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          ctx.restore();
        }
      }
      if (alive && frame < 140) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  // ---------------- THEME SWITCHER ----------------
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    document.querySelectorAll(".theme-dot").forEach((dot) => {
      dot.classList.toggle("active", dot.dataset.setTheme === theme);
    });
    saveState();
  }

  // ---------------- NAVIGATION ----------------
  function switchView(view) {
    activeView = view;
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === view);
    });
    document.querySelectorAll(".view").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${view}`);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------------- HYDRATE PROFILE BRANDING ----------------
  function hydrateBranding() {
    const p = DATA.profile;
    document.getElementById("brandSchoolSub").textContent = `${p.school} • Online School`;
    document.getElementById("heroSchoolPill").textContent = p.school;
    document.getElementById("heroAgePill").textContent = `Turning ${p.turningAge} in ${p.turningYear}`;
    document.getElementById("heroRoomPill").textContent = p.classRoom;
    document.getElementById("heroGreeting").textContent = `Hi, ${p.name}! ✨`;
    document.getElementById("heroMotto").textContent = p.motto;
    document.getElementById("heroBannerImg").src = p.banner;
    document.getElementById("heroAvatarImg").src = p.avatar;
    document.getElementById("homeMascotImg").src = p.mascot;
    document.getElementById("footerName").textContent = p.name;
    document.getElementById("footerSchool").textContent = p.school;
    document.getElementById("starCount").textContent = state.stars;
  }

  // ---------------- HOME ----------------
  function renderHomeStats() {
    const pendingHw = state.homework.filter((h) => !h.done).length;
    const upcomingAssess = DATA.assessments.filter((a) => a.status === "Upcoming").length;
    const todayInfo = getDefaultSchoolDay();
    const todayCount = DATA.timetable[todayInfo.day].filter((s) => s.type !== "Break").length;

    document.getElementById("hwBadge").textContent = pendingHw;
    document.getElementById("hwBadge").style.display = pendingHw > 0 ? "inline-flex" : "none";

    const items = [
      { view: "timetable", icon: "📅", bg: "#EFE8FF", val: todayCount, label: `${todayInfo.day} Classes` },
      { view: "homework", icon: "📝", bg: "#FFE5F1", val: pendingHw, label: "Homework To Do" },
      { view: "quizzes", icon: "🎯", bg: "#E3F2FF", val: upcomingAssess, label: "Upcoming Tests" },
      { view: "corner", icon: "⭐", bg: "#FFF6D1", val: state.stars, label: "Purple Stars" }
    ];

    document.getElementById("homeStats").innerHTML = items
      .map(
        (it) => `
        <button type="button" class="stat-card" data-jump="${it.view}">
          <span class="stat-icon" style="background:${it.bg}" aria-hidden="true">${it.icon}</span>
          <span>
            <span class="stat-val" style="display:block">${it.val}</span>
            <span class="stat-label">${esc(it.label)}</span>
          </span>
        </button>`
      )
      .join("");

    document.querySelectorAll("#homeStats [data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.jump));
    });
  }

  function renderHomeSchedule() {
    const info = getDefaultSchoolDay();
    document.getElementById("homeScheduleHeading").textContent = info.isWeekend
      ? `${info.day} Preview`
      : `Today (${info.day})`;

    const slots = DATA.timetable[info.day].slice(0, 4);
    document.getElementById("homeScheduleList").innerHTML = slots
      .map(
        (s) => `
        <div class="mini-class">
          <span class="mini-time">${esc(s.time.split("–")[0].trim())}</span>
          <div class="mini-class-info">
            <div class="mini-class-title">${esc(s.subject)}</div>
            <div class="mini-class-meta">${esc(s.room)}${s.teacher !== "—" ? ` • ${esc(s.teacher)}` : ""}</div>
          </div>
          <span class="tag tag-${esc(s.color)}">${esc(s.type)}</span>
        </div>`
      )
      .join("");
  }

  function renderMoods() {
    const container = document.getElementById("moodPills");
    container.innerHTML = DATA.moods
      .map(
        (m) => `
        <button type="button" class="mood-btn ${state.mood === m.id ? "active" : ""}" data-mood="${m.id}">
          ${esc(m.icon)} ${esc(m.label)}
        </button>`
      )
      .join("");

    const activeMood = DATA.moods.find((m) => m.id === state.mood);
    if (activeMood) {
      document.getElementById("moodSpeech").textContent = activeMood.reply;
    }

    container.querySelectorAll(".mood-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = DATA.moods.find((m) => m.id === btn.dataset.mood);
        if (!picked) return;
        state.mood = picked.id;
        saveState();
        document.getElementById("moodSpeech").textContent = picked.reply;
        renderMoods();
        showToast(`${picked.icon} Mood updated to ${picked.label}!`);
      });
    });
  }

  function renderQuickLinks() {
    document.getElementById("homeQuickLinks").innerHTML = DATA.quickLinks
      .map(
        (lnk) => `
        <a class="link-tile" href="${esc(lnk.url)}" ${lnk.url.startsWith("#") ? 'data-sample-link="true"' : 'target="_blank" rel="noopener"'}>
          <span class="link-icon tag-${esc(lnk.color)}">${getIconSvg(lnk.icon)}</span>
          <span style="min-width:0; flex:1">
            <span class="link-title" style="display:block">${esc(lnk.title)}</span>
            <span class="link-desc">${esc(lnk.description)}</span>
          </span>
          <span class="tag tag-${esc(lnk.color)}">${esc(lnk.tag)}</span>
        </a>`
      )
      .join("");

    document.querySelectorAll('[data-sample-link="true"]').forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        showToast("Sample link! Replace this URL inside data.js anytime.");
      });
    });
  }

  function renderHomeHwPreview() {
    const todo = state.homework.filter((h) => !h.done).slice(0, 3);
    const el = document.getElementById("homeHwPreview");
    if (todo.length === 0) {
      el.innerHTML = `<div class="empty-state">All homework done! You're a superstar, Inara! 🎉</div>`;
      return;
    }
    el.innerHTML = todo.map((h) => homeworkRowHtml(h, false)).join("");
    bindHomeworkEvents(el);
  }

  // ---------------- TIMETABLE ----------------
  function renderTimetable() {
    const days = Object.keys(DATA.timetable);
    const info = getDefaultSchoolDay();
    const banner = document.getElementById("weekendBanner");
    if (info.isWeekend) {
      banner.hidden = false;
      banner.textContent = `Yay, it's ${info.todayName}! Enjoy your weekend—here's a sneak peek at ${selectedDay}. ✨`;
    } else {
      banner.hidden = true;
    }

    document.getElementById("dayTabs").innerHTML = days
      .map(
        (d) => `
        <button type="button" role="tab" aria-selected="${selectedDay === d}" class="chip ${selectedDay === d ? "active" : ""}" data-day="${esc(d)}">
          ${esc(d)}${d === info.day && !info.isWeekend ? " • Today" : ""}
        </button>`
      )
      .join("");

    document.querySelectorAll("#dayTabs .chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedDay = btn.dataset.day;
        renderTimetable();
      });
    });

    const slots = DATA.timetable[selectedDay] || [];
    document.getElementById("timetableList").innerHTML = slots
      .map(
        (s) => `
        <article class="slot-card ${s.type === "Break" ? "is-break" : ""}">
          <div class="slot-time">${esc(s.time)}</div>
          <div>
            <div class="slot-subject">${esc(s.subject)}</div>
            <div class="slot-meta">
              <span class="tag tag-${esc(s.color)}">${esc(s.type)}</span>
              <span>${esc(s.room)}</span>
              ${s.teacher !== "—" ? `<span>• ${esc(s.teacher)}</span>` : ""}
            </div>
          </div>
          ${
            s.url
              ? `<a href="${esc(s.url)}" class="btn btn-soft btn-sm" data-class-join="${esc(s.subject)}">Join Class</a>`
              : `<span class="tag tag-break">Rest Time</span>`
          }
        </article>`
      )
      .join("");

    document.querySelectorAll("[data-class-join]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (btn.getAttribute("href").startsWith("#")) {
          e.preventDefault();
          showToast(`Sample link for ${btn.dataset.classJoin} — add your real link in data.js!`);
        }
      });
    });
  }

  // ---------------- HOMEWORK ----------------
  function homeworkRowHtml(h, allowDelete = true) {
    return `
      <article class="hw-item ${h.done ? "done" : ""}" data-hw-id="${esc(h.id)}">
        <button type="button" class="hw-check" data-toggle-hw="${esc(h.id)}" aria-label="${h.done ? "Mark as not done" : "Mark as done"}">
          ${h.done ? "✓" : ""}
        </button>
        <div class="hw-body">
          <div class="hw-title">${esc(h.title)}</div>
          ${h.notes ? `<div class="hw-notes">${esc(h.notes)}</div>` : ""}
          <div class="hw-meta">
            <span class="tag tag-${esc(h.color || subjectColor(h.subject))}">${esc(h.subject)}</span>
            <span>Due: ${esc(formatDateNice(h.due))}</span>
            ${h.done ? `<span class="score-pill">Done ✓</span>` : ""}
          </div>
        </div>
        ${
          allowDelete
            ? `<button type="button" class="icon-btn" data-del-hw="${esc(h.id)}" aria-label="Delete homework" title="Delete">🗑</button>`
            : ""
        }
      </article>`;
  }

  function bindHomeworkEvents(scope) {
    scope.querySelectorAll("[data-toggle-hw]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = state.homework.find((h) => h.id === btn.dataset.toggleHw);
        if (!item) return;
        item.done = !item.done;
        saveState();
        if (item.done) {
          addStars(5);
          launchConfetti();
          showToast("Woohoo! +5 purple stars earned! ⭐");
        } else {
          showToast("Moved back to To Do.");
        }
        renderHomework();
        renderHomeHwPreview();
        renderHomeStats();
      });
    });

    scope.querySelectorAll("[data-del-hw]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.homework = state.homework.filter((h) => h.id !== btn.dataset.delHw);
        saveState();
        renderHomework();
        renderHomeHwPreview();
        renderHomeStats();
        showToast("Homework removed.");
      });
    });
  }

  function renderHomework() {
    const total = state.homework.length;
    const done = state.homework.filter((h) => h.done).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    document.getElementById("hwProgressText").textContent = `${done} of ${total} completed`;
    document.getElementById("hwProgressPct").textContent = `${pct}%`;
    document.getElementById("hwProgressFill").style.width = `${pct}%`;

    const query = document.getElementById("hwSearch").value.trim().toLowerCase();
    const list = state.homework.filter((h) => {
      if (hwFilter === "todo" && h.done) return false;
      if (hwFilter === "done" && !h.done) return false;
      if (query && !`${h.title} ${h.subject} ${h.notes}`.toLowerCase().includes(query)) return false;
      return true;
    });

    const el = document.getElementById("hwList");
    if (list.length === 0) {
      el.innerHTML = `<div class="empty-state">No homework matches this filter yet! ✨</div>`;
      return;
    }
    el.innerHTML = list.map((h) => homeworkRowHtml(h, true)).join("");
    bindHomeworkEvents(el);
  }

  // ---------------- QUIZZES, TESTS & EXAMS ----------------
  function renderAssessments() {
    const list = DATA.assessments.filter((a) => assessFilter === "all" || a.kind === assessFilter);
    document.getElementById("assessGrid").innerHTML = list
      .map(
        (a) => `
        <article class="card card-hover assess-card">
          <div class="assess-top">
            <span class="tag tag-${esc(a.color)}">${esc(a.kind)} • ${esc(a.subject)}</span>
            ${
              a.status === "Completed"
                ? `<span class="score-pill">${esc(a.score || "Done")}</span>`
                : `<span class="tag tag-lilac">Upcoming</span>`
            }
          </div>
          <h3 class="assess-title">${esc(a.title)}</h3>
          <div class="assess-date">📅 ${esc(formatDateNice(a.date))} • ${esc(a.time)}</div>
          <ul class="assess-topics">
            ${a.topics.map((t) => `<li>${esc(t)}</li>`).join("")}
          </ul>
          <div class="assess-tip">💡 ${esc(a.tip)}</div>
        </article>`
      )
      .join("");
  }

  function renderPracticeQuiz() {
    const badge = document.getElementById("quizStepBadge");
    const box = document.getElementById("practiceContent");
    const qs = DATA.practiceQuiz;

    if (quizIndex === -1) {
      badge.textContent = `${qs.length} Questions`;
      box.innerHTML = `
        <p style="font-weight:700; color:var(--ink-soft); margin-bottom:14px;">
          Ready for a quick brain sparkle warm-up? Try ${qs.length} fun questions about Math, Science, English, and more!
        </p>
        <button type="button" class="btn btn-primary" id="startQuizBtn">Start Mini-Quiz ✨</button>`;
      document.getElementById("startQuizBtn").addEventListener("click", () => {
        quizIndex = 0;
        quizScore = 0;
        quizAnswered = false;
        renderPracticeQuiz();
      });
      return;
    }

    if (quizIndex >= qs.length) {
      badge.textContent = "Finished! 🎉";
      box.innerHTML = `
        <div class="practice-feedback" style="font-size:1.05rem;">
          Amazing work, Inara! You scored <strong>${quizScore} / ${qs.length}</strong>! 🌟
        </div>
        <button type="button" class="btn btn-dark" id="retryQuizBtn">Play Again</button>`;
      document.getElementById("retryQuizBtn").addEventListener("click", () => {
        quizIndex = 0;
        quizScore = 0;
        quizAnswered = false;
        renderPracticeQuiz();
      });
      return;
    }

    const q = qs[quizIndex];
    badge.textContent = `Question ${quizIndex + 1} of ${qs.length}`;
    box.innerHTML = `
      <span class="tag tag-berry">${esc(q.subject)}</span>
      <div class="practice-q">${esc(q.question)}</div>
      <div class="practice-options">
        ${q.options
          .map(
            (opt, idx) => `<button type="button" class="opt-btn" data-opt="${idx}">${esc(opt)}</button>`
          )
          .join("")}
      </div>
      <div class="practice-feedback" id="quizFeedback" hidden></div>
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <span style="font-size:0.84rem; font-weight:700; color:var(--ink-muted);">Hint: ${esc(q.hint)}</span>
        <button type="button" class="btn btn-dark btn-sm" id="nextQuizBtn" hidden>
          ${quizIndex === qs.length - 1 ? "See Score 🎉" : "Next Question →"}
        </button>
      </div>`;

    box.querySelectorAll(".opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const picked = Number(btn.dataset.opt);
        const feedback = document.getElementById("quizFeedback");
        feedback.hidden = false;

        box.querySelectorAll(".opt-btn").forEach((b, i) => {
          b.disabled = true;
          if (i === q.answer) b.classList.add("correct");
        });

        if (picked === q.answer) {
          quizScore++;
          feedback.textContent = "Yay! Correct answer! You're so clever! ⭐";
        } else {
          btn.classList.add("wrong");
          feedback.textContent = `Nice try! The right answer is "${q.options[q.answer]}".`;
        }

        const nextBtn = document.getElementById("nextQuizBtn");
        nextBtn.hidden = false;
        nextBtn.addEventListener("click", () => {
          quizIndex++;
          quizAnswered = false;
          if (quizIndex >= qs.length) {
            addStars(10);
            launchConfetti();
            showToast("Mini-Quiz complete! +10 purple stars! ⭐");
          }
          renderPracticeQuiz();
        });
      });
    });
  }

  // ---------------- CLASSMATES ----------------
  function renderClassmates() {
    const query = document.getElementById("classmateSearch").value.trim().toLowerCase();
    const list = DATA.classmates.filter(
      (c) => !query || `${c.name} ${c.nickname} ${c.hobby} ${c.favorite}`.toLowerCase().includes(query)
    );

    const el = document.getElementById("classmatesGrid");
    if (list.length === 0) {
      el.innerHTML = `<div class="empty-state" style="grid-column:1/-1">No classmates found matching that search.</div>`;
      return;
    }

    el.innerHTML = list
      .map((c) => {
        const count = state.highFives[c.id] || 0;
        return `
        <article class="card card-hover person-card">
          <div class="avatar-circle" style="background:${esc(c.bg)}">${getAnimalAvatarSvg(c.animal)}</div>
          <h3 class="person-name">${esc(c.name)}</h3>
          <div class="person-nick">Nickname: ${esc(c.nickname)}</div>
          <span class="tag tag-lilac">Loves ${esc(c.favorite)}</span>
          <p class="person-detail">${esc(c.hobby)}</p>
          <p class="person-detail" style="font-size:0.8rem; color:var(--ink-muted)">🎂 Birthday: ${esc(c.birthday)}</p>
          <button type="button" class="highfive-btn" data-hf="${esc(c.id)}">
            👋 High-Five${count ? ` (${count})` : ""}
          </button>
        </article>`;
      })
      .join("");

    el.querySelectorAll("[data-hf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.hf;
        state.highFives[id] = (state.highFives[id] || 0) + 1;
        saveState();
        renderClassmates();
        const mate = DATA.classmates.find((c) => c.id === id);
        showToast(`You sent a high-five to ${mate ? mate.nickname : "your friend"}! 👋💜`);
      });
    });
  }

  // ---------------- TEACHERS ----------------
  function renderTeachers() {
    document.getElementById("teachersGrid").innerHTML = DATA.teachers
      .map(
        (t) => `
        <article class="card card-hover person-card teacher-card">
          <div class="teacher-top">
            <div class="avatar-circle tag-${esc(t.color)}">${getAnimalAvatarSvg(t.animal)}</div>
            <div>
              <h3 class="person-name">${esc(t.name)}</h3>
              <div class="tag tag-${esc(t.color)}" style="margin-top:4px">${esc(t.role)}</div>
            </div>
          </div>
          <p class="teacher-quote">"${esc(t.note)}"</p>
          <p class="person-detail">🕒 Office hours: ${esc(t.hours)}</p>
          <p class="person-detail" style="font-size:0.82rem; word-break:break-all;">✉️ ${esc(t.email)}</p>
          <div class="teacher-actions">
            <button type="button" class="btn btn-soft btn-sm" data-copy-email="${esc(t.email)}">Copy Email</button>
            <a href="${esc(t.roomUrl)}" class="btn btn-primary btn-sm" data-room-join="${esc(t.name)}">Class Room</a>
          </div>
        </article>`
      )
      .join("");

    document.querySelectorAll("[data-copy-email]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const email = btn.dataset.copyEmail;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(() => showToast(`Copied ${email}!`));
        } else {
          showToast(`Email: ${email}`);
        }
      });
    });

    document.querySelectorAll("[data-room-join]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (btn.getAttribute("href").startsWith("#")) {
          e.preventDefault();
          showToast(`Sample room link for ${btn.dataset.roomJoin} — update in data.js!`);
        }
      });
    });
  }

  // ---------------- ACTIVITIES ----------------
  function renderActivities() {
    const categories = ["All", ...new Set(DATA.activities.map((a) => a.category))];
    document.getElementById("activityFilters").innerHTML = categories
      .map(
        (cat) => `
        <button type="button" class="chip ${activityFilter === cat ? "active" : ""}" data-act-cat="${esc(cat)}">
          ${esc(cat)}
        </button>`
      )
      .join("");

    document.querySelectorAll("[data-act-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activityFilter = btn.dataset.actCat;
        renderActivities();
      });
    });

    const list = DATA.activities.filter((a) => activityFilter === "All" || a.category === activityFilter);
    document.getElementById("activitiesGrid").innerHTML = list
      .map((a) => {
        const isJoined = state.joinedActivities.includes(a.id);
        return `
        <article class="card card-hover activity-card">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span class="tag tag-${esc(a.color)}">${esc(a.category)}</span>
            <span class="tag tag-break">${esc(a.badge)}</span>
          </div>
          <h3 class="assess-title">${esc(a.title)}</h3>
          <div class="assess-date">📅 ${esc(formatDateNice(a.date))} • ${esc(a.time)}</div>
          <p class="person-detail">${esc(a.description)}</p>
          <div class="activity-footer">
            <span style="font-size:0.82rem; font-weight:800; color:${isJoined ? "var(--primary)" : "var(--ink-muted)"}">
              ${isJoined ? "You're joining! 💜" : "Want to join?"}
            </span>
            <button type="button" class="btn ${isJoined ? "btn-dark" : "btn-pink"} btn-sm" data-rsvp="${esc(a.id)}">
              ${isJoined ? "Joined ✓" : "I'm Joining!"}
            </button>
          </div>
        </article>`;
      })
      .join("");

    document.querySelectorAll("[data-rsvp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.rsvp;
        const idx = state.joinedActivities.indexOf(id);
        if (idx === -1) {
          state.joinedActivities.push(id);
          addStars(3);
          showToast("Awesome! You joined this activity (+3 stars)! 🎉");
        } else {
          state.joinedActivities.splice(idx, 1);
          showToast("Updated your RSVP.");
        }
        saveState();
        renderActivities();
      });
    });
  }

  // ---------------- MY CORNER ----------------
  function renderProfileCard() {
    const p = DATA.profile;
    document.getElementById("profileCard").innerHTML = `
      <img class="profile-pic" src="${esc(p.avatar)}" alt="${esc(p.name)}" />
      <h2 style="font-size:1.4rem;">${esc(p.name)}</h2>
      <span class="tag tag-berry">${esc(p.school)} • ${esc(p.classRoom)}</span>
      <p style="font-weight:700; color:var(--ink-soft); font-size:0.92rem; max-width:30ch;">"${esc(p.motto)}"</p>
      <div class="profile-facts">
        <div class="fact-box"><div class="fact-k">Age Goal</div><div class="fact-v">Turning ${p.turningAge} (${p.turningYear})</div></div>
        <div class="fact-box"><div class="fact-k">Grade</div><div class="fact-v">${esc(p.grade.replace(" (Sample)", ""))}</div></div>
        <div class="fact-box"><div class="fact-k">Favorite Color</div><div class="fact-v">${esc(p.favoriteColor)}</div></div>
        <div class="fact-box"><div class="fact-k">Buddy Vibe</div><div class="fact-v">${esc(p.favoriteCharacter)}</div></div>
      </div>`;
  }

  function renderNotes() {
    const el = document.getElementById("notesGrid");
    if (state.notes.length === 0) {
      el.innerHTML = `<div class="empty-state" style="grid-column:1/-1">Write your first note or goal above! ✨</div>`;
      return;
    }
    el.innerHTML = state.notes
      .map(
        (n) => `
        <div class="sticky-note ${esc(n.color)}">
          <span>${esc(n.text)}</span>
          <button type="button" class="sticky-del" data-del-note="${esc(n.id)}">Remove</button>
        </div>`
      )
      .join("");

    el.querySelectorAll("[data-del-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.notes = state.notes.filter((n) => n.id !== btn.dataset.delNote);
        saveState();
        renderNotes();
      });
    });
  }

  function renderStickers() {
    const unlockedCount = DATA.stickers.filter((s) => state.stars >= s.starsNeeded).length;
    document.getElementById("stickerSummary").textContent = `${unlockedCount} / ${DATA.stickers.length} Unlocked`;

    document.getElementById("stickersGrid").innerHTML = DATA.stickers
      .map((s) => {
        const unlocked = state.stars >= s.starsNeeded;
        return `
        <div class="sticker-card ${unlocked ? "unlocked" : "locked"}">
          <div class="sticker-emoji" aria-hidden="true">${unlocked ? s.icon : "🔒"}</div>
          <div class="sticker-name">${esc(s.name)}</div>
          <div class="sticker-desc">${unlocked ? "Unlocked!" : `Need ${s.starsNeeded} ⭐`}</div>
        </div>`;
      })
      .join("");
  }

  // ---------------- EVENTS & MODALS ----------------
  function initEvents() {
    document.getElementById("brandHomeBtn").addEventListener("click", () => switchView("home"));
    document.getElementById("starPill").addEventListener("click", () => switchView("corner"));

    document.querySelectorAll("#navTabs .nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    document.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.jump));
    });

    document.querySelectorAll(".theme-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        applyTheme(dot.dataset.setTheme);
        showToast("Theme updated! Looking super stylo! ✨");
      });
    });

    document.getElementById("cheerBtn").addEventListener("click", () => {
      const q = DATA.mascotQuotes[Math.floor(Math.random() * DATA.mascotQuotes.length)];
      document.getElementById("moodSpeech").textContent = q;
      showToast(q);
    });

    // Homework filters & search
    document.querySelectorAll("#hwFilters .chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        hwFilter = btn.dataset.hwFilter;
        document.querySelectorAll("#hwFilters .chip").forEach((c) => c.classList.toggle("active", c === btn));
        renderHomework();
      });
    });
    document.getElementById("hwSearch").addEventListener("input", renderHomework);

    document.getElementById("resetHwBtn").addEventListener("click", () => {
      state.homework = JSON.parse(JSON.stringify(DATA.homework));
      saveState();
      renderHomework();
      renderHomeHwPreview();
      renderHomeStats();
      showToast("Sample homework restored!");
    });

    // Add Homework modal
    const modal = document.getElementById("hwModal");
    const openModal = () => {
      document.getElementById("hwDueInput").value = new Date().toISOString().slice(0, 10);
      modal.classList.add("open");
      document.getElementById("hwTitleInput").focus();
    };
    const closeModal = () => {
      modal.classList.remove("open");
      document.getElementById("hwForm").reset();
    };
    document.getElementById("openAddHwBtn").addEventListener("click", openModal);
    document.getElementById("closeHwModal").addEventListener("click", closeModal);
    document.getElementById("cancelHwModal").addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
    });

    document.getElementById("hwForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("hwTitleInput").value.trim();
      const subject = document.getElementById("hwSubjectInput").value;
      const due = document.getElementById("hwDueInput").value;
      const notes = document.getElementById("hwNotesInput").value.trim();
      if (!title) return;
      state.homework.unshift({
        id: "hw-" + Date.now(),
        title,
        subject,
        due,
        notes,
        done: false,
        color: subjectColor(subject)
      });
      saveState();
      closeModal();
      renderHomework();
      renderHomeHwPreview();
      renderHomeStats();
      showToast("New homework added! ✨");
    });

    // Assessments filter
    document.querySelectorAll("#assessFilters .chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        assessFilter = btn.dataset.assessFilter;
        document.querySelectorAll("#assessFilters .chip").forEach((c) => c.classList.toggle("active", c === btn));
        renderAssessments();
      });
    });

    // Classmates search
    document.getElementById("classmateSearch").addEventListener("input", renderClassmates);

    // Sticky notes form
    document.getElementById("noteForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("noteInput");
      const text = input.value.trim();
      if (!text) return;
      const colors = ["lilac", "pink", "butter", "mint"];
      state.notes.unshift({
        id: "note-" + Date.now(),
        text,
        color: colors[state.notes.length % colors.length]
      });
      input.value = "";
      saveState();
      renderNotes();
      showToast("Note pinned to My Corner! 📌");
    });
  }

  // ---------------- BOOT ----------------
  function init() {
    applyTheme(state.theme || "lilac");
    hydrateBranding();
    renderHomeStats();
    renderHomeSchedule();
    renderMoods();
    renderHomeHwPreview();
    renderQuickLinks();
    renderTimetable();
    renderHomework();
    renderAssessments();
    renderPracticeQuiz();
    renderClassmates();
    renderTeachers();
    renderActivities();
    renderProfileCard();
    renderNotes();
    renderStickers();
    initEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
