(function (root) {
  "use strict";

  const defaultSource = "Standard (No Offer)";
  let appliedCode = "";
  let appliedSource = defaultSource;

  function getCampaign() {
    return root.GG_ACTIVE_CAMPAIGN || null;
  }

  root.getGGBookingPromoData = function getGGBookingPromoData() {
    return {
      promo_code: appliedCode || "None",
      promo_source: appliedCode ? appliedSource : defaultSource,
      promo_discount: appliedCode
        ? ((getCampaign() && getCampaign().highlight) || "None")
        : "None"
    };
  };

  function campaignIsActive() {
    return typeof root.isGGCampaignActive === "function" && root.isGGCampaignActive();
  }

  function initBookingPromo() {
    const campaign = getCampaign();
    const wrapper = document.querySelector(".gg-booking-promo-wrap");
    const params = new URLSearchParams(root.location.search || "");
    const urlCode = (params.get("promo") || "").trim().toUpperCase();
    if (urlCode) {
      try {
        root.sessionStorage.setItem("gg_popup_claimed", urlCode);
        root.sessionStorage.setItem("gg_active_promo", JSON.stringify({
          campaignId: (campaign && campaign.id) || "",
          code: urlCode,
          source: "URL Promo"
        }));
      } catch (error) { /* Continue with the URL claim when storage is unavailable. */ }
    }
    if (!wrapper) return;

    const input = wrapper.querySelector("#gg-booking-promo-input");
    const applyButton = wrapper.querySelector("#gg-apply-promo-btn");
    const nudgeButton = wrapper.querySelector("#gg-promo-nudge-btn");
    const status = wrapper.querySelector("#gg-promo-applied-status");
    if (!input || !applyButton || !status) return;

    const promoField = wrapper.querySelector(".gg-booking-promo-field");
    if (!promoField) return;

    let hint = wrapper.querySelector("#gg-promo-hint-text");
    if (!hint) {
      hint = document.createElement("div");
      hint.id = "gg-promo-hint-text";
      hint.className = "gg-promo-hint-text";
      promoField.after(hint);
    }

    let errorStatus = wrapper.querySelector("#gg-promo-error-status");
    if (!errorStatus) {
      errorStatus = document.createElement("div");
      errorStatus.id = "gg-promo-error-status";
      errorStatus.className = "gg-promo-error-status";
      errorStatus.setAttribute("role", "alert");
      hint.after(errorStatus);
    }

    input.setAttribute("autocomplete", "off");
    input.value = "";
    applyButton.textContent = "Apply";
    applyButton.classList.remove("is-claimed");
    input.classList.remove("is-claimed");
    wrapper.classList.remove("is-claimed");
    if (nudgeButton) nudgeButton.hidden = true;
    status.hidden = true;
    status.replaceChildren();
    errorStatus.hidden = true;
    errorStatus.textContent = "";

    const hasUrlPromo = params.has("promo");
    let popupClaim = "";
    try {
      popupClaim = (root.sessionStorage.getItem("gg_popup_claimed") || "").trim().toUpperCase();
    } catch (error) {
      // Continue with URL promo claims when browser storage is unavailable.
    }

    function showHintIfActive() {
      const text = campaign && campaign.bookingHintText;
      hint.innerHTML = text || "";
      hint.hidden = !(campaignIsActive() && text);
    }

    function clearAppliedState() {
      appliedCode = "";
      appliedSource = defaultSource;
      try {
        root.sessionStorage.removeItem("gg_active_promo");
        root.sessionStorage.removeItem("gg_popup_claimed");
      } catch (error) { /* The promo field remains editable without storage. */ }
      input.classList.remove("is-claimed");
      applyButton.classList.remove("is-claimed");
      wrapper.classList.remove("is-claimed");
      applyButton.textContent = "Apply";
      status.hidden = true;
      status.replaceChildren();
    }

    function showApplied(code) {
      status.replaceChildren(document.createTextNode(`✓ ${code} applied — `));
      const message = document.createElement("span");
      message.innerHTML = (campaign && campaign.appliedSuccessText)
        || "<strong>Offer</strong> will be included in your custom quote!";
      status.appendChild(message);
      status.hidden = false;
    }

    function applyValidCode(code, source) {
      appliedCode = code;
      appliedSource = source;
      input.value = code;
      input.classList.add("is-claimed");
      applyButton.classList.add("is-claimed");
      wrapper.classList.add("is-claimed");
      applyButton.textContent = "Applied ✓";
      hint.hidden = true;
      errorStatus.hidden = true;
      errorStatus.textContent = "";
      showApplied(code);
      try {
        root.sessionStorage.setItem("gg_active_promo", JSON.stringify({
          campaignId: (campaign && campaign.id) || "",
          code,
          source
        }));
        root.sessionStorage.setItem("gg_popup_claimed", code);
      } catch (error) { /* The applied code remains active for this page. */ }
    }

    function showInvalidCodeError() {
      clearAppliedState();
      if (nudgeButton) nudgeButton.hidden = true;
      errorStatus.textContent = campaignIsActive() && campaign
        ? `Invalid or expired code. Enter ${campaign.code} for ${campaign.highlight}.`
        : "This promotional code is invalid or has expired.";
      errorStatus.hidden = false;
      showHintIfActive();
    }

    let savedClaim = "";
    try {
      const saved = JSON.parse(root.sessionStorage.getItem("gg_active_promo") || "null");
      savedClaim = saved && saved.campaignId === (campaign && campaign.id)
        ? String(saved.code || "").trim().toUpperCase() : "";
    } catch (error) { /* Fall back to the popup claim. */ }

    if (hasUrlPromo || popupClaim || savedClaim) {
      const claimedCode = urlCode || popupClaim || savedClaim;
      const validClaim = campaignIsActive()
        && campaign
        && claimedCode
        && claimedCode === String(campaign.code || "").trim().toUpperCase();

      if (validClaim) {
        applyValidCode(claimedCode, "Homepage Entry Popup");
      } else {
        showHintIfActive();
      }

      if (hasUrlPromo) {
        params.delete("promo");
        const cleanQuery = params.toString();
        const cleanUrl = `${root.location.pathname}${cleanQuery ? `?${cleanQuery}` : ""}${root.location.hash || ""}`;
        root.history.replaceState(null, "", cleanUrl);
      }
    } else {
      appliedCode = "";
      appliedSource = defaultSource;
      try {
        root.sessionStorage.removeItem("gg_active_promo");
      } catch (error) {
        // The promo form remains usable when browser storage is unavailable.
      }
      showHintIfActive();
    }

    input.addEventListener("input", () => {
      const val = input.value.trim().toUpperCase();
      if (val !== appliedCode) {
        clearAppliedState();
        try {
          root.sessionStorage.removeItem("gg_popup_claimed");
        } catch (error) {
          // Promo edits remain usable when browser storage is unavailable.
        }
        errorStatus.hidden = true;
        errorStatus.textContent = "";
        showHintIfActive();
      }
    });

    function handleApply(event) {
      if (event) event.preventDefault();
      const entered = input.value.trim().toUpperCase();
      if (!entered) {
        input.focus();
        return;
      }

      const expectedCode = String((campaign && campaign.code) || "").trim().toUpperCase();
      if (campaignIsActive() && expectedCode && entered === expectedCode) {
        applyValidCode(entered, "Manual Code Entry");
        return;
      }

      showInvalidCodeError();
    }

    applyButton.addEventListener("click", handleApply);
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") handleApply(event);
    });
  }

  function scheduleInit() {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initBookingPromo, { once: true });
    } else {
      initBookingPromo();
    }
  }

  if (getCampaign()) {
    scheduleInit();
  } else {
    const existingScript = document.querySelector('script[src*="/js/promo-campaign.js"]');
    const campaignScript = existingScript || document.createElement("script");
    if (!existingScript) campaignScript.src = "/js/promo-campaign.js";
    campaignScript.addEventListener("load", scheduleInit, { once: true });
    campaignScript.addEventListener("error", scheduleInit, { once: true });
    if (!existingScript) document.head.appendChild(campaignScript);
  }
})(window);
