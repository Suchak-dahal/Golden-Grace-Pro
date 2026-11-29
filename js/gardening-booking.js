document.addEventListener("DOMContentLoaded", () => {
  const lgData = {
    gardeningType: "",
    services: [],
    otherService: "",
    frequency: "Fortnightly Care",
    isQuoteOnly: true,
    schedule: {}
  };

  const views = {
    yard: document.getElementById("view-lg-yard"),
    frequency: document.getElementById("view-lg-frequency"),
    schedule: document.getElementById("view-lg-schedule"),
    review: document.getElementById("view-lg-review")
  };

  const steps = [
    document.getElementById("lgStep1"),
    document.getElementById("lgStep2"),
    document.getElementById("lgStep3") || document.getElementById("lgStep4"),
    document.getElementById("lgStep4") || document.getElementById("lgStep5")
  ].filter(Boolean);

  const lines = [
    document.getElementById("lgLine1"),
    document.getElementById("lgLine2"),
    document.getElementById("lgLine3") || document.getElementById("lgLine4")
  ].filter(Boolean);

  let currentStep = 1;

  function setStep(stepNum) {
    currentStep = stepNum;
    Object.values(views).forEach(v => {
      if (v) v.classList.remove("active");
    });

    steps.forEach((s, i) => {
      s.classList.remove("active", "completed");
      const c = s.querySelector(".step-num-circle");
      if (i + 1 < stepNum) {
        s.classList.add("completed");
        s.setAttribute("role", "button");
        s.setAttribute("tabindex", "0");
        s.setAttribute("aria-label", "Go back to step " + (i + 1));
        if (c) c.textContent = "✓";
      } else if (i + 1 === stepNum) {
        s.classList.add("active");
        s.removeAttribute("role");
        s.removeAttribute("tabindex");
        s.removeAttribute("aria-label");
        if (c) c.textContent = (stepNum === 1) ? "1" : stepNum;
      } else {
        s.removeAttribute("role");
        s.removeAttribute("tabindex");
        s.removeAttribute("aria-label");
        if (c) c.textContent = i + 1;
      }
    });

    lines.forEach((l, i) => {
      if (i + 1 < stepNum) l.classList.add("active");
      else l.classList.remove("active");
    });

    if (stepNum === 1 && views.yard) views.yard.classList.add("active");
    if (stepNum === 2 && views.frequency) views.frequency.classList.add("active");
    if (stepNum === 3 && views.schedule) views.schedule.classList.add("active");
    if (stepNum === 4 && views.review) views.review.classList.add("active");

        const bookingRoot = document.querySelector(".stepper-bar")?.closest("section[id], .booking-section, main")
      || (typeof views !== "undefined" && (views.property || Object.values(views)[0])?.closest("section[id], .booking-section, main"))
      || document.querySelector(".stepper-bar")?.parentElement;
    if (bookingRoot) {
      const headerOffset = 95;
      const y = bookingRoot.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) - headerOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // Stepper Back Navigation Click Handlers
  steps.forEach((stepEl, idx) => {
    if (!stepEl) return;
    const handleStepNav = () => {
      const targetStep = idx + 1;
      if (targetStep < currentStep) {
        setStep(targetStep);
      }
    };
    stepEl.addEventListener("click", handleStepNav);
    stepEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleStepNav();
      }
    });
  });

  // --- Step 1: Gardening Type & Services Required Handlers ---
  const blockServices = document.getElementById("blockGardeningServices");
  const blockOther = document.getElementById("blockGardeningOther");
  const chkOther = document.getElementById("chkGardeningOther");
  const inpOther = document.getElementById("gardeningOtherInput");
  const errType = document.getElementById("errGardeningType");
  const errServices = document.getElementById("errGardeningServices");
  const errOther = document.getElementById("errGardeningOther");

  
  // Pre-selection check on load (e.g. for commercial-gardening.html or residential-gardening.html)
  const initialCard = document.querySelector("#view-lg-yard .property-type-card.selected[data-gardening-type]");
  if (initialCard) {
    lgData.gardeningType = initialCard.getAttribute("data-gardening-type") || "";
    if (blockServices) blockServices.style.display = "block";
  }

  document.querySelectorAll("#view-lg-yard .property-type-card[data-gardening-type]").forEach(card => {
    card.addEventListener("click", () => {
      document.querySelectorAll("#view-lg-yard .property-type-card[data-gardening-type]").forEach(el => el.classList.remove("selected"));
      card.classList.add("selected");
      lgData.gardeningType = card.getAttribute("data-gardening-type") || "";
      if (errType) errType.style.display = "none";
      if (blockServices) blockServices.style.display = "block";
    });
  });

  // Checkbox listeners
  document.querySelectorAll('input[name="gardeningServices"]').forEach(chk => {
    chk.addEventListener("change", () => {
      if (errServices) errServices.style.display = "none";
      if (chk === chkOther) {
        if (chkOther.checked) {
          if (blockOther) blockOther.style.display = "block";
          if (inpOther) inpOther.focus();
        } else {
          if (blockOther) blockOther.style.display = "none";
          if (errOther) errOther.style.display = "none";
        }
      }
    });
  });

  if (inpOther) {
    inpOther.addEventListener("input", () => {
      if (errOther && inpOther.value.trim()) errOther.style.display = "none";
    });
  }

  // Continue to Frequency (Step 1 -> Step 2)
  const btnToFreq = document.getElementById("btnLgToFrequency");
  if (btnToFreq) {
    btnToFreq.addEventListener("click", () => {
      let valid = true;

      if (!lgData.gardeningType) {
        if (errType) errType.style.display = "block";
        valid = false;
      } else {
        if (errType) errType.style.display = "none";
      }

      const checkedBoxes = Array.from(document.querySelectorAll('input[name="gardeningServices"]:checked'));
      if (checkedBoxes.length === 0) {
        if (errServices) errServices.style.display = "block";
        valid = false;
      } else {
        if (errServices) errServices.style.display = "none";
      }

      if (chkOther && chkOther.checked) {
        const otherVal = inpOther ? inpOther.value.trim() : "";
        if (!otherVal) {
          if (errOther) errOther.style.display = "block";
          valid = false;
        } else {
          if (errOther) errOther.style.display = "none";
        }
      }

      if (valid) {
        lgData.services = checkedBoxes.map(cb => cb.value);
        if (chkOther && chkOther.checked && inpOther) {
          lgData.otherService = inpOther.value.trim();
        } else {
          lgData.otherService = "";
        }
        setStep(2);
      }
    });
  }

  // --- Step 2: Frequency Handlers ---
  const btnBackToYard = document.getElementById("btnLgBackToYard");
  if (btnBackToYard) {
    btnBackToYard.addEventListener("click", () => {
      setStep(1);
    });
  }

  document.querySelectorAll("#view-lg-frequency .property-type-card").forEach(card => {
    card.addEventListener("click", () => {
      document.querySelectorAll("#view-lg-frequency .property-type-card").forEach(el => el.classList.remove("selected"));
      card.classList.add("selected");
      lgData.frequency = card.getAttribute("data-freq") || "Fortnightly Care";
    });
  });

  const btnToSched = document.getElementById("btnLgToSchedule") || document.getElementById("btnLgToInclusions");
  if (btnToSched) {
    btnToSched.addEventListener("click", () => {
      setStep(3);
    });
  }

  // --- Step 3: Date & Contact Handlers ---
  const btnBackToFreq = document.getElementById("btnLgBackToFrequency") || document.getElementById("btnLgBackToInclusions");
  if (btnBackToFreq) {
    btnBackToFreq.addEventListener("click", () => {
      setStep(2);
    });
  }

  const dateInput = document.getElementById("lgDate");
  const altDateInput = document.getElementById("lgAltDate");
  const today = new Date().toISOString().split("T")[0];
  if (dateInput) dateInput.setAttribute("min", today);
  if (altDateInput) altDateInput.setAttribute("min", today);

  const validate = (ctrlId, inputId) => {
    const ctrl = document.getElementById(ctrlId);
    const input = document.getElementById(inputId);
    if (!input || !ctrl) return true;
    if (!input.value.trim()) {
      ctrl.classList.add("has-error");
      return false;
    }
    ctrl.classList.remove("has-error");
    return true;
  };

  const scheduleForm = document.getElementById("lgScheduleForm");
  if (scheduleForm) {
    scheduleForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      if (!validate("ctrl-lgFullName", "lgFullName")) valid = false;
      if (!validate("ctrl-lgEmail", "lgEmail")) valid = false;
      if (!validate("ctrl-lgPhone", "lgPhone")) valid = false;
      if (!validate("ctrl-lgStreet", "lgStreet")) valid = false;
      if (!validate("ctrl-lgSuburb", "lgSuburb")) valid = false;
      if (!validate("ctrl-lgPostcode", "lgPostcode")) valid = false;
      if (!validate("ctrl-lgDate", "lgDate")) valid = false;

      if (valid) {
        lgData.schedule = {
          fullName: (document.getElementById("lgFullName")?.value || "").trim(),
          email: (document.getElementById("lgEmail")?.value || "").trim(),
          phone: (document.getElementById("lgPhone")?.value || "").trim(),
          street: (document.getElementById("lgStreet")?.value || "").trim(),
          suburb: (document.getElementById("lgSuburb")?.value || "").trim(),
          postcode: (document.getElementById("lgPostcode")?.value || "").trim(),
          date: document.getElementById("lgDate")?.value || "",
          altDate: (document.getElementById("lgAltDate")?.value || "").trim() || "None",
          notes: (document.getElementById("lgNotes")?.value || "").trim() || "None"
        };

        // Format services display for Review
        const formattedServices = lgData.services.map(s => {
          if (s === "Other" && lgData.otherService) {
            return `Other (${lgData.otherService})`;
          }
          return s;
        }).join(", ");

        // Populate Step 4: Service Information
        const elRevDetails = document.getElementById("lgRevDetails");
        if (elRevDetails) {
          elRevDetails.innerHTML = `
            <div class="review-kv-row"><span class="kv-label">Gardening type</span><span class="kv-value">${lgData.gardeningType}</span></div>
            <div class="review-kv-row"><span class="kv-label">Services required</span><span class="kv-value">${formattedServices}</span></div>
            <div class="review-kv-row"><span class="kv-label">Frequency</span><span class="kv-value">${lgData.frequency}</span></div>
          `;
        }

        // Populate Step 4: Date & Contact
        const s = lgData.schedule;
        const elRevContact = document.getElementById("lgRevContact");
        if (elRevContact) {
          elRevContact.innerHTML = `
            <div class="review-kv-row"><span class="kv-label">Preferred date</span><span class="kv-value">${s.date}</span></div>
            <div class="review-kv-row"><span class="kv-label">Alternative date</span><span class="kv-value">${s.altDate}</span></div>
            <div class="review-kv-row"><span class="kv-label">Name</span><span class="kv-value">${s.fullName}</span></div>
            <div class="review-kv-row"><span class="kv-label">Email</span><span class="kv-value">${s.email}</span></div>
            <div class="review-kv-row"><span class="kv-label">Mobile</span><span class="kv-value">${s.phone}</span></div>
            <div class="review-kv-row"><span class="kv-label">Service address</span><span class="kv-value">${s.street}, ${s.suburb} ${s.postcode}</span></div>
            <div class="review-kv-row"><span class="kv-label">Side gate access or pets notes</span><span class="kv-value">${s.notes}</span></div>
          `;
        }

        setStep(4);
      }
    });
  }

  // --- Step 4: Review Actions & Edit Handlers ---
  const btnBackToSched = document.getElementById("btnBackToLgSchedule");
  if (btnBackToSched) btnBackToSched.addEventListener("click", () => setStep(3));
  const btnEditYard = document.getElementById("btnEditLgYard");
  if (btnEditYard) btnEditYard.addEventListener("click", () => setStep(1));
  const btnEditFreq = document.getElementById("btnEditLgPrice");
  if (btnEditFreq) btnEditFreq.addEventListener("click", () => setStep(2));
  const btnEditContact = document.getElementById("btnEditLgContact");
  if (btnEditContact) btnEditContact.addEventListener("click", () => setStep(3));

  const modal = document.getElementById("lgSuccessModal");
  const submitBtn = document.getElementById("btnSubmitLg");
  if (submitBtn) {
    submitBtn.addEventListener("click", async () => {
      if (window.GG_BOOKING_ENGINE) {
        await window.GG_BOOKING_ENGINE.submitBooking({
          serviceName: "Lawn & Garden Care",
          submitBtn: submitBtn,
          modal: modal,
          data: lgData
        });
      } else {
        alert("The booking service is temporarily unavailable. Please try again shortly or contact Golden Grace directly.");
      }
    });
  }

  const modalClose = document.getElementById("btnLgModalClose");
  if (modalClose) {
    modalClose.addEventListener("click", () => {
      window.location.href = "/";
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
