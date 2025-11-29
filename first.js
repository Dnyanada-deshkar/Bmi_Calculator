// bmi.js

function calculateBMI() {
  const height = document.getElementById("height").value;
  const weight = document.getElementById("weight").value;
  const heightInMeters = height / 100;

  if (height > 0 && weight > 0) {
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);
    document.getElementById("result").innerText = "Your BMI is " + bmi;
  } else {
    document.getElementById("result").innerText = "Please enter valid values.";
  }
}

// Attach event listener to the button
document.querySelector("button").addEventListener("click", calculateBMI);