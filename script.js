
/* =========================================
   LSPD WEBSITE - ISAIAH WINCHESTER
   ========================================= */

/* LOADING SCREEN */

const pageLoader = document.getElementById("pageLoader");
const loaderProgress = document.getElementById("loaderProgress");
const loaderPercent = document.getElementById("loaderPercent");
const loaderStatus = document.getElementById("loaderStatus");

const loaderMessages = [
  "Sichere Verbindung wird hergestellt ...",
  "Personaldaten werden geladen ...",
  "Dienststelleninformationen werden geprüft ...",
  "Organisationsdaten werden vorbereitet ...",
  "LSPD-System wird initialisiert ...",
  "Zugriff wird freigegeben ..."
];

let loadingProgress = 0;
let messageIndex = 0;
let loaderFinished = false;

function finishLoader() {
  if (loaderFinished) return;
  loaderFinished = true;

  if (loaderProgress) loaderProgress.style.width = "100%";
  if (loaderPercent) loaderPercent.textContent = "100%";

  if (loaderStatus) {
    loaderStatus.textContent = "Verbindung erfolgreich hergestellt.";
  }

  setTimeout(() => {
    if (pageLoader) pageLoader.classList.add("hidden");
  }, 650);
}

const loadingInterval = setInterval(() => {
  loadingProgress += Math.floor(Math.random() * 7) + 2;

  if (loadingProgress > 94) loadingProgress = 94;

  if (loaderProgress) {
    loaderProgress.style.width = loadingProgress + "%";
  }

  if (loaderPercent) {
    loaderPercent.textContent = loadingProgress + "%";
  }

  const nextMessage = Math.floor(loadingProgress / 17);

  if (
    loaderStatus &&
    nextMessage > messageIndex &&
    messageIndex < loaderMessages.length - 1
  ) {
    messageIndex = nextMessage;
    loaderStatus.textContent = loaderMessages[messageIndex];
  }
}, 130);

window.addEventListener("load", () => {
  clearInterval(loadingInterval);
  setTimeout(finishLoader, 450);
});

setTimeout(() => {
  clearInterval(loadingInterval);
  finishLoader();
}, 6500);


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuToggle.classList.toggle("active");

    menuToggle.setAttribute(
      "aria-expanded",
      navLinks.classList.contains("open")
    );
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}


/* SCROLL PROGRESS + BACK TO TOP */

const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");

function updateScrollElements() {
  const scrollTop = window.scrollY;
  const documentHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const percentage = documentHeight > 0
    ? (scrollTop / documentHeight) * 100
    : 0;

  if (scrollProgress) {
    scrollProgress.style.width = percentage + "%";
  }

  if (backToTop) {
    backToTop.classList.toggle("visible", scrollTop > 500);
  }
}

window.addEventListener("scroll", updateScrollElements);
updateScrollElements();

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}


/* RANK SYSTEM */

const rankData = [
  { rank: 30, name: "Chief of Police", category: "leadership" },
  { rank: 29, name: "Vice Chief of Police", category: "leadership" },
  { rank: 28, name: "Assistant Chief of Police", category: "leadership" },

  { rank: 27, name: "Chief of Department", category: "department" },
  { rank: 26, name: "Deputy Chief of Department", category: "department" },

  { rank: 25, name: "Personalmanager", category: "highcommand" },
  { rank: 24, name: "Police Captain", category: "highcommand" },
  { rank: 23, name: "First Lieutenant", category: "highcommand" },
  { rank: 22, name: "Lieutenant", category: "highcommand" },
  { rank: 21, name: "Inspector", category: "highcommand" },
  { rank: 20, name: "S.W.A.T Captain", category: "highcommand" },

  { rank: 19, name: "Executive Attorney", category: "command" },
  { rank: 18, name: "Major", category: "command" },
  { rank: 17, name: "Commander", category: "command" },
  { rank: 16, name: "TOW Lieutenant", category: "command" },
  { rank: 15, name: "Police Detective", category: "command" },
  { rank: 14, name: "S.W.A.T Specialist", category: "command" },
  { rank: 13, name: "Corporal", category: "command" },
  { rank: 12, name: "First Class Sergeant", category: "command" },
  { rank: 11, name: "Sergeant", category: "command" },

  { rank: 10, name: "TOW Sergeant", category: "officer" },
  { rank: 9, name: "Supervising Officer", category: "officer" },
  { rank: 8, name: "Senior Officer", category: "officer" },
  { rank: 7, name: "Officer", category: "officer" },
  { rank: 6, name: "Junior Officer", category: "officer" },

  { rank: 5, name: "TOW Rookie", category: "rookie" },
  { rank: 4, name: "Police Rookie", category: "rookie" },

  { rank: 3, name: "Officer on Vacation", category: "other" },
  { rank: 2, name: "Suspended", category: "other" },
  { rank: 1, name: "Applicant", category: "other" }
];

