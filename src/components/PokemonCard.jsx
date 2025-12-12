export default function PokemonCard({ data }) {
return (
<div className="card">
<h2>{data.name}</h2>
<img src={data.sprites.front_default} />
<p>Altura: {data.height}</p>
<p>Peso: {data.weight}</p>
<p>Tipo: {data.types[0].type.name}</p>
</div>
);
}