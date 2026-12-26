
const translations = {
    tr: {
        nav: ["Ana Sayfa", "Haberler", "Analiz", "Teknoloji", "Hakkımızda"],
        heroLabel: "BAĞIMSIZ MOTORSPORLARI YAYINCILIĞI",
        heroDescription: "Yarış dünyasının ötesine geç. Hızı, teknolojiyi ve rekabeti keşfet.",
        heroButton: "YAYINLARI KEŞFET →",
        newsLabel: "SON YAYINLAR",
        newsTitle: "SON YAYINLAR",
        articles: [
            ["Formula 1: Hızın Ötesindeki Rekabet", "Yarış dünyasında başarı yalnızca hızdan ibaret değildir.", "YAZIYI OKU →"],
            ["Aerodinamik: Görünmeyen Güç", "Bir yarış otomobilinin performansını belirleyen mühendislik.", "YAZIYI OKU →"],
            ["Dayanıklılık Yarışlarının Dünyası", "Saatler süren mücadelede strateji, dayanıklılık ve takım çalışması.", "YAZIYI OKU →"]
        ],
        aboutTitle: "HIZ SADECE BİR BAŞLANGIÇ.",
        aboutDescription: "Motorsport Journal; motor sporlarına, mühendisliğe ve yarış kültürüne adanmış bağımsız bir yayındır.",
        footerDescription: "Bağımsız motorsporları yayını."
    },

    en: {
        nav: ["Home", "News", "Analysis", "Technology", "About"],
        heroLabel: "INDEPENDENT MOTORSPORTS JOURNALISM",
        heroDescription: "Go beyond the racing world. Discover speed, technology and competition.",
        heroButton: "EXPLORE STORIES →",
        newsLabel: "THE LATEST",
        newsTitle: "LATEST STORIES",
        articles: [
            ["Formula 1: Beyond the Speed", "Success in racing is about much more than speed.", "READ STORY →"],
            ["Aerodynamics: The Invisible Force", "The engineering that defines a racing car's performance.", "READ STORY →"],
            ["The World of Endurance Racing", "Strategy, endurance and teamwork in a battle against time.", "READ STORY →"]
        ],
        aboutTitle: "SPEED IS ONLY THE BEGINNING.",
        aboutDescription: "Motorsport Journal is an independent publication dedicated to motorsports, engineering and racing culture.",
        footerDescription: "Independent motorsports publication."
    }
};

let currentLanguage = "tr";

const languageButton = document.getElementById("language-toggle");

function changeLanguage() {
    currentLanguage = currentLanguage === "tr" ? "en" : "tr";

    const content = translations[currentLanguage];

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll(".main-nav a").forEach((link, index) => {
        link.textContent = content.nav[index];
    });

    document.querySelector(".hero .eyebrow").textContent = content.heroLabel;
    document.querySelector(".hero-description").textContent = content.heroDescription;
    document.querySelector(".hero-button").textContent = content.heroButton;

    document.querySelector(".section-heading .eyebrow").textContent = content.newsLabel;
    document.querySelector(".section-heading h2").textContent = content.newsTitle;

    document.querySelectorAll(".article-card").forEach((card, index) => {
        card.querySelector("h3").textContent = content.articles[index][0];
        card.querySelector(".article-info > p:not(.article-category)").textContent = content.articles[index][1];
        card.querySelector(".article-info a").textContent = content.articles[index][2];
    });

    document.querySelector(".about-section h2").textContent = content.aboutTitle;
    document.querySelector(".about-section > p:last-child").textContent = content.aboutDescription;
    document.querySelector(".site-footer > p:nth-of-type(1)").textContent = content.footerDescription;

    languageButton.textContent = currentLanguage === "tr" ? "EN / TR" : "TR / EN";
}

languageButton.addEventListener("click", changeLanguage);

