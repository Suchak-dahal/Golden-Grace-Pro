document.addEventListener("DOMContentLoaded", () => {
  const eolData = {
    propertyType: "House",
    bedrooms: 3,
    bathrooms: 3,
    isQuoteOnly: true,
    schedule: {}
  };

  const views = {
    property: document.getElementById("view-eol-property"),
    schedule: document.getElementById("view-eol-schedule"),
    review: document.getElementById("view-eol-review")
  };

  const steps = [
    document.getElementById("eolStep1"),
    document.getElementById("eolStep2") || document.getElementById("eolStep3"),
    document.getElementById("eolStep3") || document.getElementById("eolStep4")
  ].filter(Boolean);

  const lines = [
    document.getElementById("eolLine1"),
    document.getElementById("eolLine2") || document.getElementById("eolLine3")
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

    if (stepNum === 1 && views.property) views.property.classList.add("active");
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

  // Property Selection Cards
  document.querySelectorAll(".property-type-card").forEach(c => {
    c.addEventListener("click", () => {
      document.querySelectorAll(".property-type-card").forEach(el => el.classList.remove("selected"));
      c.classList.add("selected");
      eolData.propertyType = c.getAttribute("data-prop") || "House";
    });
  });

  // Bedroom & Bathroom Counters
  const valBed = document.getElementById("valEolBedrooms");
  const btnBedMinus = document.getElementById("btnEolBedMinus");
  if (btnBedMinus) {
    btnBedMinus.addEventListener("click", () => {
      if (eolData.bedrooms > 1) {
        eolData.bedrooms--;
        if (valBed) valBed.textContent = eolData.bedrooms;
      }
    });
  }
  const btnBedPlus = document.getElementById("btnEolBedPlus");
  if (btnBedPlus) {
    btnBedPlus.addEventListener("click", () => {
      if (eolData.bedrooms < 10) {
        eolData.bedrooms++;
        if (valBed) valBed.textContent = eolData.bedrooms;
      }
    });
  }

  const valBath = document.getElementById("valEolBathrooms");
  const btnBathMinus = document.getElementById("btnEolBathMinus");
  if (btnBathMinus) {
    btnBathMinus.addEventListener("click", () => {
      if (eolData.bathrooms > 1) {
        eolData.bathrooms--;
        if (valBath) valBath.textContent = eolData.bathrooms;
      }
    });
  }
  const btnBathPlus = document.getElementById("btnEolBathPlus");
  if (btnBathPlus) {
    btnBathPlus.addEventListener("click", () => {
      if (eolData.bathrooms < 10) {
        eolData.bathrooms++;
        if (valBath) valBath.textContent = eolData.bathrooms;
      }
    });
  }

  // Step 1 Continue -> Step 2
  const btnToSched = document.getElementById("btnEolToSchedule") || document.getElementById("btnEolToInclusions");
  if (btnToSched) {
    btnToSched.addEventListener("click", () => {
      setStep(2);
    });
  }

  // Step 2 Back -> Step 1
  const btnBackToProp = document.getElementById("btnEolBackToProp") || document.getElementById("btnEolBackToInclusions");
  if (btnBackToProp) {
    btnBackToProp.addEventListener("click", () => {
      setStep(1);
    });
  }

  // Date constraints
  const eolDateInput = document.getElementById("eolDate");
  const eolAltDateInput = document.getElementById("eolAltDate");
  const today = new Date().toISOString().split("T")[0];
  if (eolDateInput) eolDateInput.setAttribute("min", today);
  if (eolAltDateInput) eolAltDateInput.setAttribute("min", today);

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
  const scheduleForm = document.getElementById("eolScheduleForm");
  if (scheduleForm) {
    scheduleForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      if (!validate("ctrl-eolFullName", "eolFullName")) valid = false;
      if (!validate("ctrl-eolEmail", "eolEmail")) valid = false;
      if (!validate("ctrl-eolPhone", "eolPhone")) valid = false;
      if (!validate("ctrl-eolStreet", "eolStreet")) valid = false;
      if (!validate("ctrl-eolSuburb", "eolSuburb")) valid = false;
      if (!validate("ctrl-eolPostcode", "eolPostcode")) valid = false;
      if (!validate("ctrl-eolDate", "eolDate")) valid = false;

      if (valid) {
        eolData.schedule = {
          fullName: (document.getElementById("eolFullName")?.value || "").trim(),
          email: (document.getElementById("eolEmail")?.value || "").trim(),
          phone: (document.getElementById("eolPhone")?.value || "").trim(),
          street: (document.getElementById("eolStreet")?.value || "").trim(),
          suburb: (document.getElementById("eolSuburb")?.value || "").trim(),
          postcode: (document.getElementById("eolPostcode")?.value || "").trim(),
          date: document.getElementById("eolDate")?.value || "",
          altDate: (document.getElementById("eolAltDate")?.value || "").trim() || "None",
          notes: (document.getElementById("eolNotes")?.value || "").trim() || "None"
        };

        // 1. Service Information
        const revDetails = document.getElementById("eolRevDetails");
        if (revDetails) {
          revDetails.innerHTML = `
            <div class="review-kv-row"><span class="kv-label">Property type</span><span class="kv-value">${eolData.propertyType}</span></div>
            <div class="review-kv-row"><span class="kv-label">Bedrooms</span><span class="kv-value">${eolData.bedrooms}</span></div>
            <div class="review-kv-row"><span class="kv-label">Bathrooms</span><span class="kv-value">${eolData.bathrooms}</span></div>
          `;
        }

        // 2. Date & Contact
        const s = eolData.schedule;
        const revContact = document.getElementById("eolRevContact");
        if (revContact) {
          revContact.innerHTML = `
            <div class="review-kv-row"><span class="kv-label">Preferred date</span><span class="kv-value">${s.date}</span></div>
            <div class="review-kv-row"><span class="kv-label">Alternative date</span><span class="kv-value">${s.altDate}</span></div>
            <div class="review-kv-row"><span class="kv-label">Name</span><span class="kv-value">${s.fullName}</span></div>
            <div class="review-kv-row"><span class="kv-label">Email</span><span class="kv-value">${s.email}</span></div>
            <div class="review-kv-row"><span class="kv-label">Mobile</span><span class="kv-value">${s.phone}</span></div>
            <div class="review-kv-row"><span class="kv-label">Address</span><span class="kv-value">${s.street}, ${s.suburb} ${s.postcode}</span></div>
            <div class="review-kv-row"><span class="kv-label">Access notes</span><span class="kv-value">${s.notes}</span></div>
          `;
        }

        setStep(3);
      }
    });
  }

  // Review Edit Links
  const btnBackSched = document.getElementById("btnBackToEolSchedule");
  if (btnBackSched) btnBackSched.addEventListener("click", () => setStep(2));
  const btnEditProp = document.getElementById("btnEditEolProperty");
  if (btnEditProp) btnEditProp.addEventListener("click", () => setStep(1));
  const btnEditContact = document.getElementById("btnEditEolContact");
  if (btnEditContact) btnEditContact.addEventListener("click", () => setStep(2));
  const btnEditInc = document.getElementById("btnEditEolInclusions");
  if (btnEditInc) btnEditInc.addEventListener("click", () => setStep(1));

  // Modal and Submission
  const modal = document.getElementById("eolSuccessModal");
  const submitBtn = document.getElementById("btnSubmitEol");
  if (submitBtn) {
    submitBtn.addEventListener("click", async () => {
      if (window.GG_BOOKING_ENGINE) {
        await window.GG_BOOKING_ENGINE.submitBooking({
          serviceName: "End of Lease Cleaning",
          submitBtn: submitBtn,
          modal: modal,
          data: eolData
        });
      } else {
        alert("The booking service is temporarily unavailable. Please try again shortly or contact Golden Grace directly.");
      }
    });
  }

  const modalCloseBtn = document.getElementById("btnEolModalClose");
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", () => {
      window.location.href = "/";
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
