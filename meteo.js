async function fetchWeather() {
    try {
        const config = await fetch('conf.json').then(res => res.json());
        const { city, country, apiKey } = config;

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&units=metric&lang=fr&appid=${apiKey}`;
        const response = await fetch(url);
        const data = await response.json();

        // Remplir les valeurs
        document.getElementById('temperature').textContent = `${Math.round(data.main.temp)}°C`;
        document.getElementById('description').textContent = data.weather[0].description;
        document.getElementById('location').textContent = `${data.name}, ${data.sys.country}`;

        document.getElementById('feels_like').textContent =
            `${Math.round(data.main.feels_like)}°C`;

        document.getElementById('humidity').textContent =
            `${data.main.humidity}%`;

        // Icône dynamique
        const icon = document.getElementById("weather_icon");
        const code = data.weather[0].icon;

        icon.src = `https://openweathermap.org/img/wn/${code}@2x.png`;

    } catch (error) {
        console.error("Erreur lors de la récupération :", error);
    }
}

fetchWeather();
setInterval(fetchWeather, 3600000);
