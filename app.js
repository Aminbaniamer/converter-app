let inputAmount = document.getElementById("amount");
let formCrypto = document.querySelector(".form-crypto");
let formCurrency = document.querySelector(".form-currency");
let converterBtn = document.querySelector(".converter-btn");
let priceBox = document.querySelector(".price-box");

// Default: show 1 BTC in USD
window.addEventListener("DOMContentLoaded", () => {
  getData("bitcoin", "usd", 1);
});

// On button click, fetch conversion
converterBtn.addEventListener("click", () => {
  if (inputAmount == "") {
    return;
  }
  getData(formCrypto.value, formCurrency.value, inputAmount.value);
});

// Fetch crypto price
async function getData(crypto, currency, amount) {
  try {
    // If user selects Toman, first get price in USD (because CoinGecko doesn’t have Toman)
    // Otherwise, directly request the chosen currency
    let url =
      currency === "toman"
        ? `https://api.coingecko.com/api/v3/simple/price?ids=${crypto}&vs_currencies=usd`
        : `https://api.coingecko.com/api/v3/simple/price?ids=${crypto}&vs_currencies=${currency}`;

    const response = await fetch(url);
    const data = await response.json();

    if (currency === "toman") {
      // Step 1: Get crypto price in USD
      let usdPrice = data[crypto].usd;

      // Step 2: Fetch USD → Toman exchange rate
      let usdToToman = await exchangeToman();

      // Step 3: Multiply to get final price in Toman
      let total = usdPrice * usdToToman;

      // Show result (rounded & formatted)
      priceBox.textContent = `${amount} ${crypto} = ${Math.round(
        total
      ).toLocaleString()} ${currency}`;
    } else {
      // If currency is not Toman, use direct price
      let price = data[crypto][currency];
      let total = amount * price;

      // Show result (rounded & formatted)
      priceBox.textContent = `${amount} ${crypto} = ${Math.round(
        total
      ).toLocaleString()} ${currency}`;
    }
  } catch (error) {
    console.error(error);
    priceBox.textContent = "Error fetching data. Try again later.";
  }
}

// Fetch USD → Toman rate
async function exchangeToman() {
  try {
    const res = await fetch(
      "https://BrsApi.ir/Api/Market/Gold_Currency.php?key=BBRFanExUtHfCpPSP4r4xI9Rc5YIFysc"
    );
    const data = await res.json();
    return data.currency[0].price;
  } catch (error) {
    console.error(error);
    priceBox.textContent = "Error fetching toman price data. Try again later.";
  }
}
