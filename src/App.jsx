import { useState, useEffect } from "react";
import axios from "axios";
import {Container,Typography,TextField,Button,CircularProgress,Card,CardContent,Box,Paper,
} from "@mui/material";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";

const WeatherApp = () => {
  const [unit, setUnit] = useState("celsius");
  const [city, setCity] = useState("");
  const [searchCity, setSearchCity] = useState("");
  const [weather, setWeather] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const convertToFahrenheit = (celsius) => (celsius * 9) / 5 + 32;

  const API_KEY = "b32973a133672eea91a5dc9c1bf041fb";

  const fetchWeather = async () => {
    if (!searchCity) return;
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=${API_KEY}&units=metric`
      );
      setWeather(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "City not found 🌍");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (searchCity) {
      fetchWeather();
    }
  }, [searchCity]);

  const handleUnitChange = (event, newUnit) => {
    if (newUnit !== null) {
      setUnit(newUnit);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5, textAlign: "center" }}>
      <Paper elevation={7} sx={{ p: 3, bgcolor: "blue", color: "white" }}>
        <Typography variant="h4" gutterBottom>
          🌤️ Weather App
        </Typography>

        <Box display="flex" gap={2} justifyContent="center" mb={3}>
          <TextField
            label="Enter City"
            variant="outlined"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <Button
            variant="contained"
            sx={{ bgcolor: "orange" }}
            onClick={() => setSearchCity(city)}
          >
            Get Weather 🌞
          </Button>
        </Box>

        {loading && (
          <Box sx={{ color: "yellow" }}>
            <CircularProgress size={60} />
          </Box>
        )}

        {error && (
          <Typography color="error" sx={{ mt: 2 }}>
            {error}
          </Typography>
        )}

        {weather && (
          <Card sx={{ mt: 3, p: 2, borderRadius: 3, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h5">🏙️ City: {weather.name}</Typography>

             
              <ToggleButtonGroup
                value={unit}
                exclusive
                onChange={handleUnitChange}
                sx={{ my: 2 }}
              >
                <ToggleButton value="celsius">
                  <Typography variant="body1">°C</Typography>
                </ToggleButton>
                <ToggleButton value="fahrenheit">
                  <Typography variant="body1">°F</Typography>
                </ToggleButton>
              </ToggleButtonGroup>

              
              <Typography variant="h6">
                Temperature:{" "}
                {unit === "celsius"
                  ? weather.main.temp.toFixed(1)
                  : convertToFahrenheit(weather.main.temp).toFixed(1)}
                °{unit === "celsius" ? "C" : "F"}
              </Typography>

              <Typography variant="h6">
                Humidity: {weather.main.humidity}%
              </Typography>
              <Typography variant="body1">
                Description: {weather.weather[0].description}
              </Typography>
              <Box mt={2}>
                <img
                  alt="weather-icon"
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                />
              </Box>
            </CardContent>
          </Card>
        )}
      </Paper>
    </Container>
  );
};

export default WeatherApp;
