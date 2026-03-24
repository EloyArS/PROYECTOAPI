const db = require('../database/db');
const amqp = require('amqplib');

exports.listarDispositivos = async (req, res) => {
  try {
    const dispositivos = await db('devices').select('id', 'name', 'deviceFamily', 'status');
    const respuesta = dispositivos.map(d => ({
      id: d.id,
      name: d.name,
      deviceFamily: d.deviceFamily,
      status: d.status,             
      link: `/devices/${d.id}`
    }));
    res.json(respuesta);
  } catch (error) {
    res.status(500).json({ error: "Error interno", message: error.message });
  }
};

exports.crearDispositivo = async (req, res) => {
  try {
    const { name, deviceFamily, status } = req.body;

  
    if (!name || name.trim() === "" || !deviceFamily || deviceFamily.trim() === "") {
      return res.status(400).json({ 
        error: "Bad Request", 
        message: "El campo 'Nombre' y 'Familia' son obligatorios y no pueden estar vacíos." 
      });
    }

    // Guardar en la Base de Datos
    const [nuevo] = await db('devices')
      .insert({ name, deviceFamily, status })
      .returning('id', 'name', 'deviceFamily', 'status'); 

    // RabbitMQ
    try {
      const connection = await amqp.connect('amqp://rabbitmq');
      const channel = await connection.createChannel();
      const queue = 'dispositivos_queue';

      await channel.assertQueue(queue, { durable: true });

      const msg = JSON.stringify({ id: nuevo.id, name: nuevo.name });
      channel.sendToQueue(queue, Buffer.from(msg), { persistent: true });

      console.log(" [x] Mensaje enviado a la cola para:", nuevo.name);

      setTimeout(() => connection.close(), 500);
    } catch (amqpError) {
      console.error("Error enviando a RabbitMQ:", amqpError.message);
    }

    // Respuesta al cliente
    res.status(201)
   .header('Location', `/devices/${nuevo.id}`)
   .json({ 
      id: nuevo.id, 
      message: "Dispositivo creado correctamente y enviado a procesamiento.",
      status: "success" 
   });

  } catch (error) {
    res.status(500).json({ error: "Internal Server Error", message: error.message });
  }
};

exports.obtenerDispositivoPorId = async (req, res) => {
  try {
    const { id } = req.params; // Extrae el ID de la URL
    
    const dispositivo = await db('devices')
      .where('id', parseInt(id))
      .first();

    if (!dispositivo) {
      return res.status(404).json({ error: "No encontrado", message: "El dispositivo no existe" });
    }

    res.json(dispositivo);
  } catch (error) {
    res.status(500).json({ error: "Error al buscar", message: error.message });
  }
};

exports.eliminarDispositivo = async (req, res) => {
  try {
    const { id } = req.params;

    const filasBorradas = await db('devices')
      .where('id', parseInt(id))
      .del();

    if (filasBorradas === 0) {
      return res.status(404).json({ 
        error: "No encontrado", 
        message: "El dispositivo no existe o ya fue eliminado" 
      });
    }
    
    res.json({ message: "Dispositivo eliminado con éxito" });

  } catch (error) {
    res.status(500).json({ 
      error: "Error al eliminar", 
      message: error.message 
    });
  }
};