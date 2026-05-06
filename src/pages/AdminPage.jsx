import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import * as XLSX from 'xlsx'; 
import './AdminPage.css';

export default function AdminPage() {
  const [inscripciones, setInscripciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [filtroIglesia, setFiltroIglesia] = useState('Todas');

  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const q = query(collection(db, "inscripciones"), orderBy("fechaRegistro", "asc"));
        const querySnapshot = await getDocs(q);
        
        const listaInscripciones = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        
        setInscripciones(listaInscripciones);
        setCargando(false);
      } catch (error) {
        console.error("Error obteniendo los datos:", error);
        setCargando(false);
      }
    };

    obtenerDatos();
  }, []);

  const totalInscritos = inscripciones.length;
  const totalHombres = inscripciones.filter(j => j.genero === 'Hombre').length;
  const totalMujeres = inscripciones.filter(j => j.genero === 'Mujer').length;

  const conteoIglesias = inscripciones.reduce((acc, joven) => {
    acc[joven.iglesia] = (acc[joven.iglesia] || 0) + 1;
    return acc;
  }, {});
  
  const datosGrafica = Object.keys(conteoIglesias).map(key => ({
    nombre: key,
    cantidad: conteoIglesias[key]
  }));

  const iglesiasUnicas = ['Todas', ...new Set(inscripciones.map(j => j.iglesia))];
  const inscripcionesFiltradas = filtroIglesia === 'Todas' 
    ? inscripciones 
    : inscripciones.filter(j => j.iglesia === filtroIglesia);

  const exportarAExcel = () => {
    const datosExcel = inscripcionesFiltradas.map((joven, index) => ({
      "N°": index + 1,
      "Nombre Completo": joven.nombre,
      "Género": joven.genero,
      "Tipo Doc.": joven.tipoDocumento,
      "Documento": joven.documento,
      "Teléfono": joven.telefono,
      "Iglesia": joven.iglesia,
      "Municipio": joven.municipio,
      "Pago": joven.pago,
      "Talla Camisa": joven.talla,
      "Tipo Sangre": joven.rh,
      "Toma Medicamentos": joven.tomaMedicamentos,
      "Cuales Medicamentos": joven.cualMedicamento || 'N/A',
      "Problema Médico": joven.problemaMedico,
      "Cual Problema": joven.cualProblema || 'N/A',
      "Acudiente": joven.nombreAcudiente,
      "Tel. Acudiente": joven.telefonoAcudiente,
      "Asiste Familiar": joven.asisteFamiliar,
      "Cual Familiar": joven.cualFamiliar || 'N/A',
      "Fecha de Registro": joven.fechaRegistro ? joven.fechaRegistro.toDate().toLocaleString() : 'N/A'
    }));

    const hoja = XLSX.utils.json_to_sheet(datosExcel);
    const libro = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(libro, hoja, "Inscripciones");

    const nombreArchivo = filtroIglesia === 'Todas' 
      ? 'Campamento_Brajot_General.xlsx' 
      : `Campamento_Brajot_${filtroIglesia}.xlsx`;

    XLSX.writeFile(libro, nombreArchivo);
  };

  return (
    <div className="admin-wrapper">
      <header className="admin-header">
        <div className="header-logo-container">
          <img src="/logo.png" alt="Logo Brajot" className="admin-logo" />
          <div>
            <h1>Panel de Administración BRAJOT</h1>
            <p>Control y Estadísticas del Campamento</p>
          </div>
        </div>
      </header>

      <main className="admin-content">
        
        <div className="stats-container">
          <div className="stat-card highlight-card">
            <h3>Total Inscritos</h3>
            <p className="stat-number">{totalInscritos}</p>
          </div>
          <div className="stat-card">
            <h3>Hombres</h3>
            <p className="stat-number">{totalHombres}</p>
          </div>
          <div className="stat-card">
            <h3>Mujeres</h3>
            <p className="stat-number">{totalMujeres}</p>
          </div>
        </div>

        <section className="chart-section card-box">
          <h2>Comparativa por Iglesias</h2>
          {datosGrafica.length > 0 ? (
            <div className="chart-container">
              {/* Se aumentó la altura general a 450px para compensar los textos inclinados */}
              <ResponsiveContainer width="100%" height={450}>
                {/* Se agrega un margen inferior gigante (bottom: 150) para que los nombres no se corten */}
                <BarChart data={datosGrafica} margin={{ top: 20, right: 30, left: 0, bottom: 150 }}>
                  <XAxis 
                    dataKey="nombre" 
                    stroke="#64748b" 
                    interval={0} /* Fuerza a mostrar absolutamente TODAS las etiquetas, sin omitir ninguna */
                    angle={-45}  /* Inclina el texto a 45 grados */
                    textAnchor="end" /* Ancla el final del texto justo debajo de cada barra */
                  />
                  <YAxis allowDecimals={false} stroke="#64748b" />
                  <Tooltip cursor={{fill: '#f1f5f9'}} />
                  <Bar dataKey="cantidad" fill="#e59a23" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="loading-text">No hay suficientes datos para graficar aún.</p>
          )}
        </section>

        <section className="table-section card-box">
          <div className="table-header-flex">
            <h2>Registro General</h2>
            
            <div className="action-buttons-container">
              <div className="filter-container">
                <label>Filtrar por Iglesia: </label>
                <select 
                  value={filtroIglesia} 
                  onChange={(e) => setFiltroIglesia(e.target.value)}
                  className="filter-select"
                >
                  {iglesiasUnicas.map((iglesia, index) => (
                    <option key={index} value={iglesia}>{iglesia}</option>
                  ))}
                </select>
              </div>
              
              <button onClick={exportarAExcel} className="btn-excel">
                📊 Descargar Excel
              </button>
            </div>
          </div>
          
          {cargando ? (
            <p className="loading-text">Cargando datos de la base de datos...</p>
          ) : (
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>N°</th>
                    <th>Nombre</th>
                    <th>Documento</th>
                    <th>Género</th>
                    <th>Teléfono</th>
                    <th>Iglesia</th>
                    <th>Municipio</th>
                    <th>Pago</th>
                  </tr>
                </thead>
                <tbody>
                  {inscripcionesFiltradas.map((joven, index) => (
                    <tr key={joven.id}>
                      <td>{index + 1}</td>
                      <td>{joven.nombre}</td>
                      <td>{joven.tipoDocumento} {joven.documento}</td>
                      <td>{joven.genero}</td>
                      <td>{joven.telefono}</td>
                      <td>{joven.iglesia}</td>
                      <td>{joven.municipio}</td>
                      <td>
                        <span className={`badge-pago ${joven.pago === 'TOTAL' ? 'pago-total' : 'pago-abono'}`}>
                          {joven.pago}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {inscripcionesFiltradas.length === 0 && (
                    <tr>
                      <td colSpan="8" className="text-center">No hay inscritos en esta iglesia.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}