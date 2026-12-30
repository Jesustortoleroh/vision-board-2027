// ============================================================================
// 2027 Vision Board — data, interactions, persistence
// ============================================================================

const items = [
  {
    img: "photos/01-team.jpeg",
    phrase: "My first team project",
    moment: "Present my first project in a team meeting.",
    step: "First step: update my portfolio"
  },
  {
    img: "photos/02-10k.jpeg",
    phrase: "Crossing the finish line",
    moment: "Cross the finish line of my first 10K.",
    step: "First step: run 3 times a week"
  },
  {
    img: "photos/03-lisbon.jpeg",
    phrase: "Coffee in Lisbon",
    moment: "Have breakfast at a café in Lisbon.",
    step: "First step: open a 'travel' savings account"
  },
  {
    img: "photos/04-course.jpeg",
    phrase: "Course completed",
    moment: "Finish a UX design course.",
    step: "First step: enroll this week"
  },
  {
    img: "photos/05-dinner.jpeg",
    phrase: "Dinner at home",
    moment: "Dinner at my new apartment with friends.",
    step: "First step: pick a date and make the list"
  },
  {
    img: "photos/06-savings.jpeg",
    phrase: "Three-month cushion",
    moment: "Have 3 months of expenses saved.",
    step: "First step: automate a monthly transfer"
  }
];

const STORAGE_KEY = "vision-board-2027-started";
const started = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));

const grid = document.getElementById("grid");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

function updateProgress() {
  const count = started.size;
  progressFill.style.width = `${(count / items.length) * 100}%`;
  progressText.textContent = `${count} of ${items.length} first steps started`;
}

items.forEach((it, i) => {
  const card = document.createElement("div");
  card.className = "card";
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `${it.phrase}. Tap to see details.`);
  if (started.has(i)) card.classList.add("started");

  card.innerHTML = `
    <div class="card-inner">
      <div class="face front" style="background-image:url('${it.img}')">
        <span class="card-index">${String(i + 1).padStart(2, "0")}</span>
        <div class="caption">${it.phrase}</div>
      </div>
      <div class="face back">
        <div class="back-top">
          <span>Moment</span>
          <span>${String(i + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}</span>
        </div>
        <h3>${it.moment}</h3>
        <div class="step">${it.step}</div>
        <button class="status" type="button">${started.has(i) ? "✓ Started" : "Mark as started"}</button>
      </div>
    </div>
  `;

  card.addEventListener("click", (e) => {
    if (e.target.closest(".status")) return;
    card.classList.toggle("flipped");
  });

  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      card.classList.toggle("flipped");
    }
  });

  const statusBtn = card.querySelector(".status");
  statusBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (started.has(i)) {
      started.delete(i);
      card.classList.remove("started");
      statusBtn.textContent = "Mark as started";
    } else {
      started.add(i);
      card.classList.add("started");
      statusBtn.textContent = "✓ Started";
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...started]));
    updateProgress();
  });

  grid.appendChild(card);
});

updateProgress();

// ============================================================================
// Morning Mode — phrases linked to each card
// ============================================================================
const phrases = [
  "Today is a good day to take the first step.",
  "What you imagine in detail, you begin to build.",
  "A little every day is still moving forward.",
  "2027 is not a destination: it's a daily practice.",
  "The moment you dream of starts with today's decision.",
  "Small things done consistently become big."
];

let idx = 0;
const phraseEl = document.getElementById("phrase");

document.getElementById("btnMorning").addEventListener("click", () => {
  phraseEl.style.opacity = 0;
  setTimeout(() => {
    phraseEl.textContent = phrases[idx % phrases.length];
    idx++;
    phraseEl.style.opacity = 1;
  }, 200);
});

// ============================================================================
// Focus Mode — hides chrome for a clean screenshot
// ============================================================================
document.getElementById("btnFocus").addEventListener("click", () => {
  document.body.classList.toggle("focus-mode");
});