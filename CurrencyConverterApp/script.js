const apiURL = "https://api.exchangerate-api.com/v4/latest/USD";

const fromCurrency = document.getElementById("from");
const toCurrency = document.getElementById("to");
const amount = document.getElementById("amount");
const result = document.getElementById("result");
const convertBtn = document.getElementById("convert-btn");

fetch(apiURL)
    .then(res => res.json())
    .then(data => {
        const currencies = Object.keys(data.rates);

        currencies.forEach(curr => {
            fromCurrency.innerHTML += `<option value="${curr}">${curr}</option>`;
            toCurrency.innerHTML += `<option value="${curr}">${curr}</option>`;
        });

        fromCurrency.value = "USD";
        toCurrency.value = "INR";

        convertBtn.addEventListener("click", () => {
            let amt = amount.value;
            if (amt === "" || amt <= 0) {
                result.innerText = "Enter valid amount!";
                return;
            }

            let usdToFrom = data.rates[fromCurrency.value];
            let usdToTo = data.rates[toCurrency.value];

            let finalAmount = (usdToTo / usdToFrom) * amt;

            result.innerText = `${amt} ${fromCurrency.value} = ${finalAmount.toFixed(2)} ${toCurrency.value}`;
        });
    });
