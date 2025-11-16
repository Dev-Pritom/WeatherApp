const apiKey="d96aab0c57837edd2cc882e4078d79a6";
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox=document.querySelector(".search input")
const searchBtn=document.querySelector(".search button")
const weatherIcon=document.querySelector(".weather-icon")
let cityName=document.querySelector(".city")
let temparature=document.querySelector(".temp")
let humidity=document.querySelector(".humidity")
let windSpeed=document.querySelector(".wind")
let errorMsg=document.querySelector(".error")
let weatherInfo=document.querySelector(".weather")


    async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if(response.status==404){
    errorMsg.style.display="block";
    weatherInfo.style.display="none";
    }
    else{
    let data=await response.json();
    console.log(data)
    cityName.innerHTML=data.name;
    temparature.innerHTML=Math.round(data.main.temp) +"°C";
    humidity.innerHTML=data.main.humidity +"%";
    windSpeed.innerHTML=data.wind.speed + "Km/h";

   if(data.weather[0].main=="Clear"){
    weatherIcon.src="images/clear.png"
   }
  else if(data.weather[0].main=="Clouds"){
  weatherIcon.src="images/clouds.png"
   }
    else if(data.weather[0].main=="Drizzle"){
  weatherIcon.src="images/drizzle.png"
   }
    else if(data.weather[0].main=="Mist"){
  weatherIcon.src="images/mist.png"
   }
    else if(data.weather[0].main=="Rain"){
  weatherIcon.src="images/rain.png"
   }
    else if(data.weather[0].main=="Snow"){
  weatherIcon.src="images/snow.png"
   }
  document.querySelector(".weather").style.display="block"
  document.querySelector(".error").style.display="none"
    }
    
}
searchBtn.addEventListener("click",()=>{
checkWeather(searchBox.value);
})
 