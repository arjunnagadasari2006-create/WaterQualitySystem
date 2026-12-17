
// Store the values entered by the user
let waterData = {
    ph: 0,
    tds: 0,
    turbidity: 0,
    temperature: 0
};

// Update dashboard using user input
function updateWaterQuality() {

    const ph = document.getElementById("phInput").value;
    const tds = document.getElementById("tdsInput").value;
    const turbidity = document.getElementById("turbidityInput").value;
    const temperature = document.getElementById("temperatureInput").value;

    // Check whether all fields are filled
    if (
        ph === "" ||
        tds === "" ||
        turbidity === "" ||
        temperature === ""
    ) {
        alert("Please enter all four sensor values.");
        return;
    }

    waterData.ph = Number(ph);
    waterData.tds = Number(tds);
    waterData.turbidity = Number(turbidity);
    waterData.temperature = Number(temperature);

    // Validate input values
    if (
        !Number.isFinite(waterData.ph) ||
        !Number.isFinite(waterData.tds) ||
        !Number.isFinite(waterData.turbidity) ||
        !Number.isFinite(waterData.temperature) ||
        waterData.ph < 0 || waterData.ph > 14 ||
        waterData.tds < 0 ||
        waterData.turbidity < 0
    ) {
        alert("Please enter valid sensor values.");
        return;
    }

    // Display the entered values
    document.getElementById("phValue").textContent = waterData.ph;
    document.getElementById("tdsValue").textContent = waterData.tds;
    document.getElementById("turbidityValue").textContent = waterData.turbidity;
    document.getElementById("temperatureValue").textContent = waterData.temperature;

    // Check water quality
    checkWaterQuality();

    // Update the time
    document.getElementById("lastUpdated").textContent =
        "Last Updated: " + new Date().toLocaleTimeString();
}

// Check water quality
function checkWaterQuality() {

    const status = document.getElementById("qualityStatus");

    if (
        waterData.ph >= 6.5 &&
        waterData.ph <= 8.5 &&
        waterData.tds <= 300 &&
        waterData.turbidity <= 5
    ) {
        status.textContent = "🟢 GOOD RANGE";
        status.className = "good";
    }
    else if (
        waterData.ph >= 6.0 &&
        waterData.ph <= 9.0 &&
        waterData.tds <= 500 &&
        waterData.turbidity <= 10
    ) {
        status.textContent = "🟡 ACCEPTABLE RANGE";
        status.className = "average";
    }
    else {
        status.textContent = "🔴 OUTSIDE SET LIMITS";
        status.className = "bad";
    }
}














// ===============================
// HIVE MQ MQTT CONFIGURATION
// ===============================

// const MQTT_SERVER =
//     "wss://57805f83a6a0489095b8d78da8d80d84.s1.eu.hivemq.cloud:8884/mqtt";

// const MQTT_USERNAME = "esp32_water";
// const MQTT_PASSWORD = "esp32_water";


// // ===============================
// // CONNECT TO MQTT
// // ===============================

// const client = mqtt.connect(MQTT_SERVER, {

//     username: MQTT_USERNAME,
//     password: MQTT_PASSWORD,

//     clientId:
//         "dashboard_" +
//         Math.random().toString(16).substring(2, 10),

//     clean: true,

//     connectTimeout: 4000,

//     reconnectPeriod: 1000
// });


// // ===============================
// // MQTT CONNECTED
// // ===============================

// client.on("connect", function () {

//     console.log("MQTT connected!");

//     document.getElementById("deviceStatus").textContent =
//         "MQTT Connected";

//     document.getElementById("statusIndicator").style.background =
//         "#22c55e";


//     // Subscribe to water-quality topics

//     client.subscribe("waterquality/ph");

//     client.subscribe("waterquality/tds");

//     client.subscribe("waterquality/turbidity");

//     client.subscribe("waterquality/temperature");

//     client.subscribe("waterquality/status");

// });


// // ===============================
// // RECEIVE MQTT MESSAGE
// // ===============================

// client.on("message", function (topic, message) {

//     const value = message.toString();

//     console.log(
//         "Topic:",
//         topic,
//         "Value:",
//         value
//     );


//     if (topic === "waterquality/ph") {

//         document.getElementById("phValue").textContent =
//             value;

//     }


//     if (topic === "waterquality/tds") {

//         document.getElementById("tdsValue").textContent =
//             value;

//     }


//     if (topic === "waterquality/turbidity") {

//         document.getElementById("turbidityValue").textContent =
//             value;

//     }


//     if (topic === "waterquality/temperature") {

//         document.getElementById("temperatureValue").textContent =
//             value;

//     }


//     if (topic === "waterquality/status") {

//         document.getElementById("deviceStatus").textContent =
//             value;

//     }


//     updateWaterQuality();

//     updateTime();

// });


// // ===============================
// // MQTT ERROR
// // ===============================

// client.on("error", function (error) {

//     console.error("MQTT Error:", error);

//     document.getElementById("deviceStatus").textContent =
//         "MQTT Connection Error";

//     document.getElementById("statusIndicator").style.background =
//         "#ef4444";

// });


// // ===============================
// // MQTT DISCONNECTED
// // ===============================

// client.on("offline", function () {

//     console.log("MQTT Offline");

//     document.getElementById("deviceStatus").textContent =
//         "MQTT Offline";

//     document.getElementById("statusIndicator").style.background =
//         "#ef4444";

// });


// // ===============================
// // WATER QUALITY
// // ===============================

// function updateWaterQuality() {

//     const ph =
//         parseFloat(
//             document.getElementById("phValue").textContent
//         );

//     const tds =
//         parseFloat(
//             document.getElementById("tdsValue").textContent
//         );

//     const turbidity =
//         parseFloat(
//             document.getElementById("turbidityValue").textContent
//         );


//     const status =
//         document.getElementById("qualityStatus");


//     // GOOD

//     if (
//         ph >= 6.5 &&
//         ph <= 8.5 &&
//         tds <= 300 &&
//         turbidity <= 5
//     ) {

//         status.textContent =
//             "🟢 GOOD TO DRINK";

//         status.className = "good";

//     }


//     // AVERAGE

//     else if (
//         ph >= 6.0 &&
//         ph <= 9.0 &&
//         tds <= 500 &&
//         turbidity <= 10
//     ) {

//         status.textContent =
//             "🟡 AVERAGE";

//         status.className = "average";

//     }


//     // BAD

//     else {

//         status.textContent =
//             "🔴 NOT GOOD TO DRINK";

//         status.className = "bad";

//     }

// }


// // ===============================
// // LAST UPDATED
// // ===============================

// function updateTime() {

//     const now = new Date();

//     document.getElementById("lastUpdated").textContent =
//         "Last Updated: " +
//         now.toLocaleTimeString();

// }