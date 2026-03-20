import { useState, useEffect } from 'react'

function App() {
  const [dispositivos, setDispositivos] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null);
  const [nombre, setNombre] = useState('');
  const [familia, setFamilia] = useState('');
  const [estado, setEstado] = useState('Encendido');
  const [isDark, setIsDark] = useState(true);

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
    setIsDark(!isDark);
  };

  // Estructura de la web (DENTRO de App)
  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-screen w-full bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100 transition-colors duration-500">
        
        <nav className="w-full bg-blue-600 p-4 flex justify-between items-center shadow-lg">
          <h1 className="text-white font-bold text-xl">API Gestión de Dispositivos</h1>
          <button 
            onClick={toggleTheme}
            className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm transition-all"
          >
            {isDark ? '☀️ Modo Claro' : '🌙 Modo Oscuro'}
          </button>
        </nav>
        
        <main className="p-4 md:p-8 space-y-6">
          {/* FORMULARIO */}
          <section className="card-container h-fit">
            <h2 className="text-xl font-bold mb-4 text-blue-600 dark:text-blue-400">Nuevo Dispositivo</h2>
            <form className="flex flex-wrap md:flex-nowrap gap-4" onSubmit={handleGuardar}>
              <input 
                type="text" 
                placeholder="Nombre" 
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="flex-1 bg-white dark:bg-slate-700 p-2 rounded-lg outline-none border border-slate-300 dark:border-slate-600 focus:border-blue-500 transition-all"
              />
              <input 
                type="text" 
                placeholder="Familia" 
                value={familia}
                onChange={(e) => setFamilia(e.target.value)}
                className="flex-1 bg-white dark:bg-slate-700 p-2 rounded-lg outline-none border border-slate-300 dark:border-slate-600 focus:border-blue-500 transition-all"
              />
              <select 
                value={estado}
                onChange={(e) => setEstado(e.target.value)}
                className="bg-white dark:bg-slate-700 p-2 rounded-lg outline-none border border-slate-300 dark:border-slate-600 focus:border-blue-500"
              >
                <option value="Encendido">ON</option>
                <option value="Apagado">OFF</option>
              </select>
              <button type="submit" className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 rounded-lg font-bold transition-all transform active:scale-95">
                Guardar
              </button>
            </form>
          </section>

          {/* GRID DE LISTADO Y DETALLES */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Listado */}
            <section className="card-container h-fit">
              <h2 className="text-xl font-bold mb-4">Dispositivos en Red</h2>
              <div className="space-y-3">
                {dispositivos.map((disp) => (
                  <div 
                    key={disp.id}
                    onClick={() => setSeleccionado(disp)}
                    className={`p-4 rounded-lg cursor-pointer border transition-all ${
                      seleccionado?.id === disp.id 
                        ? 'bg-blue-600/10 border-blue-500 ring-1 ring-blue-500' 
                        : 'bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600 hover:border-blue-400'
                    }`}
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
            <section className="card-container h-fit">
              <h2 className="text-xl font-bold mb-4 text-blue-600 dark:text-blue-400">Detalles Técnicos</h2>
              {seleccionado ? (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-100 dark:border-slate-700">
                    <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-black mb-1">Nombre</p>
                    <p className="text-lg font-mono">{seleccionado.nombre}</p>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-100 dark:border-slate-700">
                    <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-black mb-1">Familia</p>
                    <p className="">{seleccionado.familia}</p>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-100 dark:border-slate-700">
                    <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-black mb-1">Estado</p>
                    <p className={`font-bold ${seleccionado.estado === 'Encendido' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                      {seleccionado.estado.toUpperCase()}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="h-48 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-lg">
                  <div className="text-slate-400 mb-2 text-2xl">📡</div>
                  <p className="text-slate-500 italic">Selecciona un equipo de la red</p>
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