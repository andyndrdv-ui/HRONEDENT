// HR ONE landing — minimal JS (menu + form-to-email)
// TODO: replace contacts below with real ones.

const CONTACTS = {
  email: "hello@hrone.example",
  telegram: "https://t.me/hrone",
  whatsapp: "https://wa.me/79000000000",
};

function qs(sel){ return document.querySelector(sel); }

const burger = qs(".burger");
const mobileMenu = qs("#mobileMenu");

if (burger && mobileMenu){
  burger.addEventListener("click", () => {
    const isOpen = !mobileMenu.hasAttribute("hidden");
    if (isOpen) {
      mobileMenu.setAttribute("hidden", "");
      burger.setAttribute("aria-expanded", "false");
    } else {
      mobileMenu.removeAttribute("hidden");
      burger.setAttribute("aria-expanded", "true");
    }
  });

  // close mobile menu when clicking a link
  mobileMenu.addEventListener("click", (e) => {
    const t = e.target;
    if (t && t.tagName === "A") {
      mobileMenu.setAttribute("hidden", "");
      burger.setAttribute("aria-expanded", "false");
    }
  });
}

const year = qs("#year");
if (year) year.textContent = String(new Date().getFullYear());

// set contact links
const tg = qs("#tgLink");
const wa = qs("#waLink");
if (tg) tg.href = CONTACTS.telegram;
if (wa) wa.href = CONTACTS.whatsapp;

// form -> mailto
const form = qs("#briefForm");
if (form){
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const role = (fd.get("role") || "").toString().trim();
    const city = (fd.get("city") || "").toString().trim();
    const contact = (fd.get("contact") || "").toString().trim();

    const subject = encodeURIComponent("HR ONE — заявка на подбор");
    const body = encodeURIComponent(
`Здравствуйте!\n\nНужен подбор персонала.\n\nРоль: ${role}\nГород: ${city}\nКонтакт: ${contact}\n\nКоротко о задаче (опционально):\n— требования\n— график\n— вилка\n— сроки\n`
    );

    window.location.href = `mailto:${CONTACTS.email}?subject=${subject}&body=${body}`;
  });
}
