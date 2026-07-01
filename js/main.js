/* =========================================
   SAMIM SULTANA — PORTFOLIO JAVASCRIPT
   File: js/main.js
   ========================================= */

/* ──────────────────────────────────────────
   ★  EMAILJS CONFIG  ★
   Replace these 3 values with your own from
   https://www.emailjs.com  (free account)
   ────────────────────────────────────────── */
const EMAILJS_PUBLIC_KEY  = "LsvRFzXSEKBfbk7Dc";       // Account → Public Key
const EMAILJS_SERVICE_ID  = "service_hpj78dq";       // Email Services → Service ID
const EMAILJS_TEMPLATE_ID = "template_p5w04gq";      // Email Templates → Template ID
/* ────────────────────────────────────────── */


/* ── INIT EMAILJS ── */
(function () {
  emailjs.init(EMAILJS_PUBLIC_KEY);
})();


/* ── NAV: hamburger toggle ── */
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("open");
}

document.querySelectorAll(".nav-links a").forEach((a) => {
  a.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("open");
  });
});


/* ── NAV: background on scroll ── */
window.addEventListener("scroll", () => {
  document.getElementById("navbar").style.background =
    window.scrollY > 60
      ? "rgba(8,12,24,0.95)"
      : "rgba(8,12,24,0.7)";
});


/* ── HERO ORB: mouse parallax ── */
const orb1 = document.getElementById("orb1");
document.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth  - 0.5) * 40;
  const y = (e.clientY / window.innerHeight - 0.5) * 40;
  orb1.style.transform = `translate(${x}px, ${y}px)`;
});


/* ── SCROLL REVEAL ── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add("visible"), +delay);

        // Animate skill bars when card scrolls into view
        entry.target.querySelectorAll(".skill-fill").forEach((bar) => {
          bar.style.width = bar.dataset.width + "%";
        });

        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

// Stagger grid children
document
  .querySelectorAll(
    ".skills-grid .skill-card, .projects-grid .project-card, .edu-grid .edu-card, .certs-grid .cert-item"
  )
  .forEach((el, i) => {
    el.dataset.delay = (i % 4) * 70;
  });

document
  .querySelectorAll(".reveal, .reveal-left, .reveal-right")
  .forEach((el) => revealObserver.observe(el));


/* ── HERO STATS: counter animation ── */
function animateCounter(el, target, suffix) {
  let current = 0;
  const step = () => {
    current += Math.ceil(target / 40);
    if (current >= target) {
      el.innerHTML = target + '<span>' + suffix + "</span>";
      return;
    }
    el.innerHTML = current + '<span>' + suffix + "</span>";
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const nums = e.target.querySelectorAll(".stat-num");
        const data = [[18, "+"], [4, "+"], [5, "+"], [1, "×"]];
        nums.forEach((n, i) => animateCounter(n, data[i][0], data[i][1]));
        statsObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.5 }
);

const heroStats = document.querySelector(".hero-stats");
if (heroStats) statsObserver.observe(heroStats);


/* ── CONTACT FORM: EmailJS send ── */
function handleSend() {
  const btn       = document.querySelector(".form-send");
  const nameEl    = document.getElementById("senderName");
  const emailEl   = document.getElementById("senderEmail");
  const messageEl = document.getElementById("senderMessage");

  const name    = nameEl.value.trim();
  const email   = emailEl.value.trim();
  const message = messageEl.value.trim();

  // ── Basic validation
  if (!name || !email || !message) {
    showFormStatus("⚠️ Please fill in all fields.", "warn");
    return;
  }

  if (!isValidEmail(email)) {
    showFormStatus("⚠️ Please enter a valid email address.", "warn");
    return;
  }

  // ── Sending state
  btn.textContent  = "Sending…";
  btn.disabled     = true;
  btn.style.opacity = "0.7";

  // ── Send via EmailJS
  emailjs
    .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      from_name:  name,
      from_email: email,
      message:    message,
      reply_to:   email,
    })
    .then(() => {
      // Success
      btn.textContent   = "✓ Message Sent!";
      btn.style.opacity = "1";
      btn.style.background = "#16a34a";
      showFormStatus("✅ Your message was sent! Samim will get back to you soon.", "success");

      // Clear fields
      nameEl.value    = "";
      emailEl.value   = "";
      messageEl.value = "";

      // Reset button after 4 s
      setTimeout(() => {
        btn.textContent      = "Send Message →";
        btn.style.background = "";
        btn.disabled         = false;
      }, 4000);
    })
    .catch((error) => {
      // Error
      console.error("EmailJS error:", error);
      btn.textContent   = "Send Message →";
      btn.style.opacity = "1";
      btn.disabled      = false;
      showFormStatus(
        "❌ Oops! Something went wrong. Please try emailing directly at samim27032003@email.com",
        "error"
      );
    });
}

/* Show a status message below the form */
function showFormStatus(msg, type) {
  let status = document.getElementById("formStatus");
  if (!status) {
    status = document.createElement("p");
    status.id = "formStatus";
    document.querySelector(".contact-form").appendChild(status);
  }
  status.textContent = msg;
  status.className   = "form-status form-status--" + type;

  // Auto-hide after 6 s
  clearTimeout(status._timer);
  status._timer = setTimeout(() => (status.textContent = ""), 6000);
}

/* Simple email validator */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
