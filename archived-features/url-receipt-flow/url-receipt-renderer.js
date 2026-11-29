// Archived URL receipt renderer from js/booking-engine.js.
// Receipt HTML and CSS are included in the template string below.
function escapeHtml(value) {
  return String(value || "").replace(/[&<>\"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[char]));
}

function renderBookingReceipt() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("gg_booking_success") !== "1") return;
  const main = document.querySelector("main.main-content") || document.querySelector("main");
  if (!main) return;
  const isQuote = /quote/i.test(params.get("type") || "") || /commercial|custom/i.test(params.get("service") || "");
  const rows = [
    ["Booking Reference", params.get("ref")],
    ["Service", params.get("service")],
    ["Property / Service", params.get("property")],
    ["Address", params.get("address")],
    ["Requested Date", params.get("date")]
  ].filter((row) => row[1]);

  main.innerHTML = `<style>
    .gg-receipt-wrap{min-height:65vh;display:grid;place-items:center;padding:48px 20px;background:#FAF8F3}
    .gg-receipt{width:min(100%,720px);background:#FFFFFF;border:1px solid #e9e2d1;border-radius:22px;box-shadow:0 18px 55px rgba(17,47,34,.12);overflow:hidden;color:#222222}
    .gg-receipt-head{padding:36px 40px 30px;text-align:center;background:#FFFFFF;color:#222222;border-bottom:1px solid #eee9df}
    .gg-receipt-check{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;margin:0 auto 16px;background:#E6B938;color:#112F22;font-size:28px;font-weight:800}
    .gg-receipt h1{font-size:clamp(26px,5vw,36px);margin:0 0 8px;color:#112F22}.gg-receipt-head p{margin:0;color:#222222}
    .gg-receipt-ref{display:inline-block;margin-top:20px;padding:10px 18px;border:1px solid #E6B938;border-radius:10px;color:#112F22;background:#FAF8F3;font-weight:800;letter-spacing:.08em}
    .gg-receipt-body{padding:30px 40px 38px;color:#222222}.gg-receipt table{width:100%;border-collapse:collapse}.gg-receipt th,.gg-receipt td{text-align:left;padding:13px 8px;border-bottom:1px solid #eee9df;vertical-align:top}.gg-receipt th{width:38%;color:#444444;font-weight:600}.gg-receipt td{color:#222222;font-weight:650;overflow-wrap:anywhere}
    .gg-next{margin-top:26px;padding:20px 22px;border-left:4px solid #E6B938;border-radius:10px;background:#FAF8F3}.gg-next h2{margin:0 0 8px;font-size:19px}.gg-next p{margin:0;line-height:1.65;color:#46554b}.gg-next a{color:#112F22;font-weight:700;white-space:nowrap}
    .gg-home{display:inline-flex;justify-content:center;margin-top:24px;padding:13px 23px;border-radius:999px;background:#112F22;color:#fff;text-decoration:none;font-weight:700}.gg-home:hover{background:#1b4934}
    @media(max-width:600px){.gg-receipt-head{padding:30px 22px}.gg-receipt-body{padding:24px 20px 28px}.gg-receipt th{width:42%}}
  </style><section class="gg-receipt-wrap"><article class="gg-receipt" aria-labelledby="gg-receipt-title"><header class="gg-receipt-head"><div class="gg-receipt-check" aria-hidden="true">✓</div><h1 id="gg-receipt-title">${isQuote ? "Quote Request Received!" : "Booking Submitted!"}</h1><p>Thank you, ${escapeHtml(params.get("name") || "Customer")}. We have received your request and will contact you shortly.</p><div class="gg-receipt-ref">${escapeHtml(params.get("ref"))}</div></header><div class="gg-receipt-body"><table aria-label="Submitted request details"><tbody>${rows.map(([label, value]) => `<tr><th scope="row">${escapeHtml(label)}</th><td>${escapeHtml(value)}</td></tr>`).join("")}</tbody></table><aside class="gg-next"><h2>What happens next?</h2><p>Our team will review your details and contact you within 24 hours. If you need help sooner, call <a href="tel:+61485903551">+61 485 903 551</a> or email <a href="mailto:info@goldengrace.com.au">info@goldengrace.com.au</a>.</p></aside><a class="gg-home" href="/">Back to Home</a></div></article></section>`;
  document.title = `${isQuote ? "Quote Request Received" : "Booking Submitted"} | Golden Grace`;
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", renderBookingReceipt);
else renderBookingReceipt();
