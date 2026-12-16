const toggleButtons = document.querySelectorAll(".toggle-btn");
const priceAmounts = document.querySelectorAll(".price-amount");
const priceUnits = document.querySelectorAll(".price-unit");
const billingNotes = document.querySelectorAll(".billing-note");
const ctaButtons = document.querySelectorAll(".cta-btn");
const selectionStatus = document.getElementById("selection-status");

let currentPeriod = "monthly";

/**
 * Updates all pricing cards and toggle button states for the chosen billing period.
 * @param {"monthly" | "yearly"} period
 */
function setBillingPeriod(period) {
  currentPeriod = period;

  priceAmounts.forEach((el) => {
    el.textContent = el.dataset[period];
  });

  priceUnits.forEach((el) => {
    el.textContent = el.dataset[period];
  });

  billingNotes.forEach((el) => {
    el.textContent = el.dataset[period];
  });

  toggleButtons.forEach((button) => {
    const isSelected = button.dataset.period === period;
    button.setAttribute("aria-pressed", String(isSelected));
    button.classList.toggle("active", isSelected);
  });

  if (selectionStatus && selectionStatus.textContent) {
    selectionStatus.textContent = "";
  }
}

toggleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const { period } = button.dataset;
    if (period && period !== currentPeriod) {
      setBillingPeriod(period);
    }
  });
});

ctaButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".card");
    const planName = button.dataset.plan;
    const price = card?.querySelector(".price-amount")?.textContent ?? "";
    const unit = card?.querySelector(".price-unit")?.textContent ?? "";
    const periodLabel = currentPeriod === "monthly" ? "Monthly" : "Yearly";

    if (selectionStatus && planName) {
      selectionStatus.textContent = `Selected ${planName} (${periodLabel} — $${price} ${unit}).`;
    }
  });
});

setBillingPeriod("monthly");
