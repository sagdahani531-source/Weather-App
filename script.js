// Weather App - Demo Mode with Real API Support

const API_KEY = 'YOUR_API_KEY_HERE'; // Get free key from openweathermap.org
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Demo data for testing without API
const demoData = {
  cairo: {
    name: 'Cairo',
    main: { temp: 32, humidity: 45, pressure: 1013 },
    weather: [{ main: 'Clear', description: 'sunny' }],
    wind: { speed: 5 },
    visibility: 10000
  },
  london: {
    name: 'London',
    main: { temp: 15, humidity: 78, pressure: 1020 },
    weather: [{ main: 'Clouds', description: 'cloudy' }],
    wind: { speed: 8 },
    visibility: 8000
  },
  newyork: {
    name: 'New York',
    main: { temp: 22, humidity: 60, pressure: 1015 },
    weather: [{ main: 'Rain', description: 'rainy' }],
    wind: { speed: 12 },
    visibility: 7000
  },
  tokyo: {
    name: 'Tokyo',
    main: { temp: 25, humidity: 70, pressure: 1010 },
    weather: [{ main: 'Clear', description: 'sunny' }],
    wind: { speed: 6 },
    visibility: 9000
  },
  paris: {
    name: 'Paris',
    main: { temp: 18, humidity: 65, pressure: 1018 },
    weather: [{ main: 'Clouds', description: 'cloudy' }],
    wind: { speed: 7 },
    visibility: 8500
  }
};

// DOM Elements
const cityInput = document.getElementById('cityInput');
const errorMsg = document.getElementById('errorMsg');
const loading = document.getElementById('loading');
const weatherContent = document.getElementById('weatherContent');

// Display Elements
const cityName = document.getElementById('cityName');
const currentDate = document.getElementById('currentDate');
const temp = document.getElementById('temp');
const condition = document.getElementById('condition');
const weatherIcon = document.getElementById('weatherIcon');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');
const visibility = document.getElementById('visibility');
const pressure = document.getElementById('pressure');
const forecastList = document.getElementById('forecastList');

// Weather icon mapping
const weatherIcons = {
  'Clear': 'fa-sun',
  'Clouds': 'fa-cloud',
  'Rain': 'fa-cloud-rain',
  'Drizzle': 'fa-cloud-rain',
  'Thunderstorm': 'fa-bolt',
  'Snow': 'fa-snowflake',
  'Mist': 'fa-smog',
  'Fog': 'fa-smog',
  'Haze': 'fa-smog'
};

const weatherColors = {
  'Clear': 'sunny',
  'Clouds': 'cloudy',
  'Rain': 'rainy',
  'Drizzle': 'rainy',
  'Thunderstorm': 'stormy',
  'Snow': 'snowy',
  'Mist': 'cloudy',
  'Fog': 'cloudy',
  'Haze': 'cloudy'
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  updateDate();
  loadWeather('cairo');
});

// Update date
function updateDate() {
  const now = new Date();
  const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
  currentDate.textContent = now.toLocaleDateString('en-US', options);
}

// Search weather
function searchWeather() {
  const city = cityInput.value.trim().toLowerCase();
  if (!city) return;
  loadWeather(city);
}

// Get location (Geolocation API)
function getLocation() {
  if (navigator.geolocation) {
    loading.classList.add('show');
    weatherContent.classList.remove('show');
    errorMsg.classList.remove('show');
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        loadWeatherByCoords(lat, lon);
      },
      (error) => {
        loading.classList.remove('show');
        showError('Unable to get location. Please search manually.');
      }
    );
  } else {
    showError('Geolocation is not supported by your browser.');
  }
}

// Load weather by coordinates
async function loadWeatherByCoords(lat, lon) {
  if (API_KEY === 'YOUR_API_KEY_HERE') {
    setTimeout(() => {
      loading.classList.remove('show');
      displayWeather(demoData.cairo);
    }, 1000);
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
    const data = await response.json();
    
    if (response.ok) {
      loading.classList.remove('show');
      displayWeather(data);
    } else {
      showError('Weather data not available.');
    }
  } catch (error) {
    showError('Network error. Please try again.');
  }
}

// Load weather
async function loadWeather(city) {
  loading.classList.add('show');
  weatherContent.classList.remove('show');
  errorMsg.classList.remove('show');
  
  if (API_KEY === 'YOUR_API_KEY_HERE') {
    setTimeout(() => {
      loading.classList.remove('show');
      
      if (demoData[city]) {
        displayWeather(demoData[city]);
      } else {
        const randomTemp = Math.floor(Math.random() * 30) + 5;
        const conditions = ['Clear', 'Clouds', 'Rain'];
        const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
        
        const randomData = {
          name: city.charAt(0).toUpperCase() + city.slice(1),
          main: { 
            temp: randomTemp, 
            humidity: Math.floor(Math.random() * 60) + 30, 
            pressure: Math.floor(Math.random() * 30) + 1000 
          },
          weather: [{ main: randomCondition, description: randomCondition.toLowerCase() }],
          wind: { speed: Math.floor(Math.random() * 15) + 2 },
          visibility: Math.floor(Math.random() * 5000) + 5000
        };
        
        displayWeather(randomData);
      }
    }, 800);
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
    const data = await response.json();
    
    if (response.ok) {
      loading.classList.remove('show');
      displayWeather(data);
    } else {
      loading.classList.remove('show');
      showError('City not found. Please check the spelling.');
    }
  } catch (error) {
    loading.classList.remove('show');
    showError('Network error. Please check your connection.');
  }
}

// Display weather
function displayWeather(data) {
  cityName.textContent = data.name;
  temp.textContent = Math.round(data.main.temp);
  condition.textContent = data.weather[0].description;
  humidity.textContent = `${data.main.humidity}%`;
  wind.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;
  visibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;
  pressure.textContent = `${data.main.pressure} hPa`;
  
  const weatherMain = data.weather[0].main;
  const iconClass = weatherIcons[weatherMain] || 'fa-cloud';
  const colorClass = weatherColors[weatherMain] || 'cloudy';
  
  weatherIcon.innerHTML = `<i class="fas ${iconClass}"></i>`;
  weatherIcon.className = `weather-icon ${colorClass}`;
  
  generateForecast(data.main.temp, weatherMain);
  weatherContent.classList.add('show');
}

// Generate forecast
function generateForecast(currentTemp, currentWeather) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date().getDay();
  
  let forecastHTML = '';
  
  for (let i = 1; i <= 5; i++) {
    const dayIndex = (today + i) % 7;
    const dayName = days[dayIndex];
    
    const tempVariation = Math.floor(Math.random() * 6) - 3;
    const forecastTemp = Math.round(currentTemp + tempVariation);
    
    const conditions = ['Clear', 'Clouds', 'Rain'];
    const condition = conditions[Math.floor(Math.random() * conditions.length)];
    const iconClass = weatherIcons[condition];
    const colorClass = weatherColors[condition];
    
    forecastHTML += `
      <div class="forecast-item">
        <div class="day">${dayName}</div>
        <i class="fas ${iconClass} ${colorClass}"></i>
        <div class="temp">${forecastTemp}°</div>
      </div>
    `;
  }
  
  forecastList.innerHTML = forecastHTML;
}

// Show error
function showError(message) {
  errorMsg.querySelector('span').textContent = message;
  errorMsg.classList.add('show');
}

// Enter key support
cityInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    searchWeather();
  }
});