import { useRef, useState } from 'react';

const PAYLOADS_XSS = [
  { etiqueta: 'Payload 1: <script>', valor: `<script>alert('XSS 1')</script>` },
  { etiqueta: 'Payload 2: <img onerror>', valor: `<img src=x onerror="alert('XSS 2')" />` },
  { etiqueta: 'Payload 3: <a javascript:>', valor: `<a href="javascript:alert('XSS 3')">Pulsa aquí</a>` }
];

export default function EventosYSeguridadXSS() {
  const [historial, setHistorial] = useState([]);
  const contadorId = useRef(0);
  const [entradaUsuario, setEntradaUsuario] = useState(PAYLOADS_XSS[1].valor);

  const registrarEvento = (texto) => {
    contadorId.current += 1;
    const nuevo = { id: contadorId.current, texto };
    setHistorial((prev) => [nuevo, ...prev].slice(0, 5));
  };

  const manejarClickSimple = () => {
    registrarEvento(`Clic simple registrado a las ${new Date().toLocaleTimeString()}`);
  };

  const manejarConParametro = (accion) => {
    registrarEvento(`Acción ejecutada con parámetro: "${accion}"`);
  };

  return (
    <section className="card">
      <h2>5. Manejo de Eventos y Protección Nativa contra XSS</h2>
      <p className="subtitle">
        Prueba los botones de eventos y comprueba cómo JSX neutraliza automáticamente código HTML/JS malicioso.
      </p>

      <div className="grid-2">
        <div className="box box-success">
          <h3>Sintaxis de Eventos (Synthetic Events)</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--body-text)' }}>Historial (últimos 5 eventos):</p>
          {historial.length === 0 ? (
            <p className="empty-state">Ninguno todavía</p>
          ) : (
            <ul className="list">
              {historial.map((ev) => (
                <li key={ev.id} className="list-item">
                  <span style={{ color: 'var(--primary)' }}>{ev.texto}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="btn-row">
            <button type="button" className="btn" onClick={manejarClickSimple}>
              onClick=&#123;fn&#125;
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => manejarConParametro('Exportar PDF')}
            >
              onClick=&#123;() =&gt; fn(arg)&#125;
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => setHistorial([])}
              disabled={historial.length === 0}
            >
              Limpiar historial
            </button>
          </div>
        </div>

        <div className="box box-warn">
          <h3>Escapado automático contra XSS</h3>
          <label htmlFor="xss-input">Introduce HTML o un payload XSS:</label>
          <input
            id="xss-input"
            type="text"
            className="input"
            value={entradaUsuario}
            onChange={(e) => setEntradaUsuario(e.target.value)}
          />
          <div className="btn-row">
            {PAYLOADS_XSS.map((p, i) => (
              <button
                key={p.etiqueta}
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setEntradaUsuario(p.valor);
                  registrarEvento(`Cargado payload XSS de prueba #${i + 1}`);
                }}
              >
                Cargar payload XSS de prueba {i + 1}
              </button>
            ))}
          </div>
          <div
            style={{
              marginTop: '0.75rem',
              padding: '0.65rem',
              backgroundColor: 'var(--surface)',
              borderRadius: '8px',
              fontFamily: 'Consolas, monospace',
              fontSize: '0.85rem',
              wordBreak: 'break-all'
            }}
          >
            Salida renderizada segura: {entradaUsuario}
          </div>
        </div>
      </div>

      <p className="file-hint">
        Archivo para mostrar en VS Code: <code className="code-inline">src/components/05_EventosYSeguridadXSS.jsx</code>
      </p>
    </section>
  );
}
