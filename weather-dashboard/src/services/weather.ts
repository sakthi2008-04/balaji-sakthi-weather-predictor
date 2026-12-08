import type { weather } from "../types/weather";




export async function getweather(city:string): promise<weather>{
    const geoResponse= await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=10&language=en&format=json`);
    if(!geoResponse.ok){
        throw new Error("unable to find");
    }
    const geodata=await geoResponse.json();
    if(!geodata.results?.length){
        throw new Error("city not found");
    }
    const location=geodata.results[0];
    const response= await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`);
    if(!response.ok){
        throw new Error ("unable to find weather");
    }
    const data=await response.json();
    return{
        city:location.name,
        temperature:data.current.temperature_2m,
        humidity:data.current.relative_humidity_2m,
        windspeed:data.current.wind_speed_10m
    }
}