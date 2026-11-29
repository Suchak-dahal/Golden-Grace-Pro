/* ==========================================================================
   Golden Grace Services — commercial-gardening-quote.js
   Interactive 3-Step Commercial Gardening Quote Form
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  // Smooth scroll for CTA button
  const scrollBtns = document.querySelectorAll('a[href="#commercial-gardening-quote"]');
  scrollBtns.forEach(btn => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.getElementById("commercial-gardening-quote");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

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

    if (stepNum === 1 && views.details) views.details.classList.add("active");
    if (stepNum === 2 && views.schedule) views.schedule.classList.add("active");
    if (stepNum === 3 && views.review) views.review.classList.add("active");

    const formAnchor = document.getElementById("commercial-gardening-quote");
    if (formAnchor && stepNum > 1) {
      formAnchor.scrollIntoView({ behavior: "smooth", block: "start" });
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
    if (!input || !ctrl) return true;
    if (!input.value.trim()) {
      ctrl.classList.add("has-error");
      return false;
    }
    ctrl.classList.remove("has-error");
    return true;
  };

  // --- Step 1 Numeric Quantity Sanitization ---
  const numInputs = document.querySelectorAll("#commDetailsForm input[type='number']");
  numInputs.forEach(input => {
    input.setAttribute("min", "0");
    input.setAttribute("step", "1");
    input.setAttribute("inputmode", "numeric");
    input.addEventListener("keydown", (e) => {
      if (e.key === "-" || e.key === "+" || e.key === "e" || e.key === "E") {
        e.preventDefault();
      }
    });
  });

  // Step 1 Submit
  const commDetailsForm = document.getElementById("commDetailsForm");
  if (commDetailsForm) {
    commDetailsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      if (!validate("ctrl-companyName", "companyName")) valid = false;
      if (!validate("ctrl-workplaceType", "workplaceType")) valid = false;
      if (!validate("ctrl-frequency", "cleaningFrequency")) valid = false;
      if (!validate("ctrl-period", "cleaningPeriod")) valid = false;

      // Checkboxes validation
      const checkedServices = Array.from(document.querySelectorAll("input[name='commServices']:checked")).map(cb => cb.value);
      const srvSection = document.getElementById("section-servicesRequired");
      if (checkedServices.length === 0) {
        if (srvSection) srvSection.classList.add("has-error");
        valid = false;
      } else {
        if (srvSection) srvSection.classList.remove("has-error");
      }

      if (valid) {
        const checkedFlooring = Array.from(document.querySelectorAll("input[name='flooring']:checked")).map(cb => cb.value);

        commData.details = {
          company: document.getElementById("companyName").value.trim(),
          workplaceType: document.getElementById("workplaceType").value,
          rooms: document.getElementById("numRooms").value || "1",
          kitchens: document.getElementById("numKitchens").value || "0",
          bathrooms: document.getElementById("numBathrooms").value || "1",
          floorArea: document.getElementById("floorArea").value.trim() || "Not specified",
          frequency: document.getElementById("cleaningFrequency").value,
          period: document.getElementById("cleaningPeriod").value,
          flooring: checkedFlooring,
          services: checkedServices,
          notes: document.getElementById("workplaceNotes").value.trim() || "None specified"
        };

        setStep(2);
      }
    });
  }

  // Step 2 Submit
  const btnBackToDetails = document.getElementById("btnBackToDetails");
  if (btnBackToDetails) btnBackToDetails.addEventListener("click", () => setStep(1));

  const commDateInput = document.getElementById("serviceDate");
  const commAltDateInput = document.getElementById("altDate");
  const today = new Date().toISOString().split("T")[0];
  if (commDateInput) commDateInput.setAttribute("min", today);
  if (commAltDateInput) commAltDateInput.setAttribute("min", today);

  const commScheduleForm = document.getElementById("commScheduleForm");
  if (commScheduleForm) {
    commScheduleForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      if (!validate("ctrl-fullName", "fullName")) valid = false;
      if (!validate("ctrl-contactEmail", "contactEmail")) valid = false;
      if (!validate("ctrl-contactPhone", "contactPhone")) valid = false;
      if (!validate("ctrl-streetAddress", "streetAddress")) valid = false;
      if (!validate("ctrl-suburb", "suburb")) valid = false;
      if (!validate("ctrl-postcode", "postcode")) valid = false;
      if (!validate("ctrl-serviceDate", "serviceDate")) valid = false;

      // Basic email regex
      const emailInput = document.getElementById("contactEmail");
      if (emailInput && emailInput.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
          const ctrl = document.getElementById("ctrl-contactEmail");
          if (ctrl) ctrl.classList.add("has-error");
          valid = false;
        }
      }

      if (valid) {
        commData.schedule = {
          fullName: document.getElementById("fullName").value.trim(),
          email: document.getElementById("contactEmail").value.trim(),
          phone: document.getElementById("contactPhone").value.trim(),
          streetAddress: document.getElementById("streetAddress").value.trim(),
          suburb: document.getElementById("suburb").value.trim(),
          postcode: document.getElementById("postcode").value.trim(),
          prefDate: document.getElementById("serviceDate").value,
          altDate: (document.getElementById("altDate") && document.getElementById("altDate").value) || "None",
          notes: (document.getElementById("accessNotes") && document.getElementById("accessNotes").value.trim()) || "None"
        };

        const d = commData.details;
        const revDetails = document.getElementById("commRevDetails");
        if (revDetails) {
          revDetails.innerHTML = `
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
        }

        const s = commData.schedule;
        const revContact = document.getElementById("commRevContact");
        if (revContact) {
          revContact.innerHTML = `
            <div class="review-kv-row"><span class="kv-label">Preferred date</span><span class="kv-value">${s.prefDate}</span></div>
            <div class="review-kv-row"><span class="kv-label">Alternative date</span><span class="kv-value">${s.altDate}</span></div>
            <div class="review-kv-row"><span class="kv-label">Name</span><span class="kv-value">${s.fullName}</span></div>
            <div class="review-kv-row"><span class="kv-label">Email</span><span class="kv-value">${s.email}</span></div>
            <div class="review-kv-row"><span class="kv-label">Mobile</span><span class="kv-value">${s.phone}</span></div>
            <div class="review-kv-row"><span class="kv-label">Address</span><span class="kv-value">${s.streetAddress}, ${s.suburb} ${s.postcode}</span></div>
            <div class="review-kv-row"><span class="kv-label">Access notes</span><span class="kv-value">${s.notes}</span></div>
          `;
        }

        setStep(3);
      }
    });
  }

  // Step 3 Actions
  const btnBackToSchedule = document.getElementById("btnBackToSchedule");
  if (btnBackToSchedule) btnBackToSchedule.addEventListener("click", () => setStep(2));

  const btnEditCommDetails = document.getElementById("btnEditCommDetails");
  if (btnEditCommDetails) btnEditCommDetails.addEventListener("click", () => setStep(1));

  const btnEditCommPrice = document.getElementById("btnEditCommPrice");
  if (btnEditCommPrice) btnEditCommPrice.addEventListener("click", () => setStep(1));

  const btnEditCommContact = document.getElementById("btnEditCommContact");
  if (btnEditCommContact) btnEditCommContact.addEventListener("click", () => setStep(2));

  const modal = document.getElementById("commSuccessModal");
  const submitBtn = document.getElementById("btnSubmitComm");

  if (submitBtn) {
    submitBtn.addEventListener("click", async () => {
      submitBtn.disabled = true;
      const originalText = submitBtn.innerHTML;
      let submissionSucceeded = false;
      submitBtn.innerHTML = 'Sending Quote Request...';

      try {
        if (window.GG_BOOKING_ENGINE && typeof window.GG_BOOKING_ENGINE.submitBooking === "function") {
          await window.GG_BOOKING_ENGINE.submitBooking({
            serviceName: "Commercial Gardening",
            submitBtn: submitBtn,
            modal: modal,
            data: commData
          });
          submissionSucceeded = Boolean(modal && modal.classList.contains("active"));
        } else {
          // Direct fallback EmailJS submission
          const cfg = window.GG_EMAIL_CONFIG || {};
          const serviceId = cfg.SERVICE_ID || "service_vrifao4";
          const adminTpl = cfg.ADMIN_TEMPLATE_ID || "template_60478oc";
          const d = commData.details;
          const s = commData.schedule;

          const summaryNotes = `
Company: ${d.company}
Workplace: ${d.workplaceType}
Rooms: ${d.rooms}, Kitchens: ${d.kitchens}, Bathrooms: ${d.bathrooms}
Area: ${d.floorArea}
Frequency: ${d.frequency}
Period: ${d.period}
Flooring: ${d.flooring.join(", ")}
Services: ${d.services.join(", ")}
Workplace Notes: ${d.notes}
Access/Date Notes: ${s.notes}
Alt Date: ${s.altDate}
          `.trim();

          const templateParams = {
            full_name: s.fullName,
            email: s.email,
            phone: s.phone,
            location: `${s.streetAddress}, ${s.suburb} ${s.postcode}`,
            service: "Commercial Gardening",
            date: s.prefDate,
            notes: summaryNotes,
            source_page: "commercial-gardening",
            submitted_at: new Date().toLocaleString()
          };

          if (window.emailjs && typeof window.emailjs.send === "function") {
            await window.emailjs.send(serviceId, adminTpl, templateParams);
          } else {
            throw new Error("Email service is unavailable.");
          }

          if (modal) {
            modal.classList.add("active");
            submissionSucceeded = true;
          } else if (window.Swal) {
            window.Swal.fire({
              icon: "success",
              title: "Quote Request Received!",
              html: 'Thank you for choosing Golden Grace Cleaning and Gardening Solutions. Our team has received your details and will contact you within 24 hours. For any urgent inquiries, please call us directly on <a href="tel:+61485903551" style="white-space: nowrap;">+61 485 903 551</a> or email <a href="mailto:info@goldengrace.com.au">info@goldengrace.com.au</a>.',
              confirmButtonColor: "#0F3323"
            });
            submissionSucceeded = true;
          } else {
            alert("Thank you! Your quote request has been received.");
            submissionSucceeded = true;
          }
        }
      } catch (err) {
        console.error("[commercial-quote.js] Submission error:", err);
        if (window.Swal) {
          window.Swal.fire({
            icon: "error",
            title: "Submission failed",
            text: "Your request could not be sent. Please try again or contact Golden Grace directly.",
            confirmButtonColor: "#0F3323"
          });
        } else {
          alert("Your request could not be sent. Please try again or contact Golden Grace directly.");
        }
      } finally {
        if (submissionSucceeded) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = "Quote Request Sent! ✓";
        } else {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }
      }
    });
  }

  const btnModalClose = document.getElementById("btnCommModalClose");
  if (btnModalClose) {
    btnModalClose.addEventListener("click", () => {
      window.location.href = "/";
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
