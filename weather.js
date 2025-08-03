const apikey = "bdc7fd9126e356434f17edd5e315d217";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q="

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");


const weatherBackgrounds = {
    "Clear": "images/clear2.jpg",        //  Sunny
    "Clouds": "images/cloud.jpg",        //  Cloudy
    "Rain": "images/rain2.jpg",         //  Rain
    "Drizzle": "images/rain.jpg",      // drizzle = rain
    "Mist": "images/mist.jpg",          // foggy
};



async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apikey}`);

    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    } else {
        var data = await response.json();


        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";


        if (data.weather[0].main == "Clouds") {
            weatherIcon.src = "images/clouds.png";
            document.body.style.backgroundImage = "url('images/cloud.jpg')";
        } else if (data.weather[0].main == "Clear") {
            weatherIcon.src = "images/clear.png";
            document.body.style.backgroundImage = "url('images/clear2.jpg')";
        } else if (data.weather[0].main == "Rain") {
            weatherIcon.src = "images/rain.png";
            document.body.style.backgroundImage = "url('images/rain2.jpg')";
        } else if (data.weather[0].main == "Drizzle") {
            weatherIcon.src = "images/drizzle.png";
            document.body.style.backgroundImage = "url('images/rain.jpg')";
        } else if (data.weather[0].main == "Mist") {
            weatherIcon.src = "images/mist.png";
            document.body.style.backgroundImage = "url('images/mist.jpg')";
        }

        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";

        const weatherType = data.weather[0].main;
        const backgroundImage = weatherBackgrounds[weatherType] || "images/backgrounds/clear.jpg";
        document.body.style.background = `url(${backgroundImage}) no-repeat center center / cover `;

    }
}

// searchBtn.addEventListener("click", () => {
//     checkWeather(searchBox.value);
// })

window.onload = () => {
    searchBox.value = "";
};


searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

searchBox.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkWeather(searchBox.value);
    }
});