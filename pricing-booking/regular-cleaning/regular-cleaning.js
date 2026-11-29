document.addEventListener("DOMContentLoaded", () => {
  const rcData = {
    propertyType: "House",
    bedrooms: 2,
    bathrooms: 1,
    frequency: "Fortnightly",
    isQuoteOnly: true,
    schedule: {}
  };

  const views = {
    property: document.getElementById("view-rc-property"),
    frequency: document.getElementById("view-rc-frequency"),
    schedule: document.getElementById("view-rc-schedule"),
    review: document.getElementById("view-rc-review")
  };

  const steps = [
    document.getElementById("rcStep1"),
    document.getElementById("rcStep2"),
    document.getElementById("rcStep3") || document.getElementById("rcStep4"),
    document.getElementById("rcStep4") || document.getElementById("rcStep5")
  ].filter(Boolean);

  const lines = [
    document.getElementById("rcLine1"),
    document.getElementById("rcLine2"),
    document.getElementById("rcLine3") || document.getElementById("rcLine4")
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

  // --- Step 1: Property Handlers ---
  document.querySelectorAll("#view-rc-property .property-type-card").forEach(c => {
    c.addEventListener("click", () => {
      document.querySelectorAll("#view-rc-property .property-type-card").forEach(el => el.classList.remove("selected"));
      c.classList.add("selected");
      rcData.propertyType = c.getAttribute("data-prop") || "House";
    });
  });

  const valBed = document.getElementById("valRcBedrooms");
  const btnBedMinus = document.getElementById("btnRcBedMinus");
  if (btnBedMinus) {
    btnBedMinus.addEventListener("click", () => {
      if (rcData.bedrooms > 1) {
        rcData.bedrooms--;
        if (valBed) valBed.textContent = rcData.bedrooms;
      }
    });
  }
  const btnBedPlus = document.getElementById("btnRcBedPlus");
  if (btnBedPlus) {
    btnBedPlus.addEventListener("click", () => {
      if (rcData.bedrooms < 10) {
        rcData.bedrooms++;
        if (valBed) valBed.textContent = rcData.bedrooms;
      }
    });
  }

  const valBath = document.getElementById("valRcBathrooms");
  const btnBathMinus = document.getElementById("btnRcBathMinus");
  if (btnBathMinus) {
    btnBathMinus.addEventListener("click", () => {
      if (rcData.bathrooms > 1) {
        rcData.bathrooms--;
        if (valBath) valBath.textContent = rcData.bathrooms;
      }
    });
  }
  const btnBathPlus = document.getElementById("btnRcBathPlus");
  if (btnBathPlus) {
    btnBathPlus.addEventListener("click", () => {
      if (rcData.bathrooms < 10) {
        rcData.bathrooms++;
        if (valBath) valBath.textContent = rcData.bathrooms;
      }
    });
  }

  const btnToFreq = document.getElementById("btnRcToFrequency");
  if (btnToFreq) {
    btnToFreq.addEventListener("click", () => {
      setStep(2);
    });
  }

  // --- Step 2: Frequency Handlers ---
  const btnBackToProp = document.getElementById("btnRcBackToProperty");
  if (btnBackToProp) {
    btnBackToProp.addEventListener("click", () => {
      setStep(1);
    });
  }

  document.querySelectorAll("#view-rc-frequency .property-type-card").forEach(c => {
    c.addEventListener("click", () => {
      document.querySelectorAll("#view-rc-frequency .property-type-card").forEach(el => el.classList.remove("selected"));
      c.classList.add("selected");
      rcData.frequency = c.getAttribute("data-freq") || "Fortnightly";
    });
  });

  const btnToSched = document.getElementById("btnRcToSchedule") || document.getElementById("btnRcToInclusions");
  if (btnToSched) {
    btnToSched.addEventListener("click", () => {
      setStep(3);
    });
  }

  // --- Step 3: Date & Contact Handlers ---
  const btnBackToFreq = document.getElementById("btnRcBackToFrequency") || document.getElementById("btnRcBackToInclusions");
  if (btnBackToFreq) {
    btnBackToFreq.addEventListener("click", () => {
      setStep(2);
    });
  }

  const dateInput = document.getElementById("rcDate");
  const altDateInput = document.getElementById("rcAltDate");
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

  const scheduleForm = document.getElementById("rcScheduleForm");
  if (scheduleForm) {
    scheduleForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      if (!validate("ctrl-rcFullName", "rcFullName")) valid = false;
      if (!validate("ctrl-rcEmail", "rcEmail")) valid = false;
      if (!validate("ctrl-rcPhone", "rcPhone")) valid = false;
      if (!validate("ctrl-rcStreet", "rcStreet")) valid = false;
      if (!validate("ctrl-rcSuburb", "rcSuburb")) valid = false;
      if (!validate("ctrl-rcPostcode", "rcPostcode")) valid = false;
      if (!validate("ctrl-rcDate", "rcDate")) valid = false;

      if (valid) {
        rcData.schedule = {
          fullName: (document.getElementById("rcFullName")?.value || "").trim(),
          email: (document.getElementById("rcEmail")?.value || "").trim(),
          phone: (document.getElementById("rcPhone")?.value || "").trim(),
          street: (document.getElementById("rcStreet")?.value || "").trim(),
          suburb: (document.getElementById("rcSuburb")?.value || "").trim(),
          postcode: (document.getElementById("rcPostcode")?.value || "").trim(),
          date: document.getElementById("rcDate")?.value || "",
          altDate: (document.getElementById("rcAltDate")?.value || "").trim() || "None",
          notes: (document.getElementById("rcNotes")?.value || "").trim() || "None"
        };

        // Populate Step 4: Service Information
        const elRevDetails = document.getElementById("rcRevDetails");
        if (elRevDetails) {
          elRevDetails.innerHTML = `
            <div class="review-kv-row"><span class="kv-label">Property type</span><span class="kv-value">${rcData.propertyType}</span></div>
            <div class="review-kv-row"><span class="kv-label">Bedrooms</span><span class="kv-value">${rcData.bedrooms}</span></div>
            <div class="review-kv-row"><span class="kv-label">Bathrooms</span><span class="kv-value">${rcData.bathrooms}</span></div>
            <div class="review-kv-row"><span class="kv-label">Frequency</span><span class="kv-value">${rcData.frequency} cleaning</span></div>
          `;
        }

        // Populate Step 4: Date & Contact
        const s = rcData.schedule;
        const elRevContact = document.getElementById("rcRevContact");
        if (elRevContact) {
          elRevContact.innerHTML = `
            <div class="review-kv-row"><span class="kv-label">Preferred date</span><span class="kv-value">${s.date}</span></div>
            <div class="review-kv-row"><span class="kv-label">Alternative date</span><span class="kv-value">${s.altDate}</span></div>
            <div class="review-kv-row"><span class="kv-label">Name</span><span class="kv-value">${s.fullName}</span></div>
            <div class="review-kv-row"><span class="kv-label">Email</span><span class="kv-value">${s.email}</span></div>
            <div class="review-kv-row"><span class="kv-label">Mobile</span><span class="kv-value">${s.phone}</span></div>
            <div class="review-kv-row"><span class="kv-label">Service address</span><span class="kv-value">${s.street}, ${s.suburb} ${s.postcode}</span></div>
            <div class="review-kv-row"><span class="kv-label">Special instructions</span><span class="kv-value">${s.notes}</span></div>
          `;
        }

        setStep(4);
      }
    });
  }

  // --- Step 4: Review Actions & Edit Handlers ---
  const btnBackToSched = document.getElementById("btnBackToRcSchedule");
  if (btnBackToSched) btnBackToSched.addEventListener("click", () => setStep(3));
  const btnEditProp = document.getElementById("btnEditRcProperty");
  if (btnEditProp) btnEditProp.addEventListener("click", () => setStep(1));
  const btnEditPrice = document.getElementById("btnEditRcPrice");
  if (btnEditPrice) btnEditPrice.addEventListener("click", () => setStep(2));
  const btnEditContact = document.getElementById("btnEditRcContact");
  if (btnEditContact) btnEditContact.addEventListener("click", () => setStep(3));

  const modal = document.getElementById("rcSuccessModal");
  const submitBtn = document.getElementById("btnSubmitRc");
  if (submitBtn) {
    submitBtn.addEventListener("click", async () => {
      if (window.GG_BOOKING_ENGINE) {
        await window.GG_BOOKING_ENGINE.submitBooking({
          serviceName: "Regular Cleaning",
          submitBtn: submitBtn,
          modal: modal,
          data: rcData
        });
      } else {
        alert("The booking service is temporarily unavailable. Please try again shortly or contact Golden Grace directly.");
      }
    });
  }

  const modalClose = document.getElementById("btnRcModalClose");
  if (modalClose) {
    modalClose.addEventListener("click", () => {
      window.location.href = "/";
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
