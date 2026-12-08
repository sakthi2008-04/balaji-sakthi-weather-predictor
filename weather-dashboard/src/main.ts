import {getweather} from "./services/weather";
import type { weather } from "./types/weather";

const cityinput=document.getElementById('cityinput') as HTMLInputElement;


const searchbtn=document.getElementById('searchbtn') as HTMLButtonElement;


const cityname=document.getElementById('cityName') as HTMLHeadingElement;

const humidity=document.getElementById('humidity') as HTMLHeadingElement;

const temperature=document.getElementById('temperature') as HTMLHeadingElement;

const windspeed=document.getElementById('windSpeed') as HTMLHeadingElement;

const message=document.getElementById('message') as HTMLParagraphElement;


function displayweather(data:weather):void{
  cityname.textContent=data.city;
  temperature.textContent=`${data.temperature}deg celsius`;
  windspeed.textContent=`${data.windspeed}km/h`;
  humidity.textContent=`${data.humidity}%`;
}
  async function searchweather():Promise<void>{
    const city=cityinput.value.trim();
    if(!city){
      message.textContent="please enter city name";
      return;
    }
    try{
      message.textContent="loding..";
      const weatherdata=await getweather(city);
      displayweather(weatherdata);
      message.textContent='';
    }
    catch(error){
      message.textContent=error instanceof Error? error.message : 'something went wrong';
    }
    }
  searchbtn.addEventListener('click',searchweather);

    cityinput.value=" ";
    searchweather();