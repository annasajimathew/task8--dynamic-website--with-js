const calculateBMI = () => { 
  const weight = document.getElementById('weightInput').value;
  const height = document.getElementById('heightInput').value;

  const result = document.getElementById('resultOutput');
  const message = document.getElementById('messageOutput');

  // Check for empty inputs
  if (weight === "" || height === "") {
    alert("Please enter both fields!");
  } else {
    const heightInMeters = height / 100;
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);

    result.innerHTML = `Your BMI is ${bmi}`;
    result.style.color = "white"; // BMI result in white

    if (bmi < 18.5) {
      message.innerHTML = "You are Underweight";
      message.style.color = "orange";
    } else if (bmi >= 18.5 && bmi <= 24.9) {
      message.innerHTML = "You are Healthy";
      message.style.color = "blue";
    } else if (bmi >= 25 && bmi <= 29.9) {
      message.innerHTML = "You are Overweight";
      message.style.color = "darkorange";
    } else {
      message.innerHTML = "You are Obese";
      message.style.color = "red";
    }
  }
};

// Attach event listener
document.getElementById('calculateBtn').addEventListener('click', calculateBMI);
