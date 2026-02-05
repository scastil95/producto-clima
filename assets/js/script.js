const APIKEY = "4d7dbecf92b884e9b29ab5405ff6b095";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather?units=metric&lang=es&q=";

const searchBox = document.getElementById("city");
const searchBtn = document.getElementById("btn");

async function checkWeather(city = "Viña del Mar") {

    const res = await fetch(`${BASE_URL}${city}&appid=${APIKEY}`);
    const data = await res.json();
    document.querySelector(".city").textContent = data.name;
    document.querySelector(".temp").textContent = Math.round(data.main.temp) + "°c";
    document.querySelector(".humidity").textContent = data.main.humidity + "%";
    document.querySelector(".wind").textContent = data.wind.speed + " km/h";

}

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

searchBox.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
        checkWeather(searchBox.value);
    }
});

// Cargar clima inicial
checkWeather();
