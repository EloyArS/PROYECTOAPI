const db = require('../database/db');
const amqp = require('amqplib');

exports.listarDispositivos = async (req, res) => {
  try {
    const dispositivos = await db('devices').select('id', 'name');
    const respuesta = dispositivos.map(d => ({
      id: d.id,
      link: `/devices/${d.id}`,
      name: d.name
    }));
    res.json(respuesta);
  } catch (error) {
    res.status(500).json({ error: "Error interno", message: error.message });
  }
};

exports.crearDispositivo = async (req, res) => {
  try {
    const { name, deviceFamily, status } = req.body;

    // VALIDACIÓN de huecos vacíos
    // Si el nombre no existe o es solo espacios en blanco, paramos aquí.
    if (!name || name.trim() === "") {
      return res.status(400).json({ 
        error: "Bad Request", 
        message: "El campo 'name' es obligatorio y no puede estar vacío." 
      });
    }

    // --- 2. Guardar en la Base de Datos ---
    const [nuevo] = await db('devices')
      .insert({ name, deviceFamily, status })
      .returning(['id', 'name']); 

    // --- 3. RabbitMQ ---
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
      // Aquí decides: ¿Si RabbitMQ falla es un error 500? 
      // Si es crítico para tu sistema, podrías lanzar un throw amqpError;
    }

    // --- 4. Respuesta al cliente ---
    res.status(201)
   .header('Location', `/devices/${nuevo.id}`)
   .json({ 
      id: nuevo.id, 
      message: "Dispositivo creado correctamente y enviado a procesamiento.",
      status: "success" 
   });

  } catch (error) {
    // Si llegamos aquí, algo falló en la DB o en el proceso principal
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
