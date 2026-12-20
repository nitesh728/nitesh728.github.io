document.addEventListener("DOMContentLoaded", () => {
  const data = window.SITE_DATA;

  if (!data) {
    console.error("SITE_DATA was not loaded.");
    return;
  }

  // Developer name
  document.querySelectorAll("[data-name]").forEach(element => {
    element.textContent = data.name;
  });

  // About section
  document.getElementById("aboutText").textContent = data.about;

  // Contact email
  const emailButton = document.getElementById("emailButton");
  emailButton.href = `mailto:${data.email}`;

  // Current year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Applications
  const appsGrid = document.getElementById("appsGrid");

  data.apps.forEach(app => {
    const card = document.createElement("article");
    card.className = "app-card";

    const icon = document.createElement("div");
    icon.className = `app-icon ${app.theme}`;
    icon.textContent = app.icon;

    const details = document.createElement("div");
    details.className = "app-details";

    const heading = document.createElement("h3");
    heading.textContent = app.name;

    const description = document.createElement("p");
    description.textContent = app.description;

    const status = document.createElement("span");
    status.className = "status";
    status.textContent = app.status;

    if (app.status.toLowerCase() === "published") {
      status.classList.add("published");
    }

    details.append(heading, description, status);

    const link = document.createElement("a");
    link.className = "card-arrow";
    link.href = app.link || "#contact";
    link.textContent = "›";
    link.setAttribute("aria-label", `View ${app.name}`);

    if (app.link && app.link.includes("example.com")) {
      link.title = "Demo link - replace with the real app link";
    }

    card.append(icon, details, link);
    appsGrid.appendChild(card);
  });

  // Upcoming projects
  const upcomingList = document.getElementById("upcomingList");

  data.upcoming.forEach(project => {
    const item = document.createElement("li");
    item.textContent = project;
    upcomingList.appendChild(item);
  });

  // Latest updates
  const updatesList = document.getElementById("updatesList");

  data.updates.forEach(update => {
    const item = document.createElement("div");
    item.className = "update-item";

    const date = document.createElement("span");
    date.className = "update-date";
    date.textContent = update.date;

    const title = document.createElement("h3");
    title.textContent = update.title;

    const description = document.createElement("p");
    description.textContent = update.description;

    item.append(date, title, description);
    updatesList.appendChild(item);
  });

  // Social links
  function createSocialLinks(containerId) {
    const container = document.getElementById(containerId);

    data.socials.forEach(social => {
      const link = document.createElement("a");
      link.className = "social-link";
      link.href = social.url;
      link.textContent = social.icon;
      link.title = social.name;
      link.setAttribute("aria-label", social.name);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      container.appendChild(link);
    });
  }

  createSocialLinks("headerSocials");
  createSocialLinks("contactSocials");

  // Mobile navigation
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
    });
  });

  // Highlight selected navigation link
  const navLinks = mainNav.querySelectorAll("a");

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(item => item.classList.remove("active"));
      link.classList.add("active");
    });
  });
});