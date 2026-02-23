const prayers = [
  {
    text: "Lord, give us compassionate hearts to notice and serve every person you place in our path.",
    theme: "Theme: Service",
  },
  {
    text: "God, fill our ministry with courage so we can speak hope to people who are hurting.",
    theme: "Theme: Hope",
  },
  {
    text: "Father, teach us to lead with humility, wisdom, and love in every decision.",
    theme: "Theme: Leadership",
  },
];

const talks = [
  {
    title: "Hope in Hard Seasons",
    speaker: "Pastor Elena",
    duration: "14 min",
    topic: "hope",
  },
  {
    title: "Serving Your City with Love",
    speaker: "Deacon Marcus",
    duration: "12 min",
    topic: "service",
  },
  {
    title: "Leading Small Groups that Grow",
    speaker: "Sister Naomi",
    duration: "18 min",
    topic: "leadership",
  },
  {
    title: "Faith That Moves Us to Action",
    speaker: "Pastor Daniel",
    duration: "16 min",
    topic: "service",
  },
];

const prayerText = document.getElementById("prayer-text");
const prayerTheme = document.getElementById("prayer-theme");
const prayerButton = document.getElementById("new-prayer");
const talkList = document.getElementById("talk-list");
const talkFilter = document.getElementById("talk-filter");

let prayerIndex = 0;

function renderPrayer(index) {
  const prayer = prayers[index];
  prayerText.textContent = `“${prayer.text}”`;
  prayerTheme.textContent = prayer.theme;
}

function renderTalks(filter = "all") {
  const visibleTalks = filter === "all" ? talks : talks.filter((talk) => talk.topic === filter);

  talkList.innerHTML = "";
  for (const talk of visibleTalks) {
    const li = document.createElement("li");
    li.className = "talk-item";
    li.innerHTML = `
      <h3>${talk.title}</h3>
      <p class="meta">${talk.speaker} • ${talk.duration} • ${talk.topic}</p>
    `;
    talkList.append(li);
  }
}

prayerButton.addEventListener("click", () => {
  prayerIndex = (prayerIndex + 1) % prayers.length;
  renderPrayer(prayerIndex);
});

talkFilter.addEventListener("change", (event) => {
  renderTalks(event.target.value);
});

renderPrayer(prayerIndex);
renderTalks();
