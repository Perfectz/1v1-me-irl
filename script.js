const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const starterButton = document.querySelector("[data-generate-starter]");
const starterOutput = document.querySelector("#starter-output");
const starterType = document.querySelector("#starter-type");
const countdown = document.querySelector("#hero-countdown");
const eventCards = [...document.querySelectorAll("[data-event-card]")];
const detailTitle = document.querySelector("#detail-title");
const detailSummary = document.querySelector("#detail-summary");
const detailDate = document.querySelector("#detail-date");
const detailPlace = document.querySelector("#detail-place");
const detailSpots = document.querySelector("#detail-spots");
const detailAudience = document.querySelector("#detail-audience");

const starters = [
  {
    type: "Icebreaker",
    text: "\"What 90s anime opening could still make you stop mid-conversation?\"",
  },
  {
    type: "Funny opener",
    text: "\"I need a side character for this scene. Are you better at trivia, snacks, or dramatic entrances?\"",
  },
  {
    type: "Flirty line",
    text: "\"You have late-episode reveal energy. What brought you into this arc tonight?\"",
  },
  {
    type: "Nerdy opener",
    text: "\"If this room had a transformation sequence, what would your theme music sound like?\"",
  },
  {
    type: "Low-pressure prompt",
    text: "\"What is one low-stakes thing here you would try if the host queued it up first?\"",
  },
];

const events = {
  "neon-speed-date": {
    title: "Love Quest: Find Your Player Two",
    summary:
      "A 21+ singles game show format for geek singles who want a structured, playful way to meet in Atlanta.",
    date: "Recent Meetup format",
    place: "Battle & Brew - Sandy Springs, GA",
    spots: "Next date TBA",
    audience: [
      "You are done treating dating apps like a second job.",
      "You want a singles event with game-show structure instead of awkward wandering.",
      "You like geek culture, playful prompts, and host-led interaction.",
    ],
  },
  "controller-mixer": {
    title: "Atlanta Nerd Social Mixer",
    summary:
      "The broader 1v1 Me IRL Meetup format: bars, clubs, food halls, karaoke, games, and hosted social moments for Atlanta nerd culture adults.",
    date: "Recurring group format",
    place: "Atlanta, GA",
    spots: "3,642 Meetup members",
    audience: [
      "You want new friends, dates, or both without a generic networking vibe.",
      "You are more comfortable doing something while talking.",
      "You like anime, gaming, karaoke, food events, or low-pressure social nights.",
    ],
  },
  "karaoke-quest": {
    title: "Saturday Night Karaoke of the Month",
    summary:
      "A recurring late-night karaoke format from the Meetup group, built for people who want an easy reason to cheer, sing, and meet.",
    date: "Monthly series - 9 PM format",
    place: "Karaoke Melody 2 - Doraville, GA",
    spots: "Next date TBA",
    audience: [
      "You want a louder room with instant group energy.",
      "You do not need to sing well, but you are willing to cheer loudly.",
      "You like meeting people through shared moments instead of interview-style small talk.",
    ],
  },
};

let starterIndex = 0;

navToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav?.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    nav.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});

starterButton?.addEventListener("click", () => {
  starterIndex = (starterIndex + 1) % starters.length;
  starterOutput.textContent = starters[starterIndex].text;
  starterType.textContent = starters[starterIndex].type;
});

eventCards.forEach((card) => {
  card.addEventListener("click", (event) => {
    const link = event.target.closest("[data-view-event]");
    const eventId = link?.dataset.viewEvent || card.dataset.eventId;
    showEventDetail(eventId);
  });
});

document.querySelectorAll("[data-view-event]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    showEventDetail(link.dataset.viewEvent);
  });
});

function showEventDetail(eventId) {
  selectEvent(eventId);
  const nextHash = `#event-detail-${eventId}`;
  if (eventId && window.location.hash !== nextHash) {
    history.pushState(null, "", nextHash);
  }
  document.querySelector("#event-detail")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function syncDetailFromHash() {
  const prefix = "#event-detail-";
  if (!window.location.hash.startsWith(prefix)) return;
  const eventId = window.location.hash.slice(prefix.length);
  selectEvent(eventId);
  document.querySelector("#event-detail")?.scrollIntoView({ behavior: "auto", block: "start" });
}

function selectEvent(eventId) {
  const selected = events[eventId];
  if (!selected) return;

  detailTitle.textContent = selected.title;
  detailSummary.textContent = selected.summary;
  detailDate.textContent = selected.date;
  detailPlace.textContent = selected.place;
  detailSpots.textContent = selected.spots;
  detailAudience.innerHTML = selected.audience.map((item) => `<li>${item}</li>`).join("");

  eventCards.forEach((card) => {
    card.classList.toggle("active", card.dataset.eventId === eventId);
  });
}

function updateCountdown() {
  if (!countdown) return;
  const now = new Date();
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  const diff = Math.max(0, end - now);
  const hours = String(Math.floor(diff / 3_600_000)).padStart(2, "0");
  const minutes = String(Math.floor((diff % 3_600_000) / 60_000)).padStart(2, "0");
  const seconds = String(Math.floor((diff % 60_000) / 1_000)).padStart(2, "0");
  countdown.textContent = `${hours}:${minutes}:${seconds}`;
}

selectEvent("neon-speed-date");
window.selectEvent = selectEvent;
syncDetailFromHash();
updateCountdown();
setInterval(updateCountdown, 1000);
window.addEventListener("hashchange", syncDetailFromHash);
