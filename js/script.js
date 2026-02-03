const API_KEY = "ceff83cce48d63f1e4b26a35e1749bd5";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const extra = document.getElementById("extra");
const error = document.getElementById("error");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {
  const city = cityInput.value.trim();

  if (!city) {
    showError("Please enter a city name");
    return;
  }

  error.textContent = "";
  weatherResult.classList.add("hidden");

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    showWeather(data);
  } catch (err) {
    showError(err.message);
  }
}

function showWeather(data) {
  cityName.textContent = data.name;
  temperature.textContent = `🌡 Temperature: ${data.main.temp} °C`;
  condition.textContent = `🌥 Condition: ${data.weather[0].description}`;
  extra.textContent = `💧 Humidity: ${data.main.humidity}% | 💨 Wind: ${data.wind.speed} m/s`;

  const iconCode = data.weather[0].icon;
  document.getElementById("icon").src =
    `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  weatherResult.classList.remove("hidden");
}


function showError(msg) {
  error.textContent = msg;
}

cityInput.addEventListener("keypress", e => {
  if (e.key === "Enter") getWeather();
});
