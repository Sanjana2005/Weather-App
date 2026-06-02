const apiKey = "648e05b4a45ba190c737f35ece793b49";

async function getWeather(){

    const city =
    document.getElementById("city").value;

    if(city === ""){

        alert("Please enter a city name");

        return;
    }

    try{

        const response =
        await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        const data =
        await response.json();

        console.log(data);

        if(data.cod != 200){

            alert("City not found");

            return;
        }

        document.getElementById("temp").innerHTML =
        Math.round(data.main.temp) + "°C";

        document.getElementById("cityName").innerHTML =
        data.name;

        document.getElementById("condition").innerHTML =
        data.weather[0].description;

        document.getElementById("humidity").innerHTML =
        data.main.humidity + "%";

        document.getElementById("wind").innerHTML =
        data.wind.speed + " km/h";

        const icon =
        data.weather[0].icon;

        document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${icon}@2x.png`;

        document.getElementById("weatherIcon").style.display =
        "block";

    }
    catch(error){

        console.log(error);

        alert("Error fetching weather data");

    }

}