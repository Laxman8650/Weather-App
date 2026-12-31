
import {
    searchInput, searchCloseBtn, openSearchBtn, searchOverlay,
    cityLocation, cityName, searchResult, loadingEffect,
    todayDate, closeBtn, errorModal, tryAgain,
    errorMsg, errorTitle, locationBtn, tempInfo, globeBtn, tipBox, weatherInfo, clockCard
} from "./dom.js";

import {
    getForecastData, getLocationName, getWeatherData
} from "./api.js";

import {
    displayCurrentWeather, getWeatherCondition,
    showWeatherIcon, showForecast, showsearchResult, animateWeatherText, animateForecast, showWeatherTip, startClock
} from "./weather.js";

import "./theme.js";
import "./carousel.js";
import "./effects.js";
import "./stack.js";
import { drawSunArc } from "./sun-arc.js";
import "./scroll-reveal.js";


let retryAction = null; 
async function  handleCitySelection(place) {
     searchInput.blur();   
     searchOverlay.classList.remove("active");
     loadingEffect.classList.add("active");
     tempInfo.classList.remove("show-divider");
    try{
        const forecastdata = await getForecastData(place.latitude, place.longitude);
                    displayCurrentWeather(forecastdata);
                    animateWeatherText();
                    showForecast(forecastdata);
                    drawSunArc(forecastdata);
                    animateForecast();
                    getWeatherCondition(forecastdata);
                    updateDate(forecastdata);
                    startClock(forecastdata.timezone);
                    showWeatherTip(forecastdata);
                    showWeatherIcon(
                        forecastdata.current.weather_code,
                        forecastdata.current.is_day
                    );
                    cityName.textContent = place.name;
                    cityLocation.textContent = formatPlace(place.name, place.admin1);
                    retryAction = null;
    }catch(error){
             showError(
                "Unable to fetch weather data. Please try again.",
                        "Weather Unavailable"
            );
            
                    retryAction = () => handleCitySelection(place);
}finally{
    loadingEffect.classList.remove("active");
    searchInput.value = "";
    searchResult.innerHTML = "";
}
}
 
async function loadLocationWeather(latitude, longitude){
    try{
    loadingEffect.classList.add("active");
    tempInfo.classList.remove("show-divider");
    try{
      const locationData= await getForecastData(
        latitude,
        longitude
       );           
    displayCurrentWeather(locationData);
    animateWeatherText();
    showForecast(locationData);
    drawSunArc(locationData);
    animateForecast();
    getWeatherCondition(locationData);
     updateDate(locationData);
    startClock(locationData.timezone);
     showWeatherTip(locationData);
    showWeatherIcon(
    locationData.current.weather_code,
    locationData.current.is_day
    );
    retryAction = null;
}
 catch(error){
     showError("Unable to fetch weather data. Please try again.",
             "Weather Unavailable");
              retryAction = () => loadLocationWeather(latitude, longitude);
     }
     loadingEffect.classList.remove("active");
     try{
     const userData = await getLocationName(latitude, longitude);  
     const currentAddress = userData.address || {};
                    const currLocationName =
                        currentAddress.city ||
                        currentAddress.town ||
                        currentAddress.village ||
                        currentAddress.county ||
                        currentAddress.state ||
                        "Current Location";

                    cityName.textContent = currLocationName;
                   cityLocation.textContent = formatPlace(currLocationName, currentAddress.state);   
    }catch(error){
    cityName.textContent = "Current Location";
    cityLocation.textContent = "Current Location";
    }
}
    finally {
        loadingEffect.classList.remove("active");
    }

}
 

// 1. HELPER FUNCTIONS

function updateDate(newData) {
    const localDate = newData.current.time.split("T")[0];
    const [year, month, day] = localDate.split("-");
    todayDate.textContent = `${day}/${month}/${year}`;
}

function showError(message, title) {
    errorModal.classList.add("active");
    errorMsg.textContent = message;
    errorTitle.textContent = title;
}

function formatPlace(city, state) {
    if (!state || state === city) return city;
    const shortState = state.replace(/National Capital Territory( of Delhi)?/, "NCT");
    return `${city}, ${shortState}`;
}

// 2. LOCATION FUNCTION

