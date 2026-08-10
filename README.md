# 🌤 Weather App

A simple and responsive **Weather App** built using **HTML, CSS, and JavaScript** that allows users to search for a city and view its current weather information using the **OpenWeatherMap API**.

The application provides real-time weather information in a clean and simple interface, including temperature, weather condition, humidity, and wind speed.

## ✨ Features

* 🌍 **City Search** – Search for weather information by entering a city name.
* 🌡️ **Temperature Display** – Shows the current temperature in Celsius.
* ☁️ **Weather Condition** – Displays the current weather condition such as Clear, Clouds, Rain, etc.
* 💧 **Humidity Information** – Shows the current humidity percentage.
* 🌬️ **Wind Speed** – Displays the current wind speed.
* 🔄 **Real-Time API Data** – Fetches current weather data from the OpenWeatherMap API.
* ⚠️ **Error Handling** – Displays a "City Not Found" alert when an invalid city is entered.
* 🎨 **Clean User Interface** – Simple card-based weather interface.
* 🌈 **Gradient Background** – Uses a blue gradient background for a weather-themed appearance.
* 📱 **Responsive Layout** – Uses a flexible layout suitable for different screen sizes.
* 🖱️ **Interactive Search Button** – Users can click the Search button to retrieve weather information.
* 🔗 **API Integration** – Uses JavaScript `fetch()` to communicate with the weather API.

## 🌡️ Weather Information Displayed

For a searched city, the application displays:

* 📍 City Name
* 🌡️ Temperature in °C
* ☁️ Weather Condition
* 💧 Humidity in %
* 🌬️ Wind Speed

These values are retrieved from the API response and dynamically displayed on the webpage.

## 🔄 How It Works

```text
Enter City Name
       ↓
Click Search
       ↓
JavaScript sends API request
       ↓
OpenWeatherMap API
       ↓
Weather data received
       ↓
Display weather information
```

The JavaScript function takes the city entered by the user and sends a request to OpenWeatherMap using the city name and API key. The returned JSON data is then used to update the weather information on the page.

## 🛠️ Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript

### API

* OpenWeatherMap API

### JavaScript Concepts

* DOM Manipulation
* Fetch API
* Promises
* JSON Data
* Event Handling
* Error Handling

## 📂 Project Structure

```text
Weather/
│
├── we.html
├── we.css
├── we.js
└── Weather.md
```

### `we.html`

Contains the main structure of the Weather App, including the city input field, Search button, and sections for displaying weather information.

### `we.css`

Controls the visual appearance of the application, including:

* Gradient background
* Weather card
* Input styling
* Button styling
* Hover effects
* Typography
* Spacing
* Shadows
* Rounded corners

### `we.js`

Handles the application's functionality:

* Reads the entered city
* Sends a weather API request
* Processes the JSON response
* Displays weather details
* Handles invalid city searches

## 🎯 Project Objective

The main objective of this project is to develop a simple web application that demonstrates how frontend technologies can be connected to a third-party REST API to retrieve and display real-time information.

It is also useful for learning:

* API integration
* JavaScript Fetch API
* JSON data handling
* DOM manipulation
* Responsive UI design
* Basic error handling

## 🚀 How to Run

1. Clone the repository.
2. Open the project folder.
3. Open `we.html` in a web browser.
4. Enter a city name.
5. Click **Search**.
6. View the current weather information.

An active internet connection is required because the application retrieves weather data from the OpenWeatherMap API.

## 📌 Current Features

| Feature            | Status |
| ------------------ | ------ |
| City Search        | ✅      |
| Temperature        | ✅      |
| Weather Condition  | ✅      |
| Humidity           | ✅      |
| Wind Speed         | ✅      |
| OpenWeatherMap API | ✅      |
| API Error Handling | ✅      |
| Responsive Layout  | ✅      |
| Gradient UI        | ✅      |
| Search Button      | ✅      |
| Weather Forecast   | ❌      |
| 5-Day Forecast     | ❌      |
| Geolocation        | ❌      |
| Weather History    | ❌      |
| Dark Mode          | ❌      |
| Database           | ❌      |

## 🔮 Future Enhancements

The project can be expanded by adding:

* 📅 5-day weather forecast
* ⏰ Hourly weather forecast
* 📍 Current-location weather using GPS
* 🌧️ Rain probability
* 🌅 Sunrise and sunset information
* 🌬️ Wind direction
* 🌞 UV index
* 🌫️ Air quality index
* 🌙 Dark mode
* ⭐ Favorite cities
* 📊 Weather charts
* 🔔 Severe weather alerts
* 📱 Progressive Web App (PWA) support

## 👨‍💻 Developer

**Likhith GP**

BCA – Full Stack Development

## 📜 Project Type

**Web-Based Weather Application**

## 🏷️ GitHub Topics

```text
weather-app
weather
javascript
html
css
openweathermap
weather-api
api-integration
frontend
web-development
fetch-api
responsive-design
student-project
bca-project
```

## ⭐ Short GitHub Description

> 🌤️ A simple and responsive Weather App built with HTML, CSS and JavaScript that uses the OpenWeatherMap API to display real-time temperature, weather conditions, humidity, and wind speed for any searched city.
