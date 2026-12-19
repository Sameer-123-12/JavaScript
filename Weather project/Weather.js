import axios from 'axios';
import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question('Enter city name: ', async (city) =>{
   const apikey = '339af25f394d5ceebbe40830f1fb5a61';
   const url= `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;
   try {
       const res = await axios.get(url);
         console.log(`Current Temperature in ${city} is ${res.data.main.temp}°C`);

        console.log(`Weather: ${res.data.weather[0].description}`);

        console.log(`Humidity: ${res.data.main.humidity}%`);
   }catch(error){
    console.log ('Error fetching weather data: ', error.message)
   } finally {
    rl.close();
   }

})