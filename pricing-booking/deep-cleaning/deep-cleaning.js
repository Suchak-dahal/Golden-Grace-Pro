document.addEventListener("DOMContentLoaded", () => {
  const dcData = {
    propertyType: "House",
    bedrooms: 2,
    bathrooms: 1,
    isQuoteOnly: true,
    schedule: {}
  };

  const views = {
    property: document.getElementById("view-dc-property"),
    schedule: document.getElementById("view-dc-schedule"),
    review: document.getElementById("view-dc-review")
  };

  const steps = [
    document.getElementById("dcStep1"),
    document.getElementById("dcStep2") || document.getElementById("dcStep3"),
    document.getElementById("dcStep3") || document.getElementById("dcStep4")
  ].filter(Boolean);

  const lines = [
    document.getElementById("dcLine1"),
    document.getElementById("dcLine2") || document.getElementById("dcLine3")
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
      dcData.propertyType = c.getAttribute("data-prop") || "House";
    });
  });

  // Bedroom & Bathroom Counters
  const valBed = document.getElementById("valDcBedrooms");
  const btnBedMinus = document.getElementById("btnDcBedMinus");
  if (btnBedMinus) {
    btnBedMinus.addEventListener("click", () => {
      if (dcData.bedrooms > 1) {
        dcData.bedrooms--;
        if (valBed) valBed.textContent = dcData.bedrooms;
      }
    });
  }
  const btnBedPlus = document.getElementById("btnDcBedPlus");
  if (btnBedPlus) {
    btnBedPlus.addEventListener("click", () => {
      if (dcData.bedrooms < 10) {
        dcData.bedrooms++;
        if (valBed) valBed.textContent = dcData.bedrooms;
      }
    });
  }

  const valBath = document.getElementById("valDcBathrooms");
  const btnBathMinus = document.getElementById("btnDcBathMinus");
  if (btnBathMinus) {
    btnBathMinus.addEventListener("click", () => {
      if (dcData.bathrooms > 1) {
        dcData.bathrooms--;
        if (valBath) valBath.textContent = dcData.bathrooms;
      }
    });
  }
  const btnBathPlus = document.getElementById("btnDcBathPlus");
  if (btnBathPlus) {
    btnBathPlus.addEventListener("click", () => {
      if (dcData.bathrooms < 10) {
        dcData.bathrooms++;
        if (valBath) valBath.textContent = dcData.bathrooms;
      }
    });
  }

  // Step 1 Continue -> Step 2
  const btnToSched = document.getElementById("btnDcToSchedule") || document.getElementById("btnDcToInclusions");
  if (btnToSched) {
    btnToSched.addEventListener("click", () => {
      setStep(2);
    });
  }

  // Step 2 Back -> Step 1
  const btnBackToProp = document.getElementById("btnDcBackToProp") || document.getElementById("btnDcBackToInclusions");
  if (btnBackToProp) {
    btnBackToProp.addEventListener("click", () => {
      setStep(1);
    });
  }

  // Date constraints
  const dcDateInput = document.getElementById("dcDate");
  const dcAltDateInput = document.getElementById("dcAltDate");
  const today = new Date().toISOString().split("T")[0];
  if (dcDateInput) dcDateInput.setAttribute("min", today);
  if (dcAltDateInput) dcAltDateInput.setAttribute("min", today);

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
  const scheduleForm = document.getElementById("dcScheduleForm");
  if (scheduleForm) {
    scheduleForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      if (!validate("ctrl-dcFullName", "dcFullName")) valid = false;
      if (!validate("ctrl-dcEmail", "dcEmail")) valid = false;
      if (!validate("ctrl-dcPhone", "dcPhone")) valid = false;
      if (!validate("ctrl-dcStreet", "dcStreet")) valid = false;
      if (!validate("ctrl-dcSuburb", "dcSuburb")) valid = false;
      if (!validate("ctrl-dcPostcode", "dcPostcode")) valid = false;
      if (!validate("ctrl-dcDate", "dcDate")) valid = false;

      if (valid) {
        dcData.schedule = {
          fullName: (document.getElementById("dcFullName")?.value || "").trim(),
          email: (document.getElementById("dcEmail")?.value || "").trim(),
          phone: (document.getElementById("dcPhone")?.value || "").trim(),
          street: (document.getElementById("dcStreet")?.value || "").trim(),
          suburb: (document.getElementById("dcSuburb")?.value || "").trim(),
          postcode: (document.getElementById("dcPostcode")?.value || "").trim(),
          date: document.getElementById("dcDate")?.value || "",
          altDate: (document.getElementById("dcAltDate")?.value || "").trim() || "None",
          notes: (document.getElementById("dcNotes")?.value || "").trim() || "None"
        };

        // 1. Service Information
        const revDetails = document.getElementById("dcRevDetails");
        if (revDetails) {
          revDetails.innerHTML = `
            <div class="review-kv-row"><span class="kv-label">Property type</span><span class="kv-value">${dcData.propertyType}</span></div>
            <div class="review-kv-row"><span class="kv-label">Bedrooms</span><span class="kv-value">${dcData.bedrooms}</span></div>
            <div class="review-kv-row"><span class="kv-label">Bathrooms</span><span class="kv-value">${dcData.bathrooms}</span></div>
          `;
        }

        // 2. Date & Contact
        const s = dcData.schedule;
        const revContact = document.getElementById("dcRevContact");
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
  const btnBackSched = document.getElementById("btnBackToDcSchedule");
  if (btnBackSched) btnBackSched.addEventListener("click", () => setStep(2));
  const btnEditProp = document.getElementById("btnEditDcProperty");
  if (btnEditProp) btnEditProp.addEventListener("click", () => setStep(1));
  const btnEditContact = document.getElementById("btnEditDcContact");
  if (btnEditContact) btnEditContact.addEventListener("click", () => setStep(2));
  const btnEditInc = document.getElementById("btnEditDcInclusions");
  if (btnEditInc) btnEditInc.addEventListener("click", () => setStep(1));

  // Modal and Submission
  const modal = document.getElementById("dcSuccessModal");
  const submitBtn = document.getElementById("btnSubmitDc");
  if (submitBtn) {
    submitBtn.addEventListener("click", async () => {
      if (window.GG_BOOKING_ENGINE) {
        await window.GG_BOOKING_ENGINE.submitBooking({
          serviceName: "Deep Cleaning",
          submitBtn: submitBtn,
          modal: modal,
          data: dcData
        });
      } else {
        alert("The booking service is temporarily unavailable. Please try again shortly or contact Golden Grace directly.");
      }
    });
  }

  const modalCloseBtn = document.getElementById("btnDcModalClose");
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", () => {
      window.location.href = "/";
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
