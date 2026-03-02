# Weather App – Node.js Task 3

> ⚠️ This project is for **training purposes only** and is not intended for commercial use.

---

## Overview

**Weather App** is a training project demonstrating how to use **Node.js**, **Express**, and **Handlebars (HBS)** to display weather information for a given country.  
Users can enter a country name and get:

- 🌐 Latitude & Longitude
- ⛅ Temperature

---

## Demo Video

A short demo video showing how the app works is included in the project repository.

---

## Technologies Used

- Node.js
- Express.js
- Handlebars (HBS)
- WeatherAPI
- MapTiler Geocoding API
- HTML / CSS / JavaScript

---

## Project Structure

```
project-root/
│
├── public/           # Static files (CSS, JS, images)
├── src/
│   ├── app.js        # Express server
│   └── data/         # Geocode & forecast modules
│
├── videos/           #  Demo video showing how the app works
│
├── views/            # HBS templates
├── .env              # API keys (not committed)
├── .gitignore
└── README.md
```

---

## Run the Project Locally

Follow these steps to run the Weather App on your machine.

### 1️⃣ Install dependencies

```bash
npm install
```

### 2️⃣ Create a `.env` file

Create a file named `.env` in the project root and add your API keys:

```
MAPTILER_KEY=your_maptiler_key
WEATHER_API_KEY=your_weatherapi_key
```

### 3️⃣ Start the server with Nodemon

```bash
nodemon src/app.js -e js,hbs
```

### 4️⃣ Open in your browser

```
http://localhost:3002
```

---

✅ The server will automatically restart when you edit `.js` or `.hbs` files.

---

## Notes

- This project was created for learning and practice purposes.
- API keys are not included for security reasons.
- You only need to add your own API keys in `.env` to run the project.

---

## Author

Dina
