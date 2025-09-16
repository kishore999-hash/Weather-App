import axios from 'axios';
import cors from 'cors';
import express from 'express';

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = "fc903947ae8cf16d32950c2b526ad231"; 

app.get('/weather/:city', async (req, res) => {
    const city = req.params.city;
    try {
        const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: "Error fetching weather data" });
    }
});

const PORT = 9999;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
