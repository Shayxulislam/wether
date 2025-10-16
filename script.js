function getWeather() {
  const apiKey = '2fd0e3330b114d009c1e19ebf6b6c800';
  const city = document.getElementById('city').value;

  if (!city) {
    alert('Please enter a city');
    return;
  }

  const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(currentWeatherUrl)
    .then(response => response.json())
    .then(data => displayWeather(data))
    .catch(() => alert('Error fetching weather data.'));
}

function displayWeather(data) {
  const tempDiv = document.getElementById('temp-div');
  const infoDiv = document.getElementById('weather-info');
  const iconImg = document.getElementById('weather-icon');

  tempDiv.innerHTML = '';
  infoDiv.innerHTML = '';

  if (data.cod === '404') {
    infoDiv.innerHTML = `<p>City not found</p>`;
    iconImg.style.display = 'none';
    return;
  }

  const cityName = data.name;
  const temp = Math.round(data.main.temp);
  const desc = data.weather[0].description;
  const icon = data.weather[0].icon;

  iconImg.src = `https://openweathermap.org/img/wn/${icon}@4x.png`;
  iconImg.style.display = 'block';

  tempDiv.innerHTML = `<p>${temp}°C</p>`;
  infoDiv.innerHTML = `
    <p><span class="material-icons">location_on</span> ${cityName}</p>
    <p><span class="material-icons">description</span> ${desc}</p>
  `;
}
