/* ================================
   ABINISHA P - PORTFOLIO
   JavaScript
================================ */

// PAGE LOADER
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  if (loader) {
    setTimeout(() => {
      loader.classList.add("hide");
    }, 500);
  }
});


// MOBILE NAVIGATION
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

if (menuBtn && menu) {

  menuBtn.addEventListener("click", () => {

    const isOpen = menu.classList.toggle("active");

    menuBtn.setAttribute("aria-expanded", isOpen);

  });

  // Close menu after clicking a navigation link
  menu.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

      menu.classList.remove("active");
      menuBtn.setAttribute("aria-expanded", "false");

    });

  });

}


// SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.12
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});


// CURRENT YEAR IN FOOTER
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// CONTACT FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {

  contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    const subject = encodeURIComponent(
      "Portfolio Contact Message from " + name
    );

    const body = encodeURIComponent(
      "Hello Abinisha,\n\n" +
      message +
      "\n\nFrom: " + name +
      "\nEmail: " + email
    );

    const mailtoLink =
      "mailto:abinisha647@gmail.com" +
      "?subject=" + subject +
      "&body=" + body;

    window.location.href = mailtoLink;

  });

}


// EXTRA SCROLL EFFECTS
// Give hero text and cards an index so they animate one after another
document.querySelectorAll(".hero-copy > *").forEach((el, i) => el.style.setProperty("--i", i));
document.querySelectorAll(".reveal").forEach((section) => {
  section.querySelectorAll(".glass-card").forEach((card, i) => card.style.setProperty("--i", i));
});

// Scroll progress bar at the top of the page
const progress = document.getElementById("progress");
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  if (progress && max > 0) progress.style.width = (scrollY / max * 100) + "%";
}, { passive: true });

// Highlight the menu link of the section currently on screen
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((a) => a.classList.toggle("current", a.getAttribute("href") === "#" + entry.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));


// BETTER SCROLL EFFECTS
// 1. Split section titles into words so they can slide up one by one
function wrapWords(node) {
  [...node.childNodes].forEach((n) => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((t) => {
        if (!t.trim()) { frag.append(t); return; }
        const w = document.createElement("span"); w.className = "w";
        const i = document.createElement("i"); i.textContent = t;
        w.append(i); frag.append(w);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1 && n.tagName !== "BR") wrapWords(n);
  });
}
document.querySelectorAll(".section-heading h2").forEach((h) => {
  wrapWords(h);
  h.querySelectorAll(".w").forEach((w, i) => w.style.setProperty("--w", i));
});

// 2. Index for chips so they pop in one after another
document.querySelectorAll(".chips, .project-tags").forEach((group) => {
  group.querySelectorAll("span").forEach((s, i) => s.style.setProperty("--j", i));
});

// 3. Parallax: pass the scroll position to CSS
let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    document.documentElement.style.setProperty("--sy", scrollY);
    ticking = false;
  });
}, { passive: true });

// 4. Cards tilt slightly towards the mouse (only on devices with a mouse)
if (matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".glass-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--ry", ((e.clientX - r.left) / r.width - 0.5) * 8 + "deg");
      card.style.setProperty("--rx", -((e.clientY - r.top) / r.height - 0.5) * 8 + "deg");
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  });
}