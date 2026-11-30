Golden Grace popup modal flow archive
=====================================

This folder preserves the on-page booking confirmation popup flow that was
active before the URL receipt view was restored.

Files
-----
popup-modal-backup.html
  Representative static success modal markup. The original pages used the same
  structure with service-specific modal and button IDs.

popup-modal-backup.js
  Archived modal CSS, the post-EmailJS modal trigger, and the Return Home
  navigation handler.

To restore the popup later
--------------------------
1. Restore the service-specific success modal markup from this HTML example to
   each booking page and the modal CSS from popup-modal-backup.js to css/booking.css.
2. In js/booking-engine.js, after dispatchDualEmails(payload) resolves, call
   showArchivedBookingPopup(modal, submitBtn) instead of redirecting with
   GGBookingReceipt.redirect(payload).
3. Restore each form script's Return Home button handler, using the matching
   route-specific IDs shown in the existing archived page markup.
4. Keep the modal trigger after successful EmailJS dispatch so the page cannot
   report success before the notification is sent.

The active URL receipt implementation is in js/booking-engine.js and is
rendered only when gg_booking_success=1 is present in the page URL.
