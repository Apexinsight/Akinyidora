document.documentElement.classList.remove("no-js");
document.documentElement.classList.add("js");

const pageMap = [
  ["index.html", "Home", "home"],
  ["about.html", "About", "about"],
  ["expertise.html", "Expertise", "expertise"],
  ["work.html", "Our Work", "work"],
  ["insights.html", "Insights", "insights"],
  ["training.html", "Training", "training"],
  ["contact.html", "Contact", "contact"]
];
const base = document.body.dataset.base || "";
const page = document.body.dataset.page || "";
const path = (file) => `${base}${file}`;

const brand = `<a class="brand" href="${path("index.html")}" aria-label="Veritique home"><span class="brand-mark" aria-hidden="true">V</span><span class="brand-name">VERITIQUE<small>STRATEGIC COMMUNICATION</small></span></a>`;
const header = document.querySelector("[data-site-header]");
if (header) {
  header.className = "site-header";
  header.innerHTML = `<div class="container header-row">${brand}<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" stroke-width="1.5"/></svg><span>Menu</span></button><nav class="primary-nav" id="primary-nav" aria-label="Primary navigation">${pageMap.map(([href, label, key]) => `<a href="${path(href)}" ${page === key ? 'aria-current="page"' : ""}>${label}</a>`).join("")}<a class="button button--small" href="${path("contact.html")}#consultation">Book a Consultation <span class="arrow" aria-hidden="true">↗</span></a></nav></div>`;
}

const footer = document.querySelector("[data-site-footer]");
if (footer) {
  footer.className = "site-footer";
  footer.innerHTML = `<div class="container"><div class="footer-grid"><div>${brand}<p class="footer-intro">Research-led strategic communication, public relations and digital media consultancy. Rooted in African realities and ready for global conversations.</p></div><div class="footer-col"><h2>Explore</h2>${pageMap.map(([href, label]) => `<a href="${path(href)}">${label}</a>`).join("")}</div><div class="footer-col"><h2>Connect</h2><a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=blessedbenwork%40gmail.com" target="_blank" rel="noopener noreferrer">blessedbenwork@gmail.com</a><a href="tel:+254745670521">+254 745 670 521</a><a href="https://www.linkedin.com/in/blessed-ben-7144b1389" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="https://wa.me/254745670521" target="_blank" rel="noopener noreferrer">WhatsApp</a></div><div class="footer-col"><h2>Visit</h2><a href="${path("privacy.html")}">Privacy notice</a><p>Serving clients across Africa and beyond.</p></div></div><div class="footer-bottom"><p>© ${new Date().getFullYear()} VERITIQUE. All rights reserved.</p><p>Research-led communication. Responsible by design.</p></div></div>`;
}

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".primary-nav");
if (menuButton && nav) {
  const closeMenu = () => {
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  };
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("is-open", !expanded);
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuButton.focus();
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) closeMenu();
  });
}

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

let whatsapp = document.querySelector("[data-whatsapp]");
if (!whatsapp) {
  whatsapp = document.createElement("a");
  whatsapp.className = "whatsapp-float";
  whatsapp.dataset.whatsapp = "";
  whatsapp.setAttribute("aria-label", "Contact Veritique on WhatsApp");
  whatsapp.target = "_blank";
  whatsapp.rel = "noopener noreferrer";
  whatsapp.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11.7a8.1 8.1 0 0 1-12 7.1L4 20l1.2-3.8A8.1 8.1 0 1 1 20 11.7Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 8.5c.2-.5.4-.5.7-.5h.5c.2 0 .3.1.4.4l.7 1.6c.1.2.1.4 0 .5l-.5.7c-.2.2-.2.3 0 .5.3.5.8 1 1.3 1.3.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.2.3.4 0 .3-.2 1-.7 1.3-.5.4-1.1.6-1.8.4-.7-.2-1.8-.7-2.8-1.6-.8-.8-1.4-1.8-1.6-2.5-.2-.7 0-1.3.3-1.8Z" fill="currentColor"/></svg>';
  document.body.append(whatsapp);
}
whatsapp.href = "https://wa.me/254745670521?text=Hello%20Veritique%2C%20I%27d%20like%20to%20discuss%20a%20communication%20project.";

