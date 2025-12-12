import { useState } from "react";
import CountryCard from "./components/CountryCard";
import PokemonCard from "./components/PokemonCard";
import WeatherCard from "./components/WeatherCard";
import SpaceXCard from "./components/SpaceXCard";
import axios from "axios";
import "./App.css";


export default function App() {
const [type, setType] = useState("country");
const [param, setParam] = useState("");
const [data, setData] = useState(null);
const [error, setError] = useState(null);
const [loading, setLoading] = useState(false);


const handleFetch = async () => {
setLoading(true);
setError(null);
setData(null);


try {
let url = "";


if (type === "country") url = `https://restcountries.com/v3.1/name/${param}`;
if (type === "pokemon") url = `https://pokeapi.co/api/v2/pokemon/${param.toLowerCase()}`;
if (type === "weather") url = `https://wttr.in/${param}?format=j1`;
if (type === "spacex") url = `https://api.spacexdata.com/v4/launches/latest`;


const res = await axios.get(url);
setData(res.data);
} catch {
setError("No se encontraron datos o ocurrió un error en la conexión.");
} finally {
setLoading(false);
}
};


return (
<div className="app-container">
<h1>Consumo de APIs</h1>


<div className="form-box">
<select value={type} onChange={(e) => setType(e.target.value)}>
<option value="country">Nombre del país</option>
<option value="pokemon">Nombre del Pokémon</option>
<option value="weather">Ciudad para clima</option>
<option value="spacex">Número de lanzamientos</option>
</select>


{type !== "spacex" && (
<input
placeholder="Ingresa el parámetro"
value={param}
onChange={(e) => setParam(e.target.value)}
/>
)}


<button onClick={handleFetch}>Buscar</button>
</div>


{loading && <p>Cargando...</p>}
{error && <p className="error">{error}</p>}


{data && (
<div className="result-box">
{type === "country" && <CountryCard data={data} />}
{type === "pokemon" && <PokemonCard data={data} />}
{type === "weather" && <WeatherCard data={data} />}
{type === "spacex" && <SpaceXCard data={data} />}
</div>
)}
</div>
);
}