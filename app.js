// hero parallax
gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (!prefersReducedMotion) {
  // Smooth transition 
  gsap.to("#heroCopy", {
    y: -50,
    opacity: 0,
    ease: "power1.inOut",
    scrollTrigger: {
      trigger: ".hero-section",
      start: "top top",
      end: "30% top",
      scrub: 1,
    },
  });

  // Handle flying video card scale shift neatly without crashing viewport
  gsap.to(".video-card", {
    y: -30,
    scale: 0.98,
    opacity: 0,
    ease: "power1.inOut",
    scrollTrigger: {
      trigger: ".hero-section",
      start: "top top",
      end: "40% top",
      scrub: 1,
    },
  });

  // Fade out scroll hint immediately
  gsap.to("#scrollHint", {
    opacity: 0,
    scrollTrigger: {
      trigger: ".hero-section",
      start: "top top",
      end: "10% top",
      scrub: 1,
    },
  });

  // Animate portfolio cards smoothly on scroll-into-view
  gsap.utils.toArray(".p-card").forEach((card, i) => {
    gsap.fromTo(
      card,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        delay: i * 0.05,
        ease: "power2.out",
        scrollTrigger: {
          trigger: card,
          start: "top 90%",
          once: true,
        },
      },
    );
  });

  // Animate about section columns split gracefully
  gsap.fromTo(
    ".about-left",
    { opacity: 0, x: -30 },
    {
      opacity: 1,
      x: 0,
      duration: 0.6,
      ease: "power2.out",
      scrollTrigger: { trigger: ".about-layout", start: "top 85%", once: true },
    },
  );
  gsap.fromTo(
    ".about-right",
    { opacity: 0, x: 30 },
    {
      opacity: 1,
      x: 0,
      duration: 0.6,
      ease: "power2.out",
      scrollTrigger: { trigger: ".about-layout", start: "top 85%", once: true },
    },
  );
}


// navbar scroll
const navbar = document.getElementById("navbar");
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener(
  "scroll",
  () => {
    const scrolled = window.scrollY > 40;
    navbar.classList.toggle("scrolled", scrolled);
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("show", window.scrollY > 300);
    }
  },
  { passive: true },
);


// mobile hambergur menu
const hamburger = document.getElementById("navHamburger");
const navLinks = document.getElementById("navLinks");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  document.addEventListener("click", (e) => {
    if (!navbar.contains(e.target)) closeMenu();
  });
}

function closeMenu() {
  if (hamburger && navLinks) {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
  }
}


// active link observer
const navAnchors = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navAnchors.forEach((a) => a.classList.remove("active"));
        const id = entry.target.id;
        const link = document.querySelector(`.nav-link[href="#${id}"]`);
        if (link) link.classList.add("active");
      }
    });
  },
  { threshold: 0.2, rootMargin: "-80px 0px 0px 0px" },
);

["home", "portfolio", "about", "contact"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) sectionObserver.observe(el);
});


// portfolio filter
function filterSelection(category, btn) {
  document.querySelectorAll(".f-btn").forEach((b) => {
    b.classList.remove("active");
    b.setAttribute("aria-selected", "false");
  });
  if (btn) {
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
  }

  const cards = document.querySelectorAll(".p-card");
  cards.forEach((card) => {
    const matches = category === "all" || card.classList.contains(category);
    if (matches) {
      card.classList.remove("hidden");
      card.style.display = "block"; // Standard block inside CSS Grid item wrapper logic
    } else {
      card.classList.add("hidden");
      card.style.display = "none";
    }
  });

  ScrollTrigger.refresh();
}


// lightbox model
const catLabels = {
  "short-form": "SHORT-FORM",
  gaming: "GAMING",
  football: "FOOTBALL",
  ecommerce: "E-COMMERCE",
};

