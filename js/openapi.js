/* JS file for Casey Rousset-Johnson's Portfolio openapi.html Page */

// variable to remove placeholder text and replace with chart
const placeholder = document.getElementById("placeholder");

// variable for canvas element to display chart during fetch call
const canvas = document.getElementById("weatherChart");

// Open variable for chart
let weatherChart;

// Make variable for main element with display #id
const display = document.getElementById("display");

/* =============== FETCH CALL 1 =============== */

// First fetch call to get temperature data from Open-Meteo.
async function fetchTemperature() {
    // remove placeholder text
    placeholder.style.display = "none";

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

        // get x and y values for chart. x = time, y = temperature
        // use the slice() method to get the hours from the following day from the API response.
        const xValues = weatherTemp.hourly.time.slice(24, 48);
        const yValues = weatherTemp.hourly.temperature_2m.slice(24, 48);

        // Use toLocaleTimeString to format the time values for the x-axis of the chart.
        // Needed google to help me with the following code for time formatting.
        const timeValues = xValues.map((time) => {
            return new Date(time).toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit"
            });
        });

        // destroy previous chart if it exists to prevent multiple charts from being created.
        if (weatherChart) {
            weatherChart.destroy();
        }

        // Create new chart. Used w3schools Chart.js. ctx seems to be the standard naming convention and stands for context
        const ctx = document.getElementById("weatherChart");

        // Display chart
        canvas.style.display = "block";

        // fill empty chart variable with new chart data.
        weatherChart = new Chart(ctx, {
            type: "line",
            data: {
                labels: timeValues,
                datasets: [{
                    // degree symbol is shift+option(alt on my keyboard)+8
                    label: "Temperature (°F)",
                    fill: true,
                    tenstion: 0.1,
                    pointRadius: 3,
                    pointBackgroundColor: "#ff8400",
                    borderColor: "#4bc0c0",
                    borderWidth: 1,
                    borderRadius: 6,
                    backgroundColor: "#4bc0c033",
                    data: yValues,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRation: true,
                plugins: {
                    legend: {display:false},
                    title: {
                        display: true,
                        text: "Tomorrow's Temperature Forcast in San Diego, CA",
                        font: {size: 16},
                        color: "#e4bc92"
                    }
                },
                scales: {
                    y: {
                        title: {
                            display: true,
                            text: "Temperature (°F)",
                            color: "#e4bc92"
                        },
                        grid: {
                            color: "#c0c9c5"
                        },
                            ticks: {
                                color: "#c0c9c5"
                            }
                    },
                    x: {
                        title: {
                            display: true,
                            text: "Time of Day",
                            color: "#e4bc92"
                        },
                        grid: {
                            color: "#c0c9c5"
                        },
                            ticks: {
                                color: "#c0c9c5"
                            }
                    }
                }
            }
        });
    
    // Catch if error occurs. Display error on console. 
    } catch (error) {
        console.error("An error occured: ", error);
    }
};

/* =============== FETCH CALL 2 =============== */

// Second fetch call to get precipitation data from Open-Meteo.
async function fetchPrecipitation() {
    // remove placeholder text
    placeholder.style.display = "none";
    try{
        // new fetch url provided from by Open-Meteo
        const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=32.7157&longitude=-117.1647&hourly=precipitation_probability");

        // Error catching conditional
        if (!response.ok) {
            throw new Error(`request failed with: ${response.status}`);
        };

        // Make variable to hold parsed data
        const weatherPrecip = await response.json();

        // get x and y values for chart. x = time, y = precipitation probability
        // use the slice() method to get the hours from the following day from the API response.
        const xValues = weatherPrecip.hourly.time.slice(24, 48);
        const yValues = weatherPrecip.hourly.precipitation_probability.slice(24, 48);

        // ======================= Add some hiking suggestions based on wether ============
        //  Scrapped for now, may revisit it at a later time.
        
        // let hikingCondition = document.querySelector("#hiking-condition");
        // let existingMessage = hikingCondition.querySelector("p");

        // if (existingMessage) {
        //     existingMessage.remove();
        // }

        // let goHiking = document.createElement("p");

        // if (yValues.some((num) => num < 10)) {
        //     goHiking.textContent = "Doesn't look like it will rain!";
        // } else {
        //     goHiking.textContent = "Chance of rain, better come prepared!";
        // }

        // hikingCondition.appendChild(goHiking);

        // copied from fetch call 1 x value section
        const timeValues = xValues.map((time) => {
            return new Date(time).toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit"
            });
        });

        // destroy previous chart if it exists
        if (weatherChart) {
            weatherChart.destroy();
        }

        const ctx = document.getElementById("weatherChart");

        // Display chart
        canvas.style.display = "block";

        weatherChart = new Chart(ctx, {
            type: "bar",
            data: {
                labels: timeValues,
                datasets: [{
                    label: "Probability of Rain (%)",
                    backgroundColor: "#4bc0c0",
                    borderWidth: 1,
                    borderRadius: 6,
                    data: yValues,
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {display: false},
                    title: {
                        display: true,
                        text: "Tomorrow's Chance of Rain in San Diego, CA",
                        font: {size: 16},
                        color: "#e4bc92"
                    }
                },
                scales: {
                    y:{
                        beginAtZero: true,
                        max: 100,
                        title: {
                            display: true,
                            text: "Rain Probability (%)",
                            color: "#e4bc92"
                        },
                        grid: {
                            color: "#c0c9c5"
                        },
                        ticks: {
                            color: "#c0c9c5"
                        }
                    },
                    x:{
                        title: {
                            display: true,
                            text: "Time of Day",
                            color: "#e4bc92"
                        },
                        grid: {
                            color: "#c0c9c5"
                        },
                        ticks: {
                            color: "#c0c9c5"
                        }
                    }
                }
            }
        });
    
    // Catch if error occurs. Display error on console. 
    } catch (error) {
        console.error("An error occured: ", error);
    }
};

/* =============== EVENT LISTENERS: BUTTONS =============== */

// Add event listener to Temperature and Precipitation buttons
document
    .getElementById("btn-temperature")
    .addEventListener("click", fetchTemperature);
document
    .getElementById("btn-precipitation")
    .addEventListener("click", fetchPrecipitation);


/* =============== Tomorrow's Date =============== */

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);

let tomorrowDate = document.getElementById("tomorrow-date");
let tomorrowTag = document.createElement("h2");
tomorrowTag.textContent = `Tomorrow's date: ${tomorrow.toDateString()}`;
tomorrowDate.appendChild(tomorrowTag);

/* =============== FOOTER =============== */

// New date to present today's date and for footer
const today = new Date();

// copied from index.html footer
console.log("Javascript is connected!");

let thisYear = today.getFullYear();

let footer = document.createElement("footer");
document.body.appendChild(footer);

let copyright = document.createElement("p");
copyright.innerHTML = `&copy; ${thisYear} Casey Rousset-Johnson`;
footer.appendChild(copyright);
footer.style.display = "flex";
footer.style.marginLeft = "20px";