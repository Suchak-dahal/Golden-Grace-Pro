(function (root) {
  "use strict";

  function writeSession(key, value) {
    try {
      root.sessionStorage.setItem(key, value);
      return true;
    } catch (error) {
      return false;
    }
  }

  function copyText(text) {
    if (root.navigator.clipboard && root.navigator.clipboard.writeText) {
      return root.navigator.clipboard.writeText(text);
    }

    return new Promise((resolve, reject) => {
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (copied) resolve();
      else reject(new Error("Clipboard copy failed"));
    });
  }

  function initPromoPopup() {
    const pathname = root.location.pathname;
    if (pathname !== "/" && pathname !== "/index.html") return;

    const campaign = root.GG_ACTIVE_CAMPAIGN;
    try {
      for (let index = root.sessionStorage.length - 1; index >= 0; index -= 1) {
        const key = root.sessionStorage.key(index);
        if (key && key.startsWith("gg_promo_seen_")) root.sessionStorage.removeItem(key);
      }
    } catch (error) {
      // Dismissal persistence is not used; storage cleanup is best effort.
    }
    if (!campaign || typeof root.isGGCampaignActive !== "function" || !root.isGGCampaignActive()) return;

    const overlay = document.createElement("div");
    overlay.className = "gg-promo-overlay";
    overlay.innerHTML = `
      <section class="gg-promo-modal" role="dialog" aria-modal="true" aria-labelledby="gg-promo-title" aria-describedby="gg-promo-description">
        <button class="gg-promo-close" type="button" aria-label="Close promotion">×</button>
        <div class="gg-promo-badge"></div>
        <h2 class="gg-promo-title" id="gg-promo-title"></h2>
        <p class="gg-promo-subtitle"></p>
        <p class="gg-promo-description" id="gg-promo-description"></p>
        <div class="gg-promo-code-row">
          <div class="gg-promo-code-copy"><span>Use code</span><strong class="gg-promo-code"></strong></div>
          <button class="gg-promo-copy" type="button">Copy Code</button>
        </div>
        <button class="gg-promo-cta" type="button"></button>
        <a class="gg-promo-continue" href="/">Continue to Homepage</a>
        <p class="gg-promo-terms" style="margin: 10px 0 0; font-size: 12px; opacity: 0.75; text-align: center;"></p>
      </section>`;
    overlay.querySelector(".gg-promo-terms").innerHTML = campaign.termsText || "";
    const badge = overlay.querySelector(".gg-promo-badge");
    const title = overlay.querySelector(".gg-promo-title");
    const subtitle = overlay.querySelector(".gg-promo-subtitle");
    const description = overlay.querySelector(".gg-promo-description");
    const code = overlay.querySelector(".gg-promo-code");
    const copyButton = overlay.querySelector(".gg-promo-copy");
    const ctaButton = overlay.querySelector(".gg-promo-cta");
    const closeButton = overlay.querySelector(".gg-promo-close");
    const continueLink = overlay.querySelector(".gg-promo-continue");

    badge.textContent = campaign.badge;
    title.textContent = campaign.highlight;
    subtitle.textContent = campaign.subtitle;
    description.innerHTML = campaign.description;
    code.textContent = campaign.code;
    ctaButton.textContent = campaign.ctaText;

    let closing = false;
    function closePopup() {
      if (closing) return;
      closing = true;
      overlay.classList.add("is-closing");
      document.removeEventListener("keydown", onKeydown);
      root.setTimeout(() => overlay.remove(), 220);
    }

    function onKeydown(event) {
      if (event.key === "Escape") closePopup();
    }

    closeButton.addEventListener("click", closePopup);
    continueLink.addEventListener("click", (event) => {
      event.preventDefault();
      closePopup();
    });
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) closePopup();
    });
    document.addEventListener("keydown", onKeydown);

    copyButton.addEventListener("click", async () => {
      const defaultLabel = "Copy Code";
      try {
        await copyText(campaign.code);
        copyButton.textContent = "Copied ✓";
      } catch (error) {
        copyButton.textContent = "Copy failed";
      }
      root.setTimeout(() => {
        if (copyButton.isConnected) copyButton.textContent = defaultLabel;
      }, 1500);
    });

    ctaButton.addEventListener("click", () => {
      writeSession("gg_popup_claimed", campaign.code);
      writeSession("gg_active_promo", JSON.stringify({
        campaignId: campaign.id,
        code: campaign.code,
        source: "Homepage Entry Popup"
      }));
      root.location.href = campaign.ctaUrl;
    });

    document.body.appendChild(overlay);
    root.requestAnimationFrame(() => overlay.classList.add("is-visible"));
    closeButton.focus();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPromoPopup, { once: true });
  } else {
    initPromoPopup();
  }
})(window);
