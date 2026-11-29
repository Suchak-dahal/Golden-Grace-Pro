document.addEventListener("DOMContentLoaded", () => {
  const ccData = {
    propertyType: "House",
    bedrooms: 1,
    livingRooms: 3,
    diningRooms: 2,
    hallways: 1,
    otherAreas: 1,
    totalRooms: 8,
    isQuoteOnly: true,
    schedule: {}
  };

  const views = {
    areas: document.getElementById("view-cc-areas"),
    schedule: document.getElementById("view-cc-schedule"),
    review: document.getElementById("view-cc-review")
  };

  const steps = [
    document.getElementById("ccStep1"),
    document.getElementById("ccStep2"),
    document.getElementById("ccStep3")
  ];
  const lines = [
    document.getElementById("ccLine1"),
    document.getElementById("ccLine2")
  ];

  let currentStep = 1;

  function setStep(stepNum) {
    currentStep = stepNum;
    Object.values(views).forEach(v => {
      if (v) v.classList.remove("active");
    });
    steps.forEach((s, i) => {
      if (!s) return;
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
        if (c) c.textContent = (stepNum === 1) ? "✓" : stepNum;
      } else {
        s.removeAttribute("role");
        s.removeAttribute("tabindex");
        s.removeAttribute("aria-label");
        if (c) c.textContent = i + 1;
      }
    });

    lines.forEach((l, i) => {
      if (!l) return;
      if (i + 1 < stepNum) l.classList.add("active");
      else l.classList.remove("active");
    });

    if (stepNum === 1 && views.areas) views.areas.classList.add("active");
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

  function updateRoomTotals() {
    ccData.totalRooms = ccData.bedrooms + ccData.livingRooms + ccData.diningRooms + ccData.hallways + ccData.otherAreas;
  }

  // Property Selection
  document.querySelectorAll("#view-cc-areas .property-type-card").forEach(c => {
    c.addEventListener("click", () => {
      document.querySelectorAll("#view-cc-areas .property-type-card").forEach(el => el.classList.remove("selected"));
      c.classList.add("selected");
      ccData.propertyType = c.getAttribute("data-prop") || "House";
      updateRoomTotals();
    });
  });

  // Counter Helpers
  function bindCounter(minusBtnId, plusBtnId, valDisplayId, key) {
    const minusBtn = document.getElementById(minusBtnId);
    const plusBtn = document.getElementById(plusBtnId);
    const display = document.getElementById(valDisplayId);
    if (!minusBtn || !plusBtn || !display) return;

    minusBtn.addEventListener("click", () => {
      if (ccData[key] > 0) {
        ccData[key]--;
        display.textContent = ccData[key];
        updateRoomTotals();
      }
    });
    plusBtn.addEventListener("click", () => {
      if (ccData[key] < 20) {
        ccData[key]++;
        display.textContent = ccData[key];
        updateRoomTotals();
      }
    });
  }

  bindCounter("btnCcBedMinus", "btnCcBedPlus", "valCcBed", "bedrooms");
  bindCounter("btnCcLivingMinus", "btnCcLivingPlus", "valCcLiving", "livingRooms");
  bindCounter("btnCcDiningMinus", "btnCcDiningPlus", "valCcDining", "diningRooms");
  bindCounter("btnCcHallMinus", "btnCcHallPlus", "valCcHall", "hallways");
  bindCounter("btnCcOtherMinus", "btnCcOtherPlus", "valCcOther", "otherAreas");

  const btnCcToSchedule = document.getElementById("btnCcToSchedule");
  if (btnCcToSchedule) {
    btnCcToSchedule.addEventListener("click", () => {
      updateRoomTotals();
      if (ccData.totalRooms === 0) {
        alert("Please select at least 1 room or carpeted area.");
        return;
      }
      setStep(2);
    });
  }

  // Step 2 Schedule Handlers
  const btnCcBackToAreas = document.getElementById("btnCcBackToAreas");
  if (btnCcBackToAreas) {
    btnCcBackToAreas.addEventListener("click", () => setStep(1));
  }

  const dateInput = document.getElementById("ccDate");
  const altDateInput = document.getElementById("ccAltDate");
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

  const scheduleForm = document.getElementById("ccScheduleForm");
  if (scheduleForm) {
    scheduleForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      if (!validate("ctrl-ccFullName", "ccFullName")) valid = false;
      if (!validate("ctrl-ccEmail", "ccEmail")) valid = false;
      if (!validate("ctrl-ccPhone", "ccPhone")) valid = false;
      if (!validate("ctrl-ccStreet", "ccStreet")) valid = false;
      if (!validate("ctrl-ccSuburb", "ccSuburb")) valid = false;
      if (!validate("ctrl-ccPostcode", "ccPostcode")) valid = false;
      if (!validate("ctrl-ccDate", "ccDate")) valid = false;

      if (valid) {
        ccData.schedule = {
          fullName: document.getElementById("ccFullName")?.value.trim() || "",
          email: document.getElementById("ccEmail")?.value.trim() || "",
          phone: document.getElementById("ccPhone")?.value.trim() || "",
          street: document.getElementById("ccStreet")?.value.trim() || "",
          suburb: document.getElementById("ccSuburb")?.value.trim() || "",
          postcode: document.getElementById("ccPostcode")?.value.trim() || "",
          date: document.getElementById("ccDate")?.value || "",
          altDate: document.getElementById("ccAltDate")?.value || "Not provided",
          notes: (document.getElementById("ccNotes")?.value || "").trim() || "None"
        };

        // Populate Step 3: Service Information (Non-pricing)
        const breakdownParts = [];
        if (ccData.bedrooms > 0) breakdownParts.push(`${ccData.bedrooms} Bedroom${ccData.bedrooms > 1 ? "s" : ""}`);
        if (ccData.livingRooms > 0) breakdownParts.push(`${ccData.livingRooms} Living`);
        if (ccData.diningRooms > 0) breakdownParts.push(`${ccData.diningRooms} Dining`);
        if (ccData.hallways > 0) breakdownParts.push(`${ccData.hallways} Hallway${ccData.hallways > 1 ? "s" : ""}`);
        if (ccData.otherAreas > 0) breakdownParts.push(`${ccData.otherAreas} Other`);

        const ccRevDetails = document.getElementById("ccRevDetails");
        if (ccRevDetails) {
          ccRevDetails.innerHTML = `
            <div class="review-kv-row"><span class="kv-label">Property type</span><span class="kv-value">${ccData.propertyType}</span></div>
            <div class="review-kv-row"><span class="kv-label">Total carpeted areas</span><span class="kv-value">${ccData.totalRooms} area${ccData.totalRooms === 1 ? "" : "s"}</span></div>
            <div class="review-kv-row"><span class="kv-label">Breakdown</span><span class="kv-value">${breakdownParts.join(", ") || "None"}</span></div>
          `;
        }

        // Populate Step 3: Date & Contact
        const s = ccData.schedule;
        const ccRevContact = document.getElementById("ccRevContact");
        if (ccRevContact) {
          ccRevContact.innerHTML = `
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

  // Review Edit Handlers
  document.getElementById("btnBackToCcSchedule")?.addEventListener("click", () => setStep(2));
  document.getElementById("btnEditCcAreas")?.addEventListener("click", () => setStep(1));
  document.getElementById("btnEditCcContact")?.addEventListener("click", () => setStep(2));

  const modal = document.getElementById("ccSuccessModal");
  const submitBtn = document.getElementById("btnSubmitCc");
  if (submitBtn) {
    submitBtn.addEventListener("click", async () => {
      if (window.GG_BOOKING_ENGINE) {
        await window.GG_BOOKING_ENGINE.submitBooking({
          serviceName: "Carpet Cleaning",
          submitBtn: submitBtn,
          modal: modal,
          data: ccData
        });
      } else {
        alert("The booking service is temporarily unavailable. Please try again shortly or contact Golden Grace directly.");
      }
    });
  }
  const modalClose = document.getElementById("btnCcModalClose");
  if (modalClose) {
    modalClose.addEventListener("click", () => {
      window.location.href = "/";
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
