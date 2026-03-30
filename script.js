function BMI() {
  let height = document.getElementById("h").value;
  let weight = document.getElementById("w").value;

  // convert to numbers
  height = parseFloat(height);
  weight = parseFloat(weight);

  // check if empty
  if (!height || !weight) {
    document.getElementById("result").innerHTML = "Please enter valid height and weight";
    return;
  }

  // if height is in cm → convert to meters
  if (height > 3) {
    height = height / 100;
  }

  // BMI formula
  let bmi = weight / (height * height);
  let bmio = bmi.toFixed(2);

  // category
  let message = "";

  if (bmi < 18.5) {
    message = "Underweight";
  } else if (bmi < 24.9) {
    message = "Normal weight";
  } else if (bmi < 29.9) {
    message = "Overweight";
  } else {
    message = "Obese";
  }

  // output
  document.getElementById("result").innerHTML =
    "Your BMI is " + bmio + " (" + message + ")";
}