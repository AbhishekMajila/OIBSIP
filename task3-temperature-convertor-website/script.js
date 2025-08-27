function convertTemperature(value, unit) {
  let celsius;

  switch (unit) {
    case "celsius":
      celsius = value;
      break;
    case "fahrenheit":
      celsius = (value - 32) * 5 / 9;
      break;
    case "kelvin":
      celsius = value - 273.15;
      break;
  }

  return {
    celsius: +(celsius.toFixed(2)),
    fahrenheit: +(((celsius * 9) / 5 + 32).toFixed(2)),
    kelvin: +((celsius + 273.15).toFixed(2))
  };
}

 
const convertBtn = document.getElementById("convertBtn");
const errorBox = document.getElementById("error");
const resultsBox = document.getElementById("results");
const inputInfo = document.getElementById("inputInfo");

const celsiusResult = document.getElementById("celsiusResult");
const fahrenheitResult = document.getElementById("fahrenheitResult");
const kelvinResult = document.getElementById("kelvinResult");


convertBtn.addEventListener("click", () => {
  const input = document.getElementById("temperature").value.trim();
  const unit = document.getElementById("unit").value;


  errorBox.classList.add("hidden");
  resultsBox.classList.add("hidden");

  if (!input) {
    showError("Please enter a temperature value.");
    return;
  }

  const num = parseFloat(input);
  if (isNaN(num)) {
    showError("Please enter a valid number.");
    return;
  }

  // Absolute zero validation
  if ((unit === "kelvin" && num < 0) ||
      (unit === "celsius" && num < -273.15) ||
      (unit === "fahrenheit" && num < -459.67)) {
    showError("Temperature cannot go below absolute zero!");
    return;
  }

  const result = convertTemperature(num, unit);

  celsiusResult.textContent = result.celsius + "°C";
  fahrenheitResult.textContent = result.fahrenheit + "°F";
  kelvinResult.textContent = result.kelvin + "K";

  
  inputInfo.textContent = `Input: ${num} (${unit.charAt(0).toUpperCase() + unit.slice(1)})`;

  resultsBox.classList.remove("hidden");
});


function showError(message) {
  errorBox.textContent = message;
  errorBox.classList.remove("hidden");
}

//Dark Mode Toggle 
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  themeToggle.textContent = "☀";
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  if (body.classList.contains("dark")) {
    themeToggle.textContent = "☀";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
});
