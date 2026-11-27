// Get the elements we need from the page
const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");
const errorText = document.getElementById("error");
const resultBox = document.getElementById("result");
const bmiValue = document.getElementById("bmi-value");
const categoryText = document.getElementById("category");

// Function that runs when Calculate is clicked
function calculateBMI() {
  const weight = parseFloat(weightInput.value);
  const heightCm = parseFloat(heightInput.value);

  // Form validation
  if (isNaN(weight) || isNaN(heightCm)) {
    showError("Please fill in both weight and height.");
    return;
  }
  if (weight <= 0 || heightCm <= 0) {
    showError("Values must be greater than zero.");
    return;
  }
  if (weight > 500 || heightCm > 300) {
    showError("Please enter realistic values.");
    return;
  }

  errorText.textContent = "";

  // BMI = weight (kg) / height (m) squared
  const heightM = heightCm / 100;
  const bmi = weight / (heightM * heightM);

  // Decide the category
  let category;
  let colorClass;

  if (bmi < 18.5) {
    category = "Underweight";
    colorClass = "underweight";
  } else if (bmi < 25) {
    category = "Normal";
    colorClass = "normal";
  } else if (bmi < 30) {
    category = "Overweight";
    colorClass = "overweight";
  } else {
    category = "Obese";
    colorClass = "obese";
  }

  // Show the result (DOM manipulation)
  bmiValue.textContent = bmi.toFixed(1);
  categoryText.textContent = category;
  categoryText.className = colorClass;
  resultBox.classList.remove("hidden");
}

function showError(message) {
  errorText.textContent = message;
  resultBox.classList.add("hidden");
}

function resetForm() {
  weightInput.value = "";
  heightInput.value = "";
  errorText.textContent = "";
  resultBox.classList.add("hidden");
}

// Button click events
document.getElementById("calculate").addEventListener("click", calculateBMI);
document.getElementById("reset").addEventListener("click", resetForm);
