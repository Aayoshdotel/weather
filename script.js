const search = document.querySelector('.search');
const input = document.querySelector('input');
const timezone = document.querySelector('.time');
const cityEl = document.querySelector('.city');
const tempEl = document.querySelector('h4');

const apiKey = "a4b5b9873ad02a787de272badac15616";

setInterval(() => {
    const time = new Date().toLocaleString("en-AU", {
        timeZone: "Australia/Sydney",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });
    timezone.textContent = time;
}, 1000);

async function getWeather(city) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);

        if (!response.ok) throw new Error('No data found');

        const data = await response.json();

        cityEl.textContent = data.name;
        tempEl.textContent = `${data.main.temp}°C  Min:${data.main.temp_min}°C  Max:${data.main.temp_max}°C`;

    } catch (error) {
        console.error(error);
    }
}

getWeather("Sydney");

search.addEventListener('click', () => {
    const cityname = input.value.trim().toLowerCase();
    if (cityname) getWeather(cityname);
});

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const cityname = input.value.trim().toLowerCase();
        if (cityname) getWeather(cityname);
    }
});