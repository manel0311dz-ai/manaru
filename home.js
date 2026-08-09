/* =========================================================
   MANARU — DEMO DATA
   This is placeholder/frontend-only data.
   Replace each section with real data from your backend
   (e.g. Supabase) once authentication + a database exist.
   ========================================================= */

const DEMO_DATA = {
  user: {
    name: "Manal",
    avatarInitial: "M",
  },
  stats: {
    xp: 3240,
    level: 8,
    streak: 7,
    lessonsCompleted: 48,
  },
  currentLesson: {
    title: "Variables in Python",
    description: "Learn how variables store and work with data in Python — the foundation for everything that follows.",
    progressPercent: 72,
    stepsDone: 18,
    stepsTotal: 25,
  },
  tasks: [
    { id: "t1", name: "Easy Exercise", sub: "Variables & simple output", xp: 10, done: true },
    { id: "t2", name: "Medium Exercise", sub: "Working with data types", xp: 20, done: false },
    { id: "t3", name: "Hard Challenge", sub: "Multi-step variable logic", xp: 30, done: false },
  ],
  // Order follows the Manaru V1 curriculum (see product spec).
  skills: [
    { name: "Variables", percent: 90 },
    { name: "Data Types", percent: 85 },
    { name: "Conditions", percent: 75 },
    { name: "Lists", percent: 60 },
    { name: "Dictionaries", percent: 30 },
    { name: "Loops", percent: 20 },
    { name: "Functions", percent: 10 },
  ],
  // Relative activity levels per day: 0 (none) to 3 (high).
  // Each day tracks three independent signals shown as separate bars.
  weeklyActivity: [
    { day: "Mon", lessons: 2, exercises: 1, xp: 3 },
    { day: "Tue", lessons: 1, exercises: 2, xp: 2 },
    { day: "Wed", lessons: 3, exercises: 2, xp: 3 },
    { day: "Thu", lessons: 0, exercises: 0, xp: 0 },
    { day: "Fri", lessons: 2, exercises: 3, xp: 3 },
    { day: "Sat", lessons: 1, exercises: 1, xp: 1 },
    { day: "Sun", lessons: 2, exercises: 2, xp: 2 },
  ],
};

/* =========================================================
   RENDER: Skill Progress bars
   ========================================================= */
function renderSkills() {
  const list = document.getElementById("skillList");
  list.innerHTML = DEMO_DATA.skills
    .map(
      (skill) => `
      <div class="skill-row">
        <div class="skill-row-top">
          <span>${skill.name}</span>
          <span>${skill.percent}%</span>
        </div>
        <div class="skill-track">
          <div class="skill-fill" style="width:${skill.percent}%">
            <span class="skill-marker"></span>
          </div>
        </div>
      </div>`
    )
    .join("");
}

/* =========================================================
   RENDER: Weekly activity (simplified — no chart library)
   ========================================================= */
function renderWeeklyActivity() {
  const grid = document.getElementById("weekGrid");
  const barHeights = { 0: "4px", 1: "10px", 2: "16px", 3: "22px" };

  grid.innerHTML = DEMO_DATA.weeklyActivity
    .map((day) => {
      const l = barHeights[day.lessons] || "4px";
      const e = barHeights[day.exercises] || "4px";
      const x = barHeights[day.xp] || "4px";
      return `
      <div class="week-day-row">
        <span class="week-day-label">${day.day}</span>
        <div class="week-bars" aria-label="${day.day}: lessons ${day.lessons}, exercises ${day.exercises}, xp ${day.xp}">
          <div class="week-bar dot-lessons" style="height:${l}"></div>
          <div class="week-bar dot-exercises" style="height:${e}"></div>
          <div class="week-bar dot-xp" style="height:${x}"></div>
        </div>
      </div>`;
    })
    .join("");
}

/* =========================================================
   RENDER: top-level stats & hero text
   ========================================================= */
function renderStats() {
  const { stats, user, currentLesson } = DEMO_DATA;
  document.getElementById("heroName").textContent = user.name;
  document.getElementById("topXp").textContent = stats.xp.toLocaleString();
  document.getElementById("statXp").textContent = stats.xp.toLocaleString();
  document.getElementById("statLevel").textContent = stats.level;
  document.getElementById("statStreak").textContent = stats.streak;
  document.getElementById("statLessons").textContent = stats.lessonsCompleted;
  document.getElementById("topStreak").textContent = stats.streak;
  document.getElementById("sidebarStreak").textContent = stats.streak;
  document.getElementById("streakDays").textContent = stats.streak;
  document.querySelector(".avatar").textContent = user.avatarInitial;
}

/* =========================================================
   RENDER: Today's tasks (reads live DOM state on init)
   ========================================================= */
function updateTaskCount() {
  const tasks = document.querySelectorAll(".task");
  const done = document.querySelectorAll('.task[data-done="true"]').length;
  document.getElementById("taskCount").textContent = `${done} / ${tasks.length} done`;
}

