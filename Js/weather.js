import { feelsLike, highTemp, lowTemp, tempNumber, weatherCondition, currentWeatherIcon, humidity, windSpeed, uvIndex, pressure, cityName, forecastDays, searchResult, currentWeather, tempInfo, weatherInfo, weatherTip, clockTime, clockAmPm, clockDay} from "./dom.js";
import { drawForecastWave } from "./wave.js";


function normalizeCode(code){
    if(code === 56 || code === 57) return 53;                          // freezing drizzle -> drizzle
    if(code === 66 || code === 67 || (code >= 80 && code <= 82)) return 63;  // freezing rain / showers -> rain
    if(code === 77 || code === 85 || code === 86) return 73;          // snow grains / showers -> snow
    if(code === 96 || code === 99) return 95;                          // hail -> thunderstorm
    return code;
}
function setRing(el, value, min, max){
    const item = el.closest(".detail-item");
    const percent = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
    item.style.setProperty("--p", percent);
}
 export function displayCurrentWeather(forecastData){
    const c = forecastData.current;
    tempNumber.textContent = c.temperature_2m;
    feelsLike.textContent = c.apparent_temperature;
    highTemp.textContent= forecastData.daily.temperature_2m_max[0];
    lowTemp.textContent=forecastData.daily.temperature_2m_min[0];
    const uv = forecastData.daily.uv_index_max[0];
    humidity.textContent  = c.relative_humidity_2m;
    windSpeed.textContent = c.wind_speed_10m;
    uvIndex.textContent   = uv;
    pressure.textContent  = c.surface_pressure;
    setRing(humidity,  c.relative_humidity_2m, 0, 100);
    setRing(windSpeed, c.wind_speed_10m,       0, 50);
    setRing(uvIndex,   uv,                     0, 11);
    setRing(pressure,  c.surface_pressure,     950, 1050);
    updateWeatherBackground(
                        forecastData.current.weather_code,
                        forecastData.current.is_day
                    );
    tempInfo.classList.add("show-divider");                
};


function getWeatherCode(code){
     code = normalizeCode(code);
    if(code === 0){
        return "Clear Sky";
    }
    else if(code === 1){
        return "Mainly Clear";
    }
    else if(code === 2){
        return "Partly cloudy";
    }
    else if(code === 3){
        return "Overcast";
    }
    else if(code === 61 || code === 63 || code === 65) {
        return "Rain";
    }
    else if(code === 45 || code === 48 ) {
        return "Fog";
    }
    else if(code === 51 || code === 53 || code === 55) {
        return "Drizzle";
    }
    else if(code === 71 || code === 73 || code === 75) {
        return "Snow";
    }
    else if(code === 95){
        return "Thunderstorm";
    }
    else {
        return "Unknown Weather "
    }
}


export function getWeatherCondition(forecastData){
  const code = forecastData.current.weather_code;
    weatherCondition.textContent=getWeatherCode(code);
}

export function showWeatherIcon(code, is_day){
    code = normalizeCode(code);
  if((code === 0 || code === 1) && is_day === 0)
     {
     currentWeatherIcon.src = "assets/icons/night1.png";
  }
    else if((code === 1 || code === 0 ) && is_day === 1){
        currentWeatherIcon.src = "assets/icons/sunny1.png";
    }
    else if(code === 2){
       currentWeatherIcon.src = "assets/icons/partly-cloudy1.png";
    }
    else if(code === 3){
       currentWeatherIcon.src = "assets/icons/cloud1.png";
    }
    else if(code === 61 || code === 63 || code === 65) {
        currentWeatherIcon.src = "assets/icons/rainy1.png";
    }
    else if(code === 45 || code === 48 ) {
        currentWeatherIcon.src = "assets/icons/smoke1.png";
    }
    else if(code === 51 || code === 53 || code === 55) {
       currentWeatherIcon.src = "assets/icons/rainy1.png";
    }
    else if(code === 71 || code === 73 || code === 75) {
       currentWeatherIcon.src = "assets/icons/snow1.png";
    }
    else if(code === 95){
        currentWeatherIcon.src = "assets/icons/thunderstorm1.png";
    }
   else {
    currentWeatherIcon.src = "assets/icons/cloud1.png";
}
}

