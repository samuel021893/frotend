export default function SpaceXCard({ data }) {
return (
<div className="card">
<h2>Último lanzamiento SpaceX</h2>
<p>Nombre: {data.name}</p>
<p>Fecha: {new Date(data.date_utc).toLocaleString()}</p>
<p>Detalles: {data.details || "Sin detalles"}</p>
</div>
);
}