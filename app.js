const BASE_URL = "https://open.er-api.com/v6/latest";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button")
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
for (let select of dropdowns) {
    for (let currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;

        if (select.name === "from" && currCode === "USD") {
            newOption.selected = true;
        } else if (select.name === "to" && currCode === "INR") {
            newOption.selected = true;
        }

        select.appendChild(newOption);
    }

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

const updateFlag = (element) => {
    const selectedCurrency = element.value;
    const countryCode = countryList[selectedCurrency];
    const img = element.parentElement.querySelector("img");

    if (img && countryCode) {
        img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
    }
};

dropdowns.forEach((select) => updateFlag(select));

btn.addEventListener("click", async (evt) => {
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtVal = Number(amount.value);
    if (!amtVal || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }

    const msg = document.querySelector(".msg");
    const from = fromCurr.value;
    const to = toCurr.value;

    try {
        const response = await fetch(`${BASE_URL}/${from}`);
        const data = await response.json();
        const rate = data?.rates?.[to];

        if (msg && rate) {
            msg.innerText = `${amtVal} ${from} = ${(amtVal * rate).toFixed(2)} ${to}`;
        } else if (msg) {
            msg.innerText = "Unable to fetch exchange rate";
        }
    } catch (error) {
        if (msg) {
            msg.innerText = "Unable to fetch exchange rate";
        }
    }
});