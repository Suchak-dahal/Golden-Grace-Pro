/* ==========================================================================
   Golden Grace Services — main.js (vanilla JS, no dependencies)
   ========================================================================== */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  /* Run each feature in isolation: if one throws, every other feature
     (most importantly the reveal-on-scroll content) still initialises. */
  function safe(label, fn) {
    try {
      fn();
    } catch (err) {
      console.error("[main.js] " + label + " failed:", err);
    }
  }

  function ensureBookingReceiptFlow() {
    if (!window.GGBookingReceipt) {
      const escapeHtml = (value) => String(value || "").replace(/[&<>\"]/g, (char) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;"
      }[char]));
      const render = () => {
        const params = new URLSearchParams(window.location.search);
        if (params.get("gg_booking_success") !== "1") return;
        const main = document.querySelector("main.main-content") || document.querySelector("main");
        if (!main) return;
        const service = params.get("service") || "Cleaning or Gardening Service";
        const isQuote = /quote|commercial|custom/i.test(`${params.get("type") || ""} ${service}`);
        const rows = [
          ["Booking Reference", params.get("ref")], ["Service", service],
          ["Property / Service", params.get("property") || "Service details provided"],
          ["Address", params.get("address")], ["Requested Date", params.get("date")]
        ].filter((row) => row[1]);
        main.innerHTML = `<style>
          .gg-receipt-wrap{min-height:65vh;display:grid;place-items:center;padding:48px 20px;background:#FAF8F3}.gg-receipt{width:min(100%,720px);background:#fff;border:1px solid #e9e2d1;border-radius:22px;box-shadow:0 18px 55px rgba(17,47,34,.12);overflow:hidden;color:#222}.gg-receipt-head{padding:36px 40px 30px;text-align:center;border-bottom:1px solid #eee9df}.gg-receipt-check{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;margin:0 auto 16px;background:#E6B938;color:#112F22;font-size:28px;font-weight:800}.gg-receipt h1{font-size:clamp(26px,5vw,36px);margin:0 0 8px;color:#112F22}.gg-receipt-head p{margin:0;color:#222}.gg-receipt-ref{display:inline-block;margin-top:20px;padding:10px 18px;border:1px solid #E6B938;border-radius:10px;color:#112F22;background:#FAF8F3;font-weight:800;letter-spacing:.08em}.gg-receipt-body{padding:30px 40px 38px}.gg-receipt table{width:100%;border-collapse:collapse}.gg-receipt th,.gg-receipt td{text-align:left;padding:13px 8px;border-bottom:1px solid #eee9df;vertical-align:top}.gg-receipt th{width:38%;color:#444;font-weight:600}.gg-receipt td{color:#222;font-weight:650;overflow-wrap:anywhere}.gg-next{margin-top:26px;padding:20px 22px;border-left:4px solid #E6B938;border-radius:10px;background:#FAF8F3}.gg-next h2{margin:0 0 8px;font-size:19px;color:#112F22}.gg-next p{margin:0;line-height:1.65;color:#46554b}.gg-next a{color:#112F22;font-weight:700;white-space:nowrap}.gg-home{display:inline-flex;justify-content:center;margin-top:24px;padding:13px 23px;border-radius:999px;background:#112F22;color:#fff;text-decoration:none;font-weight:700}@media(max-width:600px){.gg-receipt-head{padding:30px 22px}.gg-receipt-body{padding:24px 20px 28px}.gg-receipt th{width:42%}}
        </style><section class="gg-receipt-wrap"><article class="gg-receipt"><header class="gg-receipt-head"><div class="gg-receipt-check" aria-hidden="true">✓</div><h1>${isQuote ? "Quote Request Received!" : "Booking Submitted!"}</h1><p>Thank you, ${escapeHtml(params.get("name") || "Customer")}. We have received your request and will contact you shortly.</p><div class="gg-receipt-ref">${escapeHtml(params.get("ref"))}</div></header><div class="gg-receipt-body"><table aria-label="Submitted request details"><tbody>${rows.map(([label, value]) => `<tr><th scope="row">${escapeHtml(label)}</th><td>${escapeHtml(value)}</td></tr>`).join("")}</tbody></table><aside class="gg-next"><h2>What happens next?</h2><p>Our team will review your details and contact you within 24 hours. If you need help sooner, call <a href="tel:+61485903551">+61 485 903 551</a> or email <a href="mailto:info@goldengrace.com.au">info@goldengrace.com.au</a>.</p></aside><a class="gg-home" href="/">Return Home</a></div></article></section>`;
        document.title = `${isQuote ? "Quote Request Received" : "Booking Submitted"} | Golden Grace`;
      };
      const redirect = (payload) => {
        const target = new URL(window.location.href);
        target.search = "";
        const ref = payload.booking_ref || `GG-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
        target.searchParams.set("gg_booking_success", "1");
        target.searchParams.set("ref", ref);
        target.searchParams.set("service", payload.serviceName || payload.serviceLabel || payload.service || "Cleaning or Gardening Service");
        target.searchParams.set("property", payload.propertyDetails || payload.serviceDetails || "Service details provided");
        target.searchParams.set("date", payload.preferredDate || payload.date || "To be arranged");
        target.searchParams.set("address", payload.customerAddress || payload.location || "Perth, WA");
        target.searchParams.set("name", payload.customerName || payload.fullName || "Customer");
        target.searchParams.set("type", "quote");
        window.location.assign(target.toString());
      };
      window.GGBookingReceipt = { render, redirect };
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render, { once: true });
      else render();
    }
  }

  ensureBookingReceiptFlow();

  /* ==========================================================================
     EmailJS configuration
     --------------------------------------------------------------------------
     This is the ONLY section you need to edit to go live. Everything else in
     this file works out of the box once these four values are filled in.

     1. Create a free account at https://www.emailjs.com and connect an email
        service (Gmail, Outlook, or your own SMTP server) under
        Email Services → Add New Service. Copy its Service ID into
        EMAILJS_SERVICE_ID below.
     2. Create your Public Key: Account → API Keys → Public Key. Paste it into
        EMAILJS_PUBLIC_KEY below.
     3. Create TWO email templates under Email Templates:

        a) Admin notification template (EMAILJS_ADMIN_TEMPLATE_ID)
           - Sent to YOU with the client's quote request.
           - In the template's "To Email" field, put your fixed company
             address directly, e.g. info@goldengrace.com.au
           - In "Reply To", use {{reply_to}} so you can reply straight to
             the client.
           - Body can use any of: {{full_name}} {{email}} {{phone}}
             {{service}} {{date}} {{time}} {{location}} {{notes}}
             {{source_page}} {{submitted_at}}

        b) Client confirmation template (EMAILJS_USER_TEMPLATE_ID)
           - Sent back to the client to confirm their request was received.
           - In the template's "To Email" field, put {{to_email}} (this is
             filled in automatically with the client's own address).
           - In "Reply To", use {{reply_to}} (set to your company email).
           - Body can use any of: {{to_name}} {{full_name}} {{service}}
             {{date}} {{time}} {{location}} {{notes}} {{company_name}}
             {{company_email}} {{company_phone}}

     4. Paste both template IDs into EMAILJS_ADMIN_TEMPLATE_ID and
        EMAILJS_USER_TEMPLATE_ID below. Save this file — no other code
        changes are required.
     ========================================================================== */
  const cfg = window.GG_EMAIL_CONFIG || {};
  const EMAILJS_PUBLIC_KEY = cfg.PUBLIC_KEY || "ZMv6drI8JMccVqExB";
  const EMAILJS_SERVICE_ID = cfg.SERVICE_ID || "service_vrifao4";
  const EMAILJS_ADMIN_TEMPLATE_ID = cfg.ADMIN_TEMPLATE_ID || "template_60478oc";
  const EMAILJS_USER_TEMPLATE_ID = cfg.CUSTOMER_TEMPLATE_ID || cfg.USER_TEMPLATE_ID || "template_mcb1qkv";

  const COMPANY_NAME = cfg.COMPANY_NAME || "Golden Grace Services";
  const COMPANY_EMAIL = cfg.COMPANY_EMAIL || "info@goldengrace.com.au";
  const COMPANY_PHONE = cfg.COMPANY_PHONE || "+61 485 903 551";

  safe("emailjs init", function () {
    if (window.emailjs && typeof window.emailjs.init === "function") {
      window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
    } else {
      console.warn("[main.js] EmailJS SDK not found — check the <script> tag order in the HTML.");
    }
  });

  /* ---------------- Scroll-triggered reveal animations (run first, always) ---------------- */
  safe("reveal animations", function () {
    const soloEls = document.querySelectorAll(".reveal");
    const staggerChildren = [];
    document.querySelectorAll(".reveal-stagger").forEach((container) => {
      container.classList.add("is-visible"); // container itself no longer gates visibility
      Array.from(container.children).forEach((child) => staggerChildren.push(child));
    });
    const allTargets = [...soloEls, ...staggerChildren];

    if ("IntersectionObserver" in window && allTargets.length) {
      // Low threshold + generous rootMargin so EACH card reveals as soon as it
      // approaches the viewport, instead of waiting on a large shared container.
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: "0px 0px -5% 0px" }
      );
      allTargets.forEach((el) => revealObserver.observe(el));
    } else {
      allTargets.forEach((el) => el.classList.add("is-visible"));
    }
  });

  /* Safety net: whatever happens elsewhere, force all reveal content visible
     after 2.5s so nothing can be permanently stuck at opacity:0 on mobile. */
  window.setTimeout(function () {
    document.querySelectorAll(".reveal:not(.is-visible), .reveal-stagger > *:not(.is-visible)").forEach((el) => {
      el.classList.add("is-visible");
    });
  }, 2500);

  /* ---------------- Sticky/Fixed header shrink/background ---------------- */
  const header = document.querySelector(".site-header");
  const topbar = document.querySelector(".gg-topbar");
  safe("sticky header", function () {
    const onScrollHeader = () => {
      const isScrolled = window.scrollY > 40;
      if (header) {
        header.classList.toggle("is-scrolled", isScrolled);
        header.classList.toggle("scrolled", isScrolled);
      }
      if (topbar) {
        topbar.classList.toggle("is-scrolled", isScrolled);
        topbar.classList.toggle("scrolled", isScrolled);
      }
      document.body.classList.toggle("has-scrolled", isScrolled);
    };
    onScrollHeader();
    window.addEventListener("scroll", onScrollHeader, { passive: true });
  });

  /* ---------------- Mobile hamburger menu ---------------- */
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  safe("mobile hamburger menu", function () {
    if (hamburger && navLinks) {
      if (hamburger.dataset.menuBound === "true") return;
      hamburger.dataset.menuBound = "true";

      function setMenuState(open) {
        const isOpen = typeof open === "boolean" ? open : !navLinks.classList.contains("is-open");
        navLinks.classList.toggle("is-open", isOpen);
        hamburger.classList.toggle("is-open", isOpen);
        hamburger.setAttribute("aria-expanded", String(isOpen));
      }

      hamburger.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        setMenuState();
      });

      // Auto-close when clicking any nav link (except dropdown toggles)
      navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          setMenuState(false);
        });
      });

      // Close when clicking outside header
      document.addEventListener("click", function (e) {
        if (navLinks.classList.contains("is-open")) {
          const header = document.querySelector(".site-header");
          if (header && !header.contains(e.target)) {
            setMenuState(false);
          }
        }
      });

      // Auto-close on resize > 991px
      window.addEventListener("resize", function () {
        if (window.innerWidth > 991 && navLinks.classList.contains("is-open")) {
          setMenuState(false);
        }
      });

      // Close on Escape key
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && navLinks.classList.contains("is-open")) {
          setMenuState(false);
          hamburger.focus();
        }
      });
    }
  });

  /* ---------------- Smooth scroll for anchor links ---------------- */
  safe("smooth scroll", function () {
    document.querySelectorAll('a[href*="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        const url = new URL(this.href, window.location.href);
        const samePage = url.pathname === window.location.pathname || url.pathname.endsWith("/" + window.location.pathname.split("/").pop());
        const hash = url.hash;
        if (samePage && hash) {
          const target = document.querySelector(hash);
          if (target) {
            e.preventDefault();
            const offset = 90;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: "smooth" });
            target.setAttribute("tabindex", "-1");
            target.focus({ preventScroll: true });
          }
        }
      });
    });
  });

  /* ---------------- Animated counters ---------------- */
  const counters = document.querySelectorAll("[data-counter]");
  safe("animated counters", function () {
    if (counters.length) {
      const animateCounter = (el) => {
        const target = parseFloat(el.getAttribute("data-counter"));
        const suffix = el.getAttribute("data-suffix") || "";
        const duration = 1800;
        const start = performance.now();
        const startVal = 0;

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = Math.floor(startVal + (target - startVal) * eased);
          el.textContent = value + suffix;
          if (progress < 1) requestAnimationFrame(tick);
          else el.textContent = target + suffix;
        };
        requestAnimationFrame(tick);
      };

      if ("IntersectionObserver" in window) {
        const counterObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.6 }
        );
        counters.forEach((c) => counterObserver.observe(c));
      } else {
        counters.forEach(animateCounter);
      }
    }
  });

  /* ---------------- Hero load-in trigger ---------------- */
  safe("hero load-in", function () {
    const hero = document.querySelector(".hero");
    if (hero) {
      // wrap each word of the title in a span for staggered reveal
      const titleEl = hero.querySelector(".hero-title");
      if (titleEl && !titleEl.dataset.wrapped) {
        const words = titleEl.textContent.trim().split(/\s+/);
        titleEl.innerHTML = words
          .map((w, i) => {
            if (w === "&" || w === "&amp;") {
              return `<span class="word std-amp" style="animation-delay:${0.25 + i * 0.09}s"><span class="std-amp">&amp;</span></span>`;
            }
            return `<span class="word" style="animation-delay:${0.25 + i * 0.09}s">${w}</span>`;
          })
          .join(" ");
        titleEl.dataset.wrapped = "true";
      }
      requestAnimationFrame(() => {
        setTimeout(() => hero.classList.add("is-loaded"), 80);
      });
    }
  });

  /* ---------------- FAQ accordion ---------------- */
  safe("FAQ accordion", function () {
    document.querySelectorAll(".faq-item").forEach((item) => {
      const btn = item.querySelector(".faq-q");
      const panel = item.querySelector(".faq-a");
      if (!btn || !panel) return;
      btn.addEventListener("click", () => {
        const isOpen = item.classList.contains("is-open");
        document.querySelectorAll(".faq-item.is-open").forEach((open) => {
          if (open !== item) {
            open.classList.remove("is-open");
            open.querySelector(".faq-a").style.maxHeight = null;
            open.querySelector(".faq-q").setAttribute("aria-expanded", "false");
          }
        });
        item.classList.toggle("is-open", !isOpen);
        btn.setAttribute("aria-expanded", String(!isOpen));
        panel.style.maxHeight = !isOpen ? panel.scrollHeight + "px" : null;
      });
    });
  });

  /* ---------------- Generic form validation helper ---------------- */
  function validateField(field) {
    const wrap = field.closest(".field");
    if (!wrap) return true;
    const errorEl = wrap.querySelector(".error-msg");
    let message = "";
    const today = new Date().toISOString().split("T")[0];

    if (field.hasAttribute("required") && !field.value.trim()) {
      message = "This field is required.";
    } else if (field.type === "email" && field.value.trim()) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(field.value.trim())) message = "Enter a valid email address.";
    } else if (field.type === "tel" && field.value.trim()) {
      const re = /^[0-9+()\-\s]{8,}$/;
      if (!re.test(field.value.trim())) message = "Enter a valid phone number.";
    } else if (field.type === "date" && field.value) {
      if (field.value < today) message = "Choose today or a future date.";
    } else if (field.tagName === "SELECT" && field.hasAttribute("required") && !field.value) {
      message = "Please select an option.";
    }

    if (message) {
      wrap.classList.add("has-error");
      if (errorEl) errorEl.textContent = message;
      return false;
    } else {
      wrap.classList.remove("has-error");
      if (errorEl) errorEl.textContent = "";
      return true;
    }
  }

  const QUOTE_STORAGE_KEY = "ggs-quote-submissions";
  const SLOT_START_MINUTES = {
    // 24-hour prefix values
    "07:00": 7 * 60,
    "09:00": 9 * 60,
    "11:00": 11 * 60,
    "13:00": 13 * 60,
    "15:00": 15 * 60,
    // Full display string values (en-dash and hyphen)
    "7:00 AM – 9:00 AM": 7 * 60,
    "7:00 AM - 9:00 AM": 7 * 60,
    "9:00 AM – 11:00 AM": 9 * 60,
    "9:00 AM - 11:00 AM": 9 * 60,
    "11:00 AM – 1:00 PM": 11 * 60,
    "11:00 AM - 1:00 PM": 11 * 60,
    "1:00 PM – 3:00 PM": 13 * 60,
    "1:00 PM - 3:00 PM": 13 * 60,
    "3:00 PM – 5:00 PM": 15 * 60,
    "3:00 PM - 5:00 PM": 15 * 60,
  };

  function getSlotStartMinutes(val) {
    if (!val) return undefined;
    const cleanVal = String(val).trim();
    if (typeof SLOT_START_MINUTES[cleanVal] === "number") {
      return SLOT_START_MINUTES[cleanVal];
    }
    const match = cleanVal.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
    if (match) {
      let hours = parseInt(match[1], 10);
      const minutes = parseInt(match[2], 10);
      const ampm = (match[3] || "").toUpperCase();
      if (ampm === "PM" && hours < 12) hours += 12;
      if (ampm === "AM" && hours === 12) hours = 0;
      return hours * 60 + minutes;
    }
    return undefined;
  }

  function buildQuotePayload(form) {
    const formData = new FormData(form);
    const serviceField = form.querySelector('select[name="service"]');
    const selectedService = serviceField && serviceField.selectedOptions.length ? serviceField.selectedOptions[0].textContent.trim() : "";

    const timeField = form.querySelector('select[name="time"]');
    const selectedTime = timeField && timeField.selectedIndex >= 0 && timeField.value
      ? timeField.options[timeField.selectedIndex].text.trim()
      : String(formData.get("time") || "").trim();

    return {
      fullName: String(formData.get("fullName") || "").trim(),
      emailAddress: String(formData.get("email") || "").trim(),
      phoneNumber: String(formData.get("phone") || "").trim(),
      serviceValue: String(formData.get("service") || "").trim(),
      serviceLabel: selectedService,
      preferredDate: String(formData.get("date") || "").trim(),
      preferredTime: selectedTime,
      location: String(formData.get("location") || "").trim(),
      additionalNotes: String(formData.get("notes") || "").trim(),
      submittedAt: new Date().toISOString(),
      sourcePage: (window.location.pathname.replace(/\/$/, "").split("/").pop() || "home").replace(/\.html$/, ""),
      // Honeypot: real visitors never fill this hidden field in;
      // send-quote.php silently discards submissions where it's non-empty.
      honeypot: String(formData.get("website") || "").trim(),
    };
  }

  function applyServiceFromUrl(form) {
    if (!form) return;
    const serviceField = form.querySelector('select[name="service"]');
    if (!serviceField) return;

    const params = new URLSearchParams(window.location.search);
    const serviceValue = params.get("service");
    if (!serviceValue) return;

    const optionExists = Array.from(serviceField.options).some((option) => option.value === serviceValue);
    if (optionExists) {
      serviceField.value = serviceValue;
      serviceField.dispatchEvent(new Event("change", { bubbles: true }));
    }
  }

  function updateTimeOptions(form) {
    const dateField = form.querySelector('input[name="date"]');
    const timeField = form.querySelector('select[name="time"]');
    if (!dateField || !timeField) return;

    const today = new Date();
    const todayString = today.toISOString().split("T")[0];
    const isToday = dateField.value === todayString;
    const currentMinutes = today.getHours() * 60 + today.getMinutes();

    Array.from(timeField.options).forEach((option) => {
      if (!option.value) return;
      const slotMinutes = getSlotStartMinutes(option.value);
      const disableForToday = isToday && typeof slotMinutes === "number" && slotMinutes <= currentMinutes;
      option.disabled = disableForToday;
    });

    if (timeField.value && timeField.selectedOptions[0]?.disabled) {
      timeField.value = "";
    }
  }

  function saveQuoteSubmission(payload) {
    // localStorage can throw (e.g. Safari private browsing, storage disabled,
    // quota exceeded) — this must never block the actual email submission below.
    try {
      const existing = JSON.parse(localStorage.getItem(QUOTE_STORAGE_KEY) || "[]");
      existing.unshift(payload);
      localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(existing.slice(0, 25)));
    } catch (err) {
      console.warn("Could not save quote submission locally:", err);
    }
  }

  async function sendQuoteEmails(payload) {
    // Honeypot triggered: a bot filled in the hidden "website" field.
    // Silently pretend success without sending anything or hitting the API.
    if (payload.honeypot) {
      return true;
    }

    if (!window.emailjs || typeof window.emailjs.send !== "function") {
      throw new Error("Email service failed to load. Please check your connection and try again.");
    }

    const submittedAtFormatted = new Date(payload.submittedAt).toLocaleString("en-AU", {
      dateStyle: "medium",
      timeStyle: "short",
    });

    const currentConfig = window.GG_EMAIL_CONFIG || {};
    const serviceId = currentConfig.SERVICE_ID || EMAILJS_SERVICE_ID;
    const adminTemplateId = currentConfig.ADMIN_TEMPLATE_ID || EMAILJS_ADMIN_TEMPLATE_ID;
    const userTemplateId = currentConfig.CUSTOMER_TEMPLATE_ID || currentConfig.USER_TEMPLATE_ID || EMAILJS_USER_TEMPLATE_ID;
    const compName = currentConfig.COMPANY_NAME || COMPANY_NAME;
    const compEmail = currentConfig.COMPANY_EMAIL || COMPANY_EMAIL;
    const compPhone = currentConfig.COMPANY_PHONE || COMPANY_PHONE;
    const compWebsite = currentConfig.COMPANY_WEBSITE || "https://www.goldengrace.com.au";

    const serviceName = payload.serviceLabel || payload.serviceValue || "General Cleaning";
    const serviceDetails = [
      "==================================================",
      `SERVICE: ${serviceName.toUpperCase()}`,
      "==================================================",
      `• Preferred Date:    ${payload.preferredDate}`,
      `• Preferred Time:    ${payload.preferredTime || "Any time"}`,
      `• Service Location:  ${payload.location}`,
      `• Client Notes:      ${payload.additionalNotes || "None"}`,
      "",
      "--------------------------------------------------",
      "PRICING ESTIMATE:",
      "--------------------------------------------------",
      "• Pricing Status:    Custom quote requested online"
    ].join("\n");

    const sharedParams = {
      // Primary standard schema tags
      service_name: serviceName,
      customer_name: payload.fullName,
      customer_email: payload.emailAddress,
      customer_phone: payload.phoneNumber,
      customer_address: payload.location,
      preferred_date: payload.preferredDate,
      preferred_time: payload.preferredTime,
      access_notes: payload.additionalNotes || "None",
      service_details: serviceDetails,
      estimated_price: "Quote requested online",
      source_page: payload.sourcePage,
      submitted_at: submittedAtFormatted,

      // Company details
      company_name: compName,
      company_email: compEmail,
      company_phone: compPhone,
      company_website: compWebsite,

      // Legacy aliases for backward compatibility
      full_name: payload.fullName,
      email: payload.emailAddress,
      phone: payload.phoneNumber,
      service: serviceName,
      date: payload.preferredDate,
      time: payload.preferredTime,
      location: payload.location,
      notes: payload.additionalNotes || "-"
    };

    // 1) Notify the company inbox with the client's quote request.
    const adminParams = Object.assign({}, sharedParams, {
      to_email: compEmail,
      to_name: compName,
      reply_to: payload.emailAddress,
    });

    // 2) Send the client a confirmation email of their own request.
    const userParams = Object.assign({}, sharedParams, {
      to_name: payload.fullName,
      to_email: payload.emailAddress,
      reply_to: compEmail,
    });

    await Promise.all([
      window.emailjs.send(serviceId, adminTemplateId, adminParams),
      window.emailjs.send(serviceId, userTemplateId, userParams),
    ]);

    return true;
  }

  function wireForm(form) {
    if (!form) return;
    const fields = form.querySelectorAll("input, select, textarea");

    updateTimeOptions(form);

    fields.forEach((field) => {
      field.addEventListener("blur", () => validateField(field));
      field.addEventListener("input", () => {
        if (field.closest(".field")?.classList.contains("has-error")) validateField(field);
        if (field.name === "date") updateTimeOptions(form);
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      fields.forEach((field) => {
        if (!validateField(field)) valid = false;
      });

      if (!valid) {
        const firstError = form.querySelector(".has-error input, .has-error select, .has-error textarea");
        if (firstError) firstError.focus();
        return;
      }

      const dateField = form.querySelector('input[name="date"]');
      const timeField = form.querySelector('select[name="time"]');
      if (dateField && timeField && dateField.value) {
        const todayString = new Date().toISOString().split("T")[0];
        if (dateField.value === todayString) {
          const currentMinutes = new Date().getHours() * 60 + new Date().getMinutes();
          const slotMinutes = getSlotStartMinutes(timeField.value);
          if (typeof slotMinutes === "number" && slotMinutes <= currentMinutes) {
            validateField(timeField);
            timeField.focus();
            return;
          }
        }
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        const original = submitBtn.textContent;
        submitBtn.textContent = "Sending…";
        (async () => {
          const payload = buildQuotePayload(form);
          saveQuoteSubmission(payload);

          try {
            const emailSent = await sendQuoteEmails(payload);
            if (!emailSent) {
              throw new Error("Mail service is unavailable.");
            }

            window.GGBookingReceipt.redirect(payload);
          } catch (error) {
            console.error("Quote submission failed:", error);
            if (window.Swal) {
              await window.Swal.fire({
                icon: "error",
                title: "Submission Failed",
                text: "We could not send your request right now. Please try again or email us directly at info@goldengrace.com.au.",
                confirmButtonText: "OK",
                confirmButtonColor: "#1B4332",
              });
            } else {
              window.alert("We could not send your request right now. Please try again or email us directly at info@goldengrace.com.au.");
            }
          } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = original;
          }
        })();
      }
    });
  }

  safe("quote form wiring", function () {
    document.querySelectorAll("form[data-quote-form], form[data-validate]").forEach(wireForm);
    document.querySelectorAll('form[data-quote-form]').forEach(applyServiceFromUrl);
    document.querySelectorAll('input[type="date"]').forEach((dateInput) => {
      const today = new Date().toISOString().split("T")[0];
      dateInput.min = today;
    });
  });

  /* ---------------- Active nav link based on current page ---------------- */
  safe("active nav link", function () {
    const rawEnd = window.location.pathname.replace(/\/$/, "").split("/").pop() || "";
    const currentPage = rawEnd.replace(/\.html$/, "") || "/";
    document.querySelectorAll(".nav-links a[href]").forEach((link) => {
      const linkHref = link.getAttribute("href").split("#")[0].replace(/\/$/, "");
      const linkEnd = linkHref.split("/").pop() || "/";
      if (linkEnd === currentPage || (linkEnd === "/" && (currentPage === "/" || currentPage === "home" || currentPage === "index"))) {
        link.classList.add("is-active");
      }
    });
  });

  /* ---------------- Current year in footer ---------------- */
  safe("footer year", function () {
    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  });

  /* ---------------- Clear abandoned booking drafts on fresh entry ---------------- */
  safe("clearBookingDraftsOnNav", function () {
    document.querySelectorAll('a[href*="pricing-booking"], a.btn-nav-book, .btn-nav-book').forEach(function (btn) {
      btn.addEventListener("click", function () {
        try {
          sessionStorage.removeItem("goldengrace_custom_service");
          sessionStorage.removeItem("goldengrace_custom_back_from_step2");
          sessionStorage.removeItem("custom_booking_draft");
          localStorage.removeItem("custom_booking_draft");
          localStorage.removeItem("goldengrace_custom_service");
        } catch (e) { }
      });
    });
  });

  /* ---------------- Navigation Services Dropdown & Accordions ---------------- */
  safe("services dropdown and accordions", function () {
    const dropdown = document.querySelector(".nav-dropdown");
    const toggleTrigger = document.querySelector(".nav-dropdown-trigger");
    const mobileBtn = document.querySelector(".mobile-dropdown-toggle");
    const navLinks = document.querySelector(".nav-links");
    const hamburger = document.querySelector(".hamburger");
    const accordions = document.querySelectorAll(".dropdown-item.has-accordion");

    if (dropdown) {
      function setMobileDropdownState(isOpen) {
        dropdown.classList.toggle("is-open", isOpen);
        dropdown.classList.toggle("open", isOpen);
        dropdown.classList.toggle("active", isOpen);
        const menu = dropdown.querySelector(".nav-dropdown-menu");
        if (menu) {
          menu.classList.toggle("is-open", isOpen);
          menu.classList.toggle("open", isOpen);
          menu.classList.toggle("active", isOpen);
        }
        if (mobileBtn) {
          mobileBtn.setAttribute("aria-expanded", String(isOpen));
        }
      }

      // Desktop (>= 992px): smooth mouseenter/mouseleave with 180ms debounce delay
      let closeTimeout = null;
      dropdown.addEventListener("mouseenter", function () {
        if (window.innerWidth >= 992) {
          if (closeTimeout) {
            clearTimeout(closeTimeout);
            closeTimeout = null;
          }
          dropdown.classList.add("is-hovered");
        }
      });
      dropdown.addEventListener("mouseleave", function () {
        if (window.innerWidth >= 992) {
          if (closeTimeout) {
            clearTimeout(closeTimeout);
          }
          closeTimeout = setTimeout(function () {
            dropdown.classList.remove("is-hovered");
            closeTimeout = null;
          }, 180);
        }
      });

      // 1. Mobile toggle chevron button click -> expand/collapse mobile dropdown card
      if (mobileBtn) {
        mobileBtn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          const isOpen = !dropdown.classList.contains("is-open") && !dropdown.classList.contains("open") && !dropdown.classList.contains("active");
          setMobileDropdownState(isOpen);
        });
      }

      // 2. Services text link:
      // On mobile (<= 991px), tapping "Services" navigates directly to services/
      // and closes the mobile drawer so navigation is seamless!
      if (toggleTrigger) {
        toggleTrigger.addEventListener("click", function (e) {
          if (window.innerWidth <= 991) {
            // Allow natural link navigation to services/ (no e.preventDefault)
            if (navLinks) navLinks.classList.remove("is-open");
            if (hamburger) hamburger.classList.remove("is-open");
            setMobileDropdownState(false);
          }
        });
      }

      // Close when clicking outside
      document.addEventListener("click", function (e) {
        if (!dropdown.contains(e.target)) {
          setMobileDropdownState(false);
        }
      });

      // Close on Escape key
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && (dropdown.classList.contains("is-open") || dropdown.classList.contains("open") || dropdown.classList.contains("active"))) {
          setMobileDropdownState(false);
          if (toggleTrigger) toggleTrigger.focus();
        }
      });

      // Close mobile drawer when any link inside dropdown is clicked
      dropdown.querySelectorAll("a.dropdown-link, a.dropdown-sublink").forEach(function (link) {
        link.addEventListener("click", function () {
          setMobileDropdownState(false);
          if (mobileBtn) mobileBtn.setAttribute("aria-expanded", "false");
          if (navLinks) navLinks.classList.remove("is-open");
          if (hamburger) hamburger.classList.remove("is-open");
        });
      });
    }

    // Inline Accordions inside dropdown (mobile drawer: clicking accordion category toggles its sublist)
    accordions.forEach(function (acc) {
      const btn = acc.querySelector(".dropdown-accordion-toggle");
      if (btn) {
        btn.addEventListener("click", function (e) {
          if (window.innerWidth <= 991) {
            e.preventDefault();
            e.stopPropagation();
            const isOpen = acc.classList.toggle("is-open");
            btn.setAttribute("aria-expanded", String(isOpen));
          } else {
            e.preventDefault();
          }
        });
      }
    });
  });

})();
