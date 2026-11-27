import { useEffect, useState } from 'react';
import ResumenKPIs from './ResumenKPIs.jsx';

const EXPEDIENTES_INICIALES = [
  { id: 101, nombre: 'Lucía Serrano', nota: 8.7, modulos: ['DI', 'PSP', 'AD'] },
  { id: 102, nombre: 'Marcos Vega', nota: 4.3, modulos: ['DI', 'SGE'] },
  { id: 103, nombre: 'Sofía Navarro', nota: 9.5, modulos: ['DI', 'PSP', 'AD', 'PMDM'] }
];

const CLAVE_STORAGE = 'expedientes-dam2';

const cargarExpedientes = () => {
  try {
    const guardado = localStorage.getItem(CLAVE_STORAGE);
    if (guardado) {
      const datos = JSON.parse(guardado);
      if (Array.isArray(datos)) return datos;
    }
  } catch {
  }
  return EXPEDIENTES_INICIALES;
};

const normalizar = (texto) =>
  texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function TarjetaExpediente({ alumno, seleccionado, onSeleccionar }) {
  const aprobado = alumno.nota >= 5;

  return (
    <article
      className="box"
      style={{
        borderColor: seleccionado ? '#38bdf8' : '#334155',
        borderWidth: seleccionado ? '2px' : '1px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>{alumno.nombre}</h3>
        <span className={`badge ${aprobado ? 'badge-ok' : 'badge-fail'}`}>
          {aprobado ? `Aprobado (${alumno.nota})` : `Pendiente (${alumno.nota})`}
        </span>
      </div>

      {alumno.modulos.length > 0 && (
        <div className="btn-row" style={{ marginTop: '0.6rem' }}>
          {alumno.modulos.map((mod) => (
            <span key={`${alumno.id}-${mod}`} className="code-inline">
              {mod}
            </span>
          ))}
        </div>
      )}

      <div className="btn-row">
        <button type="button" className="btn" onClick={() => onSeleccionar(alumno)}>
          {seleccionado ? 'Expediente seleccionado' : 'Seleccionar expediente'}
        </button>
      </div>
    </article>
  );
}

export default function DemoIntegradora() {
  const [expedientes, setExpedientes] = useState(cargarExpedientes);
  const [soloAprobados, setSoloAprobados] = useState(false);
  const [seleccionado, setSeleccionado] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState('nota-desc');

  const [nombreNuevo, setNombreNuevo] = useState('');
  const [notaNueva, setNotaNueva] = useState('');
  const [modulosNuevos, setModulosNuevos] = useState('');
  const [errorForm, setErrorForm] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify(expedientes));
    } catch {
    }
  }, [expedientes]);

  const listaFiltrada = expedientes
    .filter((a) => !soloAprobados || a.nota >= 5)
    .filter((a) => normalizar(a.nombre).includes(normalizar(busqueda.trim())))
    .sort((a, b) => {
      if (orden === 'nota-desc') return b.nota - a.nota;
      if (orden === 'nota-asc') return a.nota - b.nota;
      return a.nombre.localeCompare(b.nombre, 'es');
    });

  const darDeAlta = (e) => {
    e.preventDefault();
    const nombre = nombreNuevo.trim();
    const nota = Number(notaNueva.replace(',', '.'));

    if (!nombre) {
      setErrorForm('El nombre completo es obligatorio.');
      return;
    }
    if (notaNueva.trim() === '' || Number.isNaN(nota) || nota < 0 || nota > 10) {
      setErrorForm('La nota debe ser un número entre 0 y 10.');
      return;
    }

    const modulos = modulosNuevos
      .split(',')
      .map((m) => m.trim().toUpperCase())
      .filter((m) => m !== '');

    const nuevoId = expedientes.reduce((max, a) => Math.max(max, a.id), 100) + 1;
    setExpedientes([...expedientes, { id: nuevoId, nombre, nota, modulos }]);
    setNombreNuevo('');
    setNotaNueva('');
    setModulosNuevos('');
    setErrorForm('');
  };

  const restablecer = () => {
    try {
      localStorage.removeItem(CLAVE_STORAGE);
    } catch {
    }
    setExpedientes(EXPEDIENTES_INICIALES);
    setSeleccionado(null);
  };

  return (
    <>
      <section className="card">
        <h2>6. Ejemplo Integrador: Panel de Expedientes DAM2</h2>
        <p className="subtitle">
          Composición de componentes reutilizables aplicando todas las reglas de JSX.
        </p>

        <form onSubmit={darDeAlta} className="box" style={{ marginBottom: '1rem' }}>
          <h3 style={{ marginTop: 0 }}>Alta de nuevo expediente</h3>
          <div className="grid-2">
            <div>
              <label className="field-label" htmlFor="alta-nombre">Nombre completo (obligatorio)</label>
              <input
                id="alta-nombre"
                type="text"
                className="input"
                value={nombreNuevo}
                onChange={(e) => setNombreNuevo(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="alta-nota">Nota (0 a 10)</label>
              <input
                id="alta-nota"
                type="number"
                min="0"
                max="10"
                step="0.1"
                className="input"
                value={notaNueva}
                onChange={(e) => setNotaNueva(e.target.value)}
              />
            </div>
          </div>
          <label className="field-label" htmlFor="alta-modulos">Módulos (separados por comas, ej. DI, PSP, AD)</label>
          <input
            id="alta-modulos"
            type="text"
            className="input"
            value={modulosNuevos}
            onChange={(e) => setModulosNuevos(e.target.value)}
          />
          {errorForm && <p role="alert" className="msg-error">{errorForm}</p>}
          <div className="btn-row">
            <button type="submit" className="btn">Dar de alta</button>
            <button type="button" className="btn btn-danger" onClick={restablecer}>
              Restablecer datos iniciales
            </button>
          </div>
        </form>

        <ResumenKPIs alumnos={listaFiltrada} />

        <div className="btn-row" style={{ marginBottom: '1rem', alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setSoloAprobados((prev) => !prev)}
          >
            {soloAprobados ? 'Mostrar todos los alumnos' : 'Filtrar solo aprobados (>= 5)'}
          </button>

          <input
            type="search"
            className="input"
            style={{ maxWidth: '240px', marginTop: 0 }}
            placeholder="Buscar alumno por nombre..."
            aria-label="Buscar alumno por nombre"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <select
            className="input"
            style={{ maxWidth: '220px', marginTop: 0 }}
            aria-label="Ordenar expedientes"
            value={orden}
            onChange={(e) => setOrden(e.target.value)}
          >
            <option value="nota-desc">Nota (mayor a menor)</option>
            <option value="nota-asc">Nota (menor a mayor)</option>
            <option value="nombre">Nombre (A–Z)</option>
          </select>

          {seleccionado && (
            <span className="pill">
              Seleccionado: {seleccionado.nombre} (ID #{seleccionado.id})
            </span>
          )}
        </div>

        {listaFiltrada.length === 0 && (
          <p className="empty-state">No se encontraron expedientes con esos criterios</p>
        )}

        <div className="grid-2">
          {listaFiltrada.map((alumno) => (
            <TarjetaExpediente
              key={alumno.id}
              alumno={alumno}
              seleccionado={seleccionado?.id === alumno.id}
              onSeleccionar={setSeleccionado}
            />
          ))}
        </div>

        <p className="file-hint">
          Archivo para mostrar en VS Code: <code className="code-inline">src/components/06_DemoIntegradora.jsx</code>
        </p>
      </section>
    </>
  );
}
