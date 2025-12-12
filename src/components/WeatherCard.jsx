export default function WeatherCard({ data }) {
const weather = data.current_condition[0];
return (
<div className="card">
<h2>Clima actual</h2>
<p>Temperatura: {weather.temp_C}°C</p>
<p>Humedad: {weather.humidity}%</p>
<p>Descripción: {weather.weatherDesc[0].value}</p>
</div>
);
}