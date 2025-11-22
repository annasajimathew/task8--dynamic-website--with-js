const calculateBMI = () => {
  const weight = weightInput.value;
  const height = heightInput.value;

  const result = resultOutput;
  const message = messageOutput;

  // check for empty inputs
 if (weight === "" || height === "") {
  alert("Please enter both fields!");
} else {
  const heightInMeters = height / 100;
  const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);

  result.innerHTML = `Your BMI is ${bmi}`;

  if (bmi < 18.5) {
    message.innerHTML = "You are Underweight";
    message.style.color = "orange";
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    message.innerHTML = "You are Healthy";
    message.style.color = "green";
  } else if (bmi >= 25 && bmi <= 29.9) {
    message.innerHTML = "You are Overweight";
    message.style.color = "darkorange";
  } else {
    message.innerHTML = "You are Obese";
    message.style.color = "red";
  }
}

}

//The user enters height in centimeters (like 170 cm).
//The BMI formula requires height in meters.
//1 meter = 100 centimeters
//So we divide by 100 to convert it.
    //👉 Example:
    //If height = 170
    //then heightInMeters = 170 / 100 = 1.7
    //So now heightInMeters stores 1.7

// const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);
    // std formula : BMI = weight / (height × height)

    // .toFixed(2) → rounds the result to 2 decimal places,
    // so instead of 22.4859375, it becomes 22.49