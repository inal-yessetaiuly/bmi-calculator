# Assignment 1: BMI Calculator

**Student:** Yessetaiuly Inal  
**Group:** SE-2508  
**Course:** WEB Technologies 2 (Back End)

## Objective

Build a Node.js and Express application that receives weight and height through an HTML form, calculates BMI on the server, and displays the result and its category. The application also validates input and displays clear error messages.

## Technologies

- Node.js and npm
- Express 5
- HTML and CSS
- CommonJS modules

## Running the project

Install Node.js and npm, open a terminal in the project folder, and run:

```bash
npm install
node app.js
```

Open [http://localhost:3000](http://localhost:3000) in a browser. To stop the server, press Control + C in its terminal. After editing `app.js`, save the file and restart the server.

## Project files

| File or folder | Purpose |
| --- | --- |
| `app.js` | Server setup, routes, validation, BMI calculation, and HTML responses |
| `public/style.css` | Styling for the form, results, categories, and error pages |
| `package.json` | Project information and dependencies |
| `package-lock.json` | Resolved dependency versions |
| `.gitignore` | Excludes `node_modules`, macOS metadata, and log files |
| `screenshots/` | Screenshots documenting the implementation |
| `README.md` | Project report and running instructions |

## Step 1: Project setup

The project was initialized with `npm init -y`, and Express was installed with `npm install express`. npm created the project metadata and installed the dependencies.

![Project initialization and Express installation](screenshots/01-setup.png)

## Step 2: Express server and middleware

The server listens on port `3000`. `express.urlencoded({ extended: true })` parses form submissions into `req.body`. Static files are served from the `public` folder using an absolute path built with the Node.js `path` module.

| Request | Response |
| --- | --- |
| `GET /` | HTML form |
| `POST /calculate-bmi` | BMI result or an input error |
| `GET /style.css` | Stylesheet served by the static middleware |

![Express configuration and server startup](screenshots/02-server.png)

## Step 3: HTML form

The form has labelled number inputs named `weight` and `height`. Weight is entered in kilograms and height in metres. The `required` attribute checks for empty fields in the browser, and `step="any"` allows decimal values. The form submits a POST request to `/calculate-bmi`.

The layout uses full-width inputs and a card with a maximum width of 420 pixels. A viewport meta tag and flexible widths support narrow screens.

![BMI input form](screenshots/03-form.png)

## Step 4: BMI calculation and result

The server converts the submitted strings to numbers and uses:

```text
BMI = weight_kg / (height_m * height_m)
```

For example, `70 / (1.75 * 1.75) = 22.857142...`, displayed as **22.86**. `toFixed(2)` formats the displayed value; category selection uses the original calculated number.

| Category | Implemented range | Result colour |
| --- | --- | --- |
| Underweight | `BMI < 18.5` | Blue |
| Normal weight | `18.5 <= BMI < 25` | Green |
| Overweight | `25 <= BMI < 30` | Yellow |
| Obese | `BMI >= 30` | Red |

The supplied assignment ranges leave gaps from 24.9 to 25 and from 29.9 to 30. This implementation uses the continuous ranges above so that each valid result has a category.

The result page displays the submitted values, the formatted BMI, and the category. Its `data-category` attribute selects the category colours in CSS. The return link opens the form for another calculation.

![BMI result and category styling](screenshots/04-result.png)

## Step 5: Server-side validation and error pages

Both submitted values must be strings that convert to finite numbers strictly greater than zero. The server rejects missing or empty values, zero, negative values, non-numeric text, and infinity. It also checks that the calculated BMI is finite and positive.

Invalid requests return HTTP `400`. The reusable `renderErrorPage(title, message)` function creates a complete HTML document with the stylesheet, an error card, and a return link.

![Styled validation error](screenshots/05-validation.png)

## HTTP verification

Requests were checked against the running local server. The form and stylesheet returned HTTP `200`. The calculation requests below also returned HTTP `200` with the expected categories. All four calculations use `height = 1.75`, so the divisor is `1.75 * 1.75 = 3.0625`.

| Weight, kg | Height, m | Displayed BMI | Category |
| --- | --- | --- | --- |
| 50 | 1.75 | 16.33 | Underweight |
| 70 | 1.75 | 22.86 | Normal weight |
| 85 | 1.75 | 27.76 | Overweight |
| 100 | 1.75 | 32.65 | Obese |

Separate requests with zero weight, negative weight, zero height, missing height, empty weight, non-numeric weight, and infinite weight each returned HTTP `400` and the styled `Invalid input` page.

## Work process and reflection

The application was built in stages: project setup, a basic server, form submission, calculation and validation, then CSS and error-page styling. During development, duplicated and missing route brackets caused syntax errors. Checking the file structure and restarting the server after changes helped resolve these issues.

The completed project demonstrates how an HTML form sends a request, how Express reads and validates its body, and how the server builds a response. Keeping CSS in a separate file and reusing the error-page function made the code easier to maintain.
