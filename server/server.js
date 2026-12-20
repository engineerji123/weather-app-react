import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
//const PORT = 5000;

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://weather-app-react-liard-eight.vercel.app"
    ]
}));

app.use(express.json());

// Weather API route
app.get("/api/weather", async (req, res) => {
    try {
        const { city } = req.query;

        if (!city) {
            return res.status(400).json({
                message: "City name is required"
            });
        }

        const API_KEY = process.env.OWM_API_KEY;

        if (!API_KEY) {
            return res.status(500).json({
                message: "Weather API key is not configured"
            });
        }

        const weatherURL =
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

        const response = await fetch(weatherURL);
        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json({
                message: data.message || "Weather data not found"
            });
        }

        res.json(data);

    } catch (error) {
        console.error("Weather API Error:", error.message);

        res.status(500).json({
            message: "Internal server error"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Backend running at http://localhost:${PORT}`);
});