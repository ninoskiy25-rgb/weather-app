const apiKey = "4fd5496213f7efcac6932babc8cbfcfa";

const cities = [
  "London",
  "New York",
  "Tokyo",
  "Paris",
  "Dubai",
  "Harare",
  "Bulawayo",
  "Gweru",
  "Mutare",
  "Masvingo"
];

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const result = document.getElementById("result");
const weatherContainer = document.getElementById("weatherContainer");

// Fetch weather
async function fetchWeather(city) {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
  );

  if (!response.ok) throw new Error("City not found");

  return await response.json();
}

// 🔍 Search
searchBtn.addEventListener("click", async () => {
  const city = cityInput.value.trim();

  if (!city) {
    result.innerHTML = "Enter a city name.";
    return;
  }

  try {
    const data = await fetchWeather(city);

    result.innerHTML = `
      <h2>${data.name}</h2>
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
      <h1>${data.main.temp}°C</h1>
      <p>${data.weather[0].description}</p>
    `;
  } catch (error) {
    result.innerHTML = error.message;
  }
});

// 🌍 Dashboard
async function loadWeather() {
  for (let city of cities) {
    try {
      const data = await fetchWeather(city);

      const card = document.createElement("div");
      card.classList.add("weather-card");

      card.innerHTML = `
        <h4>${data.name}</h4>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}.png">
        <p>${data.main.temp}°C</p>
      `;

      weatherContainer.appendChild(card);
    } catch (error) {
      console.log("Error:", city);
    }
  }
}

loadWeather();