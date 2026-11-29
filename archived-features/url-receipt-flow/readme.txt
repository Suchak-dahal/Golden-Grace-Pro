Golden Grace URL receipt flow archive
====================================

This folder preserves the URL based booking receipt feature removed from the
active booking workflow.

Files
-----
url-receipt-renderer.js
  The former receipt renderer. It parses gg_booking_success, ref, service,
  property, date, address, name, type, and time from location.search. Its HTML
  receipt markup and CSS are embedded in the renderer template string.

url-receipt-redirect.js
  The former post-EmailJS redirect snippet that added receipt fields to the
  current page URL.

To re-enable in the future
--------------------------
1. In js/booking-engine.js, restore the renderer and its DOMContentLoaded
   registration from url-receipt-renderer.js near the top of the booking
   engine.
2. In submitBooking(), after await dispatchDualEmails(payload) succeeds,
   restore the snippet from url-receipt-redirect.js instead of opening the
   success modal.
3. Keep the EmailJS dispatch before any redirect or success display so the
   page never reports success before the email request resolves.

The active workflow does not load or reference files in this archive.
