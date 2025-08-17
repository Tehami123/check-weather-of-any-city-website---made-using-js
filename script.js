const weatherform = document.querySelector(".WeatherForm");
const cityinput = document.querySelector(".CityInput");
const card = document.querySelector(".card");
const apikey = "a5031f64f44ead9ba47e5b5229d8043d";

weatherform.addEventListener("submit", async (event) => {
  event.preventDefault();
  const city = cityinput.value;
  if (city) {
    try {
      const weatherdata = await getweatherdata(city);
      displayweatherinfo(weatherdata);
    } catch (error) {
      console.error(error);
      displayerror(error);
    }
  } else {
    displayerror("Please enter a city");
  }
});

async function getweatherdata(city) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;

  const response = await fetch(apiUrl);

  if (!response.ok) {
    throw new Error("could not  fetch weaher data");
  } else {
    return await response.json();
  }
}
function displayweatherinfo(data) {
  const {
    name: city,
    main: { temp, humidity },
    weather: [{ description, id }],
  } = data;

  card.textContent = "";
  card.style.display = "flex";

  const cityDisplay = document.createElement("h1");
  const tempDisplay = document.createElement("p");
  const humidityDisplay = document.createElement("p");
  const descDisplay = document.createElement("p");
  const weathereEmoji = document.createElement("p");

  cityDisplay.textContent = city;
  // tempDisplay.textContent = `${(temp - 273.15).toFixed(1)}C`; // temp in celcius
  tempDisplay.textContent = `${((temp - 273.15)*(9/5) + 32).toFixed(1)}F`; //temp in fahrenheit
humidityDisplay.textContent = `Humidity: ${humidity}`
descDisplay.textContent = description
weathereEmoji.textContent = getweatheremoji(id)

  cityDisplay.classList.add("CityDisplay");
  tempDisplay.classList.add("Temperature");
  humidityDisplay.classList.add("HumidityDisplay")
descDisplay.classList.add("descDisplay")
weathereEmoji.classList.add("WeatherEmoji")

  card.appendChild(cityDisplay);
  card.appendChild(tempDisplay);
  card.appendChild(humidityDisplay)
card.append(descDisplay)
card.append(weathereEmoji)
}
function getweatheremoji(weatherid) {
    switch(true){
        case(weatherid >= 200 && weatherid < 300):
        return "⚡";
        case(weatherid >= 300 && weatherid < 400):
        return "☔";
        case(weatherid >= 500 && weatherid < 600):
        return "☔";
        case(weatherid >= 600 && weatherid < 700):
        return "❄";
        case(weatherid >= 700 && weatherid < 800):
        return "🌫";
        case(weatherid === 800):
        return "🌞";
        case(weatherid >= 801 && weatherid < 810):
        return "☁";
        default:
            return "❓";
    }


}
function displayerror(message) {
  const errordisplay = document.createElement("p");
  errordisplay.textContent = message;
  errordisplay.classList.add("ErrorDisplay");
  card.textContent = "";
  card.style.display = "flex";
  card.appendChild(errordisplay);
}
