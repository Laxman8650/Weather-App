
import {
    searchInput, searchCloseBtn, openSearchBtn, searchOverlay,
    cityLocation, cityName, searchResult, loadingEffect,
    todayDate, myLocation, closeBtn, errorModal, tryAgain,
    errorMsg, errorTitle, locationBtn
} from "./dom.js";

import {
    getForecastData, getLocationName, getWeatherData
} from "./api.js";

import {
    displayCurrentWeather, getWeatherCondition,
    showWeatherIcon, showForecast, showsearchResult
} from "./weather.js";

 let retryAction = null; 
 async function retryCityWeather(latitude, longitude, city, state) {
    loadingEffect.classList.add("active");
   try{
      const retryData= await getForecastData(
        latitude,
        longitude
       );             
    displayCurrentWeather(retryData);
    showForecast(retryData);
    getWeatherCondition(retryData);
    showWeatherIcon(
    retryData.current.weather_code,
    retryData.current.is_day
    );
    updateDate(retryData);
    cityName.textContent = city;
    cityLocation.textContent =  state ? `${city}, ${state}` : city;
    retryAction = null;
    }catch(error){
     showError("Unable to fetch weather data. Please try again.",
             "Weather Unavailable");
     }
    finally {
        loadingEffect.classList.remove("active");
        
    }
 }
 async function retryLocationWeather(latitude, longitude) {
    loadingEffect.classList.add("active");
     let weatherSuccess = false;
     let locationSuccess = false;  
     try{
      const locationData= await getForecastData(
        latitude,
        longitude
       );           
    displayCurrentWeather(locationData);
    showForecast(locationData);
    getWeatherCondition(locationData);
    showWeatherIcon(
    locationData.current.weather_code,
    locationData.current.is_day
    );
    updateDate(locationData);
    weatherSuccess = true;
}
 catch(error){
     showError("Unable to fetch weather data. Please try again.",
             "Weather Unavailable");
     }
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
                    cityLocation.textContent = currentAddress.state &&
                      currentAddress.state !== currLocationName
                       ? `${currLocationName}, ${currentAddress.state}`
                      : currLocationName;
                    locationSuccess = true;               
    }catch(error){
    cityName.textContent = "Current Location";
    cityLocation.textContent = "Current Location";
    }
    finally {
        loadingEffect.classList.remove("active");
        if (weatherSuccess && locationSuccess) {
        retryAction = null;
       }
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


// 2. LOCATION FUNCTION

function getUserLocation() {
    locationBtn.disabled = true;
    locationBtn.innerText = "Processing...";

    navigator.geolocation.getCurrentPosition(
        async (position) => {
            console.log("Success");
            loadingEffect.classList.add("active");

            try {
                // Reverse Geocoding
                try {
                    const userData = await getLocationName(
                        position.coords.latitude,
                        position.coords.longitude
                    );

                    const address = userData.address || {};
                    const locationName =
                        address.city ||
                        address.town ||
                        address.village ||
                        address.county ||
                        address.state ||
                        "Current Location";

                    cityName.textContent = locationName;
                    cityLocation.textContent = address.state &&
                   address.state !== locationName
                     ? `${locationName}, ${address.state}`
                       : locationName;
                     

                } catch (error) {
                    console.log("Location name error:", error.message);
                    cityName.textContent = "Current Location";
                    cityLocation.textContent = "Current Location";
                }

                // Weather API
                try {
                    const newData = await getForecastData(
                        position.coords.latitude,
                        position.coords.longitude
                    );

                    updateDate(newData);
                    displayCurrentWeather(newData);
                    showForecast(newData);
                    getWeatherCondition(newData);
                    showWeatherIcon(
                        newData.current.weather_code,
                        newData.current.is_day
                    );
                   retryAction = null;
                } catch (error) {
                    console.log("Fetch error:", error.message);
                    showError(
                        "Unable to fetch weather data. Please try again.",
                        "Weather Unavailable"
                    );
                    retryAction = () => retryLocationWeather(
                        position.coords.latitude,
                        position.coords.longitude
                    );
                }

            } finally {
                loadingEffect.classList.remove("active");
                locationBtn.disabled = false;
                locationBtn.innerText="Refresh Location"
            }
        },

        (error) => {
            showError(
                "Unable to detect your current location.",
                "Location Unavailable"
            );
            retryAction =  getUserLocation;
            locationBtn.disabled = false;
            locationBtn.innerText = originalText;
            
            console.log(error.code);
            console.log(error.message);
        },

        {
            enableHighAccuracy: false,
            timeout: 20000,
            maximumAge: 60000
        }
    );
}

const originalText = locationBtn.innerText;

// 3. CITY SEARCH + DEBOUNCING

let timerId = null;
searchInput.addEventListener("input", (event) => {

    let city = event.target.value.trim();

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
            showsearchResult(data.results, async (place) => {
                loadingEffect.classList.add("active");
                searchOverlay.classList.remove("active");

                try {
                    const forecastData = await getForecastData(
                        place.latitude,
                        place.longitude
                    );

                    displayCurrentWeather(forecastData);
                    showForecast(forecastData);
                    getWeatherCondition(forecastData);
                    showWeatherIcon(
                        forecastData.current.weather_code,
                        forecastData.current.is_day
                    );
                    updateDate(forecastData);
                    cityName.textContent = place.name;
                    cityLocation.textContent = place.admin1
                    ? `${place.name}, ${place.admin1}`
                    : place.name;
                    retryAction = null;

                } catch (error) {
                    console.log("Weather Error:", error.message);
                    showError(
                        "Unable to fetch weather data. Please try again.",
                        "Weather Unavailable"
                    );
                     retryAction = () => retryCityWeather(
                                   place.latitude,
                                   place.longitude,
                                   place.name,
                                   place.admin1
                    );

                } finally {
                    loadingEffect.classList.remove("active");
                    searchInput.value = "";
                    searchResult.innerHTML = "";
                }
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
            console.log("Retry API Data:", data);
            console.log("City Results:", data.results);
            if (!data.results || data.results.length === 0) {
                searchResult.innerHTML = "City Not Found";
                searchOverlay.classList.add("active");
                retryAction = null;
                return;
            }
            searchInput.value = city;
            retryAction = null;
            searchOverlay.classList.add("active");
             showsearchResult(data.results, async (place) => {
                loadingEffect.classList.add("active");
                searchOverlay.classList.remove("active");
                
                try{
                 const forecastData = await getForecastData(
                        place.latitude,
                        place.longitude
                    );
                    displayCurrentWeather(forecastData);
                    showForecast(forecastData);
                    getWeatherCondition(forecastData);
                    showWeatherIcon(
                        forecastData.current.weather_code,
                        forecastData.current.is_day
                    );
                    updateDate(forecastData);
                    cityName.textContent = place.name;
                    cityLocation.textContent = place.admin1
                      ? `${place.name}, ${place.admin1}`
                    : place.name;
                    retryAction = null;
                }catch(error){
                    showError(
                        "Unable to fetch weather data. Please try again.",
                        "Weather Unavailable"
                    );
                    retryAction = () => retryCityWeather(
                    place.latitude,
                    place.longitude,
                    place.name,
                    place.admin1
                );
                }
         finally{
            loadingEffect.classList.remove("active");
            searchInput.value = "";
            searchResult.innerHTML = "";
        }
     });
     console.log("Search Overlay:", searchOverlay.className);
                 console.log("Search Results HTML:", searchResult.innerHTML);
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

myLocation.addEventListener("click", () => { 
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
