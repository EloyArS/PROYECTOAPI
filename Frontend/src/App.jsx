import { useState, useEffect } from "react";
import { Toaster, toast } from "sonner";

function App() {
  const [dispositivos, setDispositivos] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null);
  const [nombre, setNombre] = useState("");
  const [familia, setFamilia] = useState("");
  const [estado, setEstado] = useState("Encendido");
  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("todos");
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark";
  });

  //Control de tema y guardado
  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light");
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  // 1. CARGA INICIAL (GET)
  useEffect(() => {
    fetch("http://localhost:8080/devices")
      .then((res) => res.json())
      .then((datos) => {
        setDispositivos(
          datos.map((d) => ({
            id: d.id,
            nombre: d.name,
            familia: d.deviceFamily,
            estado: d.status,
          })),
        );
      });
  }, []);

  // 2. GUARDAR (POST)
  const handleGuardar = async (e) => {
    e.preventDefault();
    const datosParaEnviar = {
      name: nombre,
      deviceFamily: familia,
      status: estado,
    };

    try {
      const res = await fetch("http://localhost:8080/devices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datosParaEnviar),
      });

      if (res.ok) {
        const datosServidor = await res.json();
        const dispositivoParaLaLista = {
          id: datosServidor.id,
          nombre: nombre,
          familia: familia,
          estado: estado,
        };
        setDispositivos((prevDispositivos) => [
          ...prevDispositivos,
          dispositivoParaLaLista,
        ]);
        setNombre("");
        setFamilia("");
        setEstado("Encendido");
        toast.success("Dispositivo añadido correctamente");
      } else {
        const errorData = await res.json();
        toast.error(errorData.message || "Error al guardar");
      }
    } catch (error) {
      console.error("Error de red:", error);
    }
  };

  // FUNCION PARA ELIMINAR (DELETE)
  const handleEliminar = async (id) => {
    try {
      const res = await fetch(`http://localhost:8080/devices/${id}`, {
        method: "DELETE",
      });
      const datosServidor = await res.json();

      if (res.ok) {
        toast.success(datosServidor.message);
        setDispositivos((prevDispositivos) =>
          prevDispositivos.filter((d) => d.id !== id),
        );
        if (seleccionado && seleccionado.id === id) {
          setSeleccionado(null);
        }
      } else {
        toast.error(
          datosServidor.message || "Error al eliminar el dispositivo",
        );
      }
    } catch (error) {
      toast.error("Error de conexión con el servidor");
      console.error("Error de red:", error);
    }
  };

  // FUNCION PARA CAMBIAR DE CLARO A OSCURO
  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  // BUSCADOR y FILTRO POR ESTADO
  const dispositivosAMostrar = dispositivos.filter((disp) => {
    const termino = busqueda.toLowerCase();
    // Buscador
    const coincideBusqueda =
      disp.nombre?.toLowerCase().includes(termino) ||
      disp.familia?.toLowerCase().includes(termino);
    // Tarjetas
    if (filtroEstado === "todos") return coincideBusqueda;
    if (filtroEstado === "Encendido") {
      return (
        coincideBusqueda &&
        (disp.status === "Encendido" || disp.estado === "Encendido")
      );
    }
    if (filtroEstado === "Apagado") {
      return (
        coincideBusqueda &&
        disp.status !== "Encendido" &&
        disp.estado !== "Encendido"
      );
    }
    return coincideBusqueda;
  });

  // ESTRUCTURA VISUAL DE LA API
  return (
    <div className={isDark ? "dark" : ""}>
      <div className="app-viewport">
        <nav className="nav-header">
          <h1 className="nav-title">API Gestión de Dispositivos</h1>

          {/* BUSCADOR */}
          <div className="search-container">
            <input
              type="text"
              placeholder="Buscar por nombre o familia..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="search-input"
            />
          </div>

          <button onClick={toggleTheme} className="btn-theme">
            {isDark ? "☀️ Modo Claro" : "🌙 Modo Oscuro"}
          </button>
        </nav>
        <main className="p-4 md:p-8 space-y-6">
          {/*FORMULARIO*/}
          <section className="card-container">
            <h2 className="card-title">Nuevo Dispositivo</h2>
            <form
              className="flex flex-wrap md:flex-nowrap gap-4"
              onSubmit={handleGuardar}
            >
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
              <select
                value={estado}
                onChange={(e) => setEstado(e.target.value)}
                className="select-field"
              >
                <option value="Encendido">ON</option>
                <option value="Apagado">OFF</option>
              </select>
              <button type="submit" className="btn-primary">
                Guardar
              </button>
            </form>
          </section>

          {/*RESUMEN DEL SISTEMA*/}
          <section className="card-container">
            <h2 className="card-title">Resumen del Sistema</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="stat-card-v2">
                <div className="stat-icon-wrapper bg-blue-100 dark:bg-blue-900/30">
                  <span className="text-blue-600 dark:text-blue-400 text-xl">
                    📱
                  </span>
                </div>
                {/*Total equipos*/}
                <div>
                  <p className="stat-label">Total Equipos</p>
                  <p className="stat-value">{dispositivos.length}</p>
                </div>
              </div>
              {/* Ficha de "Desconectados" */}
              <div
                className="stat-card-v2 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() =>
                  setFiltroEstado(
                    filtroEstado === "Encendido" ? "todos" : "Encendido",
                  )
                }
              >
                <div className="stat-icon-wrapper bg-green-100 dark:bg-green-900/30">
                  <span className="text-green-600 dark:text-green-400 text-xl">
                    🟢
                  </span>
                </div>

                <div>
                  <p className="stat-label">En Red</p>
                  <p className="stat-value">
                    {
                      dispositivos.filter((d) => d.estado === "Encendido")
                        .length
                    }
                  </p>
                </div>
              </div>

              {/* Ficha de "Desconectados" */}
              <div
                className="stat-card-v2 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() =>
                  setFiltroEstado(
                    filtroEstado === "Apagado" ? "todos" : "Apagado",
                  )
                }
              >
                <div className="stat-icon-wrapper bg-red-100 dark:bg-red-900/30">
                  <span className="text-red-600 dark:text-red-400 text-xl">
                    🔴
                  </span>
                </div>
                <div>
                  <p className="stat-label">Desconectados</p>
                  <p className="stat-value">
                    {
                      dispositivos.filter((d) => d.estado !== "Encendido")
                        .length
                    }
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/*DISPOSITIVOS EN RED*/}
          <div className="w-full">
            <section className="card-container">
              <h2 className="card-title">Dispositivos en Red</h2>
              <div className="space-y-3">
                {dispositivosAMostrar.map((disp) => (
                  <div
                    key={disp.id}
                    className="border-b border-slate-200 dark:border-slate-700 last:border-0"
                  >
                    {/* CABECERA DEL DISPOSITIVO-CLICK */}
                    <div
                      onClick={() =>
                        setSeleccionado(
                          seleccionado?.id === disp.id ? null : disp,
                        )
                      }
                      className={`device-item cursor-pointer transition-all ${
                        seleccionado?.id === disp.id
                          ? "bg-slate-50 dark:bg-slate-800/50"
                          : ""
                      }`}
                    >
                      <div className="flex justify-between items-center p-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`h-3 w-3 rounded-full ${disp.estado === "Encendido" ? "bg-green-500" : "bg-red-500"}`}
                          ></span>
                          <p className="font-semibold text-slate-700 dark:text-slate-200">
                            {disp.nombre}
                          </p>
                        </div>
                        <span className="text-slate-400">
                          {seleccionado?.id === disp.id ? "▲" : "▼"}
                        </span>
                      </div>
                    </div>

                    {/* Detalles Técnicos de cada dispositivo*/}
                    {seleccionado?.id === disp.id && (
                      <div className="p-4 space-y-4 bg-white dark:bg-slate-900/40 animate-in slide-in-from-top-2 duration-300">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="detail-box">
                            <p className="detail-label">Nombre</p>
                            <p className="text-lg font-mono">{disp.nombre}</p>
                          </div>
                          <div className="detail-box">
                            <p className="detail-label">Familia</p>
                            <p>{disp.familia}</p>
                          </div>
                          <div className="detail-box">
                            <p className="detail-label">Estado</p>
                            <p
                              className={`font-bold ${disp.estado === "Encendido" ? "text-green-600" : "text-red-600"}`}
                            >
                              {disp.estado.toUpperCase()}
                            </p>
                          </div>
                          <div className="detail-box">
                            <p className="detail-label text-red-500">
                              Acciones
                            </p>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEliminar(disp.id);
                              }}
                              className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded w-full transition-colors"
                            >
                              Eliminar dispositivo
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>
      <Toaster />
    </div>
  );
}
export default App;
