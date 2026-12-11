import { feelsLike, highTemp, lowTemp, tempNumber, weatherCondition, currentWeatherIcon, humidity, windSpeed, uvIndex, pressure, cityName, forecastDays, searchResult, currentWeather, tempInfo, weatherInfo, cardAnimate} from "./dom.js";
import { drawForecastWave } from "./wave.js";

 export function displayCurrentWeather(forecastData){
    tempNumber.textContent = forecastData.current.temperature_2m;
    feelsLike.textContent = forecastData.current.apparent_temperature;
    highTemp.textContent= forecastData.daily.temperature_2m_max[0];
    lowTemp.textContent=forecastData.daily.temperature_2m_min[0];
    humidity.textContent= `${forecastData.current.relative_humidity_2m} %`;
    windSpeed.textContent= `${forecastData.current.wind_speed_10m} km/h`;
    uvIndex.textContent= `${forecastData.daily.uv_index_max[0]} hpa`;
    pressure.textContent= forecastData.current.surface_pressure;
    updateWeatherBackground(
                        forecastData.current.weather_code,
                        forecastData.current.is_day
                    );
    tempInfo.classList.add("show-divider");                
};


function getWeatherCode(code){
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
  if((code === 0 || code === 1) && is_day === 0)
     {
     currentWeatherIcon.src = "assets/icons/night.png";
  }
    else if((code === 1 || code === 0 ) && is_day === 1){
        currentWeatherIcon.src = "assets/icons/sunny.png";
    }
    else if(code === 2){
       currentWeatherIcon.src = "assets/icons/partly-cloudy.png";
    }
    else if(code === 3){
       currentWeatherIcon.src = "assets/icons/cloud.png";
    }
    else if(code === 61 || code === 63 || code === 65) {
        currentWeatherIcon.src = "assets/icons/rainy.png";
    }
    else if(code === 45 || code === 48 ) {
        currentWeatherIcon.src = "assets/icons/smoke.png";
    }
    else if(code === 51 || code === 53 || code === 55) {
       currentWeatherIcon.src = "assets/icons/rainy.png";
    }
    else if(code === 71 || code === 73 || code === 75) {
       currentWeatherIcon.src = "assets/icons/snow.png";
    }
    else if(code === 95){
        currentWeatherIcon.src = "assets/icons/thunderstorm.png";
    }
   else {
    currentWeatherIcon.src = "assets/icons/cloud.png";
}
}

export function showForecast(forecastData){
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
         const forecastIcon = day.querySelector(".forecast-icon");
        // Display data 
         maxTempElement.textContent= `${maxTemp}°C`;
        minTempElement.textContent= `${minTemp}°C`;
         forecastDateElement.textContent = dayName;
         weatherCodes.textContent = conditionName;
         forecastIcon.src = getForecastIcon(weatherCode);
    }
    drawForecastWave(
  forecastData.daily.temperature_2m_max.slice(0, forecastDays.length)
);
}

export function getForecastIcon(code){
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
        result.textContent = [
            place.name,
            place.admin1,
            place.country
        ].filter(Boolean).join(", ");

        result.addEventListener("click", ()=>{
             onSelect(place);
        })
        searchResult.append(result);
    });
}


export function updateWeatherBackground(code, is_day){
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
    weatherInfo.classList.remove("show-text");
    void weatherInfo.offsetWidth;
    weatherInfo.classList.add("show-text");
}
export function animateCard(){
    cardAnimate.forEach(card => {
        card.classList.remove("animate-card");
    });
    void cardAnimate[0].offsetWidth;

    cardAnimate.forEach(card =>{
    card.classList.add("animate-card")
    })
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