function bindTasks() {
  document.querySelectorAll(".task").forEach((taskEl) => {
    const checkBtn = taskEl.querySelector(".task-check");
    checkBtn.addEventListener("click", () => {
      const isDone = taskEl.getAttribute("data-done") === "true";
      const xp = parseInt(taskEl.getAttribute("data-xp"), 10);

      if (!isDone) {
        taskEl.setAttribute("data-done", "true");
        addXp(xp);
        showToast(`Nice work! +${xp} XP earned.`);
      } else {
        taskEl.setAttribute("data-done", "false");
        addXp(-xp);
      }
      updateTaskCount();
      saveState();
    });
  });
  updateTaskCount();
}

/* =========================================================
   XP handling (demo only — persisted via localStorage)
   ========================================================= */
function addXp(amount) {
  DEMO_DATA.stats.xp = Math.max(0, DEMO_DATA.stats.xp + amount);
  document.getElementById("topXp").textContent = DEMO_DATA.stats.xp.toLocaleString();
  document.getElementById("statXp").textContent = DEMO_DATA.stats.xp.toLocaleString();
}

/* =========================================================
   Persistence — localStorage only (no backend yet)
   ========================================================= */
const STORAGE_KEY = "manaru_demo_state_v1";

function saveState() {
  const taskState = Array.from(document.querySelectorAll(".task")).map((el) => ({
    id: el.dataset.id,
    done: el.getAttribute("data-done") === "true",
  }));
  const state = { xp: DEMO_DATA.stats.xp, tasks: taskState };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn("Could not save demo state:", err);
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const state = JSON.parse(raw);
    if (typeof state.xp === "number") {
      DEMO_DATA.stats.xp = state.xp;
    }
  } catch (err) {
    console.warn("Could not load demo state:", err);
  }
}

/* =========================================================
   Sidebar (mobile) open/close
   ========================================================= */
function bindSidebar() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  const openBtn = document.getElementById("menuToggle");
  const closeBtn = document.getElementById("sidebarClose");

  function openSidebar() {
    sidebar.classList.add("is-open");
    overlay.classList.add("is-visible");
  }
  function closeSidebar() {
    sidebar.classList.remove("is-open");
    overlay.classList.remove("is-visible");
  }

  openBtn.addEventListener("click", openSidebar);
  closeBtn.addEventListener("click", closeSidebar);
  overlay.addEventListener("click", closeSidebar);

  // Close sidebar automatically when a nav link is tapped on mobile
  document.querySelectorAll(".nav-item:not(.is-disabled)").forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelectorAll(".nav-item").forEach((n) => n.classList.remove("is-active"));
      item.classList.add("is-active");
      document.getElementById("topbarTitleText");
      const label = item.getAttribute("data-page");
      const titleEl = document.querySelector(".topbar-title");
      if (titleEl) titleEl.textContent = label;
      closeSidebar();
    });
  });
}

/* =========================================================
   Notifications dropdown
   ========================================================= */
function bindNotifications() {
  const btn = document.getElementById("notifBtn");
  const panel = document.getElementById("notifPanel");

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    panel.classList.toggle("is-open");
  });

  document.addEventListener("click", (e) => {
    if (!panel.contains(e.target) && e.target !== btn) {
      panel.classList.remove("is-open");
    }
  });
}

/* =========================================================
   CTA + quick action buttons
   ========================================================= */
function bindActions() {
  const scrollToContinue = () => {
    document.querySelector(".card-continue").scrollIntoView({ behavior: "smooth", block: "center" });
  };

  document.getElementById("heroCta").addEventListener("click", scrollToContinue);
  document.getElementById("continueBtn").addEventListener("click", () => {
    showToast("Opening “Variables in Python”…");
  });
  document.getElementById("startExercisesBtn").addEventListener("click", () => {
    document.querySelector(".task-list").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  document.querySelectorAll(".quick-action").forEach((btn) => {
    if (btn.disabled) return;
    btn.addEventListener("click", () => {
      const action = btn.getAttribute("data-action");
      if (action === "continue") scrollToContinue();
      if (action === "practice") document.querySelector(".task-list").scrollIntoView({ behavior: "smooth", block: "center" });
      if (action === "skills") document.getElementById("skillList").scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });
}

/* =========================================================
   Toast helper
   ========================================================= */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
}

/* =========================================================
   Init
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  loadState();
  renderStats();
  renderSkills();
  renderWeeklyActivity();
  bindTasks();
  bindSidebar();
  bindNotifications();
  bindActions();

  // Animate progress bars in on load
  requestAnimationFrame(() => {
    document.querySelectorAll(".skill-fill, .progress-fill").forEach((el) => {
      const width = el.style.width;
      el.style.width = "0%";
      requestAnimationFrame(() => {
        el.style.width = width;
      });
    });
  });
});