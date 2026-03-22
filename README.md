# WeatherApp

A responsive weather application built with HTML, CSS, and vanilla JavaScript. It lets users search for a city, view the current weather, check a 5-day forecast, switch temperature units, and use their current location for quick lookup.

## Features

- Current weather by city name
- 5-day forecast preview
- Temperature unit toggle between Celsius and Fahrenheit
- Geolocation-based weather lookup
- City autocomplete suggestions
- Dynamic visual effects based on weather conditions
- Last searched city saved in local storage

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- OpenWeather API

## Getting Started

### 1. Clone the project

```bash
git clone https://github.com/<your-username>/WeatherApp.git
cd WeatherApp
```

### 2. Create your API config

Copy [`config.example.js`](./config.example.js) to `config.js` and replace the placeholder value with your own OpenWeather API key.

```js
const apiKey = "your_openweather_api_key";
```

### 3. Run the app

Open `index.html` in your browser.

## Project Structure

```text
WeatherApp/
|- index.html
|- style.css
|- script.js
|- config.example.js
|- .gitignore
```

## Notes

- `config.js` and `.env` are excluded from version control to avoid publishing secrets.
- This is a front-end only project, so no package installation is required.

## Future Improvements

- Better error handling for API and geolocation failures
- Loader and empty-state refinements
- Accessibility improvements
- Deploy to GitHub Pages or Netlify

## License

This project is available for personal and educational use.
