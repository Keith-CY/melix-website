const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const siteLinksNode = document.getElementById("site-links");
const ledgerButtons = document.querySelectorAll("[data-ledger]");
const ledgerPanels = document.querySelectorAll("[data-ledger-panel]");

if (siteLinksNode) {
  try {
    const siteLinks = JSON.parse(siteLinksNode.textContent || "{}");
    document.querySelectorAll("[data-site-link]").forEach((link) => {
      const key = link.dataset.siteLink;
      if (key && siteLinks[key]) {
        link.href = siteLinks[key];
      }
    });
  } catch {
    document.querySelectorAll("[data-site-link]").forEach((link) => {
      link.setAttribute("aria-disabled", "true");
    });
  }
}

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll(".tabs button").forEach((button) => {
  button.addEventListener("click", () => {
    const group = button.closest(".tabs");
    if (!group) return;

    group.querySelectorAll("button").forEach((tab) => {
      const isActive = tab === button;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });
  });
});

function showLedgerPanel(key) {
  ledgerButtons.forEach((button) => {
    const isActive = button.dataset.ledger === key;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  ledgerPanels.forEach((panel) => {
    const isActive = panel.dataset.ledgerPanel === key;
    panel.classList.toggle("active", isActive);
    panel.hidden = !isActive;
  });
}

ledgerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showLedgerPanel(button.dataset.ledger);
  });
});

const chatForm = document.querySelector(".chat-form");
const chatInput = document.getElementById("chatInput");

if (chatForm && chatInput) {
  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = chatInput.value.trim();
    if (!value) return;

    const message = document.createElement("div");
    message.className = "chat-message user";
    message.textContent = value;
    chatForm.before(message);
    chatInput.value = "";
  });
}
