Golden Grace URL receipt flow archive
====================================

This folder preserves the original URL based booking receipt feature. The flow
has been re-enabled in js/booking-engine.js, with a matching fallback for
generic quote forms in js/main.js.

Files
-----
url-receipt-renderer.js
  The former receipt renderer. It parses gg_booking_success, ref, service,
  property, date, address, name, type, and time from location.search. Its HTML
  receipt markup and CSS are embedded in the renderer template string.

url-receipt-redirect.js
  The former post-EmailJS redirect snippet that added receipt fields to the
  current page URL.

Current implementation
----------------------
The active booking engine renders the receipt when gg_booking_success=1 is
present and redirects only after dispatchDualEmails(payload) resolves. The
generic main.js quote form path uses the same receipt URL and rendering layout.
Both show only request details and omit pricing rows.

The archived snippets remain available as the original reference implementation.
