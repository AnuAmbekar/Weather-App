const API_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
const ICON_BASE_URL = 'https://openweathermap.org/img/wn';

const form = document.getElementById('weather-form');
const apiKeyInput = document.getElementById('api-key');
const cityInput = document.getElementById('city');
const countryInput = document.getElementById('country');
const getWeatherBtn = document.getElementById('get-weather-btn');
const btnText = getWeatherBtn.querySelector('.btn-text');
const btnLoader = getWeatherBtn.querySelector('.btn-loader');
const errorMessage = document.getElementById('error-message');
const weatherSection = document.getElementById('weather-section');

const locationName = document.getElementById('location-name');
const currentDate = document.getElementById('current-date');
const temperature = document.getElementById('temperature');
const weatherIcon = document.getElementById('weather-icon');
const weatherCondition = document.getElementById('weather-condition');
const feelsLike = document.getElementById('feels-like');
const humidity = document.getElementById('humidity');
const pressure = document.getElementById('pressure');
const windSpeed = document.getElementById('wind-speed');
const windDirection = document.getElementById('wind-direction');
const visibility = document.getElementById('visibility');
const sunrise = document.getElementById('sunrise');
const sunset = document.getElementById('sunset');
const description = document.getElementById('description');

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.hidden = false;
    weatherSection.hidden = true;
    errorMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function hideError() {
    errorMessage.hidden = true;
    errorMessage.textContent = '';
}

function setLoading(isLoading) {
    getWeatherBtn.disabled = isLoading;
    btnText.hidden = isLoading;
    btnLoader.hidden = !isLoading;
}

function formatDate(timestamp, timezoneOffset) {
    const date = new Date((timestamp + timezoneOffset) * 1000);
    return date.toLocaleDateString(undefined, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function formatTime(timestamp, timezoneOffset) {
    const date = new Date((timestamp + timezoneOffset) * 1000);
    return date.toLocaleTimeString(undefined, {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });
}

function getWindDirection(degrees) {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round(degrees / 22.5) % 16;
    return directions[index];
}

function kelvinToCelsius(kelvin) {
    return Math.round(kelvin - 273.15);
}

function metersPerSecToKmPerHour(mps) {
    return Math.round(mps * 3.6);
}

function metersToKilometers(meters) {
    return (meters / 1000).toFixed(1);
}

function displayWeather(data) {
    const timezoneOffset = data.timezone;

    locationName.textContent = `${data.name}, ${data.sys.country}`;
    currentDate.textContent = formatDate(data.dt, timezoneOffset);

    const tempC = kelvinToCelsius(data.main.temp);
    temperature.textContent = `${tempC}°`;

    const iconCode = data.weather[0].icon;
    weatherIcon.src = `${ICON_BASE_URL}/${iconCode}@2x.png`;
    weatherIcon.alt = data.weather[0].description;
    weatherCondition.textContent = data.weather[0].main;

    feelsLike.textContent = `${kelvinToCelsius(data.main.feels_like)}°C`;
    humidity.textContent = `${data.main.humidity}%`;
    pressure.textContent = `${data.main.pressure} hPa`;
    windSpeed.textContent = `${metersPerSecToKmPerHour(data.wind.speed)} km/h`;
    windDirection.textContent = data.wind.deg !== undefined ? getWindDirection(data.wind.deg) : '--';
    visibility.textContent = data.visibility ? `${metersToKilometers(data.visibility)} km` : '--';
    sunrise.textContent = data.sys.sunrise ? formatTime(data.sys.sunrise, timezoneOffset) : '--:--';
    sunset.textContent = data.sys.sunset ? formatTime(data.sys.sunset, timezoneOffset) : '--:--';
    description.textContent = data.weather[0].description;

    weatherSection.hidden = false;
    weatherSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

async function fetchWeather(apiKey, city, country) {
    const query = `${city.trim()},${country.trim().toUpperCase()}`;
    const url = `${API_BASE_URL}?q=${encodeURIComponent(query)}&appid=${apiKey}`;

    const response = await fetch(url);

    if (!response.ok) {
        let errorData;
        try {
            errorData = await response.json();
        } catch {
            throw new Error('Failed to parse error response');
        }

        switch (response.status) {
            case 401:
                throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
            case 404:
                throw new Error('Location not found. Please check the city and country code.');
            case 429:
                throw new Error('Too many requests. Please wait a moment and try again.');
            default:
                throw new Error(errorData?.message || `Request failed with status ${response.status}`);
        }
    }

    return response.json();
}

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const apiKey = apiKeyInput.value.trim();
    const city = cityInput.value.trim();
    const country = countryInput.value.trim();

    if (!apiKey) {
        showError('Please enter your OpenWeatherMap API key.');
        apiKeyInput.focus();
        return;
    }

    if (!city) {
        showError('Please enter a city name.');
        cityInput.focus();
        return;
    }

    if (!country) {
        showError('Please enter a country code (e.g., US, GB, CA).');
        countryInput.focus();
        return;
    }

    if (country.length !== 2) {
        showError('Country code must be 2 letters (e.g., US, GB, CA).');
        countryInput.focus();
        return;
    }

    hideError();
    setLoading(true);

    try {
        const data = await fetchWeather(apiKey, city, country);
        displayWeather(data);
    } catch (error) {
        showError(error.message);
    } finally {
        setLoading(false);
    }
});

apiKeyInput.addEventListener('input', hideError);
cityInput.addEventListener('input', hideError);
countryInput.addEventListener('input', hideError);

document.addEventListener('DOMContentLoaded', () => {
    const savedApiKey = localStorage.getItem('weatherly_api_key');
    if (savedApiKey) {
        apiKeyInput.value = savedApiKey;
    }

    apiKeyInput.addEventListener('change', () => {
        localStorage.setItem('weatherly_api_key', apiKeyInput.value.trim());
    });
});