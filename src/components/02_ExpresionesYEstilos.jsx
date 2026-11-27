import { useState } from 'react';

const formatearEuros = (cantidad) => `${cantidad.toFixed(2)} €`;

const TIPOS_IVA = [
  { id: 'general', etiqueta: 'General (21%)', porcentaje: 21 },
  { id: 'reducido', etiqueta: 'Reducido (10%)', porcentaje: 10 },
  { id: 'superreducido', etiqueta: 'Superreducido (4%)', porcentaje: 4 }
];

export default function ExpresionesYEstilos() {
  const [precioBase, setPrecioBase] = useState(100);
  const [tipoIva, setTipoIva] = useState('general');
  const [descuentoTexto, setDescuentoTexto] = useState('0');
  const [colorDestacado, setColorDestacado] = useState('#38bdf8');

  const descuento = Math.min(50, Math.max(0, Number(descuentoTexto) || 0));
  const porcentajeIva = TIPOS_IVA.find((t) => t.id === tipoIva).porcentaje;

  const importeDescontado = precioBase * (descuento / 100);
  const baseImponible = precioBase - importeDescontado;
  const cuotaIva = baseImponible * (porcentajeIva / 100);
  const totalFinal = baseImponible + cuotaIva;

  const estiloTarjetaDinamica = {
    backgroundColor: 'var(--surface-alt)',
    border: `2px solid ${colorDestacado}`,
    borderRadius: '10px',
    padding: '1rem',
    transition: 'border-color 0.2s ease'
  };

  return (
    <section className="card">
      <h2>2. Expresiones JavaScript &#123; &#125; y Estilos en Línea</h2>
      <p className="subtitle">
        Las llaves son una ventana directa a JavaScript dentro del marcado JSX.
      </p>

      <div className="grid-2">
        <div className="box">
          <h3>Calculadora fiscal con descuento e IVA</h3>
          <label htmlFor="precio-input">Precio base (€):</label>
          <input
            id="precio-input"
            type="number"
            min="0"
            className="input"
            value={precioBase}
            onChange={(e) => setPrecioBase(Number(e.target.value) || 0)}
          />

          <label className="field-label" htmlFor="iva-select">Tipo de IVA:</label>
          <select
            id="iva-select"
            className="input"
            value={tipoIva}
            onChange={(e) => setTipoIva(e.target.value)}
          >
            {TIPOS_IVA.map((t) => (
              <option key={t.id} value={t.id}>{t.etiqueta}</option>
            ))}
          </select>

          <label className="field-label" htmlFor="descuento-input">Descuento (%), de 0 a 50:</label>
          <input
            id="descuento-input"
            type="number"
            min="0"
            max="50"
            className="input"
            value={descuentoTexto}
            onChange={(e) => setDescuentoTexto(e.target.value)}
            onBlur={() => setDescuentoTexto(String(descuento))}
          />

          <ul className="list">
            <li className="list-item">
              <span>Precio base:</span>
              <strong>{formatearEuros(precioBase)}</strong>
            </li>
            <li className="list-item">
              <span>Importe descontado ({descuento}%):</span>
              <strong>-{formatearEuros(importeDescontado)}</strong>
            </li>
            <li className="list-item">
              <span>Base imponible:</span>
              <strong>{formatearEuros(baseImponible)}</strong>
            </li>
            <li className="list-item">
              <span>Cuota de IVA ({porcentajeIva}%):</span>
              <strong>{formatearEuros(cuotaIva)}</strong>
            </li>
            <li className="list-item">
              <span>Total final:</span>
              <strong
                style={{
                  color: descuento > 0 ? '#10b981' : 'inherit',
                  fontSize: descuento > 0 ? '1.1rem' : '1rem'
                }}
              >
                {formatearEuros(totalFinal)}
              </strong>
            </li>
            <li className="list-item">
              <span>Valores ignorados (true/false/null):</span>
              <strong>[{true}{false}{null}{undefined}] (vacío)</strong>
            </li>
          </ul>
        </div>

        <div style={estiloTarjetaDinamica}>
          <h3 style={{ color: colorDestacado, marginTop: 0 }}>
            Estilos en línea con style=&#123;&#123; camelCase &#125;&#125;
          </h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--body-text)' }}>
            El borde y el título de este recuadro se calculan dinámicamente desde un objeto
            JavaScript usando <code className="code-inline">border</code> y <code className="code-inline">color</code>.
          </p>

          <div className="btn-row">
            <button type="button" className="btn" onClick={() => setColorDestacado('#38bdf8')}>
              Azul Cyan
            </button>
            <button type="button" className="btn" style={{ backgroundColor: '#059669' }} onClick={() => setColorDestacado('#10b981')}>
              Verde Esmeralda
            </button>
            <button type="button" className="btn" style={{ backgroundColor: '#d97706' }} onClick={() => setColorDestacado('#f59e0b')}>
              Ámbar
            </button>
          </div>
        </div>
      </div>

      <p className="file-hint">
        Archivo para mostrar en VS Code: <code className="code-inline">src/components/02_ExpresionesYEstilos.jsx</code>
      </p>
    </section>
  );
}