document.querySelectorAll("[data-delivery-form]").forEach((form) => {
  const status = form.querySelector("[data-form-status]");
  const submitButton = form.querySelector('button[type="submit"]');
  if (!status || !submitButton) return;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    status.textContent = "Sending your enquiry…";
    status.dataset.state = "pending";
    submitButton.disabled = true;
    const payload = Object.fromEntries(new FormData(form).entries());
    payload._subject = `Veritique website enquiry — ${payload.service || payload.training_program || "general enquiry"}`;
    payload._template = "table";
    if (payload.email) payload._replyto = payload.email;
    try {
      const response = await fetch("https://formsubmit.co/ajax/blessedbenwork@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      });
      let result;
      try {
        result = await response.json();
      } catch {
        result = null;
      }
      if (!response.ok || !result || !(result.success === true || result.success === "true")) {
        throw new Error(result && result.message ? result.message : "The form provider did not confirm acceptance.");
      }
      status.textContent = "FormSubmit accepted your enquiry for processing; inbox delivery is not confirmed by this response.";
      status.dataset.state = "success";
      form.reset();
    } catch (error) {
      const reason = error.name === "TypeError" ? "A network or provider connection error occurred." : error.message;
      status.replaceChildren(document.createTextNode(`FormSubmit did not confirm your enquiry (${reason}). `));
      const emailDraft = document.createElement("a");
      const draftBody = [
        `Name: ${payload.name || ""}`,
        `Organization: ${payload.organization || ""}`,
        `Email: ${payload.email || ""}`,
        `Phone: ${payload.phone || ""}`,
        `Service: ${payload.service || payload.training_program || ""}`,
        `Budget: ${payload.budget || ""}`,
        "",
        "Message:",
        payload.message || ""
      ].join("\n");
      const query = new URLSearchParams({
        view: "cm",
        fs: "1",
        to: "blessedbenwork@gmail.com",
        su: String(payload._subject),
        body: draftBody
      });
      emailDraft.href = `https://mail.google.com/mail/?${query.toString()}`;
      emailDraft.target = "_blank";
      emailDraft.rel = "noopener noreferrer";
      emailDraft.textContent = "Open a Gmail draft";
      status.append(emailDraft, document.createTextNode(" to send it manually."));
      status.dataset.state = "error";
    } finally {
      submitButton.disabled = false;
    }
  });
});

document.querySelectorAll("[data-content-list]").forEach(async (list) => {
  const type = list.dataset.contentList;
  const filename = type === "insights" ? "content/insights.json" : type === "work" ? "content/case-studies.json" : "";
  if (!filename) return;
  try {
    const response = await fetch(path(filename));
    if (!response.ok) throw new Error(`Content request returned ${response.status}`);
    const records = await response.json();
    if (!Array.isArray(records)) throw new Error("Content data must be an array.");
    if (records.some((record) => !record || typeof record.title !== "string" || typeof record.excerpt !== "string" || !/^[a-z0-9-]+$/.test(record.slug || ""))) {
      throw new Error("Published content contains an invalid entry.");
    }
    if (records.length === 0) return;
    const cards = document.createElement("div");
    cards.className = "content-grid";
    records.forEach((record) => {
      const article = document.createElement("article");
      article.className = "content-card";
      const category = document.createElement("span");
      category.className = "eyebrow";
      category.textContent = typeof record.category === "string" ? record.category : (type === "work" ? "Case study" : "Insight");
      const title = document.createElement("h3");
      title.textContent = record.title;
      const excerpt = document.createElement("p");
      excerpt.textContent = record.excerpt;
      const meta = document.createElement("span");
      meta.className = "content-meta";
      meta.textContent = type === "insights" ? [record.date, record.readingTime].filter(Boolean).join(" · ") : (record.client ? `Client: ${record.client}` : "Client name withheld");
      const link = document.createElement("a");
      link.className = "text-link";
      link.href = path(`${type}/${record.slug}.html`);
      link.append(document.createTextNode(type === "work" ? "Read case study " : "Read insight "));
      const arrow = document.createElement("span");
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↗";
      link.append(arrow);
      article.append(category, title, excerpt, meta, link);
      cards.append(article);
    });
    if (cards.childElementCount > 0) list.replaceWith(cards);
  } catch (error) {
    console.error("Unable to load published content.", error);
    const message = document.createElement("p");
    message.className = "empty-state";
    message.textContent = "Published content is temporarily unavailable.";
    list.replaceChildren(message);
  }
});
