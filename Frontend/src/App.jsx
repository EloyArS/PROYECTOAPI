import { useState, useEffect } from 'react'

function App() {
  const [dispositivos, setDispositivos] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null);
  const [nombre, setNombre] = useState('');
  const [familia, setFamilia] = useState('');
  const [estado, setEstado] = useState('Encendido');

  // 1. CARGA INICIAL (GET) Esto va a "Listado"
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
    });
}, []); 

  // 2. GUARDAR (POST) Esto va al bloque "Nuevo Dispositivo"
  const handleGuardar = async (e) => {
  e.preventDefault(); //con esto evitamos que se recargue la página cada vez que guardamos un dispositivo.
  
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

  // 3. Limpiamos el formulario para el siguiente
  setNombre(''); 
  setFamilia('');
  setEstado('');
  
  console.log("Guardado con éxito", datosServidor.message);
}
     else {
      const errorData = await res.json();
      console.error("Error del servidor:", errorData.message);
      alert(`Error: ${errorData.message}`);
    }
  } catch (error) {
    console.error("Error de red:", error);
  }
};
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6 flex flex-col gap-8">
      
      {/* FORMULARIO*/}
      <section className="bg-slate-800 p-6 rounded-xl border border-slate-700 h-fit">
        <h2 className="text-xl font-bold mb-4">Nuevo Dispositivo</h2>
        <form className="flex gap-4" onSubmit={handleGuardar}>
          <input 
            type="text" 
            placeholder="Nombre" 
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="flex-1 bg-slate-700 p-2 rounded-lg outline-none border border-slate-600 focus:border-blue-500"
          />
          <input 
            type="text" 
            placeholder="Familia" 
            value={familia}
            onChange={(e) => setFamilia(e.target.value)}
            className="flex-1 bg-slate-700 p-2 rounded-lg outline-none border border-slate-600 focus:border-blue-500"
          />
          <select 
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            className="bg-slate-700 p-2 rounded-lg outline-none border border-slate-600 focus:border-blue-500"
          >
            <option value="Encendido">Encendido</option>
            <option value="Apagado">Apagado</option>
          </select>
          <button type="submit" className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-bold transition-colors">
            Guardar
          </button>
        </form>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        
        {/* COLUMNA IZQUIERDA-Listado */}
        <section className="bg-slate-800 p-6 rounded-xl border border-slate-700 h-fit">
          <h2 className="text-xl font-bold mb-4">Listado</h2>
          <div className="space-y-3">
            {dispositivos.map((disp) => (
              <div 
                key={disp.id}
                onClick={() => setSeleccionado(disp)}
                className={`p-4 rounded-lg cursor-pointer border transition-all ${
                  seleccionado?.id === disp.id 
                    ? 'bg-blue-600/20 border-blue-500' 
                    : 'bg-slate-700/50 border-slate-600 hover:border-slate-500'
                }`}
              >
                <p className="font-semibold">{disp.nombre}</p>
              </div>
            ))}
          </div>
        </section>

        {/* COLUMNA DERECHA - Detalles*/}
        <section className="bg-slate-800 p-6 rounded-xl border border-slate-700 h-fit">
          <h2 className="text-xl font-bold mb-4 text-blue-400">Detalles</h2>
          
          {seleccionado ? (
            <div className="space-y-4">
              <div className="bg-slate-900 p-4 rounded-lg">
                <p className="text-xs text-slate-400 uppercase font-bold mb-1">Nombre del equipo</p>
                <p className="text-lg">{seleccionado.nombre}</p>
              </div>
              <div className="bg-slate-900 p-4 rounded-lg">
                <p className="text-xs text-slate-400 uppercase font-bold mb-1">Familia</p>
                <p className="text-slate-300">{seleccionado.familia}</p>
              </div>
              <div className="bg-slate-900 p-4 rounded-lg">
                <p className="text-xs text-slate-400 uppercase font-bold mb-1">Estado</p>
                <p className={`font-bold ${seleccionado.estado === 'Encendido' ? 'text-green-400' : 'text-red-400'}`}>
                  {seleccionado.estado}
                </p>
              </div>
            </div>
          ) : (
            <div className="h-32 flex items-center justify-center border-2 border-dashed border-slate-700 rounded-lg">
              <p className="text-slate-500 italic">Selecciona un elemento de la lista</p>
            </div>
          )}
        </section>

      </div>
    </div>
  );
}

export default App;