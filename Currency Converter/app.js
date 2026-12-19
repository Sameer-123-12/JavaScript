
const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");

const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg")

for (let select of dropdowns) {
    for (let currCode in countryList) {
        let newOption = document.createElement("option");

        newOption.innerText = currCode;
        newOption.value = currCode;

        if (select.name === "from" && currCode === "USD") {
            newOption.selected = true;
        }
        else if (select.name === "to" && currCode === "PKR") {
            newOption.selected = true;
        }

        select.append(newOption);
    }

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];

    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;

    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};
const updateExchangeRate = async () => {
    let amount = document.querySelector(".amount input");
    let amtVal = Number(amount.value);

    if (amtVal === "" || amtVal < 1 || !Number.isFinite(amtVal)) {
        amtVal = 1;
        amount.value = "1";
    }

    let fromCode = fromCurr.value.toLowerCase();
    let toCode = toCurr.value.toLowerCase();

    const URL = `${BASE_URL}/${fromCode}.json`;

      try {
        let response = await fetch(URL);

        if (!response.ok) {
            throw new Error("Currency data not found!");
        }

        let data = await response.json();

        let rate = data[fromCode][toCode];

        let finalAmount = amtVal * rate;

        msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`;

    } catch (error) {
        console.log("Error:", error);
        msg.innerText = "Something went wrong!";
    }
}
btn.addEventListener("click",  (evt) => {
    evt.preventDefault();
    updateExchangeRate();
    
});
window.addEventListener("load", ()=> {
    updateExchangeRate();
})