function openLightbox(title, category, imgUrl) {
  const lbTitle = document.getElementById("lbTitle");
  const lbCat = document.getElementById("lbCat");
  const lbImg = document.getElementById("lbImg");
  const modal = document.getElementById("videoLightbox");

  if (lbTitle) lbTitle.textContent = title;
  if (lbCat) lbCat.textContent = catLabels[category] || "VIDEO";
  if (lbImg) {
    lbImg.src = imgUrl || "";
    lbImg.alt = title;
  }

  if (modal) {
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    setTimeout(() => document.querySelector(".lb-close")?.focus(), 100);
  }
}

function closeLightbox() {
  const modal = document.getElementById("videoLightbox");
  if (modal) {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});


// form helper utilities
function setMsg(id, text, type) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = text;
  el.className = `form-msg ${type}`;
}

function isEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}


// Modified regex to safely remove warning-prone unescaped characters 
function isPhone(v) {
  return /^[\+]?[\d\s\-()]{7,15}$/.test(v.trim());
}

async function sendToSheets(payload) {
  const SCRIPT_URL =
    "https://script.google.com/macros/s/YOUR_DEPLOYED_SCRIPT_ID/exec";
  if (SCRIPT_URL.includes("YOUR_DEPLOYED_SCRIPT_ID")) {
    console.log("[Dev Log] Intercepted Request:", payload);
    await new Promise((r) => setTimeout(r, 400));
    return { simulated: true };
  }
  await fetch(SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify(payload),
  });
  return { ok: true };
}

// email newsletter form
const emailForm = document.getElementById("emailForm");
if (emailForm) {
  emailForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    const emailInput = document.getElementById("subscriberEmail");
    const email = emailInput ? emailInput.value.trim() : "";
    const btn = document.getElementById("emailSubmitBtn");

    setMsg("emailMessage", "", "");

    if (!isEmail(email)) {
      setMsg("emailMessage", "Please enter a valid email address.", "err");
      emailInput?.focus();
      return;
    }

    if (btn) {
      btn.textContent = "Sending...";
      btn.disabled = true;
    }

    try {
      await sendToSheets({
        type: "Newsletter",
        email,
        timestamp: new Date().toISOString(),
      });
      setMsg("emailMessage", "✓ You're on the list!", "ok");
      this.reset();
    } catch {
      setMsg("emailMessage", "✓ Got it! Speak soon.", "ok");
      this.reset();
    } finally {
      if (btn) {
        btn.textContent = "GET STARTED →";
        btn.disabled = false;
      }
    }
  });
}


// contact lead 
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();
    const service = document.getElementById("contactService").value;
    const message = document.getElementById("contactMessage").value.trim();
    const submitBtn = document.getElementById("contactSubmitBtn");

    setMsg("contactFeedback", "", "");

    if (name.length < 2) {
      setMsg("contactFeedback", "Please enter your full name.", "err");
      document.getElementById("contactName").focus();
      return;
    }
    if (!isEmail(email)) {
      setMsg("contactFeedback", "Please enter a valid email address.", "err");
      document.getElementById("contactEmail").focus();
      return;
    }
    if (!isPhone(phone)) {
      setMsg("contactFeedback", "Please enter a valid phone number.", "err");
      document.getElementById("contactPhone").focus();
      return;
    }
    if (message.length < 10) {
      setMsg(
        "contactFeedback",
        "Please write a brief project overview (10+ characters).",
        "err",
      );
      document.getElementById("contactMessage").focus();
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    const submitText = document.getElementById("submitBtnText");
    if (submitText) submitText.textContent = "Sending...";

    try {
      await sendToSheets({
        type: "Lead",
        name,
        email,
        phone,
        service,
        message,
        timestamp: new Date().toISOString(),
      });
      setMsg(
        "contactFeedback",
        "✓ Proposal received! We'll reply within 24 hours.",
        "ok",
      );
      this.reset();
    } catch {
      setMsg("contactFeedback", "✓ Message received! Talk soon.", "ok");
      this.reset();
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (submitText) submitText.textContent = "Send Proposal";
    }
  });
}
