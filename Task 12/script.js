// Constants
const API_URL = "https://api.exchangerate-api.com/v4/latest/";
const convertBtn = document.getElementById("convert-btn");
const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const resultText = document.getElementById("result-text");
const rateText = document.getElementById("rate-text");

// Function to fetch exchange rates and update DOM
async function convertCurrency() {
    const amount = amountInput.value;
    const from = fromCurrency.value;
    const to = toCurrency.value;

    // Validation
    if (amount === "" || amount < 0) {
        alert("Please enter a valid amount");
        return;
    }

    // Visual Feedback: Loading
    resultText.innerText = "Getting exchange rate...";
    rateText.innerText = "";

    try {
        // API Integration: Fetch Data
        // We fetch the base currency data (e.g., USD data)
        const response = await fetch(`${API_URL}${from}`);
        const data = await response.json();

        // JSON Parsing: Get the specific rate
        const rate = data.rates[to];

        // Calculation
        const convertedAmount = (amount * rate).toFixed(2);

        // Display Result
        resultText.innerText = `${amount} ${from} = ${convertedAmount} ${to}`;
        rateText.innerText = `1 ${from} = ${rate} ${to}`;

    } catch (error) {
        // Error Handling
        resultText.innerText = "Error fetching data.";
        rateText.innerText = "Please check your internet connection.";
        console.error("Error:", error);
    }
}

// Event Listeners
convertBtn.addEventListener("click", convertCurrency);

// Optional: Allow pressing 'Enter' key to trigger conversion
amountInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        convertCurrency();
    }
});

// Run conversion once on load to show initial state
window.addEventListener("load", convertCurrency);