export function showForecast(forecastData){
    console.log(forecastData.daily.weather_code);
    for(const [index, day] of forecastDays.entries()){
        // collect data from api
        const maxTemp= forecastData.daily.temperature_2m_max[index];
        const minTemp= forecastData.daily.temperature_2m_min[index];
        const date = forecastData.daily.time[index];
        const weatherCode = forecastData.daily.weather_code[index];
        

        // select elements using DOM
        const maxTempElement = day.querySelector(".max-temp")
        const minTempElement = day.querySelector(".min-temp")
        const forecastDateElement = day.querySelector(".forecast-date");
        const forecastDate = new Date(date);
        const dayName = forecastDate.toLocaleDateString("en-US" ,{
            weekday : "short"
        });
        const weatherCodes = day.querySelector(".forecast-condition");
         const conditionName = getWeatherCode(weatherCode);
         
        // Display data 
         maxTempElement.textContent= `${maxTemp}°C`;
        minTempElement.textContent= `${minTemp}°C`;
         forecastDateElement.textContent = dayName;
         weatherCodes.textContent = conditionName;
        
    }
    drawForecastWave(
  forecastData.daily.temperature_2m_max.slice(0, forecastDays.length)
);
}

export function getForecastIcon(code){
    code = normalizeCode(code);
     if(code === 0){
        return "assets/icons/sunny.png";
    }
    else if(code === 1){
      return "assets/icons/sunny.png";
    }
    else if(code === 2){
       return "assets/icons/partly-cloudy.png";
    }
    else if(code === 3){
       return "assets/icons/cloud.png"
    }
    else if(code === 61 || code === 63 || code === 65) {
       return "assets/icons/rainy.png";
    }
    else if(code === 45 || code === 48 ) {
      return "assets/icons/smoke.png";
    }
    else if(code === 51 || code === 53 || code === 55) {
       return "assets/icons/rainy.png";
    }
    else if(code === 71 || code === 73 || code === 75) {
        return "assets/icons/snow.png";
    }
    else if(code === 95){
       return "assets/icons/thunderstorm.png";
    }
    else {
       return  "assets/icons/cloud.png";
    }
}

export function showsearchResult(locations, onSelect){
    searchResult.innerHTML = "";
    locations.forEach((place) => {
        const result = document.createElement("div");
        const text = document.createElement("span");
        text.textContent = [
            place.name,
            place.admin1,
            place.country
        ].filter(Boolean).join(", ");
        result.append(text);

        result.addEventListener("click", ()=>{
             onSelect(place);
        })
        searchResult.append(result);
    });
}


export function updateWeatherBackground(code, is_day){
    code = normalizeCode(code);
currentWeather.classList.remove("earth", "night", "sunny", "partly-cloud", "cloudy", "rainy-night", "rainy", "foggy", "drizzle", "snow", "thunderstorm");
   if((code === 0 || code === 1) && is_day === 0)
     {
     currentWeather.classList.add("night");
  }
    else if((code === 1 || code === 0 ) && is_day === 1){
       currentWeather.classList.add("sunny");
    }
    else if(code === 2){
    currentWeather.classList.add("partly-cloud");
  }
    else if(code === 3){
    currentWeather.classList.add("cloudy");
    }
    else if((code === 61 || code === 63 || code === 65) && is_day === 0) {
        currentWeather.classList.add("rainy-night");
    }
     else if((code === 61 || code === 63 || code === 65) && is_day === 1) {
        currentWeather.classList.add("rainy");
    }
    else if(code === 45 || code === 48 ) {
         currentWeather.classList.add("foggy");
    }
    else if(code === 51 || code === 53 || code === 55) {
        currentWeather.classList.add("drizzle");
    }
    else if(code === 71 || code === 73 || code === 75) {
        currentWeather.classList.add("snow");
    }
    else if(code === 95){
         currentWeather.classList.add("thunderstorm");
    }
   else {
     currentWeather.classList.add("partly-cloud");
}
}

export function animateWeatherText(){
    currentWeather.classList.remove("data-in");
    void currentWeather.offsetWidth;   // animation restart ke liye
    currentWeather.classList.add("data-in");
}

export function animateForecast(){
    forecastDays.forEach(card => {
        card.classList.remove("animate-forecast");
    });
    void forecastDays[0].offsetWidth;

    forecastDays.forEach(card =>{
    card.classList.add("animate-forecast")
    })
}

function pickTip(list){
    return list[Math.floor(Math.random() * list.length)];
}

export function showWeatherTip(forecastData){
    const c = forecastData.current;
    const code = normalizeCode(c.weather_code);
    const uv = forecastData.daily.uv_index_max[0];
    const temp = c.temperature_2m;
    let tips;

    if(code === 95){
        tips = [
            "Thunderstorm expected. Stay indoors if you can.",
            "Lightning around. Avoid open areas and tall trees."
        ];
    }else if([51, 53, 55, 61, 63, 65].includes(code)){
        tips = [
            "Rain is likely. Carry an umbrella.",
            "Wet roads ahead. Drive slowly.",
            "A rainy day. Keep your shoes dry."
        ];
    }else if([71, 73, 75].includes(code)){
        tips = [
            "Snowfall expected. Dress warm and drive carefully.",
            "Snow outside. Roads may be slippery."
        ];
    }else if(code === 45 || code === 48){
        tips = [
            "Fog outside. Drive slowly with low beams on.",
            "Low visibility today. Take it easy on the road."
        ];
    }else if(c.is_day === 1 && uv >= 8){
        tips = [
            "UV is very high. Wear sunscreen.",
            "Strong sun today. Avoid direct sunlight at noon."
        ];
    }else if(temp >= 35){
        tips = [
            "It's hot out there. Stay hydrated.",
            "Heat alert. Wear light cotton clothes."
        ];
    }else if(temp <= 10){
        tips = [
            "It's cold. Keep a warm layer with you.",
            "Chilly weather. A hot drink would be nice."
        ];
    }else if(c.wind_speed_10m >= 30){
        tips = [
            "Strong winds today. Secure loose items.",
            "Windy outside. Hold onto your hat."
        ];
    }else if(c.is_day === 0 && (code === 0 || code === 1)){
        tips = [
            "Clear night sky. A good time for stargazing.",
            "A calm, clear night. Enjoy the quiet."
        ];
    }else{
        tips = [
            "Conditions look good. Enjoy your day.",
            "Pleasant weather. A good time to step outside."
        ];
    }
  weatherTip.innerHTML =`<span class="q">\u201C</span>${pickTip(tips)}<span class="q">\u201D</span>`;
}


let clockTimer = null;
export function startClock(timeZone){
    clearInterval(clockTimer);

    const timeFmt = new Intl.DateTimeFormat("en-US", {
        timeZone, hour: "numeric", minute: "2-digit", hour12: true
    });
    const dayFmt = new Intl.DateTimeFormat("en-US", { timeZone, weekday: "long" });
    const dateFmt = new Intl.DateTimeFormat("en-US", { timeZone, month: "short", day: "numeric" });

    function tick(){
        const now = new Date();
        const parts = timeFmt.formatToParts(now);
        const get = (type) => parts.find(p => p.type === type)?.value;

        clockTime.textContent = `${get("hour")}:${get("minute")}`;
        clockAmPm.textContent = get("dayPeriod");
        clockDay.innerHTML = `${dayFmt.format(now)}<span class="clock-date"> | ${dateFmt.format(now)}</span>`;
    }

    tick();
    clockTimer = setInterval(tick, 1000);
}