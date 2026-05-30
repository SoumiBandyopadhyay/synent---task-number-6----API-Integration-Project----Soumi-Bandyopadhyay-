const API_KEY = "4389212f592b7ac8809fc422842fef09";

const cityText = document.getElementById("city");
const tempText = document.getElementById("temp");
const descText = document.getElementById("desc");
const humidityText = document.getElementById("humidity");
const statusText = document.getElementById("status");

async function getWeather() {
  const city = document.getElementById("cityInput").value;

  if (!city) {
    statusText.textContent = "⚠️ Please enter city name";
    return;
  }

  try {
    statusText.textContent = "Loading... ⏳";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const res = await fetch(url);

    if (!res.ok) {
      throw new Error("City not found");
    }

    const data = await res.json();

    cityText.textContent = data.name;
    tempText.textContent = `🌡 Temperature: ${data.main.temp} °C`;
    descText.textContent = `🌥 Weather: ${data.weather[0].description}`;
    humidityText.textContent = `💧 Humidity: ${data.main.humidity}%`;

    statusText.textContent = "";
  }
  catch (error) {
    statusText.textContent = "❌ Error: City not found";
    cityText.textContent = "--";
    tempText.textContent = "🌡 Temperature: --";
    descText.textContent = "🌥 Weather: --";
    humidityText.textContent = "💧 Humidity: --";
  }
}