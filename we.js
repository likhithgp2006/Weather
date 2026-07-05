const apiKey = "3f22f3f8db3a44c4f742556e63cbdb19";

function getWeather(){

let city = document.getElementById("city").value;

let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

fetch(url)

.then(response => response.json())

.then(data => {

document.getElementById("cityName").innerHTML=data.name;

document.getElementById("temp").innerHTML="🌡 Temperature : "+data.main.temp+" °C";

document.getElementById("condition").innerHTML="☁ Weather : "+data.weather[0].main;

document.getElementById("humidity").innerHTML="💧 Humidity : "+data.main.humidity+"%";

document.getElementById("wind").innerHTML="🌬 Wind Speed : "+data.wind.speed+" km/h";

})

.catch(error=>{

alert("City Not Found");

});

}