(function (root) {
  "use strict";

  const campaign = {
    enabled: true,
    id: "xmas-ny-2026-27",
    startDate: "2026-11-28",
    endDate: "2027-01-25",
    badge: "CHRISTMAS & NEW YEAR SPECIAL",
    highlight: "10% OFF",
    subtitle: "on any Cleaning or Gardening Services",
    description: "Book your Greater Perth WA service before <strong>25th January</strong> to claim your festive discount.",
    code: "GG2026",
    ctaText: "Claim 10% Off & Get a Free Quote",
    ctaUrl: "/pricing-booking/?promo=GG2026",
    bookingNudgeText: "Festive Offer Active: Tap to apply <strong>GG2026</strong> for <strong>10% OFF</strong> (until 25 Jan)",
    bookingHintText: "Christmas &amp; New Year Offer: Enter code <strong>GG2026</strong> above for <strong>10% OFF</strong> (until 25 Jan)",
    appliedSuccessText: "<strong>10% Christmas &amp; New Year Offer</strong> will be included in your custom quote!",
    termsText: '*<a href="/terms-conditions/" style="color: inherit; text-decoration: underline;">T&amp;Cs apply</a>.'
  };

  root.GG_ACTIVE_CAMPAIGN = campaign;
  root.isGGCampaignActive = function isGGCampaignActive() {
    if (campaign.enabled !== true) return false;

    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const today = `${year}-${month}-${day}`;

    return today >= campaign.startDate && today <= campaign.endDate;
  };
})(window);
  

