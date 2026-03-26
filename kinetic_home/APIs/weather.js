const apiKey = "7cc2dba6260096defea43585cb47f913";
const weatherInfo = document.querySelector("#weatherInfo");
const endPoint = "weather";

async function getFetchData() {
    try {
        const apiUrl = `https://api.openweathermap.org/data/2.5/${endPoint}?q=Cairo&appid=${apiKey}&units=metric`;
        const response = await fetch(apiUrl);


        const data = await response.json();
        displayWeather(data);

    } catch (error) {
        weatherInfo.innerHTML = `<p> ${error.message}</p>`;
    }
}

function displayWeather(data) {
   
    weatherInfo.innerHTML = `
       <div class="absolute -right-4 -top-4 opacity-10 transform group-hover:scale-110 transition-transform duration-500">
<span class="material-symbols-outlined text-9xl text-primary" data-icon="">${data.weather.icon}</span>
</div>
<div class="flex justify-between items-start relative z-10">
<div>
<p class="text-on-surface-variant font-label text-xs tracking-widest uppercase mb-1">${data.sys.country}</p>
<h2 class="font-headline text-2xl font-bold">${data.name}</h2>
</div>
<div class="text-right">
<p class="font-headline text-5xl font-light text-primary">${data.main.temp}°<span class="text-2xl">C</span></p>
<p class="text-on-surface-variant text-xs">${data.weather[0].description}</p>
</div>
</div>

    `;
}

getFetchData();