document.addEventListener("DOMContentLoaded", () => {
  const commData = {
    details: {},
    schedule: {}
  };

  const views = {
    details: document.getElementById("view-commercial-details"),
    schedule: document.getElementById("view-commercial-schedule"),
    review: document.getElementById("view-commercial-review")
  };

  const steps = [
    document.getElementById("commStep1"),
    document.getElementById("commStep2"),
    document.getElementById("commStep3")
  ];
  const lines = [
    document.getElementById("commLine1"),
    document.getElementById("commLine2")
  ];

  let currentStep = 1;

  function setStep(stepNum) {
    currentStep = stepNum;
    Object.values(views).forEach(v => v.classList.remove("active"));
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
        if (c) c.textContent = (stepNum === 1) ? "✓" : stepNum;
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

    if (stepNum === 1) views.details.classList.add("active");
    if (stepNum === 2) views.schedule.classList.add("active");
    if (stepNum === 3) views.review.classList.add("active");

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

  const validate = (ctrlId, inputId) => {
    const ctrl = document.getElementById(ctrlId);
    const input = document.getElementById(inputId);
    if (!input.value.trim()) {
      ctrl.classList.add("has-error");
      return false;
    }
    ctrl.classList.remove("has-error");
    return true;
  };

  // --- Step 1 Numeric Quantity Validation & Non-Negative Sanitization ---
  const QUANTITY_INPUT_SELECTORS = [
    "#numRooms", "#work_areas",
    "#numKitchens", "#kitchen_count",
    "#numBathrooms", "#bathroom_count",
    "#commDetailsForm input[type='number']"
  ];

  function getQuantityInputs() {
    const selector = QUANTITY_INPUT_SELECTORS.join(", ");
    return Array.from(document.querySelectorAll(selector));
  }

  function showQuantityError(input, message) {
    if (!input) return;
    input.classList.add("is-invalid");
    const container = input.closest(".field-control") || input.parentElement;
    let feedback = container ? container.querySelector(".invalid-feedback") : null;
    if (!feedback) {
      feedback = document.createElement("div");
      feedback.className = "invalid-feedback text-danger small mt-1";
      input.parentNode.insertBefore(feedback, input.nextSibling);
    }
    feedback.textContent = message;
    feedback.style.display = "block";
  }

  function clearQuantityError(input) {
    if (!input) return;
    input.classList.remove("is-invalid");
    const container = input.closest(".field-control") || input.parentElement;
    if (container) {
      const feedback = container.querySelector(".invalid-feedback");
      if (feedback) {
        feedback.textContent = "";
        feedback.style.display = "none";
      }
    }
  }

  function setupQuantityInputs() {
    const inputs = getQuantityInputs();
    inputs.forEach((input) => {
      // Enforce non-negative HTML attributes
      input.setAttribute("min", "0");
      input.setAttribute("step", "1");
      input.setAttribute("inputmode", "numeric");

      // Prevent negative / scientific signs on keydown
      input.addEventListener("keydown", (e) => {
        if (e.key === "-" || e.key === "+" || e.key === "e" || e.key === "E") {
          e.preventDefault();
        }
      });

      // Real-time paste sanitization & error clearing
      input.addEventListener("input", () => {
        let val = input.value;
        if (val !== "") {
          if (val.includes("-") || parseInt(val, 10) < 0) {
            val = val.replace(/-/g, "").replace(/[+eE]/g, "");
            input.value = val === "" ? "0" : String(Math.abs(parseInt(val, 10) || 0));
          }
        }
        if (parseInt(input.value, 10) >= 0 || input.value === "") {
          clearQuantityError(input);
        }
      });

      input.addEventListener("change", () => {
        if (input.value !== "" && parseInt(input.value, 10) < 0) {
          input.value = "0";
        }
        if (parseInt(input.value, 10) >= 0 || input.value === "") {
          clearQuantityError(input);
        }
      });
    });
  }

  setupQuantityInputs();

  // Step 1 Submit
  document.getElementById("commDetailsForm").addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    if (!validate("ctrl-companyName", "companyName")) valid = false;
    if (!validate("ctrl-workplaceType", "workplaceType")) valid = false;
    if (!validate("ctrl-frequency", "cleaningFrequency")) valid = false;
    if (!validate("ctrl-period", "cleaningPeriod")) valid = false;

    // Validate quantity inputs are not negative
    let firstInvalidQty = null;
    getQuantityInputs().forEach((input) => {
      const val = input.value.trim();
      if (val !== "" && parseInt(val, 10) < 0) {
        showQuantityError(input, "Value cannot be negative.");
        valid = false;
        if (!firstInvalidQty) firstInvalidQty = input;
      } else {
        clearQuantityError(input);
      }
    });

    if (firstInvalidQty) {
      firstInvalidQty.focus();
      if (typeof firstInvalidQty.scrollIntoView === "function") {
        firstInvalidQty.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }

    const checked = document.querySelectorAll('input[name="commServices"]:checked');
    const err = document.getElementById("commServicesError");
    if (checked.length === 0) {
      err.style.display = "block";
      valid = false;
    } else {
      err.style.display = "none";
    }

    if (valid) {
      commData.details = {
        company: document.getElementById("companyName").value.trim(),
        workplaceType: document.getElementById("workplaceType").value,
        rooms: document.getElementById("numRooms").value || "1",
        kitchens: document.getElementById("numKitchens").value || "0",
        bathrooms: document.getElementById("numBathrooms").value || "0",
        floorArea: document.getElementById("floorArea").value.trim() || "Not specified",
        frequency: document.getElementById("cleaningFrequency").value,
        period: document.getElementById("cleaningPeriod").value,
        flooring: Array.from(document.querySelectorAll('input[name="flooring"]:checked')).map(cb => cb.value),
        services: Array.from(checked).map(cb => cb.value),
        notes: document.getElementById("workplaceNotes").value.trim() || "None"
      };
      setStep(2);
    }
  });

  // Step 2 Submit
  document.getElementById("btnBackToDetails").addEventListener("click", () => setStep(1));

  const commDateInput = document.getElementById("serviceDate");
  const commAltDateInput = document.getElementById("altDate");
  const today = new Date().toISOString().split("T")[0];
  if (commDateInput) commDateInput.setAttribute("min", today);
  if (commAltDateInput) commAltDateInput.setAttribute("min", today);

  document.getElementById("commScheduleForm").addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    if (!validate("ctrl-fullName", "fullName")) valid = false;
    if (!validate("ctrl-contactEmail", "contactEmail")) valid = false;
    if (!validate("ctrl-contactPhone", "contactPhone")) valid = false;
    if (!validate("ctrl-streetAddress", "streetAddress")) valid = false;
    if (!validate("ctrl-suburb", "suburb")) valid = false;
    if (!validate("ctrl-postcode", "postcode")) valid = false;
    if (!validate("ctrl-serviceDate", "serviceDate")) valid = false;

    if (valid) {
      commData.schedule = {
        fullName: document.getElementById("fullName").value.trim(),
        email: document.getElementById("contactEmail").value.trim(),
        phone: document.getElementById("contactPhone").value.trim(),
        streetAddress: document.getElementById("streetAddress").value.trim(),
        suburb: document.getElementById("suburb").value.trim(),
        postcode: document.getElementById("postcode").value.trim(),
        prefDate: document.getElementById("serviceDate").value,
        altDate: document.getElementById("altDate").value || "None",
        notes: document.getElementById("accessNotes").value.trim() || "None"
      };

      const d = commData.details;
      document.getElementById("commRevDetails").innerHTML = `
        <div class="review-kv-row"><span class="kv-label">Company</span><span class="kv-value">${d.company}</span></div>
        <div class="review-kv-row"><span class="kv-label">Workplace type</span><span class="kv-value">${d.workplaceType}</span></div>
        <div class="review-kv-row"><span class="kv-label">Rooms / work areas</span><span class="kv-value">${d.rooms}</span></div>
        <div class="review-kv-row"><span class="kv-label">Kitchens / staff rooms</span><span class="kv-value">${d.kitchens}</span></div>
        <div class="review-kv-row"><span class="kv-label">Toilets / bathrooms</span><span class="kv-value">${d.bathrooms}</span></div>
        <div class="review-kv-row"><span class="kv-label">Approx. floor area</span><span class="kv-value">${d.floorArea}</span></div>
        <div class="review-kv-row"><span class="kv-label">Cleaning frequency</span><span class="kv-value">${d.frequency}</span></div>
        <div class="review-kv-row"><span class="kv-label">Preferred cleaning period</span><span class="kv-value">${d.period}</span></div>
        <div class="review-kv-row"><span class="kv-label">Flooring types</span><span class="kv-value">${d.flooring.length ? d.flooring.join(", ") : "None specified"}</span></div>
        <div class="review-kv-row"><span class="kv-label">Services required</span><span class="kv-value">${d.services.join(", ")}</span></div>
        <div class="review-kv-row"><span class="kv-label">Workplace requirements</span><span class="kv-value">${d.notes}</span></div>
      `;

      const s = commData.schedule;
      document.getElementById("commRevContact").innerHTML = `
        <div class="review-kv-row"><span class="kv-label">Preferred date</span><span class="kv-value">${s.prefDate}</span></div>
        <div class="review-kv-row"><span class="kv-label">Alternative date</span><span class="kv-value">${s.altDate}</span></div>
        <div class="review-kv-row"><span class="kv-label">Name</span><span class="kv-value">${s.fullName}</span></div>
        <div class="review-kv-row"><span class="kv-label">Email</span><span class="kv-value">${s.email}</span></div>
        <div class="review-kv-row"><span class="kv-label">Mobile</span><span class="kv-value">${s.phone}</span></div>
        <div class="review-kv-row"><span class="kv-label">Address</span><span class="kv-value">${s.streetAddress}, ${s.suburb} ${s.postcode}</span></div>
        <div class="review-kv-row"><span class="kv-label">Access notes</span><span class="kv-value">${s.notes}</span></div>
      `;

      setStep(3);
    }
  });

  // Step 3 Actions
  document.getElementById("btnBackToSchedule").addEventListener("click", () => setStep(2));
  document.getElementById("btnEditCommDetails").addEventListener("click", () => setStep(1));
  document.getElementById("btnEditCommPrice")?.addEventListener("click", () => setStep(1));
  document.getElementById("btnEditCommContact").addEventListener("click", () => setStep(2));

  const modal = document.getElementById("commSuccessModal");
  const submitBtn = document.getElementById("btnSubmitComm");
  if (submitBtn) {
    submitBtn.addEventListener("click", async () => {
      if (window.GG_BOOKING_ENGINE) {
        await window.GG_BOOKING_ENGINE.submitBooking({
          serviceName: "Commercial Cleaning",
          submitBtn: submitBtn,
          modal: modal,
          data: commData
        });
      } else {
        alert("The booking service is temporarily unavailable. Please try again shortly or contact Golden Grace directly.");
      }
    });
  }
  const modalClose = document.getElementById("btnCommModalClose");
  if (modalClose) {
    modalClose.addEventListener("click", () => {
      const modal = document.getElementById("commSuccessModal");
      window.location.href = "/";
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
