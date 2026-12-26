
// MOTORSPORT JOURNAL
// Newspaper page turning + Turkish / English language system

const pages = Array.from(document.querySelectorAll(".paper-page"));

const nextButton = document.getElementById("next-page");
const prevButton = document.getElementById("prev-page");
const currentPageLabel = document.getElementById("current-page");
const languageButton = document.getElementById("language-toggle");

let currentPage = 0;
let isAnimating = false;
let currentLanguage = "tr";

const totalPages = pages.length;

function updatePageControls() {
  currentPageLabel.textContent = String(currentPage + 1).padStart(2, "0");

  prevButton.disabled = currentPage === 0;
  nextButton.disabled = currentPage === totalPages - 1;
}


function showPage(index, direction) {
  if (isAnimating) return;
  if (index < 0 || index >= totalPages || index === currentPage) return;

  isAnimating = true;

  const oldPage = pages[currentPage];
  const newPage = pages[index];

  // Make both pages visible.
  oldPage.style.display = "block";
  newPage.style.display = "block";

  // Prepare the destination page underneath.
  newPage.classList.remove("active", "turning", "forward", "backward");
  newPage.classList.add("under-page");

  // Prepare the current page for turning.
  oldPage.classList.remove("active", "under-page");
  oldPage.classList.add("turning", direction);

  oldPage.style.transform = "rotateY(0deg)";

  void oldPage.offsetWidth;

  requestAnimationFrame(() => {
    oldPage.style.transform =
      direction === "forward"
        ? "rotateY(-180deg)"
        : "rotateY(180deg)";
  });

  currentPage = index;
  updatePageControls();

  let finished = false;

  const finishTurning = () => {
    if (finished) return;
    finished = true;

    oldPage.removeEventListener("transitionend", onTransitionEnd);

    oldPage.classList.remove("turning", "forward", "backward");
    oldPage.style.transform = "";
    oldPage.style.display = "none";

    newPage.classList.remove("under-page");
    newPage.classList.add("active");
    newPage.style.display = "block";

    isAnimating = false;
  };

  const onTransitionEnd = (event) => {
    if (event.target !== oldPage) return;
    if (event.propertyName !== "transform") return;

    finishTurning();
  };

  oldPage.addEventListener("transitionend", onTransitionEnd);

  window.setTimeout(finishTurning, 1100);
}

function nextPage() {
  showPage(currentPage + 1, "forward");
}

function previousPage() {
  showPage(currentPage - 1, "backward");
}

nextButton.addEventListener("click", nextPage);
prevButton.addEventListener("click", previousPage);

// Keyboard controls.
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    nextPage();
  }

  if (event.key === "ArrowLeft") {
    previousPage();
  }
});

// Turkish / English language system.
function changeLanguage() {
  currentLanguage = currentLanguage === "tr" ? "en" : "tr";

  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-tr][data-en]").forEach((element) => {
    const translatedText = element.dataset[currentLanguage];

    if (translatedText !== undefined) {
      element.innerHTML = translatedText;
    }
  });

  languageButton.textContent = currentLanguage === "tr" ? "EN" : "TR";
}

languageButton.addEventListener("click", changeLanguage);

// Navigation: turn to the page containing the selected section.
document.querySelectorAll(".paper-nav a").forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = link.getAttribute("href");
    const targetPage = document.querySelector(target);

    if (!targetPage) return;

    event.preventDefault();

    const destination = Number(targetPage.dataset.page);

    if (Number.isNaN(destination) || destination === currentPage) {
      return;
    }

    showPage(destination, destination > currentPage ? "forward" : "backward");
  });
});

// Initial state.
pages.forEach((page, index) => {
  page.classList.remove("active", "under-page", "turning");
  page.style.display = index === 0 ? "block" : "none";
});

pages[0].classList.add("active");

updatePageControls();
