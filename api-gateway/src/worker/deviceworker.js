// workers/deviceWorker.js
const db = require('../database/db');
const amqp = require('amqplib');

console.log("--- Worker de Dispositivos (MODO RABBITMQ) iniciado ---");

async function iniciarConsumidor() {
    try {
        // 1. Conexión al servicio RabbitMQ
        const connection = await amqp.connect('amqp://rabbitmq');
        const channel = await connection.createChannel();
        const queue = 'dispositivos_queue';

        // 2. Asegurar que la cola existe
        await channel.assertQueue(queue, { durable: true });
        
        console.log(` [*] Esperando mensajes en la cola: ${queue}`);

        // 3. Consumir mensajes
        channel.consume(queue, async (msg) => {
            if (msg !== null) {
                const dispositivo = JSON.parse(msg.content.toString());
                
                console.log(` [x] ¡MENSAJE RECIBIDO! Procesando: ${dispositivo.name}`);

                try {
                    // 4. Crear la tarea en BD
                    await db('tareas').insert({
                        titulo: `Configurar ${dispositivo.name}`,
                        descripcion: `Tarea generada vía RabbitMQ para el ID: ${dispositivo.id}`,
                        estado: 'pendiente'
                    });

                    console.log(`Tarea creada en DB para ID: ${dispositivo.id}`);
                    
                    // 5. Confirmar a RabbitMQ que el mensaje se procesó
                    channel.ack(msg);
                } catch (dbError) {
                    console.error("Error al insertar tarea:", dbError.message);
                }
            }
        });

    } catch (error) {
        console.error(" ❌ Error de conexión en el Worker:", error.message);
        // Reintentar en 5 segundos
        setTimeout(iniciarConsumidor, 5000);
    }
}

// Arrancamos el consumidor
iniciarConsumidor();