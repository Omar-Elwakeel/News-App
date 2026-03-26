document.addEventListener("DOMContentLoaded", () => {

  const API_KEY = "66e16c9a1f491227b3deb565";
  const BASE_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/USD`;

  let rates = {};

  const amountInput = document.getElementById("amount");
  const fromSelect = document.getElementById("fromCurrency");
  const toSelect = document.getElementById("toCurrency");
  const resultBox = document.getElementById("result");
  const ratesContainer = document.getElementById("rates-container");
  const convertBtn = document.getElementById("convertBtn");

  async function fetchRates() {
    try {
      const res = await fetch(BASE_URL);
      const data = await res.json();

      if (data.result !== "success") {
        console.error("API Error");
        return;
      }

      rates = data.conversion_rates;

      fillSelects();
      showRates();

    } catch (err) {
      console.error("Fetch error:", err);
    }
  }

  function fillSelects() {
    fromSelect.innerHTML = "";
    toSelect.innerHTML = "";

    Object.keys(rates).forEach(currency => {
      const opt1 = document.createElement("option");
      opt1.value = currency;
      opt1.textContent = currency;

      const opt2 = opt1.cloneNode(true);

      fromSelect.appendChild(opt1);
      toSelect.appendChild(opt2);
    });

    fromSelect.value = "USD";
    toSelect.value = "EGP";
  }

  function showRates() {
    ratesContainer.innerHTML = "";

    ["EGP", "SAR", "EUR"].forEach(cur => {
      if (!rates[cur]) return;

      ratesContainer.innerHTML += `
        <div class="flex items-center justify-between p-3 rounded-lg bg-surface-container-high">
          <div class="flex items-center gap-3">
            <span class="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold">
              ${cur}
            </span>
            <span class="font-medium text-sm">USD / ${cur}</span>
          </div>
          <div class="text-right">
            <p class="text-sm font-bold">${rates[cur].toFixed(2)}</p>
          </div>
        </div>
      `;
    });
  }

  function convert() {
    const amount = parseFloat(amountInput.value);

    if (!amount || amount <= 0) {
      resultBox.innerText = "Enter valid amount";
      return;
    }

    const from = fromSelect.value;
    const to = toSelect.value;

    const result = (amount / rates[from]) * rates[to];

    resultBox.innerText = `${amount} ${from} = ${result.toFixed(2)} ${to}`;
  }

  convertBtn.addEventListener("click", convert);

  fetchRates();

});