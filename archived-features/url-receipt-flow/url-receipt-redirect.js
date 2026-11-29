// Archived redirect snippet from js/booking-engine.js.
// This ran only after dispatchDualEmails(payload) resolved successfully.
const receiptUrl = new URL(root.location.href);
receiptUrl.search = "";
receiptUrl.searchParams.set("gg_booking_success", "1");
receiptUrl.searchParams.set("ref", payload.booking_ref);
receiptUrl.searchParams.set("service", payload.serviceName);
receiptUrl.searchParams.set("property", payload.propertyDetails);
receiptUrl.searchParams.set("date", payload.preferredDate);
receiptUrl.searchParams.set("address", payload.customerAddress);
receiptUrl.searchParams.set("name", payload.customerName);
if (payload.preferredTime) receiptUrl.searchParams.set("time", payload.preferredTime);
receiptUrl.searchParams.set("type", /quote/i.test(payload.serviceName) || /commercial|custom/i.test(payload.serviceName) ? "quote" : "booking");
root.location.assign(receiptUrl.toString());
