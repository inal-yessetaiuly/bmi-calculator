const express = require("express");
const path = require("node:path");


const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

function renderErrorPage(title, message) {
  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>${title} | BMI Calculator</title>
        <link rel="stylesheet" href="/style.css">
      </head>
      <body>
        <h1>BMI Calculator</h1>

        <main class="result-card error-card">
          <h2>${title}</h2>
          <p class="error-message">${message}</p>
          <a class="back-link" href="/">Try again</a>
        </main>
      </body>
    </html>
  `;
}

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>BMI Calculator</title>
        <link rel="stylesheet" href="/style.css">
      </head>
      <body>
        <h1>BMI Calculator</h1>

        <form action="/calculate-bmi" method="POST">
          <label for="weight">Weight (kg):</label>
          <input
            id="weight"
            name="weight"
            type="number"
            step="any"
            required
          >


          <label for="height">Height (m):</label>
          <input
            id="height"
            name="height"
            type="number"
            step="any"
            required
          >

          <br><br>

          <button type="submit">Calculate BMI</button>
        </form>
      </body>
    </html>
  `);
});

app.post("/calculate-bmi", (req, res) => {
  const weightInput = req.body?.weight;
  const heightInput = req.body?.height;

  const weight = Number(weightInput);
  const height = Number(heightInput);

  const validInput =
    typeof weightInput === "string" &&
    typeof heightInput === "string" &&
    Number.isFinite(weight) &&
    Number.isFinite(height) &&
    weight > 0 &&
    height > 0;

  if (!validInput) {
    return res.status(400).send(
      renderErrorPage(
        "Invalid input",
        "Weight (kg) and height (m) must be positive, finite numbers."
      )
    );
  }

  const bmi = weight / (height * height);

  if (!Number.isFinite(bmi) || bmi <= 0) {
    return res.status(400).send(
      renderErrorPage(
        "Invalid result",
        "These values are outside the supported calculation range."
      )
    );
  }

  let category;

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal weight";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

 res.send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>BMI Result</title>
        <link rel="stylesheet" href="/style.css">
      </head>
      <body>
        <h1>Your BMI result</h1>

        <main class="result-card">
          <p>Weight: ${weight} kg</p>
          <p>Height: ${height} m</p>

          <h2 class="bmi-value">BMI: ${bmi.toFixed(2)}</h2>

          <p class="category" data-category="${category}">
            ${category}
          </p>

          <a class="back-link" href="/">Calculate again</a>
        </main>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});