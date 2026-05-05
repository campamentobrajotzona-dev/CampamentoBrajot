import { useState } from 'react';
import './PublicPage.css';

const iglesias = Array.from({ length: 29 }, (_, i) => `Iglesia ${i + 1}`);

export default function PublicPage() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '', telefono: '', documento: '',
    tomaMedicamentos: 'NO', cualMedicamento: '',
    rh: '', talla: '',
    nombreAcudiente: '', telefonoAcudiente: '',
    municipio: '', iglesia: '',
    problemaMedico: 'NO', cualProblema: '',
    pago: '', asisteFamiliar: 'NO', cualFamiliar: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Datos del campista:", formData);
    alert("¡Inscripción enviada exitosamente!");
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="page-wrapper">
      {/* ORBES DE LUZ FLOTANTES EN EL FONDO */}
      <div className="glow-blob blob-blue"></div>
      <div className="glow-blob blob-gold"></div>

      {/* BANNER 100% ANCHO */}
      <header className="hero-banner">
        <div className="hero-content">
          <img src="/logo.png" alt="Logo Campamento Brajot" className="camp-logo" />
          <h1>Campamento BRAJOT 2026</h1>
          <p className="camp-subtitle">MMM ZONA 100</p>
          <div className="camp-badges">
            <span className="badge">Valor: $350.000</span>
            <span className="badge">Edades: 13 a 35 años</span>
          </div>
        </div>
      </header>

      {/* CONTENEDOR CENTRAL FLOTANTE */}
      <main className="main-content">
        
        {/* SECCIÓN REGLAMENTO ESTILO PERGAMINO */}
        <section className="parchment-wrapper">
           <div className="parchment-card">
            <h2 className="parchment-title">Reglamento Interno</h2>
            <div className="rules-content">
                <div className="rule-item"><strong>1.</strong> Pertenecer a la iglesia local.</div>
                <div className="rule-item"><strong>2.</strong> Tener el permiso del pastor y líder.</div>
                <div className="rule-item"><strong>3.</strong> Tener el permiso de los padres.</div>
                <div className="rule-item"><strong>4.</strong> Aceptar las condiciones establecidas por la organización del campamento.</div>
                <div className="rule-item"><strong>5.</strong> Aceptar las recomendaciones con respecto a la ropa para el campamento, no escotes, ropa ajustada, prendas sugestivas etc.</div>
                <div className="rule-item"><strong>6.</strong> No se aceptan objetos contundentes como navajas, cuchillos, etc.</div>
                <div className="rule-item"><strong>7.</strong> No se acepta ningún tipo de manifestación sexual como abrazos, besos, etc. entre los participantes.</div>
                <div className="rule-item"><strong>8.</strong> Es obligación de los participantes (a excepción de enfermedad, u otros) participar de las actividades organizadas.</div>
                <div className="rule-item"><strong>9.</strong> Es obligación portar el uniforme establecido para el campamento.</div>
                <div className="rule-item"><strong>10.</strong> Se requiere de la Biblia en los participantes del campamento.</div>
                <div className="rule-item"><strong>11.</strong> Se recomienda llevar un morral por comodidad, no maletas rígidas.</div>
                <div className="rule-item"><strong>12.</strong> Se recomienda llevar ropa adecuada para las actividades del campamento.</div>
                <div className="rule-item"><strong>13.</strong> Informar a la organización del campamento si sufre de alguna enfermedad o condición médica que requiera atención especial o medicamentos.</div>
                <div className="rule-item"><strong>14.</strong> Se recomienda llevar linterna.</div>
                <div className="rule-item"><strong>15.</strong> Cualquier tipo de daño que haga al establecimiento su valor corre por parte del joven.</div>
                <div className="rule-item"><strong>16.</strong> Cumplir con los horarios establecidos por la organización del campamento, como llegada y en el campamento.</div>
                <div className="rule-item"><strong>17.</strong> Se requiere de la totalidad del pago para participar del campamento.</div>
                <div className="rule-item"><strong>18.</strong> No se acepta la devolución del dinero.</div>
                <div className="rule-item"><strong>19.</strong> Las participantes que tengan niños no pueden llevar los niños al campamento.</div>
                <div className="rule-item"><strong>20.</strong> No se aceptan teléfonos celular.</div>
            </div>
          </div>
        </section>

        {/* BOTÓN DE REVELAR */}
        {!showForm && (
          <div className="reveal-button-container">
            <button className="btn-reveal" onClick={() => setShowForm(true)}>
              Acepto el reglamento e Inscribirme
            </button>
          </div>
        )}

        {/* SECCIÓN FORMULARIO ANIMADO */}
        {showForm && (
          <section className="card form-card form-reveal-anim">
            <h2>Hoja de Inscripción</h2>
            <form onSubmit={handleSubmit} className="camp-form">
              
              <div className="form-row">
                <div className="form-group">
                  <label>1. Nombre Completo</label>
                  <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>2. Teléfono</label>
                  <input type="tel" name="telefono" value={formData.telefono} onChange={handleChange} required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>3. Documento (CC o TI)</label>
                  <input type="text" name="documento" value={formData.documento} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>5. Tipo de Sangre (RH)</label>
                  <input type="text" name="rh" placeholder="Ej: O+" value={formData.rh} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>6. Talla de Camisa</label>
                  <select name="talla" value={formData.talla} onChange={handleChange} required>
                    <option value="">Seleccione...</option>
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>7. Nombre de un Acudiente</label>
                  <input type="text" name="nombreAcudiente" value={formData.nombreAcudiente} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>8. Teléfono del Acudiente</label>
                  <input type="tel" name="telefonoAcudiente" value={formData.telefonoAcudiente} onChange={handleChange} required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>9. Municipio de donde viene</label>
                  <input type="text" name="municipio" value={formData.municipio} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>10. Iglesia donde se congrega</label>
                  <select name="iglesia" value={formData.iglesia} onChange={handleChange} required>
                    <option value="">-- Seleccione su iglesia --</option>
                    {iglesias.map((iglesia, index) => (
                      <option key={index} value={iglesia}>{iglesia}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* SECCIÓN MÉDICA */}
              <div className="form-section-box">
                <h3>Información Médica</h3>
                <div className="form-group">
                  <label>4. ¿Toma medicamentos?</label>
                  <select name="tomaMedicamentos" value={formData.tomaMedicamentos} onChange={handleChange}>
                    <option value="NO">NO</option>
                    <option value="SI">SÍ</option>
                  </select>
                </div>
                {formData.tomaMedicamentos === 'SI' && (
                  <div className="form-group inner-fade">
                    <label>¿Cuáles medicamentos?</label>
                    <input type="text" name="cualMedicamento" value={formData.cualMedicamento} onChange={handleChange} required />
                  </div>
                )}

                <div className="form-group">
                  <label>11. ¿Algún problema o condición médica?</label>
                  <select name="problemaMedico" value={formData.problemaMedico} onChange={handleChange}>
                    <option value="NO">NO</option>
                    <option value="SI">SÍ</option>
                  </select>
                </div>
                {formData.problemaMedico === 'SI' && (
                  <div className="form-group inner-fade">
                    <label>¿Cuál problema médico?</label>
                    <input type="text" name="cualProblema" value={formData.cualProblema} onChange={handleChange} required />
                  </div>
                )}
              </div>

              {/* SECCIÓN FINAL */}
              <div className="form-section-box">
                <h3>Detalles Adicionales</h3>
                <div className="form-group">
                  <label>12. Estado del Pago</label>
                  <select name="pago" value={formData.pago} onChange={handleChange} required>
                    <option value="">Seleccione...</option>
                    <option value="ABONO">Abono</option>
                    <option value="TOTAL">Pago Total</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>13. ¿Asiste con algún familiar?</label>
                  <select name="asisteFamiliar" value={formData.asisteFamiliar} onChange={handleChange}>
                    <option value="NO">NO</option>
                    <option value="SI">SÍ</option>
                  </select>
                </div>
                {formData.asisteFamiliar === 'SI' && (
                  <div className="form-group inner-fade">
                    <label>¿Qué familiar? (Ej: Hermano, Primo)</label>
                    <input type="text" name="cualFamiliar" value={formData.cualFamiliar} onChange={handleChange} required />
                  </div>
                )}
              </div>

              <button type="submit" className="btn-submit">Enviar Inscripción BRAJOT</button>
            </form>
          </section>
        )}
      </main>
    </div>
  );
}