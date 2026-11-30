/* Archived booking success popup flow. Restore only if the URL receipt flow is removed. */

// The active HTML used a route-specific modal ID, for example:
// <div id="rcSuccessModal" class="modal-backdrop"><div class="modal-card">
//   <div class="modal-icon-badge">✓</div><h2>Quote Request Received!</h2>
//   <p>Thank you for choosing Golden Grace Cleaning and Gardening Solutions...</p>
//   <button id="btnRcModalClose" class="btn-continue">Return Home</button>
// </div></div>

// Archived CSS from css/booking.css:
const popupModalCss = `
.modal-backdrop{display:none;position:fixed;inset:0;background:rgba(11,17,24,.75);backdrop-filter:blur(4px);z-index:1000;align-items:center;justify-content:center;padding:20px}
.modal-backdrop.active{display:flex}
.modal-card{background:#fff;border-radius:16px;padding:36px 32px;max-width:520px;width:100%;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.3)}
.modal-icon-badge{width:60px;height:60px;border-radius:50%;background-color:var(--gg-gold);color:var(--gg-dark);font-size:1.8rem;font-weight:900;display:flex;align-items:center;justify-content:center;margin:0 auto 18px}
.modal-card h2{font-size:1.6rem;font-weight:800;color:#0f172a;margin-bottom:10px}
.modal-card p{color:var(--gg-text-muted);font-size:.95rem;line-height:1.55;margin-bottom:24px}
.modal-card p a{color:#0F3323;font-weight:600;text-decoration:underline;text-underline-offset:2px}
.modal-card p a:hover{color:var(--gg-gold-hover,#e5bd35)}
.modal-summary{background:#f8fafc;border:1px solid var(--gg-border);border-radius:10px;padding:14px;font-size:.9rem;margin-bottom:24px;text-align:left;display:flex;flex-direction:column;gap:6px}
`;

// Archived success trigger from js/booking-engine.js, run after both EmailJS sends resolve:
function showArchivedBookingPopup(modal, submitButton) {
  if (submitButton) {
    submitButton.classList.remove("is-loading");
    submitButton.innerHTML = "<span>Quote Request Sent! ✓</span>";
  }
  if (modal) {
    modal.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

// Archived "Return Home" handler used by service booking scripts:
function archivedReturnHome() {
  window.location.href = "/";
}
