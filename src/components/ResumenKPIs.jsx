export default function ResumenKPIs({ alumnos }) {
  const total = alumnos.length;
  const media = total > 0 ? alumnos.reduce((acc, a) => acc + a.nota, 0) / total : 0;
  const aprobados = alumnos.filter((a) => a.nota >= 5).length;
  const porcentajeAprobados = total > 0 ? (aprobados / total) * 100 : 0;

  const tarjetas = [
    { id: 'total', etiqueta: 'Total de alumnos', valor: total },
    { id: 'media', etiqueta: 'Nota media del grupo', valor: media.toFixed(2) },
    { id: 'aprobados', etiqueta: '% de aprobados', valor: `${porcentajeAprobados.toFixed(0)} %` }
  ];

  return (
    <div className="kpi-grid">
      {tarjetas.map((t) => (
        <div key={t.id} className="kpi-card">
          <div className="kpi-valor">{t.valor}</div>
          <div className="kpi-etiqueta">{t.etiqueta}</div>
        </div>
      ))}
    </div>
  );
}
