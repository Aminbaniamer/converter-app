# Crypto Converter

A simple **crypto-to-fiat currency converter** built with **HTML, CSS, JavaScript, and Bootstrap**.  
It uses the [CoinGecko API](https://www.coingecko.com/en/api) to fetch live crypto prices, and an extra API to convert **USD → Iranian Toman**.

---

## 🚀 Features

- Convert major cryptocurrencies:
  - Bitcoin (BTC)
  - Ethereum (ETH)
  - Dogecoin (DOGE)
  - Litecoin (LTC)
  - Cardano (ADA)
- Convert to multiple fiat currencies:
  - USD, EUR, GBP, JPY, AUD
  - Toman (via custom API)
- Clean **Bootstrap UI**
- Shows result in a **styled box**
- Numbers are **rounded & formatted** with commas

---

## Screenshots

![App Screenshot](./assets//images/converter.PNG)

---

## Live Demo

🚀 **[Click here to try the app](https://aminbaniamer.github.io/converter-app/)**

## 🛠️ Technologies

- **HTML5**
- **Bootstrap 5**
- **Vanilla JavaScript (ES6+)**
- **CoinGecko API**
- **BRS API** (for USD → Toman conversion)

---

## APIs Used

CoinGecko
Example request:

https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd

BRS API (for toman)
Example request:
https://brsapi.ir/free-api-gold-currency-webservice/

https://BrsApi.ir/Api/Market/Gold_Currency.php?key=YOUR_API_KEY
