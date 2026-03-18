const express = require('express');
const cors = require('cors');
const db = require('./database/db'); 
const swaggerUi = require('swagger-ui-express');
const deviceRoutes = require('./routes/devices.routes.js');
const YAML = require('yamljs');
const swaggerDocument = YAML.load('/app/api-gateway/openapi/eloyapirest.yaml');


const app = express();
app.use(cors());
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use('/devices', deviceRoutes);
// Arrancamos servidor.
async function startServer() {
    try {
        console.log('Conectando a servicios...'); 
        await db.raw('SELECT 1'); 
        console.log('Conexión a PostgreSQL establecida correctamente');
        
        const PORT = 8080;
        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`);
            console.log(`Documentación en http://localhost:${PORT}/api-docs`);
        });

    } catch (error) {
        console.error('❌ ERROR CRÍTICO AL ARRANCAR:', error.message);
        process.exit(1);
    }
}

startServer();