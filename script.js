// ============================================================================
// 2027 Vision Board — card data and interactions
// ============================================================================

// Card data. Replace the image URLs with your own photos if you like
// (e.g. "photos/career.jpg") or keep the free-to-use placeholders.
const items = [
  {
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    phrase: "My first team project",
    moment: "Present my first project in a team meeting.",
    step: "First step: update my portfolio"
  },
  {
    img: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&q=80",
    phrase: "Crossing the finish line",
    moment: "Cross the finish line of my first 10K.",
    step: "First step: run 3 times a week"
  },
  {
    img: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800&q=80",
    phrase: "Coffee in Lisbon",
    moment: "Have breakfast at a café in Lisbon.",
    step: "First step: open a 'travel' savings account"
  },
  {
    img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
    phrase: "Course completed",
    moment: "Finish a UX design course.",
    step: "First step: enroll this week"
  },
  {
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    phrase: "Dinner at home",
    moment: "Dinner at my new apartment with friends.",
    step: "First step: pick a date and make the list"
  },
  {
    img: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&q=80",
    phrase: "Three-month cushion",
    moment: "Have 3 months of expenses saved.",
    step: "First step: automate a monthly transfer"
  }
];

const grid = document.getElementById('grid');

// Build one flip card per item
items.forEach((it) => {
  const card = document.createElement('div');
  card.className = 'card';
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', it.phrase + '. Tap to see details.');

  card.innerHTML = `
    <div class="card-inner">
      <div class="face front" style="background-image:url('${it.img}')">
        <div class="caption">${it.phrase}</div>
      </div>
      <div class="face back">
        <h3>${it.moment}</h3>
        <div class="step">${it.step}</div>
      </div>
    </div>
  `;

  // Mobile/touch: toggle the flipped state on tap
  card.addEventListener('click', () => card.classList.toggle('flipped'));

  // Accessibility: allow Enter or Space to flip the card
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.classList.toggle('flipped');
    }
  });

  grid.appendChild(card);
});

// ============================================================================
// Morning Mode — rotate motivational phrases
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
const phraseEl = document.getElementById('phrase');

document.getElementById('btnMorning').addEventListener('click', () => {
  // Fade out, swap the phrase, fade back in
  phraseEl.style.opacity = 0;
  setTimeout(() => {
    phraseEl.textContent = phrases[idx % phrases.length];
    idx++;
    phraseEl.style.opacity = 1;
  }, 200);
});