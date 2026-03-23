import { useState, useEffect } from 'react'

function App() {
  const [dispositivos, setDispositivos] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null);
  const [nombre, setNombre] = useState('');
  const [familia, setFamilia] = useState('');
  const [estado, setEstado] = useState('Encendido');
  const [isDark, setIsDark] = useState(false);

  // 1. CARGA INICIAL (GET)
  useEffect(() => {
    fetch('http://localhost:8080/devices')
      .then(res => res.json())
      .then(datos => {
        setDispositivos(datos.map(d => ({ 
          id: d.id, 
          nombre: d.name,
          familia: d.deviceFamily,
          estado: d.status         
        })));
      }); // Aquí se cierra el .then
  }, []); // Aquí se cierra el useEffect correctamente

  // 2. GUARDAR (POST)
  const handleGuardar = async (e) => {
    e.preventDefault();
    const datosParaEnviar = {
      name: nombre,
      deviceFamily: familia,
      status: estado
    };

    try {
      const res = await fetch('http://localhost:8080/devices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datosParaEnviar),
      });

      if (res.ok) {
        const datosServidor = await res.json();
        const dispositivoParaLaLista = { 
          id: datosServidor.id, 
          nombre: nombre,
          familia: familia,
          estado: estado
        };
        setDispositivos(prevDispositivos => [...prevDispositivos, dispositivoParaLaLista]);
        setNombre(''); 
        setFamilia('');
        setEstado('Encendido');
      } else {
        const errorData = await res.json();
        alert(`Error: ${errorData.message}`);
      }
    } catch (error) {
      console.error("Error de red:", error);
    }
  };

  // FUNCION PARA CAMBIAR DE CLARO A OSCURO
  const toggleTheme = () => {
  setIsDark(prev => {
    const newTheme = !prev;
    // Guardamos la selección.
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
    return newTheme;
  });
};

  // Estructura de la web (DENTRO de App)
return (
  <div className={isDark ? 'dark' : ''}>
    <div className="app-viewport">
      
      <nav className="nav-header">
        <h1 className="nav-title">API Gestión de Dispositivos</h1>
        <button onClick={toggleTheme} className="btn-theme">
          {isDark ? '☀️ Modo Claro' : '🌙 Modo Oscuro'}
        </button>
      </nav>
      
      <main className="p-4 md:p-8 space-y-6">
{/* FORMULARIO */}
        <section className="card-container">
          <h2 className="card-title">Nuevo Dispositivo</h2>
          <form className="flex flex-wrap md:flex-nowrap gap-4" onSubmit={handleGuardar}>
            <input 
              type="text" 
              placeholder="Nombre" 
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="input-field"
            />
            <input 
              type="text" 
              placeholder="Familia" 
              value={familia}
              onChange={(e) => setFamilia(e.target.value)}
              className="input-field"
            />
            <select value={estado} onChange={(e) => setEstado(e.target.value)} className="select-field">
              <option value="Encendido">ON</option>
              <option value="Apagado">OFF</option>
            </select>
            <button type="submit" className="btn-primary">Guardar</button>
          </form>
        </section>
{/* WIDGET de Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
    <div className="stats-grid">
  {/* Tarjeta: Total Dispositivos */}
  <div className="stat-card flex items-center space-x-4">
    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
      {/* Aquí iría un icono, de momento ponemos un emoji o un placeholder */}
      <span className="text-blue-600 dark:text-blue-400 text-xl">📱</span>
    </div>
    <div>
      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Total Equipos</p>
      <p className="text-2xl font-bold text-slate-800 dark:text-white">12</p>
    </div>
  </div>

  {/* Aquí irán las siguientes 3 tarjetas... */}
</div>





{/* Listado */}
          <section className="card-container">
            <h2 className="card-title !text-slate-900 dark:!text-slate-100">Dispositivos en Red</h2>
            <div className="space-y-3">
              {dispositivos.map((disp) => (
                <div 
                  key={disp.id}
                  onClick={() => setSeleccionado(disp)}
                  className={`device-item ${seleccionado?.id === disp.id ? 'device-item-selected' : ''}`}
                >
                  <div className="flex justify-between items-center">
                    <p className="font-semibold">{disp.nombre}</p>
                    <span className={`h-2 w-2 rounded-full ${disp.estado === 'Encendido' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                  </div>
                </div>
              ))}
            </div>
          </section>

{/* Detalles */}
          <section className="card-container">
            <h2 className="card-title">Detalles Técnicos</h2>
            {seleccionado ? (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="detail-box">
                  <p className="detail-label">Nombre</p>
                  <p className="text-lg font-mono">{seleccionado.nombre}</p>
                </div>
                <div className="detail-box">
                  <p className="detail-label">Familia</p>
                  <p>{seleccionado.familia}</p>
                </div>
                <div className="detail-box">
                  <p className="detail-label">Estado</p>
                  <p className={`font-bold ${seleccionado.estado === 'Encendido' ? 'text-green-600' : 'text-red-600'}`}>
                    {seleccionado.estado.toUpperCase()}
                  </p>
                </div>
              </div>
            ) : (
              <div className="h-48 flex flex-col items-center justify-center border-2 border-dashed border-slate-400 dark:border-slate-700 rounded-lg">
                <p className="text-slate-500 italic">Selecciona un equipo</p>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  </div>
);
}

export default App;