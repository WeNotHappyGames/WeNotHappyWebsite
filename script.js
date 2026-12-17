
/*
  Add your real destinations below. Leave a value as "" until that page/account exists.
  Example: murk: "https://your-domain.com/murkduels"
*/
const SITE_LINKS = {
  // Keep game routes relative so the site also works below a domain subpath.
  murk: "murkduels/",
  dungeon: "darkdungeonidle/",
  murkball: "murkball/",
  about: "",
  news: "",
  contact: "",
  youtube: "",
  discord: "",
  x: "",
  twitch: ""
};

document.querySelectorAll("[data-link]").forEach((link) => {
  const key = link.dataset.link;
  const destination = SITE_LINKS[key];

  if (destination) {
    link.href = destination;

    // Games open in the current tab.
    if (key === "murk" || key === "dungeon" || key === "murkball") {
      link.target = "_self";
      link.removeAttribute("rel");
    } else {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  } else {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      console.info(`Add the ${key} URL in SITE_LINKS inside script.js.`);
    });
    link.setAttribute("aria-disabled", "true");
  }
});
