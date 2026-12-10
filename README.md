# Weatherly

A simple, clean, and responsive weather web application built with HTML, CSS, and JavaScript. Weatherly uses the OpenWeatherMap API to fetch real-time weather data.

## Features

- Search weather by city and country code
- Enter your own OpenWeatherMap API key (stored locally in browser)
- Displays current temperature, weather condition, and detailed weather information
- Responsive design that works on mobile and desktop
- Clean, minimalist UI
- Error handling for invalid API keys, unknown locations, and network errors
- API key persisted in localStorage for convenience

## Weather Information Displayed

- Location name (city, country)
- Current temperature
- Weather condition with icon
- "Feels like" temperature
- Humidity
- Atmospheric pressure
- Wind speed and direction
- Visibility
- Sunrise and sunset times
- Weather description

## Getting Started

### Prerequisites

1. A modern web browser (Chrome, Firefox, Safari, Edge)
2. An OpenWeatherMap API key (free)

### Obtaining an API Key

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to "My API Keys" in your account dashboard
4. Copy your API key

### Running the Application

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Enter your OpenWeatherMap API key
4. Enter a city name and country code (e.g., "London" and "GB")
5. Click "Get Weather"

### Project Structure

```
weatherly/
├── index.html    # Main HTML structure
├── styles.css    # Styling and responsive design
├── app.js        # Application logic and API integration
└── README.md     # This file
```

## Usage Examples

| City | Country Code |
|------|--------------|
| London | GB |
| New York | US |
| Tokyo | JP |
| Sydney | AU |
| Paris | FR |
| Toronto | CA |

## Error Handling

The application handles the following error cases:

- **Invalid API Key** (401): Displays a clear message to check your API key
- **Location Not Found** (404): Indicates the city/country combination wasn't found
- **Rate Limited** (429): Advises waiting before retrying
- **Network Errors**: Generic error message for connection issues
- **Missing Input**: Validates all required fields before submitting

## Technical Details

- **API**: OpenWeatherMap Current Weather Data API
- **Icon Source**: OpenWeatherMap weather icons (2x resolution)
- **Temperature**: Displayed in Celsius (converted from Kelvin)
- **Wind Speed**: Displayed in km/h (converted from m/s)
- **Time**: Sunrise/sunset displayed in local timezone of the location
- **Persistence**: API key saved to localStorage for convenience

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons from OpenWeatherMap