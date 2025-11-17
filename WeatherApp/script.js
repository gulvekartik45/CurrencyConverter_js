let apiKey = '331ca92302e15a439c9d10c2f72bc394';
let city = document.getElementById('city');
let country = document.getElementById('country');
let resultDiv = document.getElementById('weather-result');

document.getElementById('weather-form').addEventListener('submit', function(event) {
    event.preventDefault();
    let cityName = city.value.trim();
    let countryCode = country.value.trim();
    if (!cityName) return;
    getWeather(cityName, countryCode);
});

async function getWeather(cityName, countryCode){
    let query = countryCode ? `${cityName},${countryCode}` : cityName;
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(query)}&appid=${apiKey}&units=metric`;

    try {
        let response = await fetch(url);
        if (!response.ok) {
            showError('Location not found');
            return;
        }
        let data = await response.json();
        displayWeather(data);
    } catch (error) {
        showError('Network error');
        console.error(error);
    }
}

function displayWeather(data) {
    let condition = (data.weather && data.weather[0] && data.weather[0].main) ? data.weather[0].main.toLowerCase() : '';
    let bgImg = "";

    if (condition.includes("clear")) {
        bgImg = "url('clear.jpg.jpg')";
    } else if (condition.includes("rain") || condition.includes("drizzle") || condition.includes("thunderstorm")) {
        bgImg = "url('rain.jpg.jpg')";
    } else if (condition.includes("cloud")) {
        bgImg = "url('cloudy.jpg.jpg')";
    } else if (condition.includes("snow")) {
        bgImg = "url('snow.jpg.jpg')";
    } else {
        bgImg = "url('default.jpg.jpg')";
    }

    resultDiv.style.backgroundImage = bgImg;
    resultDiv.style.display = "block";

    resultDiv.innerHTML = `
        <h2>Weather in ${data.name}</h2>
        <p>Temperature: ${data.main.temp} °C</p>
        <p>Condition: ${data.weather[0].description}</p>
    `;
}

function showError(msg){
    resultDiv.style.backgroundImage = "url('default.jpg.jpg')";
    resultDiv.style.display = "block";
    resultDiv.innerHTML = `<h2>${msg}</h2>`;
}
