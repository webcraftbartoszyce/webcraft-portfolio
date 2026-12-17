const translations = {
  pl: {
    navHome: "Start",
    navServices: "Usługi",
    navProjects: "Projekty",
    navAbout: "O mnie",
    navContact: "Kontakt ↗",
    status: "Dostępny do współpracy",
    heroTitle: "Tworzę strony,<br>które robią<br><span class='gradient-text'>wrażenie.</span>",
    heroDescription: "Nowoczesne strony internetowe dla firm i ludzi z pomysłem.",
    heroProjects: "Zobacz projekty ↗",
    heroContact: "Porozmawiajmy",
    servicesEyebrow: "CZYM SIĘ ZAJMUJĘ",
    servicesTitle: "Pomagam markom <span class='gradient-text'>zaistnieć online.</span>",
    servicesDescription: "Proste rozwiązania, dobry design i przejrzysta komunikacja.",
    service1Title: "Strony wizytówki",
    service1Text: "Estetyczne strony prezentujące Twoją firmę i ofertę.",
    service2Title: "Strony usługowe",
    service2Text: "Przejrzyste prezentacje usług, które ułatwiają kontakt.",
    service3Title: "Responsywny design",
    service3Text: "Strony dopasowane do komputerów, tabletów i telefonów.",
    projectsEyebrow: "WYBRANE PROJEKTY",
    projectsTitle: "Pomysły zamienione w <span class='gradient-text'>design.</span>",
    projectsDescription: "Przykładowe projekty koncepcyjne.",
    barberDemo: "PROJEKT DEMONSTRACYJNY",
    barberDescription: "Strona salonu barberskiego — czerń i złoto, cennik, galeria i kontakt.",
    barberLink: "Zobacz działający projekt ↗",
    project1Text: "Demonstracyjna strona studia autodetailingu",
    project2Text: "Koncepcja graficzna — bez osobnej strony",
    restaurantText: "Demonstracyjna strona burgerowni z interaktywnym menu",
    salonText: "Demonstracyjna strona salonu stylizacji paznokci",
    conceptNote: "To projekty demonstracyjne — nie są realizacjami dla prawdziwych klientów.",
    aboutEyebrow: "O MNIE",
    aboutTitle: "Technologia spotyka się z <span class='gradient-text'>kreatywnością.</span>",
    aboutText1: "Cześć! Jestem początkującym twórcą stron internetowych. Rozwijam swoje umiejętności w HTML i CSS, tworząc nowoczesne i estetyczne projekty.",
    aboutText2: "Stawiam na przejrzysty układ, responsywność i dobry kontakt podczas pracy nad projektem.",
    contactEyebrow: "WSPÓŁPRACUJMY",
    contactTitle: "Masz pomysł?<br><span class='gradient-text'>Zbudujmy go.</span>",
    contactText: "Porozmawiajmy o Twojej stronie internetowej.",
    contactButton: "Napisz do mnie ↗",
    emailNote: "Przed publikacją podmień adres e-mail w pliku index.html.",
    footerText: "Portfolio koncepcyjne.",
    backToTop: "Powrót na górę ↑"
  },
  en: {
    navHome: "Home",
    navServices: "Services",
    navProjects: "Projects",
    navAbout: "About",
    navContact: "Contact ↗",
    status: "Available for projects",
    heroTitle: "I create websites<br>that make an<br><span class='gradient-text'>impression.</span>",
    heroDescription: "Modern websites for businesses and creative people.",
    heroProjects: "View projects ↗",
    heroContact: "Let's talk",
    servicesEyebrow: "WHAT I DO",
    servicesTitle: "Helping brands <span class='gradient-text'>stand out online.</span>",
    servicesDescription: "Simple solutions, great design and clear communication.",
    service1Title: "Business websites",
    service1Text: "Beautiful websites presenting your business and services.",
    service2Title: "Service websites",
    service2Text: "Clear service presentations that make contacting you easier.",
    service3Title: "Responsive design",
    service3Text: "Websites adapted to computers, tablets and phones.",
    projectsEyebrow: "SELECTED WORK",
    projectsTitle: "Ideas transformed into <span class='gradient-text'>design.</span>",
    projectsDescription: "Example concept projects.",
    barberDemo: "DEMONSTRATION PROJECT",
    barberDescription: "Black-and-gold barbershop website with services, gallery and contact.",
    barberLink: "View live demo ↗",
    project1Text: "Demonstration website for a car detailing studio",
    project2Text: "Visual concept — no separate website",
    restaurantText: "Demonstration burger restaurant website with an interactive menu",
    salonText: "Demonstration website for a nail studio",
    conceptNote: "These are demonstration concepts, not projects completed for real clients.",
    aboutEyebrow: "ABOUT ME",
    aboutTitle: "Where technology meets <span class='gradient-text'>creativity.</span>",
    aboutText1: "Hi! I'm an aspiring web developer. I'm building my HTML and CSS skills while creating modern and visually appealing websites.",
    aboutText2: "I focus on clear layouts, responsive design and good communication throughout each project.",
    contactEyebrow: "LET'S WORK TOGETHER",
    contactTitle: "Have an idea?<br><span class='gradient-text'>Let's build it.</span>",
    contactText: "Let's talk about your next website.",
    contactButton: "Get in touch ↗",
    emailNote: "Before publishing, replace the email address in index.html.",
    footerText: "Portfolio concept.",
    backToTop: "Back to top ↑"
  }
};

function setLanguage(language) {
  const dictionary = translations[language];
  if (!dictionary) return;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (Object.hasOwn(dictionary, key)) {
      element.innerHTML = dictionary[key];
    }
  });

  document.documentElement.lang = language;

  document.querySelectorAll(".lang-btn").forEach((button) => {
    const isActive = button.dataset.lang === language;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  try {
    localStorage.setItem("webcraft-language", language);
  } catch (error) {
    // The language switch still works if browser storage is unavailable.
  }
}

document.querySelectorAll(".lang-btn").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

let initialLanguage = "pl";
try {
  const savedLanguage = localStorage.getItem("webcraft-language");
  if (savedLanguage && translations[savedLanguage]) initialLanguage = savedLanguage;
} catch (error) {
  // Use Polish by default if browser storage is unavailable.
}

setLanguage(initialLanguage);
