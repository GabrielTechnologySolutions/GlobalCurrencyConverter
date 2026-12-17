const fromCurrency = document.getElementById('fromCurrency');
const toCurrency = document.getElementById('toCurrency');
const amount = document.getElementById('amount');
const convertBtn = document.getElementById('convertBtn');
const result = document.getElementById('result');

let ratesData = {}; // vai armazenar todas as taxas

// Função para carregar moedas
async function loadCurrencies() {
    try {
        const res = await fetch('https://open.er-api.com/v6/latest/USD');
        const data = await res.json();

        if (!data.rates) throw new Error("Failed to load rates");

        ratesData = data.rates; // salva todas as taxas

        // Limpa selects
        fromCurrency.innerHTML = '';
        toCurrency.innerHTML = '';

        // Popular selects com as moedas retornadas
        for (let code in ratesData) {
            const optionFrom = document.createElement('option');
            optionFrom.value = code;
            optionFrom.text = code;
            fromCurrency.add(optionFrom);

            const optionTo = document.createElement('option');
            optionTo.value = code;
            optionTo.text = code;
            toCurrency.add(optionTo);
        }

        // Definir padrões
        fromCurrency.value = "USD";
        toCurrency.value = "BRL";

    } catch (error) {
        console.error("Error loading currencies:", error);
        fromCurrency.innerHTML = `<option value="">Error loading</option>`;
        toCurrency.innerHTML = `<option value="">Error loading</option>`;
        result.innerText = "Failed to load currencies. Check your internet connection.";
    }
}

// Função de conversão
function convertCurrency() {
    const from = fromCurrency.value;
    const to = toCurrency.value;
    const value = parseFloat(amount.value);

    if (isNaN(value) || value <= 0) {
        result.innerText = "Please enter a valid amount!";
        return;
    }

    // Converter usando USD como base
    let fromRate = ratesData[from];
    let toRate = ratesData[to];

    if (!fromRate || !toRate) {
        result.innerText = "Conversion not available for selected currency.";
        return;
    }

    const converted = (value / fromRate) * toRate;
    result.innerText = `${value} ${from} = ${converted.toFixed(2)} ${to}`;
}

convertBtn.addEventListener('click', convertCurrency);

// Carregar moedas ao iniciar
window.addEventListener('DOMContentLoaded', loadCurrencies);