let currentUnit = "metric";

const cityInput = document.querySelector("#cityInput");
const searchBtn = document.querySelector("#searchBtn");
const cityName = document.querySelector("#cityName");
const temperature = document.querySelector("#temperature");
const description = document.querySelector("#description");
const weatherIcon = document.querySelector("#weatherIcon");
const locationBtn = document.querySelector("#locationBtn");
const forecastContainer = document.querySelector("#forecastContainer");
const loader = document.querySelector("#loader");

searchBtn.addEventListener("click", getWeather);
locationBtn.addEventListener("click", getLocationWeather);

cityInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    getWeather();
  }
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".search")) {
    document.querySelector("#suggestions").innerHTML = "";
  }
});

const unitToggle = document.querySelector("#unitToggle");

unitToggle.addEventListener("click", () => {
  currentUnit = currentUnit === "metric" ? "imperial" : "metric";

  getWeather();
});

async function getWeather() {
  try {
    loader.style.display = "block";

    const city = cityInput.value.trim();

    if (!city) {
      loader.style.display = "none";
      return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=${currentUnit}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    loader.style.display = "none";

    cityName.textContent = data.name;

    const unitSymbol = currentUnit === "metric" ? "°C" : "°F";
    temperature.textContent = data.main.temp + unitSymbol;

    description.textContent = data.weather[0].description;

    updateBackground(data.weather[0].description);

    const icon = data.weather[0].icon;

    weatherIcon.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    getForecast(city);

    localStorage.setItem("lastCity", city);
  } catch (error) {
    cityName.textContent = "❌ City not found";

    temperature.textContent = "";
    description.textContent = "Please try another city";

    weatherIcon.src = "";
    loader.style.display = "none";
    forecastContainer.innerHTML = "";
  }
}

function getLocationWeather() {
  navigator.geolocation.getCurrentPosition(showPosition);
}

async function showPosition(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;

  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

  const response = await fetch(url);

  const data = await response.json();

  loader.style.display = "none";

  cityName.textContent = data.name;

  temperature.textContent = data.main.temp + "°C";

  description.textContent = data.weather[0].description;

  updateBackground(data.weather[0].description);

  const icon = data.weather[0].icon;

  weatherIcon.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  getForecast(data.name);
}

async function getForecast(city) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

  const response = await fetch(url);

  const data = await response.json();

  forecastContainer.innerHTML = "";

  const dailyForecast = data.list.filter((item) =>
    item.dt_txt.includes("12:00:00"),
  );

  forecastContainer.innerHTML = "";

  dailyForecast.forEach((item) => {
    const date = new Date(item.dt_txt);

    const day = date.toLocaleDateString("en-US", { weekday: "short" });

    const icon = item.weather[0].icon;

    const temp = Math.round(item.main.temp);

    forecastContainer.innerHTML += `

<div class="forecast-card">

<p>${day}</p>

<img src="https://openweathermap.org/img/wn/${icon}.png">

<p>${temp}°C</p>

</div>

`;
  });
}
function updateBackground(weather) {
  const animation = document.querySelector("#weatherAnimation");

  animation.innerHTML = "";

  if (weather.includes("rain")) {
    for (let i = 0; i < 50; i++) {
      const drop = document.createElement("div");
      drop.classList.add("rain");

      drop.style.left = Math.random() * 100 + "vw";
      drop.style.animationDuration = Math.random() * 1 + 0.5 + "s";

      animation.appendChild(drop);
    }

    document.body.style.background = "#334155";
  } else if (weather.includes("snow")) {
    for (let i = 0; i < 30; i++) {
      const snow = document.createElement("div");
      snow.classList.add("snow");

      snow.style.left = Math.random() * 100 + "vw";

      animation.appendChild(snow);
    }

    document.body.style.background = "#94a3b8";
  } else if (weather.includes("clear")) {
    document.body.style.background = "#0ea5e9";
  }
}

const savedCity = localStorage.getItem("lastCity");

if (savedCity) {
  cityInput.value = savedCity;
  getWeather();
}

async function getCitySuggestions(query) {
  if (query.length < 2) {
    document.querySelector("#suggestions").innerHTML = "";
    return;
  }

  const url = `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${apiKey}`;

  const response = await fetch(url);

  const data = await response.json();

  showSuggestions(data);
}

function showSuggestions(cities) {
  const list = document.querySelector("#suggestions");

  list.innerHTML = "";

  cities.forEach((city) => {
    const li = document.createElement("li");

    const flag = getFlagEmoji(city.country);

    const state = city.state ? `, ${city.state}` : "";

    li.innerHTML = `
${flag} ${city.name}${state}, ${city.country}
`;

    li.addEventListener("click", () => {
      cityInput.value = city.name;

      list.innerHTML = "";

      getWeather();
    });

    list.appendChild(li);
  });
}

cityInput.addEventListener("input", () => {
  const value = cityInput.value;

  debouncedSearch(value);
});

function getFlagEmoji(countryCode) {
  return countryCode
    .toUpperCase()
    .replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt()));
}

function debounce(func, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

const debouncedSearch = debounce(getCitySuggestions, 400);
