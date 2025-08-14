const apiKey = "c5c959122287356eb2ccbd95da0eb6bd"; 

async function getWeather() {
    let city = document.getElementById("city").value;
    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        let res = await fetch(url);
        if (!res.ok) throw new Error("City not found");
        
        let data = await res.json();
        
        document.getElementById("cityName").innerText = `${data.name}, ${data.sys.country}`;
        document.getElementById("temp").innerText = `Temperature: ${data.main.temp}°C`;
        document.getElementById("desc").innerText = `Condition: ${data.weather[0].description}`;
        
        document.getElementById("result").classList.remove("hidden");
    } catch (err) {
        alert(err.message);
    }
}
