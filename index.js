import express from "express"
import axios from "axios"
import bodyParser from "body-parser";

// Initializing express & variables 
const app = express();
const PORT = 3000;
const API_URL = "https://api.openweathermap.org/data/2.5/weather";
const API_LOC_URL = "https://ipecho.io/my";
const apiKey = process.env.API_KEY;
const units = "metric";
const lang = "pt";

// Middlewares
app.use(express.static('public'));
app.use(bodyParser.urlencoded({extended:true}));

// HTTP Requests
app.get("/", async (req, res)=>{
    try {
        const locationInfo = await axios.get(API_LOC_URL);
        const response = await axios.get(`${API_URL}`,{
            params:{ 
                lat:locationInfo.data.latitude,
                lon:locationInfo.data.longitude,
                units: units,
                lang: lang,
                apiKey: apiKey
            }
        });
        const result = response.data;
        res.render("index.ejs", {content: result});
    } catch (error) {
        console.log(`${error}`);
    }
});


app.listen(PORT, ()=>{
    console.log(`Weather App server running on port ${PORT}`);
});