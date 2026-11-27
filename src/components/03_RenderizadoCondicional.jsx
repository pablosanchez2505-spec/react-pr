import { useState } from 'react';

export default function RenderizadoCondicional() {
  const [cargando, setCargando] = useState(false);
  const [sesionIniciada, setSesionIniciada] = useState(true);
  const [notificaciones, setNotificaciones] = useState(0);

  if (cargando) {
    return (
      <section className="card">
        <h2>Cargando módulo mediante Early Return...</h2>
        <p className="subtitle">El componente retornó antes de evaluar el JSX principal.</p>
        <button type="button" className="btn" onClick={() => setCargando(false)}>
          Finalizar simulación de carga
        </button>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>3. Renderizado Condicional (y la Trampa del 0)</h2>
      <p className="subtitle">
        Demostración interactiva de los tres patrones de renderizado condicional en JSX.
      </p>

      <div className="btn-row" style={{ marginBottom: '1rem' }}>
        <button type="button" className="btn btn-secondary" onClick={() => setCargando(true)}>
          Probar Early Return (Cargando)
        </button>
        <button type="button" className="btn" onClick={() => setSesionIniciada((prev) => !prev)}>
          Alternar Sesión ({sesionIniciada ? 'Activa' : 'Cerrada'})
        </button>
        <button type="button" className="btn" onClick={() => setNotificaciones((n) => n + 1)}>
          +1 Notificación ({notificaciones})
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => setNotificaciones(0)}
          disabled={notificaciones === 0}
        >
          Marcar todas como leídas
        </button>
      </div>

      <div className="grid-2">
        <div className="box box-success">
          <h3>Operador Ternario (? :)</h3>
          <p>
            Estado actual:{' '}
            {sesionIniciada ? (
              <span className="badge badge-ok">Usuario autenticado</span>
            ) : (
              <span className="badge badge-fail">Acceso como invitado</span>
            )}
          </p>
        </div>

        <div className="box box-danger">
          <h3>La Trampa del 0 (corregida)</h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--body-text)', marginBottom: '0.5rem' }}>
            Antes: <code className="code-inline">notificaciones &amp;&amp; ...</code> pintaba un{' '}
            <strong>0</strong> suelto. Ahora la condición es un booleano:{' '}
            <code className="code-inline">notificaciones &gt; 0 &amp;&amp; ...</code>
          </p>

          <p>
            <span style={{ color: '#34d399', fontWeight: 'bold' }}>
              {notificaciones > 0 && <span>Tienes {notificaciones} avisos</span>}
            </span>
          </p>

          {notificaciones === 0 && (
            <p className="msg-ok">Estás al día. No tienes notificaciones pendientes</p>
          )}
        </div>
      </div>

      <p className="file-hint">
        Archivo para mostrar en VS Code: <code className="code-inline">src/components/03_RenderizadoCondicional.jsx</code>
      </p>
    </section>
  );
}
