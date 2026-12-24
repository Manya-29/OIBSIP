// Get HTML elements
const temperatureInput = document.getElementById("temperature");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertBtn = document.getElementById("convertBtn");
const resetBtn = document.getElementById("resetBtn");
const result = document.getElementById("result");
const swapBtn = document.getElementById("swapBtn");

function convertTemperature() {

    const temperature = parseFloat(temperatureInput.value);

    const from = fromUnit.value;
    const to = toUnit.value;
        // Validate absolute zero
    if (
        (from === "Celsius" && temperature < -273.15) ||
        (from === "Fahrenheit" && temperature < -459.67) ||
        (from === "Kelvin" && temperature < 0)
    ) {
        result.textContent = "Temperature cannot be below absolute zero.";
        return;
    }

    if (temperatureInput.value.trim() === "" || !Number.isFinite(temperature)) {
        result.textContent = "Please enter a valid temperature.";
        return;
    }

    let celsius;

    // Convert input to Celsius first
    if (from === "Celsius") {
        celsius = temperature;
    } 
    else if (from === "Fahrenheit") {
        celsius = (temperature - 32) * 5 / 9;
    } 
    else {
        celsius = temperature - 273.15;
    }

    // Convert Celsius to the selected unit
    let convertedTemperature;

    if (to === "Celsius") {
        convertedTemperature = celsius;
    } 
    else if (to === "Fahrenheit") {
        convertedTemperature = (celsius * 9 / 5) + 32;
    } 
    else {
        convertedTemperature = celsius + 273.15;
    }

    result.textContent = `${convertedTemperature.toFixed(2)} °${to === "Kelvin" ? "K" : to === "Celsius" ? "C" : "F"}`;
}
convertBtn.addEventListener("click", convertTemperature);

// Reset the converter
function resetConverter() {
    temperatureInput.value = "";
    fromUnit.value = "Celsius";
    toUnit.value = "Fahrenheit";

    result.textContent = "Your converted temperature will appear here.";
}

// Reset button event
resetBtn.addEventListener("click", resetConverter);

// Swap selected units
function swapUnits() {
    const previousFrom = fromUnit.value;

    fromUnit.value = toUnit.value;
    toUnit.value = previousFrom;

    if (temperatureInput.value.trim() !== "") {
        convertTemperature();
    } else {
        result.textContent = "Units swapped. Enter a temperature to convert.";
    }
}

swapBtn.addEventListener("click", swapUnits);