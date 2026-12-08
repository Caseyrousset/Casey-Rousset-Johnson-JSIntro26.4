/* JS file for Casey Rousset-Johnson's Portfolio openapi.html Page */

// Make variable for main element with display #id
const display = document.getElementById("display");

// First fetch call to get temperature data from Open-Meteo.
async function fetchTemperature() {
    // Url used in fetch call taken from the Open-Media website. San Diego Lat/Long coords used.
    // Used Async/ Await rather than fetch().then as lessons noted it is the more modern method.
    try{
        const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=32.7157&longitude=-117.1647&hourly=temperature_2m&timezone=America%2FLos_Angeles&temperature_unit=fahrenheit");

        // Error catching conditional
        if (!response.ok) {
            throw new Error(`request failed with: ${response.status}`);
        };

        // Make Weather variable to hold parsed data
        const weatherTemp = await response.json();

        // Empty element to be filled
        display.innerHTML = "";

        // iterate on weather data to get only the current day's weather. Wasn't sure what data I wanted to work with and settled with the current day's.
        for (let i = 0 ; i <= 23 ; i++) {

            // Google helped me a lot with getting the time presented in the way I wanted. I wanted to convert the time data into something more pleasant to read.
            const isoString = weatherTemp.hourly.time[i];
            const date = new Date(isoString);
            const timeOnly = date.toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit"
            });

            // Add new paragraphs to the empty element made. Googled the unicode escape sequence to display fahrenheit symbol.
            display.innerHTML += `<p>Temperature at ${timeOnly}: ${weatherTemp.hourly.temperature_2m[i]}\u00B0F </p>`;
        };
    
    // Catch if error occurs. Display error on console. 
    } catch (error) {
        console.error("An error occured: ", error);
    }
};

// Second fetch call to get precipitation data from Open-Meteo.
async function fetchPrecipitation() {
    try{
        // new fetch url provided from by Open-Meteo
        const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=32.7157&longitude=-117.1647&hourly=precipitation_probability,precipitation&timezone=America%2FLos_Angeles&temperature_unit=fahrenheit");

        // Error catching conditional
        if (!response.ok) {
            throw new Error(`request failed with: ${response.status}`);
        };

        // Make variable to hold parsed data
        const weatherPrecip = await response.json();

        // Empty element to be filled with weather data
        display.innerHTML = "";

        // Displaying precipitation data by the hour
        for (let i = 0 ; i <= 23 ; i++) {

            // Time by hour
            const isoString = weatherPrecip.hourly.time[i];
            const date = new Date(isoString);
            const timeOnly = date.toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit"
            });

            // Add new paragraphs to the empty element made.
            display.innerHTML += `<p>Probability of rain at ${timeOnly}: ${weatherPrecip.hourly.precipitation_probability[i]}%</p>`;
        };
    
    // Catch if error occurs. Display error on console. 
    } catch (error) {
        console.error("An error occured: ", error);
    }
};

// Add event listener to Temperature and Precipitation buttons
document
    .getElementById("btn-temperature")
    .addEventListener("click", fetchTemperature);
document
    .getElementById("btn-precipitation")
    .addEventListener("click", fetchPrecipitation);

// New date to present today's date and for footer
const today = new Date();
const sdTime = document.getElementById("sdTime");
sdTime.textContent = `Todays Date: ${today.toDateString()}`;

// ===== FOOTER ===== //

// copied from index.html footer
console.log("Javascript is connected!");

let thisYear = today.getFullYear();

let footer = document.createElement("footer");
document.body.appendChild(footer);

let copyright = document.createElement("p");
copyright.innerHTML = `&copy; ${thisYear} Casey Rousset-Johnson`;
footer.appendChild(copyright);