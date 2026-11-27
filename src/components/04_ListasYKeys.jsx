import { useState } from 'react';

const MODULOS_INICIALES = [
  { id: 'di-01', codigo: 'DI', nombre: 'Desarrollo de Interfaces', horas: 120 },
  { id: 'psp-02', codigo: 'PSP', nombre: 'Programación de Servicios y Procesos', horas: 90 },
  { id: 'ad-03', codigo: 'AD', nombre: 'Acceso a Datos', horas: 120 }
];

export default function ListasYKeys() {
  const [modulos, setModulos] = useState(MODULOS_INICIALES);
  const [nuevoNombre, setNuevoNombre] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [error, setError] = useState('');

  const termino = busqueda.trim().toLowerCase();
  const modulosFiltrados = modulos.filter(
    (m) => m.nombre.toLowerCase().includes(termino) || m.codigo.toLowerCase().includes(termino)
  );

  const agregarModulo = (e) => {
    e.preventDefault();
    const nombre = nuevoNombre.trim();
    if (!nombre) return;

    if (modulos.some((m) => m.nombre.toLowerCase() === nombre.toLowerCase())) {
      setError(`El módulo "${nombre}" ya existe en el catálogo.`);
      return;
    }
    setError('');

    const nuevo = {
      id: `mod-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      codigo: 'OPT',
      nombre: nuevoNombre.trim(),
      horas: 60
    };
    setModulos([nuevo, ...modulos]);
    setNuevoNombre('');
  };

  const eliminarModulo = (idAEliminar) => {
    setModulos(modulos.filter((m) => m.id !== idAEliminar));
  };

  const invertirOrden = () => {
    setModulos([...modulos].reverse());
  };

  return (
    <section className="card">
      <h2>4. Listas Dinámicas con .map() y la prop key</h2>
      <p className="subtitle">
        Cada elemento de la lista utiliza <code className="code-inline">key=&#123;modulo.id&#125;</code> para
        que el algoritmo de reconciliación (Virtual DOM) identifique cambios con precisión.
      </p>

      <form onSubmit={agregarModulo} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <input
          type="text"
          className="input"
          style={{ flex: '1 1 260px', marginTop: 0 }}
          placeholder="Añadir nuevo módulo al principio de la lista..."
          value={nuevoNombre}
          onChange={(e) => {
            setNuevoNombre(e.target.value);
            setError('');
          }}
        />
        <button type="submit" className="btn">Añadir módulo</button>
        <button type="button" className="btn btn-secondary" onClick={invertirOrden}>
          Invertir orden
        </button>
      </form>

      {error && (
        <p role="alert" className="msg-error">{error}</p>
      )}

      <label className="field-label" htmlFor="buscador-modulos">Buscar por nombre o código:</label>
      <input
        id="buscador-modulos"
        type="search"
        className="input"
        placeholder="Ej.: PSP o Acceso"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <p className="subtitle" style={{ marginTop: '0.75rem', marginBottom: 0 }}>
        Mostrando {modulosFiltrados.length} de {modulos.length} módulos
      </p>

      <ul className="list">
        {modulosFiltrados.map((modulo) => (
          <li key={modulo.id} className="list-item">
            <div>
              <span className="pill" style={{ marginRight: '0.6rem' }}>{modulo.codigo}</span>
              <strong>{modulo.nombre}</strong>
              <span style={{ color: 'var(--muted)', marginLeft: '0.5rem', fontSize: '0.85rem' }}>
                ({modulo.horas} h · key: <code className="code-inline">{modulo.id}</code>)
              </span>
            </div>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => eliminarModulo(modulo.id)}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>

      {modulos.length === 0 && (
        <p className="empty-state">No quedan módulos en la lista. Añade uno nuevo arriba.</p>
      )}
      {modulos.length > 0 && modulosFiltrados.length === 0 && (
        <p className="empty-state">Ningún módulo coincide con la búsqueda.</p>
      )}

      <p className="file-hint">
        Archivo para mostrar en VS Code: <code className="code-inline">src/components/04_ListasYKeys.jsx</code>
      </p>
    </section>
  );
}