function getUserLocation() {
    locationBtn.disabled = true;
    locationBtn.innerText = "Processing...";

    navigator.geolocation.getCurrentPosition(
        async (position) => {
            console.log("Success");

            try {
                // Reverse Geocoding
                // Weather API
                await loadLocationWeather(
                position.coords.latitude,
                position.coords.longitude
                   );   

            } finally {
                locationBtn.disabled = false;
                locationBtn.innerText="Refresh Location"
            }
        },

        (error) => {
            console.log(error.code);
            console.log(error.message);
            showError(
                "Unable to detect your current location.",
                "Location Unavailable"
            );
            retryAction =  getUserLocation;
            locationBtn.disabled = false;
            locationBtn.innerText = originalText;
            
        },

        {
            enableHighAccuracy: false,
            timeout: 20000,
            maximumAge: 60000
        }
    );
}

const originalText = locationBtn.textContent.trim();

// 3. CITY SEARCH + DEBOUNCING

let timerId = null;
searchInput.addEventListener("input", (event) => {

    let city = event.target.value.trim();
    retryAction = null;
    clearTimeout(timerId);
    timerId = setTimeout(async () => {
        if (city === "") {
            searchResult.innerHTML = "";
            return;
        }

        city = city.toLowerCase();
        city = city.charAt(0).toUpperCase() + city.slice(1);
       if (city.length < 3) {
       searchResult.innerHTML = "";
        return;
}
        try {
            const data = await getWeatherData(city);
            if (!data.results || data.results.length === 0) {
                searchResult.innerHTML = "City Not Found";
                searchOverlay.classList.add("active");
                return;
            }
            searchOverlay.classList.add("active");
            showsearchResult(data.results, (place) => {
             handleCitySelection(place);
            });

        } catch (error) {
            console.log("Search Error:", error);
            searchOverlay.classList.remove("active");
            searchInput.value = "";
            showError(
                "This Search is not available",
                "Search Unavailable"
            );
            retryAction = async ()=>{
            try{    
            loadingEffect.classList.add("active");
            const data = await getWeatherData(city);
            if (!data.results || data.results.length === 0) {
                searchResult.innerHTML = "City Not Found";
                searchOverlay.classList.add("active");
                retryAction = null;
                return;
            }
            searchInput.value = city;
            retryAction = null;
            searchOverlay.classList.add("active");
            showsearchResult(data.results, (place) => {
            handleCitySelection(place);
     });
     
        }catch(error){
             showError(
                "This Search is not available",
                "Search Unavailable"
            );
   
        }finally{
            loadingEffect.classList.remove("active")
        }
            } 
        }

    }, 800);
});


// 4. LOCATION BUTTON EVENTS

searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        searchInput.blur();
    }
});

locationBtn.addEventListener("click", () => { 
    getUserLocation();
});

tryAgain.addEventListener("click", () => {
    errorModal.classList.remove("active");
    if(typeof retryAction === "function"){
    retryAction();
    }
});



// 5. SEARCH OVERLAY EVENTS

openSearchBtn.addEventListener("click", () => {
    searchOverlay.classList.add("active");
    searchInput.focus();
});

searchCloseBtn.addEventListener("click", () => {
    searchOverlay.classList.remove("active");
});

searchOverlay.addEventListener("click", (event) => {
    if (event.target === searchOverlay) {
        searchOverlay.classList.remove("active");
    }
});
 


// 6. ERROR MODAL EVENTS

closeBtn.addEventListener("click", () => {
    errorModal.classList.remove("active");
    searchInput.value = "";
    searchResult.innerHTML = "";
    clearTimeout(timerId);
});

globeBtn.addEventListener("click", () => {
    searchOverlay.classList.add("active");
    searchInput.focus();
});

const mobileQuery = window.matchMedia("(max-width: 700px)");
const tipHome = tipBox.parentElement;
const clockHome = clockCard.parentElement;
const stage = document.querySelector(".stage");
const heroContent = document.querySelector(".current-weather-content");

const allowBox = document.querySelector(".allow-location");
const areaHint = document.querySelector(".area-hint");
const headerControls = document.querySelector(".header-controls");
const mobileActions = document.createElement("div");
mobileActions.className = "mobile-actions";

function placeMobileItems(e) {
    if (e.matches) {
        weatherInfo.insertBefore(tipBox, tempInfo);
        stage.insertBefore(mobileActions, heroContent);
        mobileActions.append(allowBox, openSearchBtn);
        stage.insertBefore(clockCard, heroContent);
    } else {
        tipHome.append(tipBox);
        clockHome.append(clockCard);
        areaHint.before(allowBox);
        headerControls.prepend(openSearchBtn);
        mobileActions.remove();
    }
}

// city aate hi "Atmos" ki jagah city name
new MutationObserver(() => {
    document.querySelector(".header").classList.add("has-city");
}).observe(cityLocation, { childList: true });

placeMobileItems(mobileQuery);
mobileQuery.addEventListener("change", placeMobileItems);
startClock();