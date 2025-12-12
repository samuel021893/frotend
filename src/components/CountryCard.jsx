export default function CountryCard({ data }) {
const country = data[0];
return (
<div className="card">
<h2>{country.name.common}</h2>
<img src={country.flags.png} width={120} />
<p>Capital: {country.capital}</p>
<p>Región: {country.region}</p>
<p>Población: {country.population.toLocaleString()}</p>
</div>
);
}