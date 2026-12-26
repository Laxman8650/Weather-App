
export async function getWeatherData(city){
    const URL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=10&language=en&countryCode=IN&format=json`;
    const response = await fetch(URL);
    if(!response.ok){
        throw new Error(`HTTP error! Status: ${response.status}`);
    }
     const data = await response.json();
    if(!data || typeof data !=="object" || (data.results !== undefined && !Array.isArray(data.results))){
      throw new Error("Invalid API Response"); 
    }
    return data;
}

export async function getForecastData(latitude,longitude) {
    const URL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=uv_index,surface_pressure,is_day,temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=sunrise,sunset,weather_code,temperature_2m_max,temperature_2m_min,uv_index_max&timezone=auto`;
    const response = await fetch(URL);
    if(!response.ok){
        throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const forecastData = await response.json();
    if (
    !forecastData ||
    typeof forecastData !== "object" ||
    !forecastData.current ||
    typeof forecastData.current !== "object" ||
    !forecastData.daily ||
    typeof forecastData.daily !== "object"
) {
    throw new Error("Invalid API Response");
}
    return forecastData;
}

export async function getLocationName(latitude,longitude){
    const URL =`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`;
    const response = await fetch(URL);
    if(!response.ok){
        throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const userLocation = await response.json();
    if(!userLocation || typeof userLocation !== "object" || !userLocation.address || typeof userLocation.address !== "object"  ||
    !userLocation.display_name || typeof userLocation.display_name !== "string" ){
      throw new Error("Invalid API Response");
    }
    return userLocation;
}