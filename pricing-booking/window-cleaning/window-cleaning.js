document.addEventListener("DOMContentLoaded", () => {
  const wcData = {
    windowCount: 11,
    isQuoteOnly: true,
    schedule: {}
  };

  const views = {
    count: document.getElementById("view-wc-count"),
    schedule: document.getElementById("view-wc-schedule"),
    review: document.getElementById("view-wc-review")
  };

  const steps = [
    document.getElementById("wcStep1"),
    document.getElementById("wcStep2") || document.getElementById("wcStep4"),
    document.getElementById("wcStep3") || document.getElementById("wcStep5")
  ].filter(Boolean);

  const lines = [
    document.getElementById("wcLine1"),
    document.getElementById("wcLine2") || document.getElementById("wcLine4")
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

    if (stepNum === 1 && views.count) views.count.classList.add("active");
    if (stepNum === 2 && views.schedule) views.schedule.classList.add("active");
    if (stepNum === 3 && views.review) views.review.classList.add("active");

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

  // Window Counter Handlers
  const valCount = document.getElementById("valWcCount");
  const btnCountMinus = document.getElementById("btnWcCountMinus");
  if (btnCountMinus) {
    btnCountMinus.addEventListener("click", () => {
      if (wcData.windowCount > 1) {
        wcData.windowCount--;
        if (valCount) valCount.textContent = wcData.windowCount;
      }
    });
  }

  const btnCountPlus = document.getElementById("btnWcCountPlus");
  if (btnCountPlus) {
    btnCountPlus.addEventListener("click", () => {
      if (wcData.windowCount < 60) {
        wcData.windowCount++;
        if (valCount) valCount.textContent = wcData.windowCount;
      }
    });
  }

  // Step 1 Continue -> Step 2
  const btnToSched = document.getElementById("btnWcToSchedule") || document.getElementById("btnWcToPackage");
  if (btnToSched) {
    btnToSched.addEventListener("click", () => {
      setStep(2);
    });
  }

  // Step 2 Back -> Step 1
  const btnBackToCount = document.getElementById("btnWcBackToCount") || document.getElementById("btnWcBackToInclusions");
  if (btnBackToCount) {
    btnBackToCount.addEventListener("click", () => {
      setStep(1);
    });
  }

  // Date constraints
  const dateInput = document.getElementById("wcDate");
  const altDateInput = document.getElementById("wcAltDate");
  const today = new Date().toISOString().split("T")[0];
  if (dateInput) dateInput.setAttribute("min", today);
  if (altDateInput) altDateInput.setAttribute("min", today);

  // Field validation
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

  // Step 2 Form Submit -> Step 3
  const scheduleForm = document.getElementById("wcScheduleForm");
  if (scheduleForm) {
    scheduleForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      if (!validate("ctrl-wcFullName", "wcFullName")) valid = false;
      if (!validate("ctrl-wcEmail", "wcEmail")) valid = false;
      if (!validate("ctrl-wcPhone", "wcPhone")) valid = false;
      if (!validate("ctrl-wcStreet", "wcStreet")) valid = false;
      if (!validate("ctrl-wcSuburb", "wcSuburb")) valid = false;
      if (!validate("ctrl-wcPostcode", "wcPostcode")) valid = false;
      if (!validate("ctrl-wcDate", "wcDate")) valid = false;

      if (valid) {
        wcData.schedule = {
          fullName: (document.getElementById("wcFullName")?.value || "").trim(),
          email: (document.getElementById("contactEmail")?.value || document.getElementById("wcEmail")?.value || "").trim(),
          phone: (document.getElementById("wcPhone")?.value || "").trim(),
          street: (document.getElementById("wcStreet")?.value || "").trim(),
          suburb: (document.getElementById("wcSuburb")?.value || "").trim(),
          postcode: (document.getElementById("wcPostcode")?.value || "").trim(),
          date: document.getElementById("wcDate")?.value || "",
          altDate: (document.getElementById("wcAltDate")?.value || "").trim() || "None",
          notes: (document.getElementById("wcNotes")?.value || "").trim() || "None"
        };

        // 1. Service Information
        const elRevDetails = document.getElementById("wcRevDetails");
        if (elRevDetails) {
          elRevDetails.innerHTML = `
            <div class="review-kv-row"><span class="kv-label">Number of windows</span><span class="kv-value">${wcData.windowCount}</span></div>
          `;
        }

        // 2. Date & Contact
        const s = wcData.schedule;
        const revContact = document.getElementById("wcRevContact");
        if (revContact) {
          revContact.innerHTML = `
            <div class="review-kv-row"><span class="kv-label">Preferred date</span><span class="kv-value">${s.date}</span></div>
            <div class="review-kv-row"><span class="kv-label">Alternative date</span><span class="kv-value">${s.altDate}</span></div>
            <div class="review-kv-row"><span class="kv-label">Name</span><span class="kv-value">${s.fullName}</span></div>
            <div class="review-kv-row"><span class="kv-label">Email</span><span class="kv-value">${s.email}</span></div>
            <div class="review-kv-row"><span class="kv-label">Mobile</span><span class="kv-value">${s.phone}</span></div>
            <div class="review-kv-row"><span class="kv-label">Service address</span><span class="kv-value">${s.street}, ${s.suburb} ${s.postcode}</span></div>
            <div class="review-kv-row"><span class="kv-label">Access notes</span><span class="kv-value">${s.notes}</span></div>
          `;
        }

        setStep(3);
      }
    });
  }

  // Review Edit Handlers
  const btnBackToSched = document.getElementById("btnBackToWcSchedule");
  if (btnBackToSched) btnBackToSched.addEventListener("click", () => setStep(2));
  const btnEditCount = document.getElementById("btnEditWcCount");
  if (btnEditCount) btnEditCount.addEventListener("click", () => setStep(1));
  const btnEditPkg = document.getElementById("btnEditWcPackage");
  if (btnEditPkg) btnEditPkg.addEventListener("click", () => setStep(1));
  const btnEditContact = document.getElementById("btnEditWcContact");
  if (btnEditContact) btnEditContact.addEventListener("click", () => setStep(2));

  // Modal and Submission
  const modal = document.getElementById("wcSuccessModal");
  const submitBtn = document.getElementById("btnSubmitWc");
  if (submitBtn) {
    submitBtn.addEventListener("click", async () => {
      if (window.GG_BOOKING_ENGINE) {
        await window.GG_BOOKING_ENGINE.submitBooking({
          serviceName: "Window Cleaning",
          submitBtn: submitBtn,
          modal: modal,
          data: wcData
        });
      } else {
        alert("The booking service is temporarily unavailable. Please try again shortly or contact Golden Grace directly.");
      }
    });
  }

  const modalCloseBtn = document.getElementById("btnWcModalClose");
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", () => {
      window.location.href = "/";
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
