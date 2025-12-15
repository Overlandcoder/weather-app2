async function getWeatherData() {
  const response = await fetch(
    "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/barcelona?unitGroup=us&key=E5FWYAEA4XY3VFAZTNRHZ3RTZ&contentType=json"
  );
  const weatherData = await response.json();
  return weatherData;
}

async function displayWeatherData() {
  const weatherData = await getWeatherData();
  const weatherDiv = document.querySelector(".weather");
  const tempInF = weatherData.currentConditions.temp;
  weatherDiv.textContent = `${tempInF} F`;
}

displayWeatherData();