const categoryNames = {
  leadership: "Leaderschaft",
  department: "Abteilungsleiter",
  highcommand: "High Command",
  command: "Command",
  officer: "Officer",
  rookie: "Rookie",
  other: "Sonstige"
};

const rankTabs = document.querySelectorAll(".rank-tab");
const rankDisplay = document.getElementById("rankDisplay");
const rankSearch = document.getElementById("rankSearch");
const rankResultCount = document.getElementById("rankResultCount");

let selectedRankCategory = "all";

function renderRanks() {
  if (!rankDisplay) return;

  const searchTerm = rankSearch
    ? rankSearch.value.trim().toLowerCase()
    : "";

  const filteredRanks = rankData.filter(rank => {
    const matchesCategory =
      selectedRankCategory === "all" ||
      rank.category === selectedRankCategory;

    const matchesSearch =
      rank.name.toLowerCase().includes(searchTerm) ||
      String(rank.rank).includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  rankDisplay.innerHTML = "";

  if (rankResultCount) {
    rankResultCount.textContent =
      filteredRanks.length +
      (filteredRanks.length === 1 ? " Dienstgrad" : " Dienstgrade");
  }

  if (filteredRanks.length === 0) {
    rankDisplay.innerHTML = `
      <div class="rank-empty">
        <strong>Kein Dienstgrad gefunden.</strong>
        <p>Überprüfe deine Suche oder wähle eine andere Ranggruppe.</p>
      </div>
    `;
    return;
  }

  const categories = selectedRankCategory === "all"
    ? Object.keys(categoryNames)
    : [selectedRankCategory];

  categories.forEach(category => {
    const categoryRanks = filteredRanks.filter(
      rank => rank.category === category
    );

    if (!categoryRanks.length) return;

    createRankGroup(categoryNames[category], categoryRanks);
  });
}

function createRankGroup(title, ranks) {
  const section = document.createElement("section");
  section.className = "rank-group";

  const heading = document.createElement("h3");
  heading.className = "rank-category-heading";
  heading.textContent = title;

  const grid = document.createElement("div");
  grid.className = "rank-grid";

  ranks.forEach(rank => {
    const card = document.createElement("article");
    card.className = "rank-card";
    card.dataset.rank = rank.rank;

    const number = document.createElement("span");
    number.className = "rank-number";
    number.textContent = String(rank.rank).padStart(2, "0");

    const details = document.createElement("div");
    details.className = "rank-details";

    const name = document.createElement("span");
    name.className = "rank-name";
    name.textContent = rank.name;

    const group = document.createElement("small");
    group.className = "rank-group-label";
    group.textContent = title;

    details.appendChild(name);
    details.appendChild(group);

    const arrow = document.createElement("span");
    arrow.className = "rank-arrow";
    arrow.textContent = "›";

    card.appendChild(number);
    card.appendChild(details);
    card.appendChild(arrow);

    grid.appendChild(card);
  });

  section.appendChild(heading);
  section.appendChild(grid);
  rankDisplay.appendChild(section);
}

rankTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    rankTabs.forEach(button => button.classList.remove("active"));

    tab.classList.add("active");
    selectedRankCategory = tab.dataset.category || "all";

    renderRanks();
  });
});

if (rankSearch) {
  rankSearch.addEventListener("input", renderRanks);
}

renderRanks();


/* MEETING COUNTDOWN */

const meetingSchedule = [
  { name: "Mid-Week Meeting", day: 3, hour: 19, minute: 0 },
  { name: "Abteilungsleiter-Meeting", day: 5, hour: 19, minute: 30 },
  { name: "Weekly Meeting", day: 6, hour: 19, minute: 0 }
];

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const nextMeetingName = document.getElementById("nextMeetingName");
const meetingNote = document.getElementById("meetingNote");

function getNextMeeting() {
  const now = new Date();
  let nextMeeting = null;

  meetingSchedule.forEach(meeting => {
    const candidate = new Date(now);
    const dayDifference =
      (meeting.day - now.getDay() + 7) % 7;

    candidate.setDate(now.getDate() + dayDifference);
    candidate.setHours(meeting.hour, meeting.minute, 0, 0);

    if (candidate <= now) {
      candidate.setDate(candidate.getDate() + 7);
    }

    if (!nextMeeting || candidate < nextMeeting.date) {
      nextMeeting = {
        date: candidate,
        name: meeting.name
      };
    }
  });

  return nextMeeting;
}

function updateCountdown() {
  const next = getNextMeeting();
  if (!next) return;

  const difference = Math.max(0, next.date - new Date());

  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference / 3600000) % 24);
  const minutes = Math.floor((difference / 60000) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  if (daysElement) daysElement.textContent = String(days).padStart(2, "0");
  if (hoursElement) hoursElement.textContent = String(hours).padStart(2, "0");
  if (minutesElement) minutesElement.textContent = String(minutes).padStart(2, "0");
  if (secondsElement) secondsElement.textContent = String(seconds).padStart(2, "0");

  if (nextMeetingName) {
    nextMeetingName.textContent = next.name;
  }

  if (meetingNote) {
    meetingNote.textContent =
      "Nächster Termin: " +
      next.date.toLocaleDateString("de-DE", {
        weekday: "long",
        day: "2-digit",
        month: "long"
      }) +
      " · " +
      next.date.toLocaleTimeString("de-DE", {
        hour: "2-digit",
        minute: "2-digit"
      }) +
      " Uhr";
  }
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* CERTIFICATE PRINT */

const printCertificate = document.getElementById("printCertificate");

if (printCertificate) {
  printCertificate.addEventListener("click", () => {
    window.print();
  });
}


/* COPY NOTICE */

const copyNotice = document.getElementById("copyNotice");
const toast = document.getElementById("toast");

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => toast.classList.remove("show"), 2600);
}

if (copyNotice) {
  copyNotice.addEventListener("click", async () => {
    const notice = "KEIN AKTUELLES ARBEITSZEUGNIS – NUR EINE VORLAGE";

    try {
      await navigator.clipboard.writeText(notice);
      showToast("Hinweis wurde kopiert.");
    } catch (error) {
      const temporaryInput = document.createElement("textarea");
      temporaryInput.value = notice;
      document.body.appendChild(temporaryInput);
      temporaryInput.select();

      try {
        document.execCommand("copy");
        showToast("Hinweis wurde kopiert.");
      } catch (copyError) {
        showToast("Kopieren ist in diesem Browser nicht verfügbar.");
      }

      temporaryInput.remove();
    }
  });
}


/* FOOTER YEAR */

const footerYear = document.getElementById("footerYear");

if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}


/* ACTIVE NAVIGATION */

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {
  let currentSection = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    const sectionBottom = sectionTop + section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionBottom
    ) {
      currentSection = section.id;
    }
  });

  navigationLinks.forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === "#" + currentSection
    );
  });
}

window.addEventListener("scroll", updateActiveNavigation);
updateActiveNavigation();


/* LOGO FALLBACK */

document.querySelectorAll(
  ".brand img, .footer-brand img, .loader-emblem img, .certificate-header img"
).forEach(image => {
  image.addEventListener("error", () => {
    image.style.display = "none";
  });
});


/* SMOOTH ANCHOR NAVIGATION */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", event => {
    const targetId = anchor